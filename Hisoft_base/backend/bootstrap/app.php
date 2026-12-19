<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        then: function () {
            // Pharma / CMS API routes under /api/cms
            if (file_exists(base_path('routes/cms_api.php'))) {
                \Illuminate\Support\Facades\Route::middleware('api')
                    ->prefix('api/cms')
                    ->group(base_path('routes/cms_api.php'));
            }

            // Exchange Offer Management Tool API routes under /api/v1
            if (file_exists(base_path('routes/exchange_api.php'))) {
                \Illuminate\Support\Facades\Route::middleware('api')
                    ->prefix('api/v1')
                    ->group(base_path('routes/exchange_api.php'));
            }

            // Environment-driven Frontend & Backend locations
            $frontendUrl = env('FRONTEND_URL');
            $customBuildDir = env('FRONTEND_BUILD_DIR', '../../frontend/erp/public/build');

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
                    return $domain . '/frontend/erp/public';
                };

                $manifestPath = public_path($customBuildDir . '/manifest.json');

                if (!file_exists($manifestPath)) {
                    if (file_exists(base_path('../frontend/erp/public/build/manifest.json'))) {
                        $customBuildDir = '../../frontend/erp/public/build';
                        $manifestPath = base_path('../frontend/erp/public/build/manifest.json');
                    } elseif (file_exists(base_path('../frontend/public/build/manifest.json'))) {
                        $customBuildDir = '../../frontend/public/build';
                        $manifestPath = base_path('../frontend/public/build/manifest.json');
                    } elseif (file_exists(base_path('../frontend/build/manifest.json'))) {
                        $customBuildDir = '../../frontend/build';
                        $manifestPath = base_path('../frontend/build/manifest.json');
                    }
                }

                if (!file_exists($manifestPath) && !empty($frontendUrl)) {
                    $cachedDir = storage_path('app/erp-build');
                    $cachedManifest = $cachedDir . '/manifest.json';
                    if (!file_exists($cachedManifest)) {
                        $remoteUrl = rtrim($frontendUrl, '/') . '/build/manifest.json';
                        $json = false;
                        if (function_exists('curl_init')) {
                            $ch = curl_init($remoteUrl);
                            curl_setopt_array($ch, [
                                CURLOPT_RETURNTRANSFER => true,
                                CURLOPT_FOLLOWLOCATION => true,
                                CURLOPT_TIMEOUT => 10,
                                CURLOPT_SSL_VERIFYPEER => false,
                                CURLOPT_SSL_VERIFYHOST => false,
                                CURLOPT_USERAGENT => 'Mozilla/5.0',
                            ]);
                            $res = curl_exec($ch);
                            $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
                            curl_close($ch);
                            if ($res !== false && $code >= 200 && $code < 300) {
                                $json = $res;
                            }
                        }
                        if ($json === false && ini_get('allow_url_fopen')) {
                            $ctx = stream_context_create([
                                'http' => ['timeout' => 10, 'header' => "User-Agent: Mozilla/5.0\r\n"],
                                'ssl' => ['verify_peer' => false, 'verify_peer_name' => false],
                            ]);
                            $json = @file_get_contents($remoteUrl, false, $ctx);
                        }
                        if ($json !== false && json_decode($json, true) !== null) {
                            if (!is_dir($cachedDir)) {
                                @mkdir($cachedDir, 0755, true);
                            }
                            @file_put_contents($cachedManifest, $json);
                        }
                    }
                    if (file_exists($cachedManifest)) {
                        $customBuildDir = '../storage/app/erp-build';
                        $manifestPath = $cachedManifest;
                    }
                }

                if (file_exists($manifestPath)) {
                    \Illuminate\Support\Facades\Vite::useBuildDirectory($customBuildDir);
                    \Illuminate\Support\Facades\Vite::createAssetPathsUsing(function ($path) use ($getFrontendBaseUrl) {
                        $cleaned = preg_replace('#^(\.\./)+storage/app/erp-build/#', 'build/', $path);
                        $cleaned = preg_replace('#^(\.\./)+frontend/erp/public/#', '', $cleaned);
                        $cleaned = preg_replace('#^(\.\./)+frontend/public/#', '', $cleaned);
                        $cleaned = preg_replace('#^(\.\./)+frontend/#', '', $cleaned);
                        return $getFrontendBaseUrl() . '/' . ltrim($cleaned, '/');
                    });
                }
            }
        }
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);

        $middleware->redirectGuestsTo(function (\Illuminate\Http\Request $request) {
            return $request->is('api/*') ? route('api.login') : route('login');
        });

        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'approved' => \App\Http\Middleware\EnsureUserIsApproved::class,
            'permission' => \App\Http\Middleware\ExchangeCheckPermission::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
