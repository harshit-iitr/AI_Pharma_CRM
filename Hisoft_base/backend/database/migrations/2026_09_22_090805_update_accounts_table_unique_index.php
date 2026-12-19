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
        try {
            \Illuminate\Support\Facades\DB::statement('ALTER TABLE `accounts` DROP INDEX `accounts_account_number_unique`');
        } catch (\Exception $e) {
            // Ignore if index doesn't exist
        }
        
        try {
            \Illuminate\Support\Facades\DB::statement('ALTER TABLE `accounts` ADD UNIQUE `accounts_account_number_company_id_unique`(`account_number`, `company_id`)');
        } catch (\Exception $e) {
            // Ignore if index already exists
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('accounts', function (Blueprint $table) {
            $table->dropUnique('accounts_account_number_company_id_unique');
            $table->unique('account_number', 'accounts_account_number_unique');
        });
    }
};
