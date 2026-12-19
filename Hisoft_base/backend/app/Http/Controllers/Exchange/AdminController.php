<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\AuditLog;
use App\Models\Exchange\Category;
use App\Models\Exchange\Enquiry;
use App\Models\Exchange\ExchangeOffer;
use App\Models\Exchange\Listing;
use App\Models\Exchange\Permission;
use App\Models\Exchange\Report;
use App\Models\Exchange\Role;
use App\Models\Exchange\SystemSetting;
use App\Models\Exchange\User;
use App\Models\Exchange\UserVerification;
use App\Services\Exchange\AuditService;
use App\Services\Exchange\MatchingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    private function checkPermission(Request $request, string $permission): void
    {
        $user = $request->user();
        if (!$user || !$user->hasPermission($permission)) {
            abort(403, "Unauthorized access: missing '{$permission}' permission.");
        }
    }

    public function dashboard(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.dashboard.view');

        $stats = [
            'total_users' => User::count(),
            'total_listings' => Listing::count(),
            'active_listings' => Listing::where('status', 'active')->count(),
            'total_train_offers' => ExchangeOffer::count(),
            'total_enquiries' => Enquiry::count(),
            'pending_verifications' => UserVerification::where('status', 'pending')->count(),
            'pending_reports' => Report::where('status', 'pending')->count(),
        ];

        $categories = Category::withCount('listings')->get();

        $recentUsers = User::latest()->limit(5)->get();
        $recentReports = Report::with(['reporter.profile', 'listing'])->latest()->limit(5)->get();
        $recentAuditLogs = AuditLog::with('user')->latest()->limit(10)->get();

        return response()->json([
            'stats' => $stats,
            'categories' => $categories,
            'recent_users' => $recentUsers,
            'recent_reports' => $recentReports,
            'recent_logs' => $recentAuditLogs,
        ]);
    }

    public function users(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.users.manage');

        $query = User::query()->with('profile', 'verifications');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(fn($q) => $q->where('name', 'like', "%{$s}%")->orWhere('email', 'like', "%{$s}%"));
        }

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $users = $query->orderBy('id', 'desc')->paginate(15);

        return response()->json($users);
    }

    public function updateUserStatus(Request $request, int $id): JsonResponse
    {
        $this->checkPermission($request, 'admin.users.manage');

        $user = User::findOrFail($id);
        $validated = $request->validate([
            'status' => 'sometimes|required|string|in:active,suspended,deactivated',
            'role' => 'nullable|string|in:guest,user,verified_user,property_owner,moderator,support_agent,admin,super_admin',
        ]);

        $user->update($validated);

        if (!empty($validated['role'])) {
            $roleModel = Role::where('slug', $validated['role'])->first();
            if ($roleModel) {
                $user->roles()->sync([$roleModel->id]);
            }
        }

        AuditService::log('ADMIN_USER_UPDATED', 'User', $user->id, $validated);

        return response()->json([
            'message' => 'User updated successfully',
            'user' => $user->fresh(),
        ]);
    }

    public function listings(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.listings.moderate');

        $query = Listing::query()->with(['category', 'user.profile']);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('category')) {
            $query->whereHas('category', fn($q) => $q->where('slug', $request->category));
        }

        $listings = $query->orderBy('id', 'desc')->paginate(15);

        return response()->json($listings);
    }

    public function moderateListing(Request $request, int $id): JsonResponse
    {
        $this->checkPermission($request, 'admin.listings.moderate');

        $listing = Listing::findOrFail($id);
        $validated = $request->validate([
            'status' => 'required|string|in:active,paused,closed,rejected',
            'reason' => 'nullable|string|max:255',
        ]);

        $listing->update(['status' => $validated['status']]);

        AuditService::log('ADMIN_LISTING_MODERATED', 'Listing', $listing->id, $validated);

        return response()->json([
            'message' => 'Listing moderation updated',
            'listing' => $listing->fresh(),
        ]);
    }

    public function reports(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.reports.handle');

        $reports = Report::with(['reporter.profile', 'reportedUser.profile', 'listing', 'exchangeOffer'])
            ->orderBy('id', 'desc')
            ->paginate(15);

        return response()->json($reports);
    }

    public function resolveReport(Request $request, int $id): JsonResponse
    {
        $this->checkPermission($request, 'admin.reports.handle');

        $report = Report::findOrFail($id);
        $validated = $request->validate([
            'status' => 'required|string|in:investigated,action_taken,dismissed',
            'resolution_notes' => 'required|string|max:1000',
        ]);

        $report->update($validated);

        AuditService::log('ADMIN_REPORT_RESOLVED', 'Report', $report->id, $validated);

        return response()->json([
            'message' => 'Report resolution saved',
            'report' => $report->fresh(),
        ]);
    }

    public function verifications(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.verifications.manage');

        $verifications = UserVerification::with('user.profile')
            ->orderBy('id', 'desc')
            ->paginate(15);

        return response()->json($verifications);
    }

    public function updateVerification(Request $request, int $id): JsonResponse
    {
        $this->checkPermission($request, 'admin.verifications.manage');

        $verification = UserVerification::findOrFail($id);
        $validated = $request->validate([
            'status' => 'required|string|in:verified,rejected',
            'admin_notes' => 'nullable|string|max:500',
        ]);

        $verification->update([
            'status' => $validated['status'],
            'admin_notes' => $validated['admin_notes'] ?? null,
            'reviewed_by' => $request->user()->id,
            'verified_at' => $validated['status'] === 'verified' ? now() : null,
        ]);

        if ($validated['status'] === 'verified') {
            $verification->user->update(['role' => 'verified_user']);
        }

        AuditService::log('ADMIN_VERIFICATION_PROCESSED', 'UserVerification', $verification->id, $validated);

        return response()->json([
            'message' => 'Verification status updated',
            'verification' => $verification->fresh('user'),
        ]);
    }

    public function auditLogs(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.audit.view');

        $logs = AuditLog::with('user')
            ->orderBy('id', 'desc')
            ->paginate(25);

        return response()->json($logs);
    }

    public function settings(): JsonResponse
    {
        $settings = SystemSetting::all();
        return response()->json(['settings' => $settings]);
    }

    public function updateSettings(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.settings.manage');

        $validated = $request->validate([
            'settings' => 'required|array',
            'settings.*.key' => 'required|string',
            'settings.*.value' => 'nullable|string',
        ]);

        foreach ($validated['settings'] as $item) {
            SystemSetting::updateOrCreate(
                ['key' => $item['key']],
                ['value' => $item['value']]
            );
        }

        AuditService::log('ADMIN_SETTINGS_UPDATED', 'SystemSetting');

        return response()->json(['message' => 'System settings updated successfully']);
    }

    public function trainOffers(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.listings.moderate');

        $query = ExchangeOffer::query()
            ->with(['user.profile', 'requests.requester.profile', 'mutualAgreements.consents'])
            ->withCount('requests');

        if ($request->filled('train_number')) {
            $query->where('train_number', 'like', '%' . $request->train_number . '%');
        }

        if ($request->filled('journey_date')) {
            $query->where('journey_date', $request->journey_date);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('current_berth')) {
            $query->where('current_berth', $request->current_berth);
        }

        if ($request->filled('desired_berth')) {
            $query->where('desired_berth', $request->desired_berth);
        }

        $offers = $query->orderBy('id', 'desc')->paginate(15);

        return response()->json($offers);
    }

    public function trainOfferMatches(int $id, MatchingService $matcher, Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.listings.moderate');

        $offer = ExchangeOffer::with([
            'user.profile',
            'requests.requester.profile',
            'mutualAgreements.consents',
        ])
        ->withCount('requests')
        ->findOrFail($id);

        $smartMatches = $matcher->findTrainMatches($offer);

        // Also fetch all other passengers on the same train regardless of match score so admin can see full coach/seat landscape
        $allTrainOffers = ExchangeOffer::where('train_number', $offer->train_number)
            ->where('id', '!=', $offer->id)
            ->with('user.profile')
            ->orderBy('coach')
            ->get();

        return response()->json([
            'offer' => $offer,
            'smart_matches' => $smartMatches,
            'all_train_passengers' => $allTrainOffers,
            'train_number' => $offer->train_number,
            'train_name' => $offer->train_name,
        ]);
    }

    public function moderateTrainOffer(Request $request, int $id): JsonResponse
    {
        $this->checkPermission($request, 'admin.listings.moderate');

        $offer = ExchangeOffer::findOrFail($id);
        $validated = $request->validate([
            'status' => 'required|string|in:active,paused,agreed,cancelled,rejected',
            'admin_notes' => 'nullable|string|max:500',
        ]);

        $offer->update(['status' => $validated['status']]);

        AuditService::log('ADMIN_TRAIN_OFFER_MODERATED', 'ExchangeOffer', $offer->id, $validated);

        return response()->json([
            'message' => 'Train seat exchange offer status updated successfully',
            'offer' => $offer->fresh('user.profile'),
        ]);
    }

    public function rolesAndPermissions(Request $request): JsonResponse
    {
        $this->checkPermission($request, 'admin.roles.manage');

        $roles = Role::with('permissions')->orderBy('id')->get()->map(function (Role $role) {
            $role->users_count = User::where('role', $role->slug)->count();
            return $role;
        });

        $permissions = Permission::orderBy('module')->orderBy('id')->get();

        return response()->json([
            'roles' => $roles,
            'permissions' => $permissions,
        ]);
    }

    public function updateRolePermissions(Request $request, int $id): JsonResponse
    {
        $this->checkPermission($request, 'admin.roles.manage');

        $role = Role::findOrFail($id);
        $validated = $request->validate([
            'permission_ids' => 'present|array',
            'permission_ids.*' => 'integer|exists:permissions,id',
        ]);

        $permIds = $validated['permission_ids'];
        if ($role->slug === 'super_admin') {
            $criticalId = Permission::where('slug', 'admin.roles.manage')->value('id');
            if ($criticalId && !in_array($criticalId, $permIds, true)) {
                $permIds[] = $criticalId;
            }
        }

        $role->permissions()->sync($permIds);

        AuditService::log('ADMIN_ROLE_PERMISSIONS_UPDATED', 'Role', $role->id, [
            'role' => $role->slug,
            'permission_count' => count($permIds),
        ]);

        return response()->json([
            'message' => "Permissions updated for {$role->name}",
            'role' => $role->load('permissions'),
        ]);
    }
}
