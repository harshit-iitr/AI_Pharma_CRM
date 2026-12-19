<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\HisUser as User;
use App\Models\InternshipEnrollment;
use App\Models\InternshipMaterial;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class StudentPortalController extends Controller
{
    /**
     * Student Registration (Sign Up)
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'password' => 'required|string|min:6',
            'track' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:30',
            'college' => 'nullable|string|max:255',
        ]);

        $track = $validated['track'] ?? 'Full-Stack Web & ERP';
        $email = strtolower(trim($validated['email']));

        // Check if user already exists
        $user = User::where('email', $email)->first();
        if ($user) {
            // If already registered, check password
            if (!Hash::check($validated['password'], $user->password)) {
                return response()->json([
                    'message' => 'An account already exists with this email. Please log in with your existing password.'
                ], 422);
            }
        } else {
            $user = User::create([
                'name' => $validated['name'],
                'email' => $email,
                'password' => Hash::make($validated['password']),
                'email_verified_at' => now(),
            ]);

            try {
                $user->assignRole('student');
            } catch (\Throwable $e) {
                // Role assignment fallback
            }
        }

        // Link or create Internship Enrollment
        $enrollment = InternshipEnrollment::where('email', $email)->latest()->first();
        if (!$enrollment) {
            $enrollmentId = 'HIS-ENR-' . date('Y') . '-' . rand(1000, 9999);
            $previewCertId = 'HIS-INT-' . date('Y') . '-' . rand(1000, 9999);
            
            $enrollment = InternshipEnrollment::create([
                'enrollment_id' => $enrollmentId,
                'preview_cert_id' => $previewCertId,
                'full_name' => $user->name,
                'email' => $email,
                'phone' => $validated['phone'] ?? 'N/A',
                'college' => $validated['college'] ?? 'Not Specified',
                'degree' => 'B.Tech / BCA / MCA / IT',
                'track' => $track,
                'duration' => '3 Months (Industry Project & Training)',
                'mode' => 'Online',
                'internship_type' => 'free',
                'payment_status' => 'free',
                'status' => 'Enrolled',
            ]);
        }

        $token = $user->createToken('student_portal_token')->plainTextToken;

        return response()->json([
            'message' => 'Student account created successfully!',
            'token' => $token,
            'student' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'enrollment' => $enrollment,
        ], 201);
    }

    /**
     * Student Login
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $email = strtolower(trim($validated['email']));
        $user = User::where('email', $email)->first();

        if (!$user) {
            // Check if student applied through internship form
            $enrollment = InternshipEnrollment::where('email', $email)->latest()->first();
            if ($enrollment) {
                // Auto-create user account with this password for convenience
                $user = User::create([
                    'name' => $enrollment->full_name,
                    'email' => $email,
                    'password' => Hash::make($validated['password']),
                    'email_verified_at' => now(),
                ]);
                try {
                    $user->assignRole('student');
                } catch (\Throwable $e) {}
            } else {
                throw ValidationException::withMessages([
                    'email' => ['No student account found with this email. Please register first.'],
                ]);
            }
        } else {
            if (!Hash::check($validated['password'], $user->password)) {
                throw ValidationException::withMessages([
                    'password' => ['Incorrect password. Please try again.'],
                ]);
            }
        }

        $enrollment = InternshipEnrollment::where('email', $email)->latest()->first();
        if (!$enrollment) {
            $enrollment = InternshipEnrollment::create([
                'enrollment_id' => 'HIS-ENR-' . date('Y') . '-' . rand(1000, 9999),
                'preview_cert_id' => 'HIS-INT-' . date('Y') . '-' . rand(1000, 9999),
                'full_name' => $user->name,
                'email' => $email,
                'phone' => 'N/A',
                'college' => 'Not Specified',
                'degree' => 'B.Tech / BCA / MCA / IT',
                'track' => 'Full-Stack Web & ERP',
                'duration' => '3 Months',
                'mode' => 'Online',
                'internship_type' => 'free',
                'payment_status' => 'free',
                'status' => 'Enrolled',
            ]);
        }

        $token = $user->createToken('student_portal_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful! Welcome to the Student Portal.',
            'token' => $token,
            'student' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'enrollment' => $enrollment,
        ]);
    }

    /**
     * Get Student Dashboard Profile, Active Track & Learning Materials
     */
    public function dashboardData(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        $enrollment = InternshipEnrollment::where('email', $user->email)->latest()->first();

        // Query database materials
        $materials = InternshipMaterial::where('is_active', true)
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'student' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
            'enrollment' => $enrollment,
            'materials' => $materials,
        ]);
    }
}
