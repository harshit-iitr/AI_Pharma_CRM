<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Doctor Speciality Master
        Schema::create('pharma_specialities', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->nullable();
            $table->timestamps();
        });

        // HCP Doctor Master
        Schema::create('pharma_doctors', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->unsignedBigInteger('speciality_id')->nullable();
            $table->string('qualification')->nullable();
            $table->string('hospital_name')->nullable();
            $table->string('clinic_name')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('pincode', 10)->nullable();
            $table->string('phone', 20)->nullable();
            $table->string('email')->nullable();
            $table->string('category')->default('A'); // A, B, C
            $table->integer('visit_frequency')->default(2); // visits per month
            $table->boolean('is_active')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // Chemist / Stockist Master
        Schema::create('pharma_chemists', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->string('name');
            $table->string('code')->nullable();
            $table->enum('type', ['retail_chemist', 'stockist', 'super_stockist', 'hospital_pharmacy'])->default('retail_chemist');
            $table->string('drug_license_no')->nullable();
            $table->string('gst_no')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('pincode', 10)->nullable();
            $table->string('phone', 20)->nullable();
            $table->string('email')->nullable();
            $table->string('contact_person')->nullable();
            $table->decimal('credit_limit', 12, 2)->default(0);
            $table->integer('credit_days')->default(30);
            $table->boolean('is_active')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_chemists');
        Schema::dropIfExists('pharma_doctors');
        Schema::dropIfExists('pharma_specialities');
    }
};
