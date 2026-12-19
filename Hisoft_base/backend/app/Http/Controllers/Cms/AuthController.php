<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Facades\Mail;
use App\Mail\GeneralOtpMail;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Illuminate\Support\Facades\Http;

class AuthController extends Controller
{
    public function ssoLogin(Request $request)
    {
        $request->validate([
            'his_token' => 'required|string',
        ]);

        $response = Http::withToken($request->his_token)
            ->withHeaders(['Accept' => 'application/json'])
            ->get('http://127.0.0.1:8000/api/sso-verify');
        
        if ($response->successful()) {
            $hisUser = $response->json();
            $email = $hisUser['email'];
            
            $user = User::where('email', $email)->first();
            if (!$user) {
                // Auto create user if not exists
                $user = User::create([
                    'name' => $hisUser['name'] ?? 'SSO User',
                    'email' => $email,
                    'password' => Hash::make(Str::random(16)),
                    'role' => 'admin',
                    'email_verified_at' => now(),
                ]);
            }
            
            $token = $user->createToken('cms-token')->plainTextToken;
            return response()->json([
                'access_token' => $token,
                'user' => $user,
                'message' => 'SSO Login successful'
            ]);
        }
        
        return response()->json(['message' => 'SSO Failed: Invalid HIS token'], 401);
    }
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|unique:users',
            'password' => 'required|string|min:4',
        ]);

        $otp = (string) random_int(100000, 999999);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::needsRehash($request->password) ? Hash::make($request->password) : $request->password, // Handle hash
            'role' => 'guest',
            'otp' => Hash::make($otp),
            'otp_expires_at' => Carbon::now()->addMinutes(10),
        ]);
        
        $user->email_verified_at = null;
        $user->save();

        Mail::to($user->email)->send(new GeneralOtpMail($otp, 'Account Registration', 'Verify Your Email'));

        return response()->json([
            'message' => 'Registration initiated. OTP sent to email.',
            'require_otp' => true,
        ]);
    }

    public function verifyRegisterOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'otp' => 'required|string|size:6'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user->otp || !$user->otp_expires_at || Carbon::now()->isAfter($user->otp_expires_at)) {
            return response()->json(['message' => 'OTP is expired or invalid.'], 400);
        }

        if (!Hash::check($request->otp, $user->otp)) {
            return response()->json(['message' => 'Incorrect OTP.'], 400);
        }

        $user->otp = null;
        $user->otp_expires_at = null;
        $user->email_verified_at = now();
        $user->save();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();
        $ip = $request->ip();
        $userAgent = $request->userAgent();
        $device = str_contains(strtolower($userAgent), 'mobile') ? 'Mobile' : 'Desktop';
        $browser = 'Browser';
        if (str_contains(strtolower($userAgent), 'chrome')) $browser = 'Chrome';
        elseif (str_contains(strtolower($userAgent), 'firefox')) $browser = 'Firefox';
        elseif (str_contains(strtolower($userAgent), 'safari')) $browser = 'Safari';

        if (! $user || ! Hash::check($request->password, $user->password)) {
            try {
                if (\Illuminate\Support\Facades\Schema::hasTable('login_logs')) {
                    \Illuminate\Support\Facades\DB::table('login_logs')->insert([
                        'user_id' => $user ? $user->id : null,
                        'email' => $request->email,
                        'ip_address' => $ip,
                        'device' => $device,
                        'browser' => $browser,
                        'status' => 'failed',
                        'logged_at' => now(),
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            } catch (\Throwable $e) {}

            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        try {
            if (\Illuminate\Support\Facades\Schema::hasTable('login_logs')) {
                \Illuminate\Support\Facades\DB::table('login_logs')->insert([
                    'user_id' => $user->id,
                    'email' => $user->email,
                    'ip_address' => $ip,
                    'device' => $device,
                    'browser' => $browser,
                    'status' => 'success',
                    'logged_at' => now(),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        } catch (\Throwable $e) {}

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();
        if ($user) {
            $ip = $request->ip();
            $userAgent = $request->userAgent();
            $device = str_contains(strtolower($userAgent), 'mobile') ? 'Mobile' : 'Desktop';
            $browser = 'Browser';
            if (str_contains(strtolower($userAgent), 'chrome')) $browser = 'Chrome';
            elseif (str_contains(strtolower($userAgent), 'firefox')) $browser = 'Firefox';
            elseif (str_contains(strtolower($userAgent), 'safari')) $browser = 'Safari';

            try {
                if (\Illuminate\Support\Facades\Schema::hasTable('login_logs')) {
                    \Illuminate\Support\Facades\DB::table('login_logs')->insert([
                        'user_id' => $user->id,
                        'email' => $user->email,
                        'ip_address' => $ip,
                        'device' => $device,
                        'browser' => $browser,
                        'status' => 'logout',
                        'logged_at' => now(),
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            } catch (\Throwable $e) {}
        }

        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out successfully']);
    }

    // ── OTP Login Methods ───────────────────────────────────────────────────

    public function sendOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email'
        ]);

        $user = User::where('email', $request->email)->first();
        
        $otp = (string) random_int(100000, 999999);
        $user->otp = Hash::make($otp);
        $user->otp_expires_at = Carbon::now()->addMinutes(10);
        $user->save();

        Mail::to($user->email)->send(new GeneralOtpMail($otp, 'Account Login', 'Your Login OTP Code'));

        return response()->json(['message' => 'OTP sent successfully to your email.']);
    }

    public function verifyOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'otp' => 'required|string|size:6'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user->otp || !$user->otp_expires_at || Carbon::now()->isAfter($user->otp_expires_at)) {
            return response()->json(['message' => 'OTP is expired or invalid.'], 400);
        }

        if (!Hash::check($request->otp, $user->otp)) {
            return response()->json(['message' => 'Incorrect OTP.'], 400);
        }

        // Clear OTP after successful login
        $user->otp = null;
        $user->otp_expires_at = null;
        $user->save();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    // ── Forgot Password Methods ─────────────────────────────────────────────

    public function forgotPasswordOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email'
        ]);

        $user = User::where('email', $request->email)->first();
        
        $otp = (string) random_int(100000, 999999);
        $user->otp = Hash::make($otp);
        $user->otp_expires_at = Carbon::now()->addMinutes(10);
        $user->save();

        Mail::to($user->email)->send(new GeneralOtpMail($otp, 'Password Reset', 'Reset Your Password'));

        return response()->json(['message' => 'OTP sent successfully to your email.']);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'otp' => 'required|string|size:6',
            'password' => 'required|string|min:4'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user->otp || !$user->otp_expires_at || Carbon::now()->isAfter($user->otp_expires_at)) {
            return response()->json(['message' => 'OTP is expired or invalid.'], 400);
        }

        if (!Hash::check($request->otp, $user->otp)) {
            return response()->json(['message' => 'Incorrect OTP.'], 400);
        }

        // Clear OTP and update password
        $user->otp = null;
        $user->otp_expires_at = null;
        $user->password = Hash::make($request->password);
        $user->save();

        return response()->json(['message' => 'Password reset successfully. You can now login.']);
    }
}
