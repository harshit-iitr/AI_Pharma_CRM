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
        if (Schema::hasTable('internship_enrollments')) {
            Schema::table('internship_enrollments', function (Blueprint $table) {
                if (!Schema::hasColumn('internship_enrollments', 'payment_reference')) {
                    $table->string('payment_reference', 100)->nullable()->after('payment_status');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('internship_enrollments')) {
            Schema::table('internship_enrollments', function (Blueprint $table) {
                if (Schema::hasColumn('internship_enrollments', 'payment_reference')) {
                    $table->dropColumn('payment_reference');
                }
            });
        }
    }
};
