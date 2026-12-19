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
        Schema::table('accounts', function (Blueprint $table) {
            if (!Schema::hasColumn('accounts', 'account_type')) {
                $table->string('account_type', 50)->nullable()->after('name');
            }
            if (!Schema::hasColumn('accounts', 'designation')) {
                $table->string('designation', 100)->nullable()->after('contact_person');
            }
            if (!Schema::hasColumn('accounts', 'photo_path')) {
                $table->string('photo_path', 255)->nullable()->after('status');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('accounts', function (Blueprint $table) {
            $table->dropColumn(['account_type', 'designation', 'photo_path']);
        });
    }
};
