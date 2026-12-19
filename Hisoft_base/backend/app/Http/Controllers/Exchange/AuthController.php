<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\PrivacySetting;
use App\Models\Exchange\User;
use App\Models\Exchange\UserPreference;
use App\Models\Exchange\UserProfile;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|string|email|max:150|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'phone' => 'nullable|string|max:20',
            'role' => 'nullable|string|in:user,property_owner',
            'gender' => 'nullable|string|in:male,female,non_binary,prefer_not_to_say,self_described',
            'gender_self_described' => 'nullable|string|max:100',
            'city' => 'nullable|string|max:100',
            'occupation' => 'nullable|string|max:100',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'phone' => $validated['phone'] ?? null,
            'role' => $validated['role'] ?? 'user',
            'status' => 'active',
            'email_verified_at' => now(),
        ]);

        UserProfile::create([
            'user_id' => $user->id,
            'gender' => $validated['gender'] ?? 'prefer_not_to_say',
            'gender_self_described' => $validated['gender_self_described'] ?? null,
            'city' => $validated['city'] ?? null,
            'occupation' => $validated['occupation'] ?? null,
        ]);

        UserPreference::create([
            'user_id' => $user->id,
            'roommate_gender_preference' => 'no_preference',
            'notifications_email' => true,
            'notifications_push' => true,
        ]);

        PrivacySetting::create([
            'user_id' => $user->id,
            'show_phone_to_matches' => false,
            'show_email_publicly' => false,
            'show_gender_publicly' => false,
            'allow_direct_messages' => true,
        ]);

        $defaultRole = \App\Models\Exchange\Role::where('slug', 'user')->first();
        if ($defaultRole) {
            $user->roles()->syncWithoutDetaching([$defaultRole->id]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        AuditService::log('USER_REGISTERED', 'User', $user->id, ['email' => $user->email], $user->id);

        return response()->json([
            'message' => 'Registration successful',
            'user' => $user->load('profile', 'preferences', 'privacy'),
            'permissions' => $user->permissionSlugs(),
            'token' => $token,
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials do not match our records.'],
            ]);
        }

        if ($user->status === 'suspended') {
            return response()->json([
                'message' => 'Your account is suspended. Please contact platform support.',
            ], 403);
        }

        $user->tokens()->delete();
        $token = $user->createToken('auth_token')->plainTextToken;

        AuditService::log('USER_LOGIN', 'User', $user->id, null, $user->id);

        return response()->json([
            'message' => 'Login successful',
            'user' => $user->load('profile', 'preferences', 'privacy'),
            'permissions' => $user->permissionSlugs(),
            'token' => $token,
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        if ($request->user()) {
            $request->user()->currentAccessToken()->delete();
            AuditService::log('USER_LOGOUT', 'User', $request->user()->id, null, $request->user()->id);
        }

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function profile(Request $request): JsonResponse
    {
        $authUser = $request->user();
        if (!($authUser instanceof User)) {
            $authUser = User::findOrFail($authUser->id);
        }

        $user = $authUser->load([
            'profile',
            'preferences',
            'privacy',
            'roommateProfile',
            'verifications' => fn($q) => $q->latest()->limit(1),
        ]);

        return response()->json([
            'user' => $user,
            'permissions' => $user->permissionSlugs(),
        ]);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:100',
            'phone' => 'nullable|string|max:20',
            'bio' => 'nullable|string|max:1000',
            'gender' => 'nullable|string|in:male,female,non_binary,prefer_not_to_say,self_described',
            'gender_self_described' => 'nullable|string|max:100',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'occupation' => 'nullable|string|max:100',
            'organization_name' => 'nullable|string|max:150',
            'show_phone_to_matches' => 'nullable|boolean',
            'show_email_publicly' => 'nullable|boolean',
            'show_gender_publicly' => 'nullable|boolean',
            'allow_direct_messages' => 'nullable|boolean',
        ]);

        if (isset($validated['name'])) {
            $user->update(['name' => $validated['name']]);
        }
        if (array_key_exists('phone', $validated)) {
            $user->update(['phone' => $validated['phone']]);
        }

        $user->profile()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'bio' => $validated['bio'] ?? $user->profile?->bio,
                'gender' => $validated['gender'] ?? ($user->profile?->gender ?? 'prefer_not_to_say'),
                'gender_self_described' => $validated['gender_self_described'] ?? $user->profile?->gender_self_described,
                'city' => $validated['city'] ?? $user->profile?->city,
                'state' => $validated['state'] ?? $user->profile?->state,
                'occupation' => $validated['occupation'] ?? $user->profile?->occupation,
                'organization_name' => $validated['organization_name'] ?? $user->profile?->organization_name,
            ]
        );

        if (
            isset($validated['show_phone_to_matches']) ||
            isset($validated['show_email_publicly']) ||
            isset($validated['show_gender_publicly']) ||
            isset($validated['allow_direct_messages'])
        ) {
            $user->privacy()->updateOrCreate(
                ['user_id' => $user->id],
                array_filter([
                    'show_phone_to_matches' => $validated['show_phone_to_matches'] ?? null,
                    'show_email_publicly' => $validated['show_email_publicly'] ?? null,
                    'show_gender_publicly' => $validated['show_gender_publicly'] ?? null,
                    'allow_direct_messages' => $validated['allow_direct_messages'] ?? null,
                ], fn($val) => !is_null($val))
            );
        }

        AuditService::log('PROFILE_UPDATED', 'User', $user->id);

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user->fresh()->load('profile', 'preferences', 'privacy'),
        ]);
    }

    public function changePassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed',
        ]);

        $user = $request->user();

        if (! Hash::check($validated['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['The provided current password does not match.'],
            ]);
        }

        $user->update([
            'password' => Hash::make($validated['new_password']),
        ]);

        AuditService::log('PASSWORD_CHANGED', 'User', $user->id);

        return response()->json(['message' => 'Password changed successfully']);
    }

    public function deactivateAccount(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->update(['status' => 'deactivated']);
        $user->tokens()->delete();

        AuditService::log('ACCOUNT_DEACTIVATED', 'User', $user->id);

        return response()->json(['message' => 'Account successfully deactivated']);
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $request->validate(['email' => 'required|email']);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'If this email is registered, password reset instructions have been generated.',
            ]);
        }

        $token = \Illuminate\Support\Str::random(64);

        \Illuminate\Support\Facades\DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $user->email],
            [
                'token' => \Illuminate\Support\Facades\Hash::make($token),
                'created_at' => now(),
            ]
        );

        AuditService::log('PASSWORD_RESET_REQUESTED', 'User', $user->id);

        $resetUrl = url("/reset-password?token={$token}&email=" . urlencode($user->email));

        try {
            \Illuminate\Support\Facades\Mail::raw(
                "Hello {$user->name},\n\nYou recently requested to reset your password for Unified Sharing Marketplace.\n\nUse the link below to reset your password:\n{$resetUrl}\n\nIf you did not request a password reset, please ignore this email or contact support.\n\nRegards,\nUnified Sharing Marketplace Team",
                function ($message) use ($user) {
                    $message->to($user->email)
                            ->subject('Password Reset Request - Unified Sharing Marketplace');
                }
            );
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('SMTP reset email dispatch failed: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'If this email is registered, password reset instructions have been generated.',
            'reset_token' => $token,
            'reset_link' => $resetUrl,
        ]);
    }

    public function resetPassword(Request $request): JsonResponse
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
            return response()->json([
                'message' => 'Invalid or expired password reset token.',
            ], 422);
        }

        $user = User::where('email', $request->email)->firstOrFail();
        $user->update([
            'password' => Hash::make($request->password),
        ]);

        \Illuminate\Support\Facades\DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        AuditService::log('PASSWORD_RESET_COMPLETED', 'User', $user->id);

        return response()->json([
            'message' => 'Password reset successfully. You can now login with your new password.',
        ]);
    }

    public function verifyEmail(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->update(['email_verified_at' => now()]);
        AuditService::log('EMAIL_VERIFIED', 'User', $user->id);

        return response()->json([
            'message' => 'Email verified successfully.',
            'user' => $user->fresh(),
        ]);
    }

    public function toggleMfa(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->preferences()->updateOrCreate(
            ['user_id' => $user->id],
            ['mfa_enabled' => !($user->preferences?->mfa_enabled ?? false)]
        );

        $status = $user->fresh('preferences')->preferences?->mfa_enabled ? 'enabled' : 'disabled';
        AuditService::log('MFA_STATUS_TOGGLED', 'User', $user->id, ['status' => $status]);

        return response()->json([
            'message' => "Multi-Factor Authentication has been {$status}.",
            'mfa_enabled' => $user->fresh('preferences')->preferences?->mfa_enabled ?? false,
        ]);
    }
}
