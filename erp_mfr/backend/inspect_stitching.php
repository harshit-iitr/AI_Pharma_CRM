<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\StockChallan;

$stitching = StockChallan::where('type', 'stitching')->first();
if ($stitching) {
    echo "Found stitching record:\n";
    print_r($stitching->toArray());
    echo "\nItems count: " . $stitching->items()->count() . "\n";
    print_r($stitching->items()->limit(3)->get()->toArray());
} else {
    echo "No stitching record found!\n";
}
