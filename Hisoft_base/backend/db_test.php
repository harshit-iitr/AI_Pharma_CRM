<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$challan = App\Models\StockChallan::where('type', 'rec_pressing')->where('lot_number', '3003')->first();
print_r($challan ? $challan->toArray() : "NOT FOUND\n");
