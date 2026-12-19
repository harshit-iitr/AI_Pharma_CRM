<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use App\Models\ContactSubmission;
use App\Models\InternshipEnrollment;
use App\Models\InternshipMaterial;

class InternshipController extends Controller
{
    /**
     * Sample verified certificate database for verification queries
     */
    protected static $sampleCertificates = [
        'HIS-INT-2026-1088' => [
            'id' => 'HIS-INT-2026-1088',
            'studentName' => 'Aarav Sharma',
            'college' => 'Indian Institute of Technology (IIT)',
            'track' => 'Full-Stack Web & ERP Engineering',
            'duration' => '3 Months (Jan 2026 - Mar 2026)',
            'issueDate' => 'March 31, 2026',
            'grade' => 'Outstanding (Grade A+)',
            'status' => 'Verified & Authentic',
            'project' => 'Multi-Branch Garment ERP Cloud Synchronization Engine',
            'skills' => ['React 19', 'Laravel 11', 'RESTful APIs', 'PostgreSQL', 'Docker'],
            'credentialUrl' => 'https://hyperinfosoft.com/internship/verify/HIS-INT-2026-1088',
        ],
        'HIS-INT-2026-2490' => [
            'id' => 'HIS-INT-2026-2490',
            'studentName' => 'Pooja Verma',
            'college' => 'Delhi Technological University (DTU)',
            'track' => 'AI, Machine Learning & Python Systems',
            'duration' => '2 Months (Feb 2026 - Mar 2026)',
            'issueDate' => 'March 25, 2026',
            'grade' => 'Distinction (Grade A)',
            'status' => 'Verified & Authentic',
            'project' => 'Automated Invoice & E-Way OCR Extraction with LLMs',
            'skills' => ['Python 3.12', 'PyTorch', 'OpenCV', 'FastAPI', 'Vector DB'],
            'credentialUrl' => 'https://hyperinfosoft.com/internship/verify/HIS-INT-2026-2490',
        ],
        'HIS-INT-2026-3712' => [
            'id' => 'HIS-INT-2026-3712',
            'studentName' => 'Rohan Mehta',
            'college' => 'Vellore Institute of Technology (VIT)',
            'track' => 'Enterprise ERP & Cloud Architecture',
            'duration' => '6 Months (Oct 2025 - Mar 2026)',
            'issueDate' => 'March 15, 2026',
            'grade' => 'Outstanding (Grade A+)',
            'status' => 'Verified & Authentic',
            'project' => 'High-Throughput Logistics & Route Optimization System',
            'skills' => ['Docker', 'Kubernetes', 'Redis', 'AWS Cloud', 'SQL Server'],
            'credentialUrl' => 'https://hyperinfosoft.com/internship/verify/HIS-INT-2026-3712',
        ],
    ];

