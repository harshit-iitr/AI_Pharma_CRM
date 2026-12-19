<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "SalesChallan count: " . App\Models\SalesChallan::count() . "\n";
echo "SalesChallan: " . App\Models\SalesChallan::first()?->toJson() . "\n";
