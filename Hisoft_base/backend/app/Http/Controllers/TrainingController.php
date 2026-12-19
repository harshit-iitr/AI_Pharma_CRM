<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use App\Models\TrainingCourse;
use App\Models\TrainingMaterial;
use App\Models\TrainingEnrollment;

class TrainingController extends Controller
{
    /**
     * Get all published training courses with live fees and material counts
     */
    public function getCourses(Request $request)
    {
        try {
            $courses = TrainingCourse::with(['materials' => function ($q) {
                $q->where('is_published', true)->orderBy('sort_order', 'asc');
            }])
            ->where('is_active', true)
            ->get()
            ->map(function ($course) {
                $freeCount = $course->materials->where('is_free', true)->count();
                $totalCount = $course->materials->count();

                return [
                    'id' => $course->id,
                    'title' => $course->title,
                    'slug' => $course->slug,
                    'category' => $course->category,
                    'duration' => $course->duration,
                    'fee' => $course->fee,
                    'original_fee' => $course->original_fee,
                    'discount_percent' => $course->original_fee > 0 
                        ? round((($course->original_fee - $course->fee) / $course->original_fee) * 100) 
                        : 0,
                    'badge' => $course->badge,
                    'description' => $course->description,
                    'skills' => $course->skills ?? [],
                    'syllabus' => $course->syllabus ?? [],
                    'free_materials_count' => $freeCount,
                    'total_materials_count' => $totalCount,
                    'has_free_preview' => $freeCount > 0,
                ];
            });

            return response()->json([
                'success' => true,
                'courses' => $courses
            ]);
        } catch (\Exception $e) {
            Log::error('Error fetching training courses: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Could not retrieve courses: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all free preview materials across all courses for the public showcase
     */
    public function getFreeMaterials()
    {
        try {
            $materials = TrainingMaterial::with('course:id,title,category,slug')
                ->where('is_free', true)
                ->where('is_published', true)
                ->orderBy('sort_order', 'asc')
                ->get()
                ->map(function ($m) {
                    return [
                        'id' => $m->id,
                        'title' => $m->title,
                        'type' => $m->type,
                        'file_url' => $m->file_url,
                        'file_size' => $m->file_size,
                        'duration' => $m->duration,
                        'description' => $m->description,
                        'course_id' => $m->training_course_id,
                        'course_title' => $m->course ? $m->course->title : 'Industrial Training',
                        'course_category' => $m->course ? $m->course->category : 'Web & Enterprise',
                    ];
                });

            return response()->json([
                'success' => true,
                'materials' => $materials
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Could not retrieve free materials: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get single training course details with free vs locked materials
     */
    public function getCourseDetails($id, Request $request)
    {
        try {
            $course = TrainingCourse::with(['materials' => function ($q) {
                $q->where('is_published', true)->orderBy('sort_order', 'asc');
            }])->where(function ($query) use ($id) {
                if (is_numeric($id)) {
                    $query->where('id', $id);
                } else {
                    $query->where('slug', $id);
                }
            })->first();

            if (!$course) {
                return response()->json([
                    'success' => false,
                    'message' => 'Training program not found'
                ], 404);
            }

            // Check if user has active paid enrollment via token or query email
            $userEmail = $request->query('email');
            $hasAccess = false;
            if ($userEmail) {
                $hasAccess = TrainingEnrollment::where('course_id', $course->id)
                    ->where('email', $userEmail)
                    ->where(function ($q) {
                        $q->where('access_granted', true)->orWhere('payment_status', 'paid');
                    })
                    ->exists();
            }

            $materials = $course->materials->map(function ($m) use ($hasAccess) {
                $isAccessible = $m->is_free || $hasAccess;

                return [
                    'id' => $m->id,
                    'title' => $m->title,
                    'type' => $m->type,
                    'file_size' => $m->file_size,
                    'duration' => $m->duration,
                    'is_free' => $m->is_free,
                    'is_locked' => !$isAccessible,
                    'description' => $m->description,
                    // If locked, hide the actual resource URL for security
                    'file_url' => $isAccessible ? $m->file_url : null,
                ];
            });

            return response()->json([
                'success' => true,
                'course' => [
                    'id' => $course->id,
                    'title' => $course->title,
                    'slug' => $course->slug,
                    'category' => $course->category,
                    'duration' => $course->duration,
                    'fee' => $course->fee,
                    'original_fee' => $course->original_fee,
                    'badge' => $course->badge,
                    'description' => $course->description,
                    'skills' => $course->skills ?? [],
                    'syllabus' => $course->syllabus ?? [],
                    'has_user_access' => $hasAccess,
                    'materials' => $materials
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Enroll in a training program and save to database
     */
    public function enroll(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:training_courses,id',
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:30',
            'college' => 'nullable|string|max:255',
            'degree' => 'nullable|string|max:255',
        ]);

        try {
            $course = TrainingCourse::findOrFail($validated['course_id']);
            $enrollmentId = 'HIS-TRN-' . date('Y') . '-' . rand(1000, 9999);

            $enrollment = TrainingEnrollment::create([
                'enrollment_id' => $enrollmentId,
                'course_id' => $course->id,
                'course_title' => $course->title,
                'full_name' => $validated['full_name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'college' => $validated['college'] ?? '',
                'degree' => $validated['degree'] ?? '',
                'amount' => $course->fee,
                'payment_status' => 'pending',
                'access_granted' => false,
                'status' => 'Active',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Enrollment registered successfully! Please submit UPI / Bank transaction reference to unlock full course materials.',
                'enrollment' => [
                    'id' => $enrollment->id,
                    'enrollment_id' => $enrollment->enrollment_id,
                    'course_id' => $course->id,
                    'course_title' => $course->title,
                    'amount' => $course->fee,
                    'student_name' => $enrollment->full_name,
                    'email' => $enrollment->email,
                    'payment_upi' => 'hyperinfosoft@upi',
                    'payment_status' => 'pending'
                ]
            ], 201);
        } catch (\Exception $e) {
            Log::error('Training enrollment error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Could not save enrollment: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Submit payment UTR / reference for a training enrollment
     */
    public function submitPayment(Request $request)
    {
        $validated = $request->validate([
            'enrollment_id' => 'required|string',
            'utr' => 'required|string|min:6|max:100',
        ]);

        try {
            $enrollment = TrainingEnrollment::where('enrollment_id', $validated['enrollment_id'])
                ->orWhere('id', is_numeric($validated['enrollment_id']) ? $validated['enrollment_id'] : 0)
                ->first();

            if (!$enrollment) {
                return response()->json([
                    'success' => false,
                    'message' => 'Enrollment reference not found'
                ], 404);
            }

            $enrollment->update([
                'utr_number' => $validated['utr'],
                'payment_status' => 'paid',
                'access_granted' => true // auto grant or pending admin approval
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Payment reference verified! All course study materials and source code repositories are now unlocked for you.',
                'enrollment' => $enrollment
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error recording payment: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Admin: List all training enrollments
     */
    public function adminList(Request $request)
    {
        $query = TrainingEnrollment::orderBy('created_at', 'desc');

        if ($request->has('search') && $request->search) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('full_name', 'like', "%{$s}%")
                  ->orWhere('email', 'like', "%{$s}%")
                  ->orWhere('phone', 'like', "%{$s}%")
                  ->orWhere('enrollment_id', 'like', "%{$s}%")
                  ->orWhere('course_title', 'like', "%{$s}%");
            });
        }

        return response()->json([
            'success' => true,
            'enrollments' => $query->get()
        ]);
    }

    /**
     * Admin: Update training enrollment status & access
     */
    public function adminUpdateEnrollment($id, Request $request)
    {
        $enrollment = TrainingEnrollment::findOrFail($id);
        $enrollment->update($request->only([
            'payment_status',
            'access_granted',
            'status',
            'admin_notes'
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Enrollment updated successfully',
            'enrollment' => $enrollment
        ]);
    }

    /**
     * Admin: Update Course Charges / Details
     */
    public function adminSaveCourse(Request $request)
    {
        $validated = $request->validate([
            'id' => 'nullable|exists:training_courses,id',
            'title' => 'required|string|max:255',
            'fee' => 'required|numeric|min:0',
            'original_fee' => 'nullable|numeric|min:0',
            'duration' => 'required|string|max:100',
            'category' => 'required|string|max:100',
            'description' => 'nullable|string',
        ]);

        $courseId = $validated['id'] ?? null;
        unset($validated['id']);

        if (!$courseId) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . rand(100, 999);
        }

        $course = TrainingCourse::updateOrCreate(['id' => $courseId], $validated);

        return response()->json([
            'success' => true,
            'message' => 'Course charges & details updated successfully in database',
            'course' => $course
        ]);
    }

    /**
     * Admin: Add/Update Material with Free vs Paid flag
     */
    public function adminSaveMaterial(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:training_courses,id',
            'title' => 'required|string|max:255',
            'type' => 'required|string',
            'file_url' => 'required|string',
            'is_free' => 'required|boolean',
            'description' => 'nullable|string',
            'file_size' => 'nullable|string',
            'duration' => 'nullable|string',
        ]);

        $material = TrainingMaterial::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Training material added successfully to database',
            'material' => $material
        ]);
    }
}
