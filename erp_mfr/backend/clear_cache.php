<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h1>Clearing Laravel Cache</h1>";

$autoloadPath = __DIR__ . '/../vendor/autoload.php';
require $autoloadPath;
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);

echo "<ul>";

$commands = [
    'config:clear',
    'cache:clear',
    'route:clear',
    'view:clear'
];

foreach ($commands as $command) {
    $status = $kernel->call($command);
    if ($status === 0) {
        echo "<li style='color:green;'>Success: php artisan $command</li>";
    } else {
        echo "<li style='color:red;'>Failed: php artisan $command</li>";
    }
}

echo "</ul>";

echo "<h2>Cache cleared successfully!</h2>";
echo "<p>Please delete this file from your server.</p>";
