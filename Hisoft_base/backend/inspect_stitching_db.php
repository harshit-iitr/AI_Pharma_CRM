<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\StockChallanItem;

$items = StockChallanItem::whereHas('stockChallan', function ($q) {
    $q->where('type', 'stitching');
})
->whereRaw('rate != (select mrp from stock_challans where stock_challans.id = stock_challan_items.stock_challan_id)')
->limit(10)
->get();

echo "Items where rate != parent mrp:\n";
foreach ($items as $item) {
    $parent = $item->stockChallan;
    echo "Item ID: {$item->id}, Item rate: {$item->rate}, Parent ID: {$parent->id}, Parent mrp (Job Rate): {$parent->mrp}\n";
}
