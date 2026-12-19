<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie', '*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => array_values(array_filter(array_merge(
        [
            env('FRONTEND_URL'),
            env('APP_URL'),
            'https://dinfoworld.com',
            'http://dinfoworld.com',
            'https://www.dinfoworld.com',
            'http://www.dinfoworld.com',
            'https://hyperinfosoft.com',
            'http://hyperinfosoft.com',
            'https://www.hyperinfosoft.com',
            'http://www.hyperinfosoft.com',
            'http://localhost:3000',
            'http://localhost:5173',
            'http://localhost:5175',
        ],
        array_map('trim', explode(',', env('CORS_ALLOWED_ORIGINS', '')))
    ))),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,

];
