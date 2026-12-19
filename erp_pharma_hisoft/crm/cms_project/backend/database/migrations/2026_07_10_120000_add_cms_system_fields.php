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
        // 1. Add max_users to companies table
        if (Schema::hasTable('companies')) {
            Schema::table('companies', function (Blueprint $table) {
                if (!Schema::hasColumn('companies', 'max_users')) {
                    $table->integer('max_users')->default(5);
                }
            });
        }

        // 2. Add company_id to users table
        if (Schema::hasTable('users')) {
            Schema::table('users', function (Blueprint $table) {
                if (!Schema::hasColumn('users', 'company_id')) {
                    $table->foreignId('company_id')->nullable()->constrained('companies')->onDelete('set null');
                }
            });
        }

        // 3. Add fields and user_id to customers table
        if (Schema::hasTable('customers')) {
            Schema::table('customers', function (Blueprint $table) {
                if (!Schema::hasColumn('customers', 'remark')) {
                    $table->text('remark')->nullable();
                }
                if (!Schema::hasColumn('customers', 'date')) {
                    $table->date('date')->nullable();
                }
                if (!Schema::hasColumn('customers', 'followup_stage')) {
                    $table->string('followup_stage')->nullable();
                }
                if (!Schema::hasColumn('customers', 'user_id')) {
                    // Note: 'users' table foreign key
                    $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('customers')) {
            Schema::table('customers', function (Blueprint $table) {
                $table->dropForeign(['user_id']);
                $table->dropColumn(['remark', 'date', 'followup_stage', 'user_id']);
            });
        }

        if (Schema::hasTable('users')) {
            Schema::table('users', function (Blueprint $table) {
                $table->dropForeign(['company_id']);
                $table->dropColumn(['company_id']);
            });
        }

        if (Schema::hasTable('companies')) {
            Schema::table('companies', function (Blueprint $table) {
                $table->dropColumn(['max_users']);
            });
        }
    }
};
