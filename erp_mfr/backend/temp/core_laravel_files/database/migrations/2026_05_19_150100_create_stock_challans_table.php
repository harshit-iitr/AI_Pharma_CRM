<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stock_challans', function (Blueprint $table) {
            $table->id();
            $table->enum('type', [
                'cloth',        // Stock-In Cloth
                'cutting',      // Issue to Cutting
                'stitching',    // Issue for Stitch
                'ready',        // Stock-In Ready
                'wastage',      // Wastage Pieces Entry
                'wastage_sale', // Wastage Sale Entry
                'cloth_roll_gr',// GR of Cloth Roll
                'mix_shifting', // MIX Item Shifting
            ]);
            $table->string('challan_number', 50)->nullable();
            $table->date('challan_date')->nullable();
            $table->integer('purchase_number')->nullable();
            $table->string('lot_number', 50)->nullable();
            $table->string('design_number', 100)->nullable();
            $table->string('fabric', 100)->nullable();
            $table->decimal('mrp', 10, 2)->default(0);
            $table->decimal('quantity', 10, 2)->default(0);
            $table->decimal('amount', 12, 2)->default(0);
            $table->string('supplier_name', 100)->nullable();
            $table->string('issued_to', 100)->nullable();
            $table->foreignId('customer_id')->nullable()->constrained('accounts')->nullOnDelete();
            $table->integer('invoice_number')->nullable();
            $table->string('length', 50)->nullable();
            $table->integer('serial_number')->nullable();
            $table->tinyInteger('status')->default(1);
            $table->timestamps();

            $table->index('type');
            $table->index('challan_date');
            $table->index('lot_number');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_challans');
    }
};
