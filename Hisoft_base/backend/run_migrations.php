<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h1>Running Migrations</h1>";

$autoloadPath = __DIR__ . '/../vendor/autoload.php';
if (!file_exists($autoloadPath)) {
    die("Autoloader not found.");
}

require $autoloadPath;
$app = require_once __DIR__ . '/../bootstrap/app.php';

try {
    $kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
    
    // Run the migration command
    $status = $kernel->call('migrate', ['--force' => true]);
    
    echo "<h3>Migration Result:</h3>";
    if ($status === 0) {
        echo "<p style='color:green; font-weight:bold;'>Success! Migrations ran successfully.</p>";
    } else {
        echo "<p style='color:red;'>Command returned status code: $status</p>";
    }
    
    // Output the exact console output
    echo "<pre style='background:#f4f4f4; padding:15px; border:1px solid #ccc;'>";
    echo htmlspecialchars(Artisan::output());
    echo "</pre>";

    echo "<p>Please delete this file from your server after running it.</p>";

} catch (\Throwable $e) {
    echo "<h3 style='color:red;'>Error running migrations:</h3>";
    echo "<p>" . $e->getMessage() . "</p>";
}
