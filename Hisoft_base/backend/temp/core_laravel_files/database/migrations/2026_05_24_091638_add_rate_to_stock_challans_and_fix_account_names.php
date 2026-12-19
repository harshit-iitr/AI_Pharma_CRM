<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (!Schema::hasColumn('stock_challans', 'rate')) {
            Schema::table('stock_challans', function (Blueprint $table) {
                $table->decimal('rate', 10, 2)->default(0.00)->after('mrp');
            });
        }

        // Clean up any remaining 'Unknown' account names
        DB::statement("UPDATE accounts SET name = head_name WHERE name = 'Unknown' OR name IS NULL OR name = ''");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('stock_challans', 'rate')) {
            Schema::table('stock_challans', function (Blueprint $table) {
                $table->dropColumn('rate');
            });
        }
    }
};
