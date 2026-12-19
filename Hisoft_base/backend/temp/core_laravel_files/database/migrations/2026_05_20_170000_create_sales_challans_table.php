<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sales_challans', function (Blueprint $table) {
            $table->id();
            $table->integer('invoice_number')->unique();
            $table->date('invoice_date');
            $table->string('challan_number', 50)->nullable();
            $table->date('challan_date')->nullable();
            
            // Customer info (linked to accounts)
            $table->unsignedBigInteger('customer_id')->nullable();
            $table->string('customer_name', 100)->nullable();
            $table->string('customer_address', 100)->nullable();
            $table->string('customer_phone', 50)->nullable();
            
            // Transporter & LR
            $table->string('transporter_name', 100)->nullable();
            $table->string('lr_number', 50)->nullable();
            $table->date('lr_date')->nullable();
            
            // Agent / Sales Rep
            $table->string('agent_name', 100)->nullable();
            $table->unsignedBigInteger('agent_id')->nullable();
            
            // Sale type: CS (Cash), CR (Credit), CH (Delivery Challan)
            $table->string('sale_type', 10)->default('CR');
            
            // Amounts
            $table->decimal('total_quantity', 12, 2)->default(0);
            $table->decimal('gross_amount', 15, 2)->default(0);
            $table->decimal('discount_percent', 8, 2)->default(0);
            $table->decimal('discount_amount', 15, 2)->default(0);
            $table->decimal('tax_percent', 8, 2)->default(0);
            $table->decimal('tax_amount', 15, 2)->default(0);
            $table->decimal('freight_charges', 15, 2)->default(0);
            $table->decimal('packing_charges', 15, 2)->default(0);
            $table->decimal('other_charges', 15, 2)->default(0);
            $table->decimal('net_amount', 15, 2)->default(0);
            $table->decimal('paid_amount', 15, 2)->default(0);
            
            // Remark
            $table->text('remark')->nullable();
            
            // Status
            $table->boolean('is_billed')->default(false);
            $table->unsignedBigInteger('company_id')->default(1);
            
            $table->timestamps();
            
            $table->foreign('customer_id')->references('id')->on('accounts')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sales_challans');
    }
};
