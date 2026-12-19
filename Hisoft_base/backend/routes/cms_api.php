<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Cms\CustomerController;
use App\Http\Controllers\Cms\OrderController;
use App\Http\Controllers\Cms\AuthController;
use App\Http\Controllers\Cms\GstController;
use App\Http\Controllers\Cms\CompanyController;
use App\Http\Controllers\Cms\SettingController;
use App\Http\Controllers\Cms\SupportController;
use App\Http\Controllers\Cms\UserController;
use App\Http\Controllers\Cms\CmsController;
use App\Http\Controllers\Cms\LeadController;
use App\Http\Controllers\Cms\FollowupController;
use App\Http\Controllers\Cms\TaskController;
use App\Http\Controllers\Cms\ProjectController;
use App\Http\Controllers\Cms\QuotationController;
use App\Http\Controllers\Cms\SupportTicketController;
use App\Http\Controllers\Cms\WarrantyAmcController;
use App\Http\Controllers\Cms\DepartmentController;
use App\Http\Controllers\Cms\NotificationController;
use App\Http\Controllers\Cms\ActivityLogController;
use App\Http\Controllers\Cms\CrmMetaController;
use App\Http\Controllers\Cms\ReportController;
use App\Http\Controllers\Cms\RoleRequestController;
use App\Http\Controllers\Cms\PharmaController;
use App\Http\Controllers\Cms\DcrController;
use App\Http\Controllers\Cms\TourPlanController;
use App\Http\Controllers\Cms\TargetController;
use App\Http\Controllers\Cms\PharmaDashboardController;
use App\Http\Controllers\Cms\PharmaAgentController;

// ── Settings (public read) ────────────────────────────────────────────────────
Route::get('/settings', [SettingController::class, 'index']);
Route::middleware('auth:sanctum')->post('/settings', [SettingController::class, 'update']);

// ── Auth Public (Rate Limited) ───────────────────────────────────────────────
Route::middleware('throttle:15,1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/verify-register-otp', [AuthController::class, 'verifyRegisterOtp']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/send-otp', [AuthController::class, 'sendOtp']);
    Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
    Route::post('/forgot-password-otp', [AuthController::class, 'forgotPasswordOtp']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
    Route::post('/sso-login', [AuthController::class, 'ssoLogin']);
});

Route::get('/external/roles', [\App\Http\Controllers\Cms\ExternalRoleController::class, 'getRoles']);
Route::post('/external/assign-role', [\App\Http\Controllers\Cms\ExternalRoleController::class, 'assignRole']);

// ── Public CMS (read-only) ────────────────────────────────────────────────────
Route::post('/web-to-lead', [LeadController::class, 'webToLead']);
Route::get('/banners', [CmsController::class, 'getBanners']);
Route::get('/faqs', [CmsController::class, 'getFaqs']);
Route::get('/testimonials', [CmsController::class, 'getTestimonials']);
Route::get('/blog-categories', [CmsController::class, 'getBlogCategories']);
Route::get('/blogs', [CmsController::class, 'getBlogs']);
Route::get('/gallery-albums', [CmsController::class, 'getGalleryAlbums']);
Route::get('/gallery-items', [CmsController::class, 'getGalleryItems']);

// ── Artisan migrate (Local Dev Only) ──────────────────────────────────────────
Route::get('/migrate', function () {
    if (!app()->environment('local')) {
        return response()->json(['message' => 'Forbidden in production environment'], 403);
    }
    try {
        \Illuminate\Support\Facades\Artisan::call('migrate', ['--force' => true]);
        return response()->json([
            'message' => 'Migration successful!',
            'output' => \Illuminate\Support\Facades\Artisan::output()
        ]);
    } catch (\Exception $e) {
        return response()->json(['message' => 'Migration failed!', 'error' => $e->getMessage()], 500);
    }
});

// ── Auth user (protected) ─────────────────────────────────────────────────────
Route::get('/user', fn(Request $request) => $request->user()->load('company'))->middleware('auth:sanctum');

