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
        Schema::create('purchase_bills', function (Blueprint $table) {
            $table->id();
            $table->integer('invoice_number')->unique();
            $table->date('invoice_date');
            
            // Supplier info (linked to accounts)
            $table->unsignedBigInteger('supplier_id')->nullable();
            
            // Amounts
            $table->decimal('total_quantity', 12, 2)->default(0);
            $table->decimal('gross_amount', 15, 2)->default(0);
            $table->decimal('discount_percent', 8, 2)->default(0);
            $table->decimal('discount_amount', 15, 2)->default(0);
            $table->decimal('cgst_amount', 15, 2)->default(0);
            $table->decimal('sgst_amount', 15, 2)->default(0);
            $table->decimal('igst_amount', 15, 2)->default(0);
            $table->decimal('tax_amount', 15, 2)->default(0); // Total tax
            $table->decimal('net_amount', 15, 2)->default(0);
            $table->decimal('paid_amount', 15, 2)->default(0);
            
            // Remark
            $table->text('remark')->nullable();
            
            // Company
            $table->unsignedBigInteger('company_id')->default(1);
            
            $table->timestamps();
            
            $table->foreign('supplier_id')->references('id')->on('accounts')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('purchase_bills');
    }
};
