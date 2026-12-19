<?php

use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrganizationController;
use App\Http\Controllers\ContactSubmissionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DynamicContentController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/contact', [ContactSubmissionController::class, 'store']);
Route::post('/register-portal', [OrganizationController::class, 'register']);
Route::middleware('throttle:15,1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
    Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
    Route::post('/resend-otp', [AuthController::class, 'resendOtp']);
});
Route::get('/login', function () { return response()->json(['message' => 'Unauthenticated.'], 401); })->name('api.login');
Route::get('/dynamic-contents', [DynamicContentController::class, 'index']);
Route::post('/dynamic-contents', [DynamicContentController::class, 'storeOrUpdate']);
Route::post('/dynamic-contents/batch', [DynamicContentController::class, 'updateBatch']);

// Internship & Certification public routes
Route::post('/internship/enroll', [\App\Http\Controllers\InternshipController::class, 'enroll']);
Route::get('/internship/verify/{certId}', [\App\Http\Controllers\InternshipController::class, 'verify']);
Route::get('/internship/tracks', [\App\Http\Controllers\InternshipController::class, 'tracks']);
Route::get('/internship/materials', [\App\Http\Controllers\InternshipController::class, 'materials']);
Route::get('/internship/enrollments', [\App\Http\Controllers\InternshipController::class, 'adminList']);
Route::put('/internship/enrollments/{id}', [\App\Http\Controllers\InternshipController::class, 'updateEnrollment']);
Route::post('/internship/materials', [\App\Http\Controllers\InternshipController::class, 'storeMaterial']);
Route::post('/internship/materials/import', [\App\Http\Controllers\InternshipController::class, 'importMaterials']);
Route::post('/internship/materials/upload-pdf', [\App\Http\Controllers\InternshipController::class, 'uploadPdfMaterial']);
Route::get('/internship/materials/template', [\App\Http\Controllers\InternshipController::class, 'downloadTemplate']);
Route::post('/internship/payment-submit', [\App\Http\Controllers\InternshipController::class, 'submitPayment']);

// Student Portal Auth & Dashboard routes
Route::post('/student/register', [\App\Http\Controllers\StudentPortalController::class, 'register']);
Route::post('/student/login', [\App\Http\Controllers\StudentPortalController::class, 'login']);
Route::get('/student/dashboard-data', [\App\Http\Controllers\StudentPortalController::class, 'dashboardData'])->middleware('auth:sanctum');

// Training & Study Material dynamic DB routes
Route::get('/training/courses', [\App\Http\Controllers\TrainingController::class, 'getCourses']);
Route::get('/training/courses/{id}', [\App\Http\Controllers\TrainingController::class, 'getCourseDetails']);
Route::get('/training/free-materials', [\App\Http\Controllers\TrainingController::class, 'getFreeMaterials']);
Route::post('/training/enroll', [\App\Http\Controllers\TrainingController::class, 'enroll']);
Route::post('/training/payment-submit', [\App\Http\Controllers\TrainingController::class, 'submitPayment']);
Route::get('/admin/training/enrollments', [\App\Http\Controllers\TrainingController::class, 'adminList']);
Route::put('/admin/training/enrollments/{id}', [\App\Http\Controllers\TrainingController::class, 'adminUpdateEnrollment']);
Route::post('/admin/training/courses', [\App\Http\Controllers\TrainingController::class, 'adminSaveCourse']);
Route::post('/admin/training/materials', [\App\Http\Controllers\TrainingController::class, 'adminSaveMaterial']);

// Protected Routes (Authentication Required)
Route::middleware(['auth:sanctum'])->group(function () {
    // Auth Profile
    Route::get('/auth/user', [AuthController::class, 'user']);
    Route::put('/auth/profile', [AuthController::class, 'updateProfile']);
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Dashboard & Stats
    Route::get('/dashboard/stats', [DashboardController::class, 'getStats']);
    Route::get('/admin/inquiries', [ContactSubmissionController::class, 'index']);
    Route::get('/admin/internships', [\App\Http\Controllers\InternshipController::class, 'adminList']);
    Route::put('/admin/internships/{id}', [\App\Http\Controllers\InternshipController::class, 'updateEnrollment']);
    Route::post('/admin/internship-materials', [\App\Http\Controllers\InternshipController::class, 'storeMaterial']);

    // User Management
    Route::get('/users', [UserController::class, 'getUsers']);
    Route::post('/users', [UserController::class, 'store']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
    Route::post('/users/{id}/assign-role', [UserController::class, 'assignRole']);
    Route::get('/users/app/{app}/roles', [UserController::class, 'getAppRoles']);
    Route::post('/users/{id}/app/{app}/assign-role', [UserController::class, 'assignAppRole']);
    
    // Roles & Permissions
    Route::get('/roles', [UserController::class, 'getRoles']);
    Route::get('/roles-with-permissions', [\App\Http\Controllers\RoleController::class, 'index']);
    Route::post('/roles-with-permissions', [\App\Http\Controllers\RoleController::class, 'store']);
    Route::put('/roles-with-permissions/{id}', [\App\Http\Controllers\RoleController::class, 'update']);
    Route::delete('/roles-with-permissions/{id}', [\App\Http\Controllers\RoleController::class, 'destroy']);
    Route::get('/permissions', [\App\Http\Controllers\RoleController::class, 'getPermissions']);

    // Projects
    Route::get('/projects', [ProjectController::class, 'getProjects']);
    Route::post('/projects', [ProjectController::class, 'store']);
    Route::post('/start-project', [ProjectController::class, 'startProject']);
    Route::put('/projects/{id}', [ProjectController::class, 'update']);
    Route::delete('/projects/{id}', [ProjectController::class, 'destroy']);
    Route::get('/projects/{id}/role-permissions/{role}', [ProjectController::class, 'getRolePermissions']);
    Route::post('/projects/{id}/role-permissions/{role}', [ProjectController::class, 'saveRolePermissions']);

    // Tasks & Kanban
    Route::get('/projects/{project_name}/tasks', [App\Http\Controllers\TaskController::class, 'index']);
    Route::get('/projects/{name}/tasks', [ProjectController::class, 'getTasks']); // kept for compatibility
    Route::post('/tasks', [App\Http\Controllers\TaskController::class, 'store']);
    Route::post('/projects/tasks', [ProjectController::class, 'createTask']); // generic route fallback
    Route::put('/tasks/{id}', [App\Http\Controllers\TaskController::class, 'update']);

    // Time Logs
    Route::get('/projects/{name}/time-logs', [ProjectController::class, 'getTimeLogs']);
    Route::post('/time-logs', [ProjectController::class, 'createTimeLog']);

    // Chat
    Route::get('/projects/{name}/chat-messages', [ProjectController::class, 'getChatMessages']);
    Route::post('/chat-messages', [ProjectController::class, 'createChatMessage']);

    // Notes
    Route::get('/notes', [\App\Http\Controllers\NoteController::class, 'index']);
    Route::post('/notes', [\App\Http\Controllers\NoteController::class, 'store']);

    // Inventory
    Route::get('/inventory', [\App\Http\Controllers\Api\InventoryController::class, 'index']);
    Route::post('/inventory', [\App\Http\Controllers\Api\InventoryController::class, 'store']);
    Route::put('/inventory/{id}', [\App\Http\Controllers\Api\InventoryController::class, 'update']);
    Route::delete('/inventory/{id}', [\App\Http\Controllers\Api\InventoryController::class, 'destroy']);
});
