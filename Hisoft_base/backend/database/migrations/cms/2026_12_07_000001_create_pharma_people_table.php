<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Create unified `people` master table (leaves pharma_doctors & pharma_chemists untouched)
        if (!Schema::hasTable('people')) {
            Schema::create('people', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('company_id')->nullable()->index();
                $table->unsignedBigInteger('territory_id')->nullable()->index();
                $table->unsignedBigInteger('speciality_id')->nullable();
                $table->unsignedBigInteger('user_id')->nullable()->index();

                // Role / Person Type: doctor, chemist, mr, rm, am, md, ceo, other
                $table->string('type', 30)->default('doctor')->index();
                $table->string('sub_type', 50)->nullable();

                // Core Contact & Location Info
                $table->string('name')->index();
                $table->string('code', 50)->nullable();
                $table->string('phone', 25)->nullable();
                $table->string('email')->nullable();
                $table->string('place')->nullable(); // Clinic, hospital, shop, or office name
                $table->string('address')->nullable();
                $table->string('city', 100)->nullable()->index();
                $table->string('state', 100)->nullable();
                $table->string('pincode', 12)->nullable();

                // Pharma / Business Attributes
                $table->string('qualification', 100)->nullable();
                $table->string('speciality_name', 100)->nullable();
                $table->string('category', 10)->default('A'); // A, B, C
                $table->integer('visit_frequency')->default(2);
                $table->string('contact_person')->nullable();
                $table->decimal('credit_limit', 12, 2)->default(0);
                $table->integer('credit_days')->default(30);

                // Flexible JSON metadata (e.g. potential_boxes_per_week, drug_license_no, gst_no)
                $table->json('meta')->nullable();
                $table->text('notes')->nullable();
                $table->boolean('is_active')->default(true)->index();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('people');
    }
};
