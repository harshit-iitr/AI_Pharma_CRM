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
        // 1. Internship Enrollments Table
        if (!Schema::hasTable('internship_enrollments')) {
            Schema::create('internship_enrollments', function (Blueprint $table) {
                $table->id();
                $table->string('enrollment_id')->unique();
                $table->string('preview_cert_id')->nullable();
                $table->string('full_name');
                $table->string('email');
                $table->string('phone', 50);
                $table->string('college');
                $table->string('degree');
                $table->string('track');
                $table->string('duration');
                $table->string('mode')->default('Online');
                $table->string('internship_type')->default('free'); // 'free', 'paid'
                $table->string('payment_status')->default('free'); // 'free', 'unpaid', 'paid', 'pending'
                $table->string('portfolio_url', 500)->nullable();
                $table->text('statement')->nullable();
                $table->string('status')->default('Under Review'); // 'Under Review', 'Approved', 'Active', 'Completed'
                $table->text('admin_notes')->nullable();
                $table->timestamps();
            });
        }

        // 2. Internship Study Materials Table
        if (!Schema::hasTable('internship_materials')) {
            Schema::create('internship_materials', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('track'); // 'Python', 'Java', 'Full-Stack Web & ERP', 'AI & Machine Learning', 'Cloud & DevOps'
                $table->string('category')->default('Study Material'); // 'Study Material', 'Video Tutorial', 'Company Profile', 'Marketing Material'
                $table->string('level')->default('Beginner'); // 'Beginner', 'Intermediate', 'Advanced'
                $table->string('access_type')->default('free'); // 'free', 'paid'
                $table->text('short_description')->nullable();
                $table->longText('detailed_description')->nullable();
                $table->string('resource_url', 1000)->nullable(); // Video URL, PDF, Docs, GitHub link
                $table->string('duration', 100)->nullable(); // e.g. '45 mins', '4 Modules'
                $table->string('company_name')->nullable(); // e.g. 'Hyper InfoSoft Technologies', 'Oracle', 'Google'
                $table->longText('tags')->nullable(); // JSON array
                $table->boolean('is_published')->default(true);
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('internship_materials');
        Schema::dropIfExists('internship_enrollments');
    }
};
