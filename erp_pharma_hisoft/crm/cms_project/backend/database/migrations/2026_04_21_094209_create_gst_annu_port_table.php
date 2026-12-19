<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up()
{
    Schema::create('gst_annu_port', function (Blueprint $table) {
        $table->id();
        $table->string('mth');
        $table->string('yr');
        $table->decimal('taxable', 10, 2)->default(0);
        $table->decimal('igst', 10, 2)->default(0);
        $table->decimal('sgst', 10, 2)->default(0);
        $table->decimal('cgst', 10, 2)->default(0);
        $table->decimal('bill_amount', 10, 2)->default(0);
        $table->timestamps();

        $table->unique(['mth', 'yr']); // 🔥 important
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('gst_annu_port');
    }
  
};

