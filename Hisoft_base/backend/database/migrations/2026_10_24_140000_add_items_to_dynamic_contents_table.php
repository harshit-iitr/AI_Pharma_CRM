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
        if (!Schema::hasColumn('dynamic_contents', 'items')) {
            Schema::table('dynamic_contents', function (Blueprint $table) {
                $table->longText('items')->nullable()->after('detailed_description');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('dynamic_contents', 'items')) {
            Schema::table('dynamic_contents', function (Blueprint $table) {
                $table->dropColumn('items');
            });
        }
    }
};
