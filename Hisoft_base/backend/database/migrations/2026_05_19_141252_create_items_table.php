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
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->string('code', 50)->unique()->nullable();
            $table->string('name', 100);
            $table->foreignId('category_id')->nullable()->constrained('item_categories');
            $table->string('batch_number', 50)->nullable();
            
            // Pricing
            $table->decimal('mrp', 10, 2)->default(0);
            $table->decimal('purchase_rate', 10, 2)->default(0);
            $table->decimal('sale_rate', 10, 2)->default(0);
            
            // Taxes
            $table->decimal('vat_percentage', 5, 2)->default(0);
            $table->decimal('cst_percentage', 5, 2)->default(0);
            
            // Inventory
            $table->decimal('current_qty', 10, 2)->default(0);
            $table->string('unit', 50)->nullable();
            $table->string('location', 50)->nullable();
            
            // Sizes
            $table->integer('sz1')->default(0);
            $table->integer('sz2')->default(0);
            $table->integer('sz3')->default(0);
            $table->integer('sz4')->default(0);
            $table->integer('sz5')->default(0);
            $table->integer('sz6')->default(0);
            
            $table->date('manufacture_date')->nullable();
            $table->date('expiry_date')->nullable();
            
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
