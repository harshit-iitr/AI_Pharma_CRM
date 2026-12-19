<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h1>Fixing Missing company_id Columns</h1>";

$autoloadPath = __DIR__ . '/../vendor/autoload.php';
require $autoloadPath;
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;

// List of all tables that need the company_id column
$tables = [
    'colors',
    'item_categories',
    'account_types',
    'stock_challan_items',
    'sales_challan_items',
    'sales_bill_items',
    'purchase_bill_items',
    'stock_challans',
    'sales_challans',
    'sales_bills',
    'purchase_bills',
    'items',
    'accounts',
    'vouchers'
];

echo "<ul>";
foreach ($tables as $table) {
    if (Schema::hasTable($table)) {
        if (!Schema::hasColumn($table, 'company_id')) {
            Schema::table($table, function (Blueprint $t) {
                $t->unsignedBigInteger('company_id')->default(1);
            });
            echo "<li style='color:green;'>Added company_id to <b>$table</b></li>";
        } else {
            echo "<li style='color:gray;'><b>$table</b> already has company_id</li>";
        }
    } else {
        echo "<li style='color:red;'>Table <b>$table</b> does not exist in the database!</li>";
    }
}
echo "</ul>";

echo "<h2>Done!</h2>";
echo "<p>Please delete this file from your server.</p>";
