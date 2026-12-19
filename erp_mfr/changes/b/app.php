<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        then: function () {
            // Environment-driven Frontend & Backend locations
            $frontendUrl = env('FRONTEND_URL');
            $customBuildDir = env('FRONTEND_BUILD_DIR', '../../frontend/public/build');

            if (!file_exists(public_path('build/manifest.json'))) {
                $getFrontendBaseUrl = function () use ($frontendUrl) {
                    if (!empty($frontendUrl)) {
                        return rtrim($frontendUrl, '/');
                    }
                    $appUrl = config('app.url') ?: (isset($_SERVER['HTTP_HOST']) ? 'https://' . $_SERVER['HTTP_HOST'] : 'https://helpdesk24.in');
                    $scheme = parse_url($appUrl, PHP_URL_SCHEME) ?: 'https';
                    $host = parse_url($appUrl, PHP_URL_HOST) ?: 'helpdesk24.in';
                    $port = parse_url($appUrl, PHP_URL_PORT);
                    $domain = $scheme . '://' . $host . ($port ? ':' . $port : '');
                    return $domain . '/hisoft_erp/frontend/public';
                };

                $manifestPath = public_path($customBuildDir . '/manifest.json');

                if (!file_exists($manifestPath)) {
                    if (file_exists(base_path('../frontend/public/build/manifest.json'))) {
                        $customBuildDir = '../../frontend/public/build';
                        $manifestPath = base_path('../frontend/public/build/manifest.json');
                    } elseif (file_exists(base_path('../frontend/build/manifest.json'))) {
                        $customBuildDir = '../../frontend/build';
                        $manifestPath = base_path('../frontend/build/manifest.json');
                    }
                }

                if (file_exists($manifestPath)) {
                    \Illuminate\Support\Facades\Vite::useBuildDirectory($customBuildDir);
                    \Illuminate\Support\Facades\Vite::createAssetPathsUsing(function ($path) use ($getFrontendBaseUrl) {
                        $cleaned = preg_replace('#^(\.\./)+frontend/public/#', '', $path);
                        $cleaned = preg_replace('#^(\.\./)+frontend/#', '', $cleaned);
                        return $getFrontendBaseUrl() . '/' . ltrim($cleaned, '/');
                    });
                }
            }
        }
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');

        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'approved' => \App\Http\Middleware\EnsureUserIsApproved::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
