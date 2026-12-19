<?php

use App\Http\Controllers\Exchange\AccommodationController;
use App\Http\Controllers\Exchange\AdminController;
use App\Http\Controllers\Exchange\AdminQAController;
use App\Http\Controllers\Exchange\AdminTrainPricingController;
use App\Http\Controllers\Exchange\AuthController;
use App\Http\Controllers\Exchange\CategoryController;
use App\Http\Controllers\Exchange\EnquiryController;
use App\Http\Controllers\Exchange\FlatmateController;
use App\Http\Controllers\Exchange\ListingController;
use App\Http\Controllers\Exchange\MatchingController;
use App\Http\Controllers\Exchange\MessageController;
use App\Http\Controllers\Exchange\NotificationController;
use App\Http\Controllers\Exchange\ReportController;
use App\Http\Controllers\Exchange\ReviewController;
use App\Http\Controllers\Exchange\SavedSearchController;
use App\Http\Controllers\Exchange\SupportTicketController;
use App\Http\Controllers\Exchange\TrainExchangeController;
use App\Http\Controllers\Exchange\UtilityController;
use App\Http\Controllers\Exchange\CommunityShareController;
use App\Http\Controllers\Exchange\VerificationController;
use App\Http\Controllers\Exchange\WishlistController;
use Illuminate\Support\Facades\Route;

// API Root Index & Overview
Route::get('/', fn() => response()->json([
    'platform' => 'Unified Sharing Marketplace API',
    'status' => 'operational',
    'version' => '1.0.0',
    'database' => 'Microsoft SQL Server',
    'endpoints' => [
        'health' => '/api/v1/health',
        'listings' => '/api/v1/listings',
        'train_exchange' => '/api/v1/train-exchange-offers',
        'flatmates' => '/api/v1/flatmates',
        'rooms' => '/api/v1/rooms',
        'hostels' => '/api/v1/hostels',
        'pgs' => '/api/v1/pgs',
        'buy_sell' => '/api/v1/buy-sell',
        'categories' => '/api/v1/categories',
    ],
    'frontend_url' => env('FRONTEND_URL', 'http://localhost:5178'),
    'timestamp' => now()->toIso8601String(),
]));

// Public Health Check
Route::get('/health', fn() => response()->json([
    'status' => 'operational',
    'timestamp' => now()->toIso8601String(),
    'database' => 'Microsoft SQL Server',
]));

// Auth with Rate Limiting (Brute-force protection: 15 attempts/minute)
Route::middleware('throttle:15,1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
    Route::post('/contact', [SupportTicketController::class, 'store']);
});

// Categories & Amenities
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{slug}', [CategoryController::class, 'show']);
Route::get('/amenities', [CategoryController::class, 'amenities']);

// Listings
Route::get('/listings', [ListingController::class, 'index']);
Route::get('/listings/{id}', [ListingController::class, 'show']);
Route::post('/listings/{id}/view', [ListingController::class, 'recordView']);

// Category-Specific Short-circuits
Route::get('/rooms', [AccommodationController::class, 'rooms']);
Route::get('/hostels', [AccommodationController::class, 'hostels']);
Route::get('/pgs', [AccommodationController::class, 'pgs']);
Route::get('/flats', [AccommodationController::class, 'flats']);
Route::get('/offices', [AccommodationController::class, 'offices']);
Route::get('/carpooling', [AccommodationController::class, 'carpooling']);
Route::get('/equipment', [AccommodationController::class, 'equipment']);
Route::get('/buy-sell', [AccommodationController::class, 'buySell']);
Route::get('/flatmates', [FlatmateController::class, 'index']);

// Train Seat Exchange
Route::get('/trains', [TrainExchangeController::class, 'trains']);
Route::get('/stations', [TrainExchangeController::class, 'stations']);
Route::get('/train-pricing/config', [AdminTrainPricingController::class, 'getConfig']);
Route::get('/train-exchange-offers', [TrainExchangeController::class, 'index']);
Route::get('/train-exchange-offers/{id}', [TrainExchangeController::class, 'show']);
Route::get('/train-exchange-offers/{id}/triangular-matches', [TrainExchangeController::class, 'triangularMatches']);
Route::post('/trains/pnr-lookup', [TrainExchangeController::class, 'pnrLookup']);
Route::post('/trains/verify-pass', [TrainExchangeController::class, 'verifyPass']);
Route::post('/trains/find-seat-match', [TrainExchangeController::class, 'findSeatMatch']);

