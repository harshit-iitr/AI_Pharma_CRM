<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Targets — monthly/yearly product×territory targets
        Schema::create('pharma_targets', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('user_id'); // MR or ASM
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->unsignedBigInteger('product_id')->nullable();
            $table->unsignedBigInteger('division_id')->nullable();
            $table->integer('target_month')->nullable(); // 1-12, null = yearly
            $table->integer('target_year');
            $table->enum('period_type', ['monthly', 'yearly'])->default('monthly');
            $table->decimal('target_value', 14, 2)->default(0); // Revenue target
            $table->integer('target_units')->default(0);       // Units target
            $table->unsignedBigInteger('set_by')->nullable();  // Manager who set
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // Achievements — monthly actual achieved values
        Schema::create('pharma_achievements', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->unsignedBigInteger('product_id')->nullable();
            $table->integer('period_month'); // 1-12
            $table->integer('period_year');
            $table->decimal('achieved_value', 14, 2)->default(0);
            $table->integer('achieved_units')->default(0);
            $table->decimal('growth_pct', 8, 2)->default(0); // vs same period last year
            $table->timestamps();
        });

        // Sample Distribution Tracking
        Schema::create('pharma_samples', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('user_id'); // MR
            $table->unsignedBigInteger('dcr_id')->nullable();
            $table->unsignedBigInteger('doctor_id')->nullable();
            $table->unsignedBigInteger('product_id');
            $table->integer('quantity');
            $table->string('lot_number')->nullable();
            $table->date('expiry_date')->nullable();
            $table->date('distributed_on');
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // Joint Working — ASM plans joint visits with MR
        Schema::create('pharma_joint_works', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('asm_id');   // ASM
            $table->unsignedBigInteger('mr_id');    // MR
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->date('work_date');
            $table->enum('status', ['planned', 'completed', 'cancelled'])->default('planned');
            $table->text('remarks')->nullable();
            $table->text('feedback')->nullable(); // Post-visit feedback
            $table->timestamps();
        });

        // Pharma User roles — maps user to pharma-specific role
        Schema::create('pharma_user_profiles', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id')->unique();
            $table->enum('pharma_role', ['mr', 'asm', 'rm', 'director', 'ceo', 'admin'])->default('mr');
            $table->unsignedBigInteger('territory_id')->nullable();  // for MR
            $table->unsignedBigInteger('area_id')->nullable();       // for ASM
            $table->unsignedBigInteger('region_id')->nullable();     // for RM
            $table->unsignedBigInteger('zone_id')->nullable();       // for Director
            $table->string('employee_code')->nullable();
            $table->date('joining_date')->nullable();
            $table->string('hq_city')->nullable();
            $table->decimal('monthly_allowance', 10, 2)->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_user_profiles');
        Schema::dropIfExists('pharma_joint_works');
        Schema::dropIfExists('pharma_samples');
        Schema::dropIfExists('pharma_achievements');
        Schema::dropIfExists('pharma_targets');
    }
};
