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
        $tables = [
            'items' => ['drop' => 'items_code_unique', 'add' => 'items_company_id_code_unique', 'columns' => '`company_id`, `code`'],
            'item_categories' => ['drop' => 'item_categories_name_unique', 'add' => 'item_categories_company_id_name_unique', 'columns' => '`company_id`, `name`'],
            'accounts' => ['drop' => 'accounts_account_number_unique', 'add' => 'accounts_company_id_account_number_unique', 'columns' => '`company_id`, `account_number`'],
            'account_types' => ['drop' => 'account_types_name_unique', 'add' => 'account_types_company_id_name_unique', 'columns' => '`company_id`, `name`']
        ];

        foreach ($tables as $tableName => $indexes) {
            try {
                \Illuminate\Support\Facades\DB::statement("ALTER TABLE `{$tableName}` DROP INDEX `{$indexes['drop']}`");
            } catch (\Exception $e) {
                // Ignore
            }
            
            try {
                \Illuminate\Support\Facades\DB::statement("ALTER TABLE `{$tableName}` ADD UNIQUE `{$indexes['add']}`({$indexes['columns']})");
            } catch (\Exception $e) {
                // Ignore
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('account_types', function (Blueprint $table) {
            $table->dropUnique('account_types_company_id_name_unique');
            $table->unique('name', 'account_types_name_unique');
        });

        Schema::table('accounts', function (Blueprint $table) {
            $table->dropUnique('accounts_company_id_account_number_unique');
            $table->unique('account_number', 'accounts_account_number_unique');
        });

        Schema::table('item_categories', function (Blueprint $table) {
            $table->dropUnique('item_categories_company_id_name_unique');
            $table->unique('name', 'item_categories_name_unique');
        });

        Schema::table('items', function (Blueprint $table) {
            $table->dropUnique('items_company_id_code_unique');
            $table->unique('code', 'items_code_unique');
        });
    }
};
