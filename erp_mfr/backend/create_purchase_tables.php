<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h1>Creating Purchase Bills Tables</h1>";

$autoloadPath = __DIR__ . '/../vendor/autoload.php';
require $autoloadPath;
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$request = Illuminate\Http\Request::capture();
$kernel->handle($request);

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

try {
    if (!Schema::hasTable('purchase_bills')) {
        Schema::create('purchase_bills', function (Blueprint $table) {
            $table->id();
            $table->integer('invoice_number')->unique();
            $table->date('invoice_date');
            
            // Supplier info (linked to accounts)
            $table->unsignedBigInteger('supplier_id')->nullable();
            
            // Amounts
            $table->decimal('total_quantity', 12, 2)->default(0);
            $table->decimal('gross_amount', 15, 2)->default(0);
            $table->decimal('discount_percent', 8, 2)->default(0);
            $table->decimal('discount_amount', 15, 2)->default(0);
            $table->decimal('cgst_amount', 15, 2)->default(0);
            $table->decimal('sgst_amount', 15, 2)->default(0);
            $table->decimal('igst_amount', 15, 2)->default(0);
            $table->decimal('tax_amount', 15, 2)->default(0); // Total tax
            $table->decimal('net_amount', 15, 2)->default(0);
            $table->decimal('paid_amount', 15, 2)->default(0);
            
            // Remark
            $table->text('remark')->nullable();
            
            // Company
            $table->unsignedBigInteger('company_id')->default(1);
            
            $table->timestamps();
            
            $table->foreign('supplier_id')->references('id')->on('accounts')->nullOnDelete();
        });
        echo "Created table: purchase_bills <br>";
    } else {
        echo "Table purchase_bills already exists <br>";
    }

    if (!Schema::hasTable('purchase_bill_items')) {
        Schema::create('purchase_bill_items', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('purchase_bill_id');
            $table->unsignedBigInteger('item_id');
            
            $table->decimal('quantity', 10, 2)->default(0); // Using decimal for meters
            $table->decimal('rate', 10, 2)->default(0);
            
            $table->decimal('cgst_percent', 5, 2)->default(0);
            $table->decimal('sgst_percent', 5, 2)->default(0);
            $table->decimal('igst_percent', 5, 2)->default(0);
            
            $table->decimal('cgst_amount', 10, 2)->default(0);
            $table->decimal('sgst_amount', 10, 2)->default(0);
            $table->decimal('igst_amount', 10, 2)->default(0);
            
            $table->decimal('amount', 15, 2)->default(0); // net amount for this item
            
            $table->unsignedBigInteger('company_id')->default(1);
            
            $table->timestamps();
            
            $table->foreign('purchase_bill_id')->references('id')->on('purchase_bills')->cascadeOnDelete();
            $table->foreign('item_id')->references('id')->on('items');
        });
        echo "Created table: purchase_bill_items <br>";
    } else {
        echo "Table purchase_bill_items already exists <br>";
        
        // Ensure company_id exists on purchase_bill_items
        if (!Schema::hasColumn('purchase_bill_items', 'company_id')) {
            Schema::table('purchase_bill_items', function (Blueprint $table) {
                $table->unsignedBigInteger('company_id')->default(1);
            });
            echo "Added company_id to purchase_bill_items <br>";
        }
    }

    echo "<h3>Success! The purchase tables are ready.</h3>";

} catch (\Exception $e) {
    echo "<h3>Error:</h3>";
    echo $e->getMessage();
}
