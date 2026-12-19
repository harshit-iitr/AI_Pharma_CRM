<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
$c = App\Models\StockChallan::where('type', 'rec_cutting')->select('id','lot_number','mrp','rate','amount','quantity')->get();
echo json_encode($c, JSON_PRETTY_PRINT);
