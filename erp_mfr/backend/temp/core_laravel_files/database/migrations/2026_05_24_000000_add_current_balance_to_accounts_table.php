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
        Schema::table('accounts', function (Blueprint $table) {
            $table->decimal('current_balance', 15, 2)->default(0.00)->after('opening_balance');
            $table->string('current_balance_type', 10)->default('DR')->after('opening_balance_type');
        });

        // Initialize current_balance with opening_balance
        DB::statement('UPDATE accounts SET current_balance = opening_balance, current_balance_type = opening_balance_type');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('accounts', function (Blueprint $table) {
            $table->dropColumn(['current_balance', 'current_balance_type']);
        });
    }
};
