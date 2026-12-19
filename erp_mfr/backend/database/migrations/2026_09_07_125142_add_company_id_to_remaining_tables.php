<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $tables = [
            'colors',
            'item_categories',
            'account_types',
            'stock_challan_items',
            'sales_challan_items',
            'sales_bill_items',
            'purchase_bill_items'
        ];

        foreach ($tables as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->unsignedBigInteger('company_id')->default(1);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $tables = [
            'colors',
            'item_categories',
            'account_types',
            'stock_challan_items',
            'sales_challan_items',
            'sales_bill_items',
            'purchase_bill_items'
        ];

        foreach ($tables as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->dropColumn('company_id');
            });
        }
    }
};
