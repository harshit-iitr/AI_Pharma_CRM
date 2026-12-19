<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Drop old empty sales table safely
        \DB::statement('SET FOREIGN_KEY_CHECKS=0');
        Schema::dropIfExists('sale_details');
        Schema::dropIfExists('sales');
        \DB::statement('SET FOREIGN_KEY_CHECKS=1');

        Schema::create('sales', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_number', 50)->nullable();
            $table->date('invoice_date');
            $table->string('customer_name', 255)->nullable();
            $table->string('mobile_no', 20)->nullable();
            $table->string('tin', 50)->nullable();
            $table->string('order_no', 50)->nullable();
            $table->string('challan_no', 50)->nullable();
            $table->string('lr_no', 50)->nullable();
            $table->string('city', 100)->nullable();
            $table->string('state', 100)->nullable();
            $table->string('agent_name', 255)->nullable();
            $table->string('transporter_name', 255)->nullable();
            $table->enum('sale_type', ['cash', 'credit', 'challan'])->default('cash');
            $table->string('card_slip_no', 50)->nullable();
            $table->decimal('total_qty', 10, 2)->default(0);
            $table->decimal('total_amount', 14, 2)->default(0);
            $table->decimal('discount_percent', 6, 2)->default(0);
            $table->decimal('discount_amount', 14, 2)->default(0);
            $table->decimal('add_tax_percent', 6, 2)->default(0);
            $table->decimal('tax_amount', 14, 2)->default(0);
            $table->decimal('packing', 10, 2)->default(0);
            $table->decimal('freight', 10, 2)->default(0);
            $table->decimal('net_amount', 14, 2)->default(0);
            $table->text('remark')->nullable();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->timestamps();

            $table->index('invoice_date');
            $table->index('company_id');
        });

        Schema::create('sale_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sale_id')->constrained('sales')->cascadeOnDelete();
            $table->string('barcode', 100)->nullable();
            $table->string('design_no', 100)->nullable();
            $table->string('size', 50)->nullable();
            $table->string('color', 100)->nullable();
            $table->decimal('mrp', 10, 2)->default(0);
            $table->decimal('qty', 10, 2)->default(1);
            $table->decimal('amount', 14, 2)->default(0);
            // Link back to the stock_challan_item for tracking
            $table->unsignedBigInteger('stock_challan_item_id')->nullable();
            $table->integer('serial_number')->nullable();
            $table->timestamps();

            $table->index('sale_id');
            $table->index('barcode');
            $table->index('stock_challan_item_id');
        });

        // Add sold_qty to stock_challan_items to track sold pieces (if not exists)
        if (!Schema::hasColumn('stock_challan_items', 'sold_qty')) {
            Schema::table('stock_challan_items', function (Blueprint $table) {
                $table->decimal('sold_qty', 10, 2)->default(0)->after('quantity');
            });
        }
    }

    public function down(): void
    {
        Schema::table('stock_challan_items', function (Blueprint $table) {
            $table->dropColumn('sold_qty');
        });
        Schema::dropIfExists('sale_details');
        Schema::dropIfExists('sales');
    }
};
