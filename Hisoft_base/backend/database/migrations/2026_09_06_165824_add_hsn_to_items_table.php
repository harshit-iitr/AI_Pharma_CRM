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
        Schema::table('items', function (Blueprint $table) {
            $table->string('hsn_code', 20)->nullable()->after('name');
            $table->decimal('cgst_percent', 5, 2)->default(0)->after('cst_percentage');
            $table->decimal('sgst_percent', 5, 2)->default(0)->after('cgst_percent');
            $table->decimal('igst_percent', 5, 2)->default(0)->after('sgst_percent');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('items', function (Blueprint $table) {
            $table->dropColumn(['hsn_code', 'cgst_percent', 'sgst_percent', 'igst_percent']);
        });
    }
};
