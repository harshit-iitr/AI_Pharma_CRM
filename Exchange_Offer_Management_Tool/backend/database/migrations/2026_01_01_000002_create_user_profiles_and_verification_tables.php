<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->string('avatar')->nullable();
            $table->text('bio')->nullable();
            // Privacy-conscious voluntary gender values
            $table->string('gender', 50)->default('prefer_not_to_say'); // male, female, non_binary, prefer_not_to_say, self_described
            $table->string('gender_self_described', 100)->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('city', 100)->nullable();
            $table->string('state', 100)->nullable();
            $table->string('occupation', 100)->nullable(); // student, working_professional, self_employed, other
            $table->string('organization_name', 150)->nullable();
            $table->timestamps();
        });

        Schema::create('user_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->string('roommate_gender_preference', 50)->default('no_preference'); // men_only, women_only, mixed, no_preference
            $table->boolean('notifications_email')->default(true);
            $table->boolean('notifications_sms')->default(false);
            $table->boolean('notifications_push')->default(true);
            $table->timestamps();
        });

        Schema::create('privacy_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->boolean('show_phone_to_matches')->default(false);
            $table->boolean('show_email_publicly')->default(false);
            $table->boolean('show_gender_publicly')->default(false);
            $table->boolean('allow_direct_messages')->default(true);
            $table->timestamps();
        });

        Schema::create('user_verifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('id_type', 50); // aadhaar, driving_license, passport, student_id, employment_badge
            $table->string('document_masked_number', 50)->nullable();
            $table->string('document_path')->nullable();
            $table->string('status', 30)->default('pending'); // pending, verified, rejected
            $table->text('admin_notes')->nullable();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->noActionOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
        });

        Schema::create('blocks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('blocker_user_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('blocked_user_id')->constrained('users')->noActionOnDelete();
            $table->string('reason', 255)->nullable();
            $table->timestamps();
            $table->unique(['blocker_user_id', 'blocked_user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blocks');
        Schema::dropIfExists('user_verifications');
        Schema::dropIfExists('privacy_settings');
        Schema::dropIfExists('user_preferences');
        Schema::dropIfExists('user_profiles');
    }
};
