<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\StockChallan;

$stitching = StockChallan::where('type', 'stitching')->limit(5)->get();
foreach ($stitching as $s) {
    echo "ID: {$s->id}, Stich No (challan_number): {$s->challan_number}, Challan No (lot_number): {$s->lot_number}, Cutting No (purchase_number): {$s->purchase_number}, Fabric: {$s->fabric}, mrp: {$s->mrp}, rate: {$s->rate}, quantity: {$s->quantity}, amount: {$s->amount}, supplier: {$s->supplier_name}\n";
    $firstItem = $s->items()->first();
    if ($firstItem) {
        echo "   First Item rate: {$firstItem->rate}, quantity: {$firstItem->quantity}, size: {$firstItem->size}, wastage: {$firstItem->wastage}, barcode: {$firstItem->barcode}\n";
    }
}
