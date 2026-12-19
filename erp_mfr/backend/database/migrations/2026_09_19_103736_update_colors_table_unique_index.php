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
            \Illuminate\Support\Facades\DB::statement('ALTER TABLE `colors` DROP INDEX `colors_name_unique`');
        } catch (\Exception $e) {
            // Ignore
        }
        
        try {
            \Illuminate\Support\Facades\DB::statement('ALTER TABLE `colors` ADD UNIQUE `colors_name_company_id_unique`(`name`, `company_id`)');
        } catch (\Exception $e) {
            // Ignore
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('colors', function (Blueprint $table) {
            $table->dropUnique('colors_name_company_id_unique');
            $table->unique('name', 'colors_name_unique');
        });
    }
};
