<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'platform' => 'Unified Multi-Category Sharing Marketplace API',
        'status' => 'operational',
        'version' => '1.0.0',
        'database' => 'Microsoft SQL Server',
        'api_root' => '/api/v1',
        'frontend_url' => 'http://localhost:5173',
        'documentation' => '/api/v1/health'
    ]);
});

Route::get('/api', fn() => redirect('/api/v1'));
Route::get('/api/v1', function () {
    return response()->json([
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
            'categories' => '/api/v1/categories',
        ],
        'frontend_url' => 'http://localhost:5173',
        'timestamp' => now()->toIso8601String(),
    ]);
});
