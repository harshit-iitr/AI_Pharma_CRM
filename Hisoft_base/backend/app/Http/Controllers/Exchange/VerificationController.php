<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\UserVerification;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class VerificationController extends Controller
{
    /**
     * Get the logged-in user's verification record
     */
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();
        $verification = UserVerification::where('user_id', $user->id)->latest()->first();

        return response()->json([
            'is_verified' => $user->role === 'verified_user' || ($verification && $verification->status === 'verified'),
            'verification' => $verification ? [
                'id' => $verification->id,
                'id_type' => $verification->id_type,
                'document_masked_number' => $verification->document_masked_number,
                'document_url' => $verification->document_path ? asset('storage/' . $verification->document_path) : null,
                'status' => $verification->status,
                'admin_notes' => $verification->admin_notes,
                'submitted_at' => $verification->created_at?->toIso8601String(),
                'verified_at' => $verification->verified_at?->toIso8601String(),
            ] : null,
        ]);
    }

    /**
     * Submit an identification document for verification (Real multipart upload)
     */
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'id_type' => 'required|string|in:aadhaar,driving_license,passport,student_id,employment_badge',
            'document_masked_number' => 'required|string|min:4|max:50',
            'document' => 'required|file|mimes:pdf,jpg,jpeg,png|max:5120', // max 5MB
        ]);

        $path = $request->file('document')->store('verifications', 'public');

        $verification = UserVerification::updateOrCreate(
            ['user_id' => $user->id],
            [
                'id_type' => $validated['id_type'],
                'document_masked_number' => $validated['document_masked_number'],
                'document_path' => $path,
                'status' => 'pending',
                'admin_notes' => null,
                'verified_at' => null,
            ]
        );

        AuditService::log('VERIFICATION_SUBMITTED', 'UserVerification', $verification->id, [
            'id_type' => $validated['id_type'],
            'document_path' => $path,
        ]);

        return response()->json([
            'message' => 'Identification document submitted successfully for moderation review.',
            'verification' => [
                'id' => $verification->id,
                'id_type' => $verification->id_type,
                'document_masked_number' => $verification->document_masked_number,
                'document_url' => asset('storage/' . $path),
                'status' => $verification->status,
                'submitted_at' => $verification->created_at?->toIso8601String(),
            ],
        ], 201);
    }
}
