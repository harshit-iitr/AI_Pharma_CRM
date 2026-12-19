<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stock_challan_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('stock_challan_id')->constrained()->cascadeOnDelete();
            $table->string('product_name', 100)->nullable();
            $table->integer('color')->nullable();
            $table->string('size', 50)->nullable();
            $table->decimal('quantity', 10, 2)->default(0);
            $table->decimal('rate', 10, 2)->default(0);
            $table->decimal('amount', 12, 2)->default(0);
            $table->decimal('net_price', 12, 2)->default(0);
            $table->decimal('discount', 8, 2)->default(0);
            $table->decimal('discount2', 8, 2)->default(0);
            $table->decimal('vat', 8, 2)->default(0);
            $table->decimal('free_quantity', 10, 2)->default(0);
            $table->decimal('avg_meter', 8, 2)->default(0);
            $table->decimal('wastage', 8, 2)->default(0);
            $table->decimal('rate_per_piece', 8, 2)->default(0);
            $table->string('unit', 50)->nullable();
            $table->string('barcode', 100)->nullable();
            $table->string('lot_number', 50)->nullable();
            $table->string('fabric', 100)->nullable();
            $table->string('remark', 255)->nullable();
            $table->integer('serial_number')->nullable();
            $table->date('entry_date')->nullable();
            $table->tinyInteger('status')->default(1);
            $table->timestamps();

            $table->index('stock_challan_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_challan_items');
    }
};
