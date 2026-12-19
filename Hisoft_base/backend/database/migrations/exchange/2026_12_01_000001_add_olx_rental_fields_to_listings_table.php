<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('listings', function (Blueprint $table) {
            $table->string('bhk_type', 50)->nullable()->after('occupancy_type');
            $table->integer('carpet_area_sqft')->nullable()->after('bhk_type');
            $table->string('floor_number', 50)->nullable()->after('carpet_area_sqft');
            $table->boolean('parking_available')->default(false)->after('floor_number');
            $table->string('listed_by', 30)->default('owner')->after('parking_available');
            $table->string('contact_phone', 30)->nullable()->after('listed_by');
        });
    }

    public function down(): void
    {
        Schema::table('listings', function (Blueprint $table) {
            $table->dropColumn([
                'bhk_type',
                'carpet_area_sqft',
                'floor_number',
                'parking_available',
                'listed_by',
                'contact_phone',
            ]);
        });
    }
};
