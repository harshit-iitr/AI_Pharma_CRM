<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Auto-fix for shared hosting subfolder deployment where Apache rewrites to /public
if (isset($_SERVER['REQUEST_URI'], $_SERVER['SCRIPT_NAME'])) {
    if (strpos($_SERVER['REQUEST_URI'], '/public') === false) {
        $_SERVER['SCRIPT_NAME'] = preg_replace('#/public/index\.php$#', '/index.php', $_SERVER['SCRIPT_NAME']);
        $_SERVER['PHP_SELF'] = preg_replace('#/public/index\.php$#', '/index.php', $_SERVER['PHP_SELF']);
    }
}

// Determine if the application is in maintenance mode...
if (file_exists($maintenance = __DIR__.'/../storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require __DIR__.'/../vendor/autoload.php';

// Bootstrap Laravel and handle the request...
/** @var Application $app */
$app = require_once __DIR__.'/../bootstrap/app.php';

$app->handleRequest(Request::capture());
