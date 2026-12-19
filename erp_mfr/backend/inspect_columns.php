<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

echo "stock_challans columns:\n";
print_r(Schema::getColumnListing('stock_challans'));

echo "\nstock_challan_items columns:\n";
print_r(Schema::getColumnListing('stock_challan_items'));
