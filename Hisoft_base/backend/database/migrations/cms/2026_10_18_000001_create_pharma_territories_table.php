<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Zones (top-level geography)
        Schema::create('pharma_zones', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Regions (under zones)
        Schema::create('pharma_regions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('zone_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->unsignedBigInteger('rm_user_id')->nullable(); // Regional Manager
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Areas (under regions)
        Schema::create('pharma_areas', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('region_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->unsignedBigInteger('asm_user_id')->nullable(); // Area Sales Manager
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Territories (under areas) — assigned to MRs
        Schema::create('pharma_territories', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('area_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->unsignedBigInteger('mr_user_id')->nullable(); // Medical Representative
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_territories');
        Schema::dropIfExists('pharma_areas');
        Schema::dropIfExists('pharma_regions');
        Schema::dropIfExists('pharma_zones');
    }
};
