<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tour Plans — monthly plan submitted by MR
        Schema::create('pharma_tour_plans', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('user_id'); // MR
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->unsignedBigInteger('approved_by')->nullable(); // ASM
            $table->integer('plan_month'); // 1-12
            $table->integer('plan_year');
            $table->enum('status', ['draft', 'submitted', 'approved', 'rejected'])->default('draft');
            $table->text('remarks')->nullable();
            $table->text('approval_notes')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        // Tour Plan Details — one row per day of the plan
        Schema::create('pharma_tour_plan_details', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tour_plan_id');
            $table->date('visit_date');
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->string('area_name')->nullable();
            $table->enum('type', ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training'])->default('hq');
            $table->text('planned_doctors')->nullable(); // JSON: array of doctor IDs
            $table->text('planned_chemists')->nullable(); // JSON: array of chemist IDs
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // Daily Call Reports (DCR)
        Schema::create('pharma_dcr', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('company_id')->nullable();
            $table->unsignedBigInteger('user_id'); // MR
            $table->unsignedBigInteger('territory_id')->nullable();
            $table->unsignedBigInteger('tour_plan_detail_id')->nullable();
            $table->date('visit_date');
            $table->enum('work_type', ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training'])->default('hq');
            $table->integer('total_doctors_called')->default(0);
            $table->integer('total_chemists_called')->default(0);
            $table->decimal('total_expense', 10, 2)->default(0);
            $table->text('remarks')->nullable();
            $table->boolean('is_submitted')->default(false);
            $table->timestamp('submitted_at')->nullable();
            $table->timestamps();
        });

        // DCR — Doctor Visit Details
        Schema::create('pharma_dcr_doctor_visits', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('dcr_id');
            $table->unsignedBigInteger('doctor_id');
            $table->time('visit_time')->nullable();
            $table->text('products_detailed')->nullable(); // JSON: [{product_id, rx_potential}]
            $table->boolean('is_new_call')->default(false);
            $table->text('feedback')->nullable();
            $table->text('next_action')->nullable();
            $table->timestamps();
        });

        // DCR — Chemist Visit Details
        Schema::create('pharma_dcr_chemist_visits', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('dcr_id');
            $table->unsignedBigInteger('chemist_id');
            $table->decimal('order_value', 10, 2)->default(0);
            $table->text('products_ordered')->nullable(); // JSON
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // DCR — Expenses
        Schema::create('pharma_dcr_expenses', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('dcr_id');
            $table->enum('type', ['travel', 'lodging', 'food', 'misc'])->default('travel');
            $table->string('description')->nullable();
            $table->decimal('amount', 10, 2)->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_dcr_expenses');
        Schema::dropIfExists('pharma_dcr_chemist_visits');
        Schema::dropIfExists('pharma_dcr_doctor_visits');
        Schema::dropIfExists('pharma_dcr');
        Schema::dropIfExists('pharma_tour_plan_details');
        Schema::dropIfExists('pharma_tour_plans');
    }
};
