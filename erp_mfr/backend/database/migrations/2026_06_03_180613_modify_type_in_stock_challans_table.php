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
        Schema::table('stock_challans', function (Blueprint $table) {
            $table->string('type', 50)->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('stock_challans', function (Blueprint $table) {
            $table->enum('type', [
                'cloth',        // Stock-In Cloth
                'cutting',      // Issue to Cutting
                'stitching',    // Issue for Stitch
                'ready',        // Stock-In Ready
                'wastage',      // Wastage Pieces Entry
                'wastage_sale', // Wastage Sale Entry
                'cloth_roll_gr',// GR of Cloth Roll
                'mix_shifting', // MIX Item Shifting
            ])->change();
        });
    }
};
