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
        // Add to sale_details
        if (Schema::hasTable('sale_details')) {
            Schema::table('sale_details', function (Blueprint $table) {
                if (!Schema::hasColumn('sale_details', 'gst_per')) $table->decimal('gst_per', 8, 2)->default(0)->after('amount');
                if (!Schema::hasColumn('sale_details', 'taxable')) $table->decimal('taxable', 15, 2)->default(0)->after('gst_per');
                if (!Schema::hasColumn('sale_details', 'gstty')) $table->string('gstty', 20)->nullable()->after('taxable');
                if (!Schema::hasColumn('sale_details', 'igstamt')) $table->decimal('igstamt', 15, 2)->default(0)->after('gstty');
                if (!Schema::hasColumn('sale_details', 'cgstamt')) $table->decimal('cgstamt', 15, 2)->default(0)->after('igstamt');
                if (!Schema::hasColumn('sale_details', 'sgstamt')) $table->decimal('sgstamt', 15, 2)->default(0)->after('cgstamt');
            });
        }
        
        // Add to sales_bill_items (just in case they meant the old one as well)
        if (Schema::hasTable('sales_bill_items')) {
            Schema::table('sales_bill_items', function (Blueprint $table) {
                if (!Schema::hasColumn('sales_bill_items', 'gst_per')) $table->decimal('gst_per', 8, 2)->default(0);
                if (!Schema::hasColumn('sales_bill_items', 'taxable')) $table->decimal('taxable', 15, 2)->default(0);
                if (!Schema::hasColumn('sales_bill_items', 'gstty')) $table->string('gstty', 20)->nullable();
                if (!Schema::hasColumn('sales_bill_items', 'igstamt')) $table->decimal('igstamt', 15, 2)->default(0);
                if (!Schema::hasColumn('sales_bill_items', 'cgstamt')) $table->decimal('cgstamt', 15, 2)->default(0);
                if (!Schema::hasColumn('sales_bill_items', 'sgstamt')) $table->decimal('sgstamt', 15, 2)->default(0);
            });
        }

        // Add to purchase_bill_items
        if (Schema::hasTable('purchase_bill_items')) {
            Schema::table('purchase_bill_items', function (Blueprint $table) {
                if (!Schema::hasColumn('purchase_bill_items', 'gst_per')) $table->decimal('gst_per', 8, 2)->default(0);
                if (!Schema::hasColumn('purchase_bill_items', 'taxable')) $table->decimal('taxable', 15, 2)->default(0);
                if (!Schema::hasColumn('purchase_bill_items', 'gstty')) $table->string('gstty', 20)->nullable();
                if (!Schema::hasColumn('purchase_bill_items', 'igstamt')) $table->decimal('igstamt', 15, 2)->default(0);
                if (!Schema::hasColumn('purchase_bill_items', 'cgstamt')) $table->decimal('cgstamt', 15, 2)->default(0);
                if (!Schema::hasColumn('purchase_bill_items', 'sgstamt')) $table->decimal('sgstamt', 15, 2)->default(0);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('sale_details')) {
            Schema::table('sale_details', function (Blueprint $table) {
                $table->dropColumn(['gst_per', 'taxable', 'gstty', 'igstamt', 'cgstamt', 'sgstamt']);
            });
        }
        if (Schema::hasTable('sales_bill_items')) {
            Schema::table('sales_bill_items', function (Blueprint $table) {
                $table->dropColumn(['gst_per', 'taxable', 'gstty', 'igstamt', 'cgstamt', 'sgstamt']);
            });
        }
        if (Schema::hasTable('purchase_bill_items')) {
            Schema::table('purchase_bill_items', function (Blueprint $table) {
                $table->dropColumn(['gst_per', 'taxable', 'gstty', 'igstamt', 'cgstamt', 'sgstamt']);
            });
        }
    }
};
