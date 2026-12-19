<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\HisUser as User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register a new user and issue a Sanctum token.
     */
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $organizationId = null;
        if ($request->filled('company_name')) {
            $org = \App\Models\Organization::create([
                'org_name' => $request->company_name,
                'portal_name' => \Illuminate\Support\Str::slug($request->company_name) . '-' . time(),
                'contact_number' => 'N/A'
            ]);
            $organizationId = $org->id;
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'verification_otp' => str_pad(random_int(100000, 999999), 6, '0', STR_PAD_LEFT),
            'verification_otp_expires_at' => now()->addMinutes(10),
            'organization_id' => $organizationId,
        ]);

        $user->assignRole('member');

        if ($request->filled('project')) {
            $project = \App\Models\Project::where('name', $request->project)->first();
            if ($project) {
                \Illuminate\Support\Facades\DB::table('project_user')->insert([
                    'project_id' => $project->id,
                    'user_id' => $user->id,
                    'role' => 'member', // Default role for SaaS signups
                    'created_at' => now(),
                    'updated_at' => now()
                ]);
            }
        }

        try {
            \Illuminate\Support\Facades\Mail::to($user->email)->send(new \App\Mail\OtpVerificationMail($user->verification_otp));
        } catch (\Throwable $e) {
            \Log::error('SMTP Mail send failed during registration: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'User registered successfully. Please verify your email.',
            'status' => 'verification_required',
            'email' => $user->email,
            'debug_otp' => config('app.debug') ? $user->verification_otp : null
        ], 201);
    }

    /**
     * Authenticate user and issue a Sanctum token.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
            'project' => 'nullable|string'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        // Verify project access if a specific project is requested
        if ($request->filled('project') && $request->project !== 'HIS') {
            $projectName = $request->project;
            $projectRecord = \App\Models\Project::where('name', $projectName)->first();
            
            if ($projectRecord) {
                // Check if user is linked to this project in project_user table
                // Or if user is a Super Admin (we assume id 1 or role Admin has access to all)
                $hasAccess = \Illuminate\Support\Facades\DB::table('project_user')
                    ->where('project_id', $projectRecord->id)
                    ->where('user_id', $user->id)
                    ->exists();

                $isAdmin = $user->hasRole('Admin') || $user->hasRole('admin') || $user->id === 1;

                if (!$hasAccess && !$isAdmin) {
                    return response()->json([
                        'message' => "You do not have permission to access the {$request->project} portal.",
                        'status' => 'access_denied'
                    ], 403);
                }
            }
        }

        if (is_null($user->email_verified_at)) {
            if (!$user->verification_otp || now()->greaterThan($user->verification_otp_expires_at)) {
                $user->verification_otp = str_pad(random_int(100000, 999999), 6, '0', STR_PAD_LEFT);
                $user->verification_otp_expires_at = now()->addMinutes(10);
                $user->save();
                try {
                    \Illuminate\Support\Facades\Mail::to($user->email)->send(new \App\Mail\OtpVerificationMail($user->verification_otp));
                } catch (\Throwable $e) {
                    \Log::error('SMTP Mail send failed during login OTP: ' . $e->getMessage());
                }
            }
            return response()->json([
                'message' => 'Email not verified. OTP sent.',
                'status' => 'verification_required',
                'email' => $user->email,
                'debug_otp' => config('app.debug') ? $user->verification_otp : null
            ], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;
        $user->load('roles');

        return response()->json([
            'message' => 'Login successful',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    /**
     * Get the authenticated user.
     */
    public function user(Request $request)
    {
        return response()->json($request->user()->load('roles'));
    }

    /**
     * Log the user out (Invalidate the token).
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    /**
     * Send a password reset link to the given email.
     */
    public function forgotPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email'
        ]);

        $token = \Illuminate\Support\Str::random(60);

        \Illuminate\Support\Facades\DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $request->email],
            [
                'email' => $request->email,
                'token' => \Illuminate\Support\Facades\Hash::make($token),
                'created_at' => now()
            ]
        );

        $resetLink = rtrim(config('app.frontend_url', 'http://localhost:5173'), '/') . "/reset-password?token=" . $token . "&email=" . urlencode($request->email);

        try {
            \Illuminate\Support\Facades\Mail::raw("Hello,\n\nYou requested a password reset. Click the link below to reset your password:\n\n" . $resetLink . "\n\nIf you did not request this, please ignore this email.", function ($message) use ($request) {
                $message->to($request->email)
                        ->subject('Reset Your Password');
            });
        } catch (\Throwable $e) {
            \Log::error('SMTP Mail send failed during password reset: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Password reset link sent to your email.'
        ]);
    }

    /**
     * Reset password using the given token and email.
     */
    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'token' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $record = \Illuminate\Support\Facades\DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->first();

        if (!$record || !\Illuminate\Support\Facades\Hash::check($request->token, $record->token)) {
            return response()->json(['message' => 'Invalid or expired password reset token.'], 400);
        }

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return response()->json(['message' => 'User not found.'], 404);
        }

        $user->password = Hash::make($request->password);
        $user->save();

        \Illuminate\Support\Facades\DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        return response()->json([
            'message' => 'Password reset successfully. You can now login.'
        ]);
    }

    /**
     * Verify the OTP sent to user email.
     */
    public function verifyOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'otp' => 'required|string|size:6'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($user->verification_otp !== $request->otp) {
            return response()->json(['message' => 'Invalid OTP'], 400);
        }

        if (now()->greaterThan($user->verification_otp_expires_at)) {
            return response()->json(['message' => 'OTP has expired'], 400);
        }

        $user->email_verified_at = now();
        $user->verification_otp = null;
        $user->verification_otp_expires_at = null;
        $user->save();

        $token = $user->createToken('auth_token')->plainTextToken;
        $user->load('roles');

        return response()->json([
            'message' => 'Email verified successfully',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    /**
     * Resend OTP for verification.
     */
    public function resendOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($user->email_verified_at) {
            return response()->json(['message' => 'Email is already verified'], 400);
        }

        $user->verification_otp = str_pad(random_int(100000, 999999), 6, '0', STR_PAD_LEFT);
        $user->verification_otp_expires_at = now()->addMinutes(10);
        $user->save();

        try {
            \Illuminate\Support\Facades\Mail::to($user->email)->send(new \App\Mail\OtpVerificationMail($user->verification_otp));
        } catch (\Throwable $e) {
            \Log::error('SMTP Mail send failed during OTP resend: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'OTP resent successfully',
            'status' => 'verification_required',
            'debug_otp' => config('app.debug') ? $user->verification_otp : null
        ]);
    }

    /**
     * Update User Profile (Name, Password)
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'name' => 'required|string|max:255',
            'current_password' => 'required_with:new_password',
            'new_password' => 'nullable|string|min:8|confirmed',
        ]);

        $user->name = $request->name;

        if ($request->filled('new_password')) {
            if (!Hash::check($request->current_password, $user->password)) {
                return response()->json(['message' => 'Current password does not match'], 400);
            }
            $user->password = Hash::make($request->new_password);
        }

        $user->save();

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user->load('roles')
        ]);
    }
}