// User Reviews & Trust Metrics
Route::get('/users/{id}/reviews', [ReviewController::class, 'getUserReviews']);

// Living & Travel Utilities (Public Read)
Route::get('/utilities', [UtilityController::class, 'index']);
Route::get('/utilities/{type}', [UtilityController::class, 'show']);

// Community Sharing Pools (Public Read)
Route::get('/community-shares', [CommunityShareController::class, 'index']);

// Authenticated Routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth profile
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/profile/password', [AuthController::class, 'changePassword']);
    Route::post('/profile/email/verify', [AuthController::class, 'verifyEmail']);
    Route::post('/profile/mfa/toggle', [AuthController::class, 'toggleMfa']);
    Route::delete('/profile', [AuthController::class, 'deactivateAccount']);

    // Listings (RBAC Permission Protected)
    Route::post('/listings/upload-images', [ListingController::class, 'uploadImages'])->middleware('permission:listings.upload_photos');
    Route::post('/listings', [ListingController::class, 'store'])->middleware('permission:listings.create');
    Route::post('/listings/{id}/duplicate', [ListingController::class, 'duplicate'])->middleware('permission:listings.create');
    Route::put('/listings/{id}', [ListingController::class, 'update'])->middleware('permission:listings.edit');
    Route::delete('/listings/{id}', [ListingController::class, 'destroy'])->middleware('permission:listings.delete');

    // Accommodation Visits & Bed Management
    Route::post('/listings/{id}/visits', [AccommodationController::class, 'scheduleVisit'])->middleware('permission:enquiries.send');
    Route::get('/visits', [AccommodationController::class, 'visits']);
    Route::patch('/visits/{id}/status', [AccommodationController::class, 'updateVisitStatus']);
    Route::patch('/beds/{id}/status', [AccommodationController::class, 'updateBedStatus']);

    // Saved Search Alerts
    Route::get('/saved-searches', [SavedSearchController::class, 'index']);
    Route::post('/saved-searches', [SavedSearchController::class, 'store']);
    Route::delete('/saved-searches/{id}', [SavedSearchController::class, 'destroy']);

    // Abuse / Fraud Reports
    Route::post('/reports', [ReportController::class, 'store']);

    // Authenticated Utility & Community Share Mutations
    Route::post('/utilities', [UtilityController::class, 'store']);
    Route::delete('/utilities/{id}', [UtilityController::class, 'destroy']);
    Route::post('/community-shares', [CommunityShareController::class, 'store']);
    Route::delete('/community-shares/{id}', [CommunityShareController::class, 'destroy']);

    // Train Offers & Swaps
    Route::post('/train-exchange-offers', [TrainExchangeController::class, 'store'])->middleware('permission:train.offer.create');
    Route::put('/train-exchange-offers/{id}', [TrainExchangeController::class, 'update'])->middleware('permission:train.offer.create');
    Route::delete('/train-exchange-offers/{id}', [TrainExchangeController::class, 'destroy'])->middleware('permission:train.offer.create');
    Route::post('/train-exchange-offers/{id}/duplicate', [TrainExchangeController::class, 'duplicate'])->middleware('permission:train.offer.create');
    Route::post('/train-exchange-offers/{id}/block-swap', [AdminTrainPricingController::class, 'blockExchange']);
    Route::post('/train-exchange-offers/{id}/requests', [TrainExchangeController::class, 'submitRequest'])->middleware('permission:train.swap.request');
    Route::post('/train-exchange-offers/{id}/propose-triangular', [TrainExchangeController::class, 'proposeTriangular'])->middleware('permission:train.swap.request');
    Route::patch('/train-exchange-requests/{id}/status', [TrainExchangeController::class, 'respondRequest']);
    Route::post('/train-exchange-requests/{id}/expire', [TrainExchangeController::class, 'expireRequest']);
    Route::post('/train-agreements/{id}/consent', [TrainExchangeController::class, 'mutualConsent']);

    // Flatmate profile
    Route::get('/flatmate-profile/me', [FlatmateController::class, 'myProfile']);
    Route::post('/flatmate-profile', [FlatmateController::class, 'updateProfile']);

    // Enquiries
    Route::post('/listings/{id}/enquiries', [EnquiryController::class, 'store'])->middleware('permission:enquiries.send');
    Route::get('/enquiries/received', [EnquiryController::class, 'received']);
    Route::get('/enquiries/sent', [EnquiryController::class, 'sent']);
    Route::patch('/enquiries/{id}/status', [EnquiryController::class, 'updateStatus']);

    // Matches
    Route::get('/matches', [MatchingController::class, 'index']);

    // Messaging & Chat
    Route::get('/conversations', [MessageController::class, 'conversations']);
    Route::post('/conversations', [MessageController::class, 'startConversation']);
    Route::get('/conversations/{id}/messages', [MessageController::class, 'messages']);
    Route::post('/conversations/{id}/messages', [MessageController::class, 'sendMessage']);
    Route::post('/users/{id}/block', [MessageController::class, 'blockUser']);

    // Wishlist
    Route::get('/wishlist', [WishlistController::class, 'index']);
    Route::post('/wishlist/{id}', [WishlistController::class, 'toggle']);
    Route::delete('/wishlist/{id}', [WishlistController::class, 'destroy']);

    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::patch('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead']);

    // ID Document Verification
    Route::get('/verifications/me', [VerificationController::class, 'me']);
    Route::post('/verifications', [VerificationController::class, 'store']);

    // Ratings & Reviews
    Route::post('/reviews', [ReviewController::class, 'store']);

    // Admin Console
    Route::prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::patch('/users/{id}/status', [AdminController::class, 'updateUserStatus']);
        Route::get('/roles-permissions', [AdminController::class, 'rolesAndPermissions']);
        Route::put('/roles/{id}/permissions', [AdminController::class, 'updateRolePermissions']);
        Route::get('/listings', [AdminController::class, 'listings']);
        Route::patch('/listings/{id}/moderate', [AdminController::class, 'moderateListing']);
        Route::get('/train-offers', [AdminController::class, 'trainOffers']);
        Route::get('/train-offers/{id}/matches', [AdminController::class, 'trainOfferMatches']);
        Route::patch('/train-offers/{id}/moderate', [AdminController::class, 'moderateTrainOffer']);
        Route::get('/reports', [AdminController::class, 'reports']);
        Route::patch('/reports/{id}/resolve', [AdminController::class, 'resolveReport']);
        Route::get('/support-tickets', [SupportTicketController::class, 'adminTickets']);
        Route::get('/verifications', [AdminController::class, 'verifications']);
        Route::patch('/verifications/{id}/verify', [AdminController::class, 'updateVerification']);
        Route::get('/audit-logs', [AdminController::class, 'auditLogs']);
        Route::get('/settings', [AdminController::class, 'settings']);
        Route::put('/settings', [AdminController::class, 'updateSettings']);
        
        // Train Exchange Controller Form & Pricing Engine
        Route::get('/train-pricing', [AdminTrainPricingController::class, 'getConfig']);
        Route::post('/train-pricing', [AdminTrainPricingController::class, 'updatePricing']);
        Route::get('/train-tte-chart', [AdminTrainPricingController::class, 'getTteChart']);
        Route::post('/train-tte-stamp', [AdminTrainPricingController::class, 'stampExchange']);

        // Quality Assurance & Live Testing Hub
        Route::get('/qa/summary', [AdminQAController::class, 'summary']);
        Route::get('/qa/test-suites', [AdminQAController::class, 'testSuites']);
        Route::post('/qa/run-tests', [AdminQAController::class, 'runTests']);
        Route::get('/qa/defects', [AdminQAController::class, 'defects']);
        Route::get('/qa/db-telemetry', [AdminQAController::class, 'dbTelemetry']);
        Route::post('/qa/backup', [AdminQAController::class, 'createBackup']);
    });
});
