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
        // 1. Training Courses Table
        if (!Schema::hasTable('training_courses')) {
            Schema::create('training_courses', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('slug')->unique();
                $table->string('category')->default('Web & Enterprise');
                $table->string('duration')->default('6 Weeks');
                $table->integer('fee')->default(2499);
                $table->integer('original_fee')->default(4999);
                $table->string('badge')->nullable()->default('Certified');
                $table->text('description')->nullable();
                $table->longText('skills')->nullable(); // JSON
                $table->longText('syllabus')->nullable(); // JSON
                $table->boolean('is_active')->default(true);
                $table->timestamps();
            });
        }

        // 2. Training Study Materials Table (Free Preview vs Locked Paid)
        if (!Schema::hasTable('training_materials')) {
            Schema::create('training_materials', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('course_id');
                $table->string('title');
                $table->string('type')->default('pdf'); // 'pdf', 'video', 'notes', 'source_code'
                $table->string('file_url', 1000)->nullable();
                $table->string('file_size', 50)->nullable();
                $table->string('duration', 50)->nullable();
                $table->boolean('is_free')->default(false); // 1 = Free Preview for all, 0 = Locked (Enrollment Required)
                $table->text('description')->nullable();
                $table->integer('sort_order')->default(0);
                $table->boolean('is_published')->default(true);
                $table->timestamps();

                $table->index('course_id');
            });
        }

        // 3. Training Enrollments Table
        if (!Schema::hasTable('training_enrollments')) {
            Schema::create('training_enrollments', function (Blueprint $table) {
                $table->id();
                $table->string('enrollment_id')->unique();
                $table->unsignedBigInteger('course_id')->nullable();
                $table->string('course_title');
                $table->string('full_name');
                $table->string('email');
                $table->string('phone', 50);
                $table->string('college')->nullable();
                $table->string('degree')->nullable();
                $table->integer('amount')->default(2499);
                $table->string('payment_status')->default('pending'); // 'unpaid', 'pending', 'paid'
                $table->string('utr_number', 100)->nullable();
                $table->boolean('access_granted')->default(false);
                $table->string('status')->default('Active'); // 'Active', 'Completed', 'Cancelled'
                $table->text('admin_notes')->nullable();
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('training_enrollments');
        Schema::dropIfExists('training_materials');
        Schema::dropIfExists('training_courses');
    }
};
