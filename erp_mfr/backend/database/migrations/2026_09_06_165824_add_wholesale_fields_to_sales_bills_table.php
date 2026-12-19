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
        Schema::table('sales_bills', function (Blueprint $table) {
            $table->string('type', 20)->default('garment')->after('id'); // garment or fabric
            $table->decimal('cgst_amount', 15, 2)->default(0)->after('tax_amount');
            $table->decimal('sgst_amount', 15, 2)->default(0)->after('cgst_amount');
            $table->decimal('igst_amount', 15, 2)->default(0)->after('sgst_amount');
            $table->decimal('commission_percent', 5, 2)->default(0)->after('igst_amount');
            $table->decimal('commission_amount', 15, 2)->default(0)->after('commission_percent');
        });

        Schema::table('sales_bill_items', function (Blueprint $table) {
            $table->decimal('quantity', 10, 2)->default(0)->change(); // change integer to decimal for fabric
            $table->decimal('cgst_percent', 5, 2)->default(0)->after('rate');
            $table->decimal('sgst_percent', 5, 2)->default(0)->after('cgst_percent');
            $table->decimal('igst_percent', 5, 2)->default(0)->after('sgst_percent');
            $table->decimal('cgst_amount', 10, 2)->default(0)->after('igst_percent');
            $table->decimal('sgst_amount', 10, 2)->default(0)->after('cgst_amount');
            $table->decimal('igst_amount', 10, 2)->default(0)->after('sgst_amount');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sales_bills', function (Blueprint $table) {
            $table->dropColumn(['type', 'cgst_amount', 'sgst_amount', 'igst_amount', 'commission_percent', 'commission_amount']);
        });

        Schema::table('sales_bill_items', function (Blueprint $table) {
            $table->dropColumn(['cgst_percent', 'sgst_percent', 'igst_percent', 'cgst_amount', 'sgst_amount', 'igst_amount']);
        });
    }
};
