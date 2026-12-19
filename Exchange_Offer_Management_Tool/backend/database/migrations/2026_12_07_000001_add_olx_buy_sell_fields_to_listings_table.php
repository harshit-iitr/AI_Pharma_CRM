<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('listings', function (Blueprint $table) {
            $table->string('item_category', 60)->nullable();
            $table->string('item_condition', 30)->nullable();
            $table->string('brand_model', 100)->nullable();
            $table->string('purchase_year', 20)->nullable();
            $table->boolean('is_negotiable')->default(true);
            $table->boolean('bill_available')->default(false);
        });
    }

    public function down(): void
    {
        Schema::table('listings', function (Blueprint $table) {
            $table->dropColumn([
                'item_category',
                'item_condition',
                'brand_model',
                'purchase_year',
                'is_negotiable',
                'bill_available',
            ]);
        });
    }
};