// ── Quick admin create (Local Dev Only) ───────────────────────────────────────
Route::get('/create-user', function () {
    if (!app()->environment('local')) {
        return response()->json(['message' => 'Forbidden in production environment'], 403);
    }
    try {
        $email = 'admin_' . time() . '@gmail.com';
        $user = \App\Models\Cms\User::create([
            'name' => 'Admin Test',
            'email' => $email,
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
            'role' => 'admin',
        ]);
        return "User created! Login: " . $email . " / password";
    } catch (\Exception $e) {
        return "Error: " . $e->getMessage();
    }
});

// ╔══════════════════════════════════════════════════════════════════════════════╗
// ║  PROTECTED ROUTES — auth:sanctum required                                  ║
// ╚══════════════════════════════════════════════════════════════════════════════╝
Route::middleware('auth:sanctum')->group(function () {

    // ── Auth ──────────────────────────────────────────────────────────────────
    Route::post('/logout', [AuthController::class, 'logout']);

    // ── Role Requests ─────────────────────────────────────────────────────────
    Route::get('/role-requests', [RoleRequestController::class, 'index']);
    Route::post('/role-requests', [RoleRequestController::class, 'store']);
    Route::put('/role-requests/{id}', [RoleRequestController::class, 'approve']);

    // ── Core Resources ────────────────────────────────────────────────────────
    Route::apiResource('customers', CustomerController::class);
    Route::apiResource('companies', CompanyController::class);
    Route::apiResource('orders', OrderController::class);
    Route::apiResource('users', UserController::class);
    Route::apiResource('support-messages', SupportController::class);

    // ── CRM — Leads ───────────────────────────────────────────────────────────
    Route::apiResource('leads', LeadController::class);
    Route::post('/leads/{id}/convert', [LeadController::class, 'convert']);

    // ── CRM — Follow-ups ──────────────────────────────────────────────────────
    Route::apiResource('followups', FollowupController::class);
    Route::get('/followups-stats', [FollowupController::class, 'stats']);

    // ── CRM — Tasks ───────────────────────────────────────────────────────────
    Route::apiResource('tasks', TaskController::class);

    // ── CRM — Lead Meta (Sources, Categories, Customer Groups) ───────────────
    Route::get('/lead-sources', [CrmMetaController::class, 'leadSources']);
    Route::post('/lead-sources', [CrmMetaController::class, 'storeLeadSource']);
    Route::put('/lead-sources/{id}', [CrmMetaController::class, 'updateLeadSource']);
    Route::delete('/lead-sources/{id}', [CrmMetaController::class, 'destroyLeadSource']);
    Route::get('/lead-categories', [CrmMetaController::class, 'leadCategories']);
    Route::post('/lead-categories', [CrmMetaController::class, 'storeLeadCategory']);
    Route::delete('/lead-categories/{id}', [CrmMetaController::class, 'destroyLeadCategory']);
    Route::get('/customer-groups', [CrmMetaController::class, 'customerGroups']);
    Route::post('/customer-groups', [CrmMetaController::class, 'storeCustomerGroup']);
    Route::put('/customer-groups/{id}', [CrmMetaController::class, 'updateCustomerGroup']);
    Route::delete('/customer-groups/{id}', [CrmMetaController::class, 'destroyCustomerGroup']);

    // ── Customer Notes & Documents ────────────────────────────────────────────
    Route::get('/customers/{customerId}/notes', [CrmMetaController::class, 'customerNotes']);
    Route::post('/customers/{customerId}/notes', [CrmMetaController::class, 'storeCustomerNote']);
    Route::delete('/customers/{customerId}/notes/{noteId}', [CrmMetaController::class, 'destroyCustomerNote']);
    Route::get('/customers/{customerId}/documents', [CrmMetaController::class, 'customerDocuments']);
    Route::post('/customers/{customerId}/documents', [CrmMetaController::class, 'storeCustomerDocument']);
    Route::delete('/customers/{customerId}/documents/{docId}', [CrmMetaController::class, 'destroyCustomerDocument']);

    // ── Projects ──────────────────────────────────────────────────────────────
    Route::apiResource('projects', ProjectController::class);
    Route::get('/projects-stats', [ProjectController::class, 'stats']);
    Route::post('/projects/{id}/members', [ProjectController::class, 'addMember']);
    Route::delete('/projects/{id}/members/{userId}', [ProjectController::class, 'removeMember']);
    Route::post('/projects/{id}/milestones', [ProjectController::class, 'storeMilestone']);
    Route::put('/projects/{id}/milestones/{mid}', [ProjectController::class, 'updateMilestone']);
    Route::delete('/projects/{id}/milestones/{mid}', [ProjectController::class, 'destroyMilestone']);
    Route::post('/projects/{id}/documents', [ProjectController::class, 'storeDocument']);
    Route::delete('/projects/{id}/documents/{docId}', [ProjectController::class, 'destroyDocument']);
    Route::post('/projects/{id}/notes', [ProjectController::class, 'storeNote']);
    Route::delete('/projects/{id}/notes/{noteId}', [ProjectController::class, 'destroyNote']);

    // ── Quotations ────────────────────────────────────────────────────────────
    Route::apiResource('quotations', QuotationController::class);

    // ── Support Tickets ───────────────────────────────────────────────────────
    Route::apiResource('tickets', SupportTicketController::class);

    // ── Warranty & AMC ────────────────────────────────────────────────────────
    Route::get('/warranty', [WarrantyAmcController::class, 'warrantyIndex']);
    Route::post('/warranty', [WarrantyAmcController::class, 'warrantyStore']);
    Route::put('/warranty/{id}', [WarrantyAmcController::class, 'warrantyUpdate']);
    Route::delete('/warranty/{id}', [WarrantyAmcController::class, 'warrantyDestroy']);
    Route::get('/amc', [WarrantyAmcController::class, 'amcIndex']);
    Route::post('/amc', [WarrantyAmcController::class, 'amcStore']);
    Route::put('/amc/{id}', [WarrantyAmcController::class, 'amcUpdate']);
    Route::delete('/amc/{id}', [WarrantyAmcController::class, 'amcDestroy']);

    // ── Departments & Designations ────────────────────────────────────────────
    Route::get('/departments', [DepartmentController::class, 'departments']);
    Route::post('/departments', [DepartmentController::class, 'storeDepartment']);
    Route::put('/departments/{id}', [DepartmentController::class, 'updateDepartment']);
    Route::delete('/departments/{id}', [DepartmentController::class, 'destroyDepartment']);
    Route::get('/designations', [DepartmentController::class, 'designations']);
    Route::post('/designations', [DepartmentController::class, 'storeDesignation']);
    Route::put('/designations/{id}', [DepartmentController::class, 'updateDesignation']);
    Route::delete('/designations/{id}', [DepartmentController::class, 'destroyDesignation']);

    // ── Notifications ─────────────────────────────────────────────────────────
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::put('/notifications/{id}/read', [NotificationController::class, 'markRead']);
    Route::put('/notifications/mark-all-read', [NotificationController::class, 'markAllRead']);
    Route::delete('/notifications/{id}', [NotificationController::class, 'destroy']);

    // ── Reports ───────────────────────────────────────────────────────────────
    Route::get('/reports/dashboard', [ReportController::class, 'dashboardSummary']);
    Route::get('/reports/customer-dashboard', [ReportController::class, 'customerDashboardSummary']);
    Route::get('/reports/user-dashboard', [ReportController::class, 'userDashboardSummary']);
    Route::get('/reports/leads', [ReportController::class, 'leadReport']);
    Route::get('/reports/customers', [ReportController::class, 'customerReport']);
    Route::get('/reports/followups', [ReportController::class, 'followupReport']);
    Route::get('/reports/projects', [ReportController::class, 'projectReport']);
    Route::get('/reports/sales', [ReportController::class, 'salesReport']);
    Route::get('/reports/user-performance', [ReportController::class, 'userPerformanceReport']);

    // ── Activity & Login Logs ─────────────────────────────────────────────────
    Route::get('/activity-logs', [ActivityLogController::class, 'activityLogs']);
    Route::get('/login-logs', [ActivityLogController::class, 'loginLogs']);

    // ── GST ───────────────────────────────────────────────────────────────────
    Route::get('/gst', [GstController::class, 'index']);
    Route::post('/gst', [GstController::class, 'storeOrUpdate']);
    Route::post('/feedback', [\App\Http\Controllers\Cms\FeedbackController::class, 'store']);

    // ── Payments ──────────────────────────────────────────────────────────────
    Route::post('/orders/{order}/payment/create', [\App\Http\Controllers\Cms\PaymentController::class, 'createRazorpayOrder']);
    Route::post('/payment/verify', [\App\Http\Controllers\Cms\PaymentController::class, 'verifyPayment']);
    Route::get('/orders/{order}/payments', [\App\Http\Controllers\Cms\PaymentController::class, 'getOrderPayments']);
    Route::get('/payments', [\App\Http\Controllers\Cms\PaymentController::class, 'getAllPayments']);

    // ── CMS Administration ────────────────────────────────────────────────────
    Route::post('/banners', [CmsController::class, 'storeBanner']);
    Route::post('/banners/{id}', [CmsController::class, 'updateBanner']);
    Route::delete('/banners/{id}', [CmsController::class, 'deleteBanner']);

    Route::post('/faqs', [CmsController::class, 'storeFaq']);
    Route::post('/faqs/{id}', [CmsController::class, 'updateFaq']);
    Route::delete('/faqs/{id}', [CmsController::class, 'deleteFaq']);

    Route::post('/testimonials', [CmsController::class, 'storeTestimonial']);
    Route::post('/testimonials/{id}', [CmsController::class, 'updateTestimonial']);
    Route::delete('/testimonials/{id}', [CmsController::class, 'deleteTestimonial']);

    Route::post('/blog-categories', [CmsController::class, 'storeBlogCategory']);
    Route::delete('/blog-categories/{id}', [CmsController::class, 'deleteBlogCategory']);

    Route::post('/blogs', [CmsController::class, 'storeBlog']);
    Route::post('/blogs/{id}', [CmsController::class, 'updateBlog']);
    Route::delete('/blogs/{id}', [CmsController::class, 'deleteBlog']);

    Route::post('/gallery-albums', [CmsController::class, 'storeGalleryAlbum']);
    Route::delete('/gallery-albums/{id}', [CmsController::class, 'deleteGalleryAlbum']);

    Route::post('/gallery-items', [CmsController::class, 'storeGalleryItem']);
    Route::delete('/gallery-items/{id}', [CmsController::class, 'deleteGalleryItem']);

    // ╔══════════════════════════════════════════════════════════════════════════════╗
    // ║  PHARMA CRM ROUTES                                                         ║
    // ╚══════════════════════════════════════════════════════════════════════════════╝

    // ── Territory Hierarchy ───────────────────────────────────────────────────────
    Route::get('/pharma/zones', [PharmaController::class, 'zones']);
    Route::post('/pharma/zones', [PharmaController::class, 'storeZone']);
    Route::put('/pharma/zones/{id}', [PharmaController::class, 'updateZone']);
    Route::delete('/pharma/zones/{id}', [PharmaController::class, 'destroyZone']);

    Route::get('/pharma/regions', [PharmaController::class, 'regions']);
    Route::post('/pharma/regions', [PharmaController::class, 'storeRegion']);
    Route::put('/pharma/regions/{id}', [PharmaController::class, 'updateRegion']);
    Route::delete('/pharma/regions/{id}', [PharmaController::class, 'destroyRegion']);

    Route::get('/pharma/areas', [PharmaController::class, 'areas']);
    Route::post('/pharma/areas', [PharmaController::class, 'storeArea']);
    Route::put('/pharma/areas/{id}', [PharmaController::class, 'updateArea']);
    Route::delete('/pharma/areas/{id}', [PharmaController::class, 'destroyArea']);

    Route::get('/pharma/territories', [PharmaController::class, 'territories']);
    Route::post('/pharma/territories', [PharmaController::class, 'storeTerritory']);
    Route::put('/pharma/territories/{id}', [PharmaController::class, 'updateTerritory']);
    Route::delete('/pharma/territories/{id}', [PharmaController::class, 'destroyTerritory']);

    Route::get('/pharma/hierarchy', [PharmaController::class, 'hierarchySummary']);

    // ── Unified People Master ─────────────────────────────────────────────────────
    Route::get('/pharma/people', [PharmaController::class, 'people']);
    Route::post('/pharma/people', [PharmaController::class, 'storePerson']);
    Route::put('/pharma/people/{id}', [PharmaController::class, 'updatePerson']);
    Route::delete('/pharma/people/{id}', [PharmaController::class, 'destroyPerson']);

    // ── Doctors ───────────────────────────────────────────────────────────────────
    Route::get('/pharma/doctors', [PharmaController::class, 'doctors']);
    Route::post('/pharma/doctors', [PharmaController::class, 'storeDoctor']);
    Route::put('/pharma/doctors/{id}', [PharmaController::class, 'updateDoctor']);
    Route::delete('/pharma/doctors/{id}', [PharmaController::class, 'destroyDoctor']);

    // ── Chemists / Stockists ──────────────────────────────────────────────────────
    Route::get('/pharma/chemists', [PharmaController::class, 'chemists']);
    Route::post('/pharma/chemists', [PharmaController::class, 'storeChemist']);
    Route::put('/pharma/chemists/{id}', [PharmaController::class, 'updateChemist']);
    Route::delete('/pharma/chemists/{id}', [PharmaController::class, 'destroyChemist']);

    // ── Products / Brands ─────────────────────────────────────────────────────────
    Route::get('/pharma/products', [PharmaController::class, 'products']);
    Route::post('/pharma/products', [PharmaController::class, 'storeProduct']);
    Route::put('/pharma/products/{id}', [PharmaController::class, 'updateProduct']);
    Route::delete('/pharma/products/{id}', [PharmaController::class, 'destroyProduct']);

    Route::get('/pharma/divisions', [PharmaController::class, 'divisions']);
    Route::post('/pharma/divisions', [PharmaController::class, 'storeDivision']);
    Route::get('/pharma/specialities', [PharmaController::class, 'specialities']);
    Route::post('/pharma/specialities', [PharmaController::class, 'storeSpeciality']);
    Route::get('/pharma/product-categories', [PharmaController::class, 'productCategories']);
    Route::post('/pharma/product-categories', [PharmaController::class, 'storeProductCategory']);

    // ── User Pharma Profiles ──────────────────────────────────────────────────────
    Route::get('/pharma/user-profiles', [PharmaController::class, 'userProfiles']);
    Route::get('/pharma/my-profile', [PharmaController::class, 'myProfile']);
    Route::post('/pharma/my-profile', [PharmaController::class, 'storeOrUpdateUserProfile']);
    Route::put('/pharma/user-profiles/{userId}', [PharmaController::class, 'updateUserProfileById']);

    // ── DCR (Daily Call Reports) ──────────────────────────────────────────────────
    Route::get('/pharma/dcr', [DcrController::class, 'index']);
    Route::post('/pharma/dcr', [DcrController::class, 'store']);
    Route::get('/pharma/dcr/today', [DcrController::class, 'todayStatus']);
    Route::get('/pharma/dcr/analytics', [DcrController::class, 'analytics']);
    Route::get('/pharma/dcr/{id}', [DcrController::class, 'show']);
    Route::put('/pharma/dcr/{id}', [DcrController::class, 'update']);
    Route::post('/pharma/dcr/{id}/submit', [DcrController::class, 'submit']);
    Route::delete('/pharma/dcr/{id}', [DcrController::class, 'destroy']);

    // ── Tour Plans ────────────────────────────────────────────────────────────────
    Route::get('/pharma/tour-plans', [TourPlanController::class, 'index']);
    Route::post('/pharma/tour-plans', [TourPlanController::class, 'store']);
    Route::get('/pharma/tour-plans/calendar', [TourPlanController::class, 'calendarView']);
    Route::get('/pharma/tour-plans/pending-approvals', [TourPlanController::class, 'pendingApprovals']);
    Route::get('/pharma/tour-plans/{id}', [TourPlanController::class, 'show']);
    Route::put('/pharma/tour-plans/{id}', [TourPlanController::class, 'update']);
    Route::post('/pharma/tour-plans/{id}/submit', [TourPlanController::class, 'submit']);
    Route::post('/pharma/tour-plans/{id}/approve', [TourPlanController::class, 'approve']);
    Route::delete('/pharma/tour-plans/{id}', [TourPlanController::class, 'destroy']);

    // ── Targets & TVA ─────────────────────────────────────────────────────────────
    Route::get('/pharma/targets', [TargetController::class, 'index']);
    Route::post('/pharma/targets', [TargetController::class, 'store']);
    Route::put('/pharma/targets/{id}', [TargetController::class, 'update']);
    Route::delete('/pharma/targets/{id}', [TargetController::class, 'destroy']);
    Route::get('/pharma/achievements', [TargetController::class, 'achievements']);
    Route::post('/pharma/achievements', [TargetController::class, 'storeAchievement']);
    Route::get('/pharma/tva', [TargetController::class, 'tva']);
    Route::get('/pharma/leaderboard', [TargetController::class, 'leaderboard']);
    Route::get('/pharma/ytd-summary', [TargetController::class, 'ytdSummary']);

    // ── Role Dashboards ───────────────────────────────────────────────────────────
    Route::get('/pharma/dashboard/mr', [PharmaDashboardController::class, 'mrDashboard']);
    Route::get('/pharma/dashboard/asm', [PharmaDashboardController::class, 'asmDashboard']);
    Route::get('/pharma/dashboard/rm', [PharmaDashboardController::class, 'rmDashboard']);
    Route::get('/pharma/dashboard/director', [PharmaDashboardController::class, 'directorDashboard']);
    Route::get('/pharma/dashboard/ceo', [PharmaDashboardController::class, 'ceoDashboard']);

    // ── Pharma AI Agent & Prompts Help Facility ───────────────────────────────────
    Route::post('/pharma/agent/chat', [PharmaAgentController::class, 'chat']);
    Route::get('/pharma/agent/messages', [PharmaAgentController::class, 'getMessages']);
    Route::delete('/pharma/agent/messages', [PharmaAgentController::class, 'clearMessages']);
    Route::post('/pharma/agent/parse-dcr', [PharmaAgentController::class, 'parseDcr']);
    Route::post('/pharma/agent/detailing-pitch', [PharmaAgentController::class, 'detailingPitch']);
    Route::get('/pharma/agent/prompts', [PharmaAgentController::class, 'getPrompts']);
    Route::post('/pharma/agent/prompts', [PharmaAgentController::class, 'storePrompt']);
    Route::put('/pharma/agent/prompts/{id}', [PharmaAgentController::class, 'updatePrompt']);
    Route::delete('/pharma/agent/prompts/{id}', [PharmaAgentController::class, 'destroyPrompt']);
    Route::post('/pharma/agent/prompts/{id}/favorite', [PharmaAgentController::class, 'toggleFavoritePrompt']);
    Route::post('/pharma/agent/prompts/{id}/usage', [PharmaAgentController::class, 'recordPromptUsage']);
    Route::get('/pharma/agent/config', [PharmaAgentController::class, 'getConfig']);
    Route::post('/pharma/agent/config', [PharmaAgentController::class, 'updateConfig']);
    Route::post('/pharma/agent/test-config', [PharmaAgentController::class, 'testConfig']);
    Route::post('/pharma/agent/apply-action', [PharmaAgentController::class, 'applyAction']);
    Route::post('/pharma/agent/transcribe-audio', [PharmaAgentController::class, 'transcribeAudio']);
    Route::get('/pharma/agent/kb', [PharmaAgentController::class, 'listKbDocuments']);
    Route::post('/pharma/agent/kb', [PharmaAgentController::class, 'storeKbDocument']);
    Route::delete('/pharma/agent/kb/{id}', [PharmaAgentController::class, 'destroyKbDocument']);
});