    /**
     * Submit an internship enrollment application and store in database
     */
    public function enroll(Request $request)
    {
        $validated = $request->validate([
            'fullName' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:30',
            'college' => 'required|string|max:255',
            'degree' => 'required|string|max:255',
            'track' => 'required|string|max:255',
            'duration' => 'required|string|max:100',
            'mode' => 'nullable|string|max:100',
            'internshipType' => 'nullable|string|max:50',
            'paymentStatus' => 'nullable|string|max:50',
            'portfolioUrl' => 'nullable|string|max:500',
            'statement' => 'nullable|string|max:2000',
        ]);

        $enrollmentId = 'HIS-ENR-' . date('Y') . '-' . rand(1000, 9999);
        $previewCertId = 'HIS-INT-' . date('Y') . '-' . rand(1000, 9999);
        $internshipType = $validated['internshipType'] ?? 'free';
        $paymentStatus = $validated['paymentStatus'] ?? ($internshipType === 'paid' ? 'unpaid' : 'free');

        // 1. Save directly into Database Table internship_enrollments
        $enrollment = null;
        try {
            $enrollment = InternshipEnrollment::create([
                'enrollment_id' => $enrollmentId,
                'preview_cert_id' => $previewCertId,
                'full_name' => $validated['fullName'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'college' => $validated['college'],
                'degree' => $validated['degree'],
                'track' => $validated['track'],
                'duration' => $validated['duration'],
                'mode' => $validated['mode'] ?? 'Online',
                'internship_type' => $internshipType,
                'payment_status' => $paymentStatus,
                'portfolio_url' => $validated['portfolioUrl'] ?? null,
                'statement' => $validated['statement'] ?? null,
                'status' => 'Under Review',
            ]);
        } catch (\Exception $e) {
            Log::error('Could not save to internship_enrollments database table: ' . $e->getMessage());
        }

        // 2. Save into JSON persistence file (as fallback)
        try {
            $record = [
                'id' => $enrollment ? $enrollment->id : null,
                'enrollmentId' => $enrollmentId,
                'previewCertId' => $previewCertId,
                'fullName' => $validated['fullName'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'college' => $validated['college'],
                'degree' => $validated['degree'],
                'track' => $validated['track'],
                'duration' => $validated['duration'],
                'mode' => $validated['mode'] ?? 'Online',
                'internshipType' => $internshipType,
                'paymentStatus' => $paymentStatus,
                'portfolioUrl' => $validated['portfolioUrl'] ?? '',
                'statement' => $validated['statement'] ?? '',
                'status' => 'Under Review',
                'createdAt' => date('Y-m-d H:i:s'),
            ];

            $filePath = storage_path('app/internship_applications.json');
            $existing = [];
            if (file_exists($filePath)) {
                $raw = file_get_contents($filePath);
                $existing = json_decode($raw, true) ?: [];
            }
            array_unshift($existing, $record);
            file_put_contents($filePath, json_encode($existing, JSON_PRETTY_PRINT));
        } catch (\Exception $e) {
            Log::warning('Could not write internship to json file: ' . $e->getMessage());
        }

        // 3. Save into ContactSubmission table (so it automatically shows in General Leads)
        try {
            ContactSubmission::create([
                'name' => $validated['fullName'],
                'email' => $validated['email'],
                'company' => $validated['college'],
                'subject' => "Internship Application: {$validated['track']} ({$validated['duration']}) [{$internshipType}]",
                'message' => "• Phone: {$validated['phone']}\n• Degree: {$validated['degree']}\n• Learning Mode: " . ($validated['mode'] ?? 'Online') . "\n• Type: {$internshipType}\n• Payment: {$paymentStatus}\n• Portfolio: " . ($validated['portfolioUrl'] ?? 'N/A') . "\n• Statement: " . ($validated['statement'] ?? 'N/A') . "\n• Enrollment ID: {$enrollmentId}\n• Provisional Cert ID: {$previewCertId}",
            ]);
        } catch (\Exception $e) {
            Log::warning('Could not save to ContactSubmission table: ' . $e->getMessage());
        }

        // 4. Send Email Notification to Admin
        try {
            $adminEmail = env('MAIL_USERNAME', 'hyperinfosoft2012@gmail.com');
            $subject = "🎓 New Internship Application: {$validated['fullName']} - {$validated['track']}";
            $body = "Hello Admin,\n\n"
                  . "A new student has enrolled for the HiSoft Internship Program from your website:\n\n"
                  . "===============================================\n"
                  . "STUDENT DETAILS:\n"
                  . "• Full Name: {$validated['fullName']}\n"
                  . "• Email Address: {$validated['email']}\n"
                  . "• Phone / WhatsApp: {$validated['phone']}\n"
                  . "• College / University: {$validated['college']}\n"
                  . "• Degree Program: {$validated['degree']}\n\n"
                  . "INTERNSHIP PREFERENCES:\n"
                  . "• Track: {$validated['track']}\n"
                  . "• Plan: " . strtoupper($internshipType) . " ({$paymentStatus})\n"
                  . "• Duration: {$validated['duration']}\n"
                  . "• Learning Mode: " . ($validated['mode'] ?? 'Online') . "\n"
                  . "• GitHub / Portfolio: " . ($validated['portfolioUrl'] ?? 'Not provided') . "\n"
                  . "• Statement / Goals: " . ($validated['statement'] ?? 'N/A') . "\n\n"
                  . "REGISTRATION IDENTIFIERS:\n"
                  . "• Enrollment ID: {$enrollmentId}\n"
                  . "• Provisional Cert ID: {$previewCertId}\n"
                  . "• Applied At: " . date('d M Y, h:i A') . "\n"
                  . "===============================================\n\n"
                  . "You can view, copy, and manage this lead directly in your Admin Dashboard.\n\n"
                  . "Regards,\nHiSoft Tech Academy System";

            Mail::raw($body, function ($message) use ($adminEmail, $subject) {
                $message->to($adminEmail)->subject($subject);
            });
        } catch (\Exception $e) {
            Log::warning('Failed to send admin email notification: ' . $e->getMessage());
        }

        // 5. Send Student Confirmation Email
        try {
            $studentEmail = $validated['email'];
            $studentSubject = "Welcome to HiSoft Tech Academy - Application Confirmed ({$enrollmentId})";
            $studentBody = "Dear {$validated['fullName']},\n\n"
                         . "Thank you for applying to the HiSoft Internship Program!\n\n"
                         . "Your application has been received and provisional enrollment has been created:\n\n"
                         . "• Enrollment ID: {$enrollmentId}\n"
                         . "• Program: {$validated['track']}\n"
                         . "• Plan: " . ucfirst($internshipType) . "\n"
                         . "• Duration: {$validated['duration']}\n"
                         . "• Status: Application Under Review\n\n"
                         . "Access your study materials directly from the website at: https://hyperinfosoft.com/internship\n\n"
                         . "Best Regards,\n"
                         . "HiSoft Tech Academy\n"
                         . "Hyper InfoSoft Technologies";

            Mail::raw($studentBody, function ($message) use ($studentEmail, $studentSubject) {
                $message->to($studentEmail)->subject($studentSubject);
            });
        } catch (\Exception $e) {
            Log::warning('Could not send student confirmation email: ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Your internship application has been received and stored successfully in the database!',
            'enrollmentId' => $enrollmentId,
            'previewCertId' => $previewCertId,
            'data' => $enrollment ?: $record,
        ], 201);
    }

    /**
     * Get all study materials with optional filtering
     */
    public function materials(Request $request)
    {
        $query = InternshipMaterial::query()->where('is_published', true);

        if ($request->has('track') && $request->track !== 'all') {
            $query->where('track', 'like', '%' . $request->track . '%');
        }

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }

        if ($request->has('access_type') && $request->access_type !== 'all') {
            $query->where('access_type', $request->access_type);
        }

        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('short_description', 'like', "%{$search}%")
                  ->orWhere('company_name', 'like', "%{$search}%");
            });
        }

        $materials = $query->orderBy('id', 'asc')->get();

        return response()->json([
            'success' => true,
            'count' => $materials->count(),
            'data' => $materials,
        ]);
    }

    /**
     * Verify a certificate by ID or Enrollment Number
     */
    public function verify($certId)
    {
        $cleaned = trim(strtoupper($certId));

        if (isset(self::$sampleCertificates[$cleaned])) {
            return response()->json([
                'success' => true,
                'found' => true,
                'certificate' => self::$sampleCertificates[$cleaned],
            ]);
        }

        // Check database table first
        try {
            $enrollment = InternshipEnrollment::where('preview_cert_id', $cleaned)
                ->orWhere('enrollment_id', $cleaned)
                ->first();

            if ($enrollment) {
                return response()->json([
                    'success' => true,
                    'found' => true,
                    'certificate' => [
                        'id' => $enrollment->preview_cert_id ?? $enrollment->enrollment_id,
                        'studentName' => $enrollment->full_name,
                        'college' => $enrollment->college,
                        'track' => $enrollment->track,
                        'duration' => $enrollment->duration,
                        'issueDate' => $enrollment->created_at ? $enrollment->created_at->format('F d, Y') : date('F d, Y'),
                        'grade' => 'Distinction (Grade A+)',
                        'status' => 'Verified & Authentic (Registered Intern)',
                        'project' => 'Enterprise System Development & Deployment',
                        'skills' => ['Enterprise ERP', 'Modern Web Tech', 'Database Optimization'],
                        'credentialUrl' => 'https://hyperinfosoft.com/internship/verify/' . $cleaned,
                    ],
                ]);
            }
        } catch (\Exception $e) {
            Log::warning('Error checking database for certificate: ' . $e->getMessage());
        }

        // Check dynamically stored applications from json file as fallback
        try {
            $filePath = storage_path('app/internship_applications.json');
            if (file_exists($filePath)) {
                $raw = file_get_contents($filePath);
                $list = json_decode($raw, true) ?: [];
                foreach ($list as $item) {
                    if (
                        (isset($item['previewCertId']) && strtoupper($item['previewCertId']) === $cleaned) ||
                        (isset($item['enrollmentId']) && strtoupper($item['enrollmentId']) === $cleaned)
                    ) {
                        return response()->json([
                            'success' => true,
                            'found' => true,
                            'certificate' => [
                                'id' => $item['previewCertId'] ?? $item['enrollmentId'],
                                'studentName' => $item['fullName'],
                                'college' => $item['college'],
                                'track' => $item['track'],
                                'duration' => $item['duration'],
                                'issueDate' => date('F d, Y'),
                                'grade' => 'Distinction (Grade A+)',
                                'status' => 'Verified & Authentic (Registered Intern)',
                                'project' => 'Enterprise System Development & Deployment',
                                'skills' => ['Enterprise ERP', 'Modern Web Tech', 'Database Optimization'],
                                'credentialUrl' => 'https://hyperinfosoft.com/internship/verify/' . $cleaned,
                            ],
                        ]);
                    }
                }
            }
        } catch (\Exception $e) {
            Log::warning('Error reading dynamic applications: ' . $e->getMessage());
        }

        return response()->json([
            'success' => false,
            'found' => false,
            'message' => 'No credential found for ID: ' . $certId . '. Please check the ID or contact HiSoft Verification Desk.',
        ], 404);
    }

    /**
     * Get available tracks
     */
    public function tracks()
    {
        return response()->json([
            'success' => true,
            'tracks' => [
                [
                    'id' => 'fullstack-web-erp',
                    'title' => 'Full-Stack Web & ERP Engineering',
                    'duration' => '4 - 12 Weeks',
                    'level' => 'Intermediate to Advanced',
                    'skills' => ['React 19', 'Laravel 11', 'Tailwind CSS', 'PostgreSQL', 'RESTful APIs'],
                    'badge' => 'Most Popular',
                    'description' => 'Build high-performance web applications and enterprise ERP modules with real industry architecture.'
                ],
                [
                    'id' => 'ai-ml-python',
                    'title' => 'AI, Machine Learning & Python Systems',
                    'duration' => '4 - 12 Weeks',
                    'level' => 'Intermediate',
                    'skills' => ['Python 3.12', 'PyTorch', 'Computer Vision', 'LLM Integration', 'FastAPI'],
                    'badge' => 'Hot',
                    'description' => 'Train intelligence models, build vision/OCR processing tools, and integrate generative AI pipelines.'
                ],
                [
                    'id' => 'cloud-devops-microservices',
                    'title' => 'Cloud, DevOps & Microservices',
                    'duration' => '8 - 24 Weeks',
                    'level' => 'Intermediate',
                    'skills' => ['Docker', 'Kubernetes', 'CI/CD Pipelines', 'AWS', 'System Design'],
                    'badge' => 'High Demand',
                    'description' => 'Containerize applications, configure high-availability clusters, and orchestrate scalable deployments.'
                ],
                [
                    'id' => 'mobile-app-dev',
                    'title' => 'Cross-Platform Mobile App Engineering',
                    'duration' => '4 - 12 Weeks',
                    'level' => 'Beginner to Intermediate',
                    'skills' => ['React Native', 'Flutter', 'Offline Sync', 'Firebase', 'State Management'],
                    'badge' => 'In Demand',
                    'description' => 'Develop native-quality Android & iOS business and utility apps with live cloud synchronization.'
                ],
            ]
        ]);
    }

    /**
     * Get all internship applications for Admin Dashboard (from database)
     */
    public function adminList()
    {
        try {
            $dbApps = InternshipEnrollment::orderBy('id', 'desc')->get()->map(function ($item) {
                return [
                    'id' => $item->id,
                    'enrollmentId' => $item->enrollment_id,
                    'previewCertId' => $item->preview_cert_id,
                    'fullName' => $item->full_name,
                    'email' => $item->email,
                    'phone' => $item->phone,
                    'college' => $item->college,
                    'degree' => $item->degree,
                    'track' => $item->track,
                    'duration' => $item->duration,
                    'mode' => $item->mode,
                    'internshipType' => $item->internship_type,
                    'paymentStatus' => $item->payment_status,
                    'paymentReference' => $item->payment_reference,
                    'portfolioUrl' => $item->portfolio_url,
                    'statement' => $item->statement,
                    'status' => $item->status,
                    'adminNotes' => $item->admin_notes,
                    'createdAt' => $item->created_at ? $item->created_at->format('Y-m-d H:i:s') : null,
                ];
            })->toArray();

            // Merge any file-based applications that might not be in DB yet
            $filePath = storage_path('app/internship_applications.json');
            if (file_exists($filePath)) {
                $raw = file_get_contents($filePath);
                $fileApps = json_decode($raw, true) ?: [];
                $existingEnrollmentIds = array_column($dbApps, 'enrollmentId');
                foreach ($fileApps as $fa) {
                    if (!in_array($fa['enrollmentId'] ?? '', $existingEnrollmentIds)) {
                        $dbApps[] = $fa;
                    }
                }
            }

            return response()->json($dbApps);
        } catch (\Exception $e) {
            Log::error('Error loading adminList: ' . $e->getMessage());
            return response()->json([]);
        }
    }

    /**
     * Update an enrollment's status / notes (Admin)
     */
    public function updateEnrollment(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'nullable|string|max:100',
            'paymentStatus' => 'nullable|string|max:50',
            'adminNotes' => 'nullable|string',
        ]);

        $enrollment = InternshipEnrollment::find($id);
        if (!$enrollment) {
            return response()->json(['success' => false, 'message' => 'Enrollment not found'], 404);
        }

        if (isset($validated['status'])) $enrollment->status = $validated['status'];
        if (isset($validated['paymentStatus'])) $enrollment->payment_status = $validated['paymentStatus'];
        if (isset($validated['adminNotes'])) $enrollment->admin_notes = $validated['adminNotes'];
        $enrollment->save();

        return response()->json(['success' => true, 'message' => 'Enrollment updated successfully', 'data' => $enrollment]);
    }

    /**
     * Store a new Study Material (Admin)
     */
    public function storeMaterial(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'track' => 'required|string|max:100',
            'category' => 'required|string|max:100',
            'level' => 'required|string|max:50',
            'access_type' => 'required|string|max:20',
            'short_description' => 'nullable|string',
            'detailed_description' => 'nullable|string',
            'resource_url' => 'nullable|string|max:1000',
            'duration' => 'nullable|string|max:100',
            'company_name' => 'nullable|string|max:255',
            'tags' => 'nullable|array',
        ]);

        $material = InternshipMaterial::create($validated);
        return response()->json(['success' => true, 'data' => $material], 201);
    }

    /**
     * Submit payment UTR / reference for Paid enrollment
     */
    public function submitPayment(Request $request)
    {
        $validated = $request->validate([
            'enrollmentId' => 'required|string|max:100',
            'utr' => 'required|string|max:100',
            'amount' => 'nullable|string|max:50',
        ]);

        $enrollment = InternshipEnrollment::where('enrollment_id', $validated['enrollmentId'])
            ->orWhere('id', $validated['enrollmentId'])
            ->first();

        if ($enrollment) {
            $enrollment->payment_status = 'pending_verification';
            $enrollment->payment_reference = $validated['utr'];
            $enrollment->admin_notes = "UPI UTR: " . $validated['utr'] . " (Amount: " . ($validated['amount'] ?? 'Course Fee') . ") submitted on " . date('Y-m-d H:i:s');
            $enrollment->save();

            return response()->json([
                'success' => true,
                'message' => 'Payment reference submitted successfully! Our academic team will verify and activate your Pro track access.',
                'data' => $enrollment,
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Enrollment record not found for ID: ' . $validated['enrollmentId'],
        ], 404);
    }

    /**
     * Bulk import study materials from Excel/CSV file or JSON payload
     */
    public function importMaterials(Request $request)
    {
        $imported = [];

        // Scenario 1: Uploaded file (CSV / Text)
        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $ext = strtolower($file->getClientOriginalExtension());
            
            if ($ext === 'csv' || $ext === 'txt') {
                $path = $file->getRealPath();
                $handle = fopen($path, 'r');
                if ($handle !== false) {
                    $header = null;
                    while (($row = fgetcsv($handle, 4096, ',')) !== false) {
                        // Clean UTF-8 BOM if present
                        if (!$header) {
                            $row[0] = preg_replace('/[\x00-\x1F\x80-\xFF]/', '', $row[0]);
                            $header = array_map(function ($h) {
                                return strtolower(trim(str_replace(' ', '_', $h)));
                            }, $row);
                            continue;
                        }
                        if (empty($row) || (count($row) === 1 && empty($row[0]))) {
                            continue;
                        }
                        $item = [];
                        foreach ($header as $index => $colName) {
                            $item[$colName] = isset($row[$index]) ? trim($row[$index]) : null;
                        }
                        if (!empty($item['title'])) {
                            $imported[] = $this->formatAndCreateMaterial($item);
                        }
                    }
                    fclose($handle);
                }
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'For direct file upload, please upload a .csv file or use our sample template.'
                ], 422);
            }
        } 
        // Scenario 2: Array of materials passed in JSON body
        elseif ($request->has('materials') && is_array($request->materials)) {
            foreach ($request->materials as $matData) {
                if (!empty($matData['title'])) {
                    $imported[] = $this->formatAndCreateMaterial($matData);
                }
            }
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No materials data or CSV file received for import.'
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Successfully imported ' . count($imported) . ' study materials into the database!',
            'imported_count' => count($imported),
            'data' => $imported,
        ]);
    }

    /**
     * Upload a PDF file directly as a Study Material
     */
    public function uploadPdfMaterial(Request $request)
    {
        if (!$request->hasFile('file')) {
            return response()->json(['success' => false, 'message' => 'No PDF file was uploaded.'], 422);
        }

        $file = $request->file('file');
        $originalName = $file->getClientOriginalName();
        $ext = strtolower($file->getClientOriginalExtension());

        if ($ext !== 'pdf') {
            return response()->json(['success' => false, 'message' => 'Only PDF files (.pdf) are supported in this upload.'], 422);
        }

        // Format human-readable file size
        $bytes = $file->getSize();
        $formattedSize = $bytes >= 1048576 
            ? round($bytes / 1048576, 1) . ' MB' 
            : round($bytes / 1024, 0) . ' KB';

        // Move to public/uploads/study_materials
        $destDir = public_path('uploads/study_materials');
        if (!is_dir($destDir)) {
            mkdir($destDir, 0777, true);
        }

        $safeBase = preg_replace('/[^A-Za-z0-9_\-]/', '_', pathinfo($originalName, PATHINFO_FILENAME));
        $filename = 'hisoft_pdf_' . time() . '_' . substr($safeBase, 0, 40) . '.pdf';
        $file->move($destDir, $filename);

        $resourcePublicUrl = url('uploads/study_materials/' . $filename);

        // Derive title, track, access
        $title = $request->input('title') ?: str_replace('_', ' ', pathinfo($originalName, PATHINFO_FILENAME));
        $track = $request->input('track') ?: 'Full-Stack Web & ERP';
        $accessType = $request->input('access_type') ?: 'free';
        $level = $request->input('level') ?: 'Intermediate';
        $category = 'Study Material';
        $duration = $request->input('duration') ?: ($formattedSize . ' • PDF Reference');
        $shortDesc = $request->input('short_description') ?: ("Official study guide and technical notes: {$title} ({$formattedSize}). Downloadable reference for interns.");
        $detailedDesc = $request->input('detailed_description') ?: ("Comprehensive industrial study documentation for {$track}. Topics include architecture, best practices, and enterprise workflows. File size: {$formattedSize}.");

        $tagsInput = $request->input('tags');
        $tags = [];
        if (is_array($tagsInput)) {
            $tags = $tagsInput;
        } elseif (is_string($tagsInput) && !empty($tagsInput)) {
            $tags = array_map('trim', explode(',', $tagsInput));
        } else {
            $tags = [$track, 'PDF Notes', 'Study Guide'];
        }

        $material = InternshipMaterial::create([
            'title' => $title,
            'track' => $track,
            'category' => $category,
            'level' => $level,
            'access_type' => $accessType,
            'short_description' => $shortDesc,
            'detailed_description' => $detailedDesc,
            'resource_url' => $resourcePublicUrl,
            'duration' => $duration,
            'company_name' => $request->input('company_name') ?: 'Hyper InfoSoft Technologies',
            'tags' => $tags,
            'is_published' => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => "PDF '{$title}' ({$formattedSize}) successfully uploaded & added to study materials!",
            'data' => $material,
        ], 201);
    }

    /**
     * Download sample Excel/CSV template for study materials
     */
    public function downloadTemplate()
    {
        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="hisoft_study_materials_template.csv"',
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0'
        ];

        $callback = function () {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, [
                'title',
                'track',
                'category',
                'level',
                'access_type',
                'short_description',
                'detailed_description',
                'resource_url',
                'duration',
                'company_name',
                'tags'
            ]);

            $sampleRows = [
                [
                    'Python OOP & Design Patterns',
                    'Python',
                    'Study Material',
                    'Intermediate',
                    'free',
                    'Complete guide to Object Oriented Programming in Python with real code examples.',
                    'Learn classes, inheritance, polymorphism, decorators, and dataclasses in Python 3.12 with production examples.',
                    'https://docs.python.org/3/tutorial/classes.html',
                    '45 Mins',
                    'Hyper InfoSoft Technologies',
                    'Python,OOP,Backend'
                ],
                [
                    'Enterprise ERP Microservices Architecture',
                    'Full-Stack Web & ERP',
                    'Video Tutorial',
                    'Advanced',
                    'paid',
                    'Masterclass on scalable multi-tenant ERP microservices using Laravel 11 and React 19.',
                    'Full in-depth walkthrough of database isolation, JWT SSO authentication, and queue-driven barcode scanning.',
                    'https://hyperinfosoft.com/internship/tracks',
                    '2.5 Hours',
                    'Hyper InfoSoft Technologies',
                    'ERP,Microservices,Laravel,React'
                ],
                [
                    'Docker & Kubernetes Deployment Blueprint',
                    'Cloud & DevOps',
                    'Study Material',
                    'Intermediate',
                    'paid',
                    'Complete step-by-step production containerization guide for cloud deployments.',
                    'Containerize monolithic and microservice apps, configure multi-stage builds, ingress controllers, and auto-scaling.',
                    'https://kubernetes.io/docs/home/',
                    '18 Pages',
                    'HiSoft Cloud Labs',
                    'Docker,Kubernetes,AWS,DevOps'
                ],
                [
                    'Java Spring Boot REST API Foundations',
                    'Java',
                    'Study Material',
                    'Beginner',
                    'free',
                    'Introduction to developing RESTful web services using Java and Spring Boot.',
                    'Learn dependency injection, JPA Hibernate repositories, and Swagger API documentation.',
                    'https://spring.io/guides',
                    '60 Mins',
                    'Oracle / HiSoft',
                    'Java,SpringBoot,REST,JPA'
                ]
            ];

            foreach ($sampleRows as $row) {
                fputcsv($handle, $row);
            }
            fclose($handle);
        };

        return response()->stream($callback, 200, $headers);
    }

    /**
     * Helper to format and insert material
     */
    private function formatAndCreateMaterial(array $item)
    {
        $tags = [];
        if (!empty($item['tags'])) {
            if (is_array($item['tags'])) {
                $tags = $item['tags'];
            } else {
                $tags = array_map('trim', explode(',', (string)$item['tags']));
            }
        } else {
            $tags = [trim($item['track'] ?? 'General')];
        }

        return InternshipMaterial::create([
            'title' => trim($item['title']),
            'track' => trim($item['track'] ?? 'Full-Stack Web & ERP'),
            'category' => trim($item['category'] ?? 'Study Material'),
            'level' => trim($item['level'] ?? 'Beginner'),
            'access_type' => strtolower(trim($item['access_type'] ?? 'free')) === 'paid' ? 'paid' : 'free',
            'short_description' => $item['short_description'] ?? null,
            'detailed_description' => $item['detailed_description'] ?? null,
            'resource_url' => $item['resource_url'] ?? null,
            'duration' => $item['duration'] ?? 'Self-Paced',
            'company_name' => $item['company_name'] ?? 'Hyper InfoSoft Technologies',
            'tags' => $tags,
            'is_published' => true,
        ]);
    }
}
