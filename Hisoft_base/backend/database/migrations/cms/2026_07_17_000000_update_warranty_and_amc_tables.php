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
        Schema::table('warranty_records', function (Blueprint $table) {
            if (!Schema::hasColumn('warranty_records', 'start_date')) {
                $table->date('start_date')->nullable();
            }
            if (!Schema::hasColumn('warranty_records', 'end_date')) {
                $table->date('end_date')->nullable();
            }
            if (!Schema::hasColumn('warranty_records', 'amount')) {
                $table->decimal('amount', 10, 2)->nullable();
            }
        });

        Schema::table('amc_records', function (Blueprint $table) {
            if (!Schema::hasColumn('amc_records', 'product_name')) {
                $table->string('product_name')->nullable();
            }
            if (!Schema::hasColumn('amc_records', 'serial_number')) {
                $table->string('serial_number')->nullable();
            }
            if (!Schema::hasColumn('amc_records', 'amc_type')) {
                $table->string('amc_type')->nullable();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('warranty_records', function (Blueprint $table) {
            $columns = [];
            if (Schema::hasColumn('warranty_records', 'start_date')) $columns[] = 'start_date';
            if (Schema::hasColumn('warranty_records', 'end_date')) $columns[] = 'end_date';
            if (Schema::hasColumn('warranty_records', 'amount')) $columns[] = 'amount';
            if (!empty($columns)) {
                $table->dropColumn($columns);
            }
        });

        Schema::table('amc_records', function (Blueprint $table) {
            $columns = [];
            if (Schema::hasColumn('amc_records', 'product_name')) $columns[] = 'product_name';
            if (Schema::hasColumn('amc_records', 'serial_number')) $columns[] = 'serial_number';
            if (Schema::hasColumn('amc_records', 'amc_type')) $columns[] = 'amc_type';
            if (!empty($columns)) {
                $table->dropColumn($columns);
            }
        });
    }
};
