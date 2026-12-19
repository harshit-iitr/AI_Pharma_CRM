<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Product Divisions
        Schema::create('pharma_divisions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Product Categories / Therapeutic Segments
        Schema::create('pharma_product_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->nullable();
            $table->string('segment')->nullable(); // Cardiology, Ortho, etc.
            $table->timestamps();
        });

        // Products / Brands Catalog
        Schema::create('pharma_products', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('division_id')->nullable();
            $table->unsignedBigInteger('category_id')->nullable();
            $table->string('name');
            $table->string('brand_name')->nullable();
            $table->string('generic_name')->nullable();
            $table->string('composition')->nullable();
            $table->string('pack_size')->nullable();
            $table->string('mrp')->nullable();
            $table->string('ptr')->nullable(); // Price to retailer
            $table->string('pts')->nullable(); // Price to stockist
            $table->string('unit')->default('strips');
            $table->boolean('is_sample')->default(false);
            $table->boolean('is_active')->default(true);
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_products');
        Schema::dropIfExists('pharma_product_categories');
        Schema::dropIfExists('pharma_divisions');
    }
};
