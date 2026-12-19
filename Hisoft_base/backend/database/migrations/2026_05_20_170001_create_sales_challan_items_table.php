<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sales_challan_items', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('sales_challan_id');
            $table->integer('serial_number')->default(0);
            
            // Product info
            $table->string('product_code', 50)->nullable();
            $table->string('product_name', 100)->nullable();
            $table->string('item_category', 50)->nullable();
            $table->string('size', 255)->nullable();
            $table->string('color', 50)->nullable();
            $table->string('manufacturer', 50)->nullable();
            $table->string('unit', 50)->default('Pcs');
            
            // Size breakdown (sz1-sz6)
            $table->integer('sz1')->default(0);
            $table->integer('sz2')->default(0);
            $table->integer('sz3')->default(0);
            $table->integer('sz4')->default(0);
            $table->integer('sz5')->default(0);
            $table->integer('sz6')->default(0);
            
            // Quantities
            $table->decimal('quantity', 12, 2)->default(0);
            $table->decimal('free_quantity', 12, 2)->default(0);
            
            // Pricing
            $table->decimal('mrp', 12, 2)->default(0);
            $table->decimal('rate', 12, 2)->default(0);
            $table->decimal('net_price', 12, 2)->default(0);
            $table->decimal('amount', 15, 2)->default(0);
            
            // Tax
            $table->decimal('vat_percent', 8, 2)->default(0);
            $table->decimal('cst_percent', 8, 2)->default(0);
            $table->decimal('discount_percent', 8, 2)->default(0);
            
            // Dispatch tracking
            $table->integer('qty_dispatched')->default(0);
            $table->integer('qty_dispatch_pending')->default(0);
            
            // Link to item master
            $table->unsignedBigInteger('item_id')->nullable();
            
            // Status (0 = active, 1 = returned, etc.)
            $table->integer('status')->default(0);
            
            $table->timestamps();
            
            $table->foreign('sales_challan_id')->references('id')->on('sales_challans')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sales_challan_items');
    }
};
