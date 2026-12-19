<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('roommate_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->foreignId('listing_id')->nullable()->constrained('listings')->noActionOnDelete();
            $table->decimal('budget_min', 12, 2)->default(0);
            $table->decimal('budget_max', 12, 2)->default(0);
            $table->string('preferred_city', 100);
            $table->string('preferred_localities', 255)->nullable();
            $table->date('move_in_date')->nullable();
            $table->string('occupation_status', 50)->default('working_professional'); // student, working_professional, self_employed, other
            $table->string('cleanliness_level', 50)->default('moderate'); // high, moderate, relaxed
            $table->string('sleep_schedule', 50)->default('flexible'); // early_bird, night_owl, flexible
            $table->string('noise_level', 50)->default('moderate'); // quiet, moderate, energetic
            $table->string('smoking_habit', 50)->default('no'); // no, yes, outside_only
            $table->string('pet_friendly', 50)->default('yes'); // yes, no, loves_pets
            $table->string('food_preference', 50)->default('non_veg_flexible'); // pure_veg, non_veg_flexible, vegan
            $table->string('work_from_home', 50)->default('hybrid'); // yes, hybrid, no
            $table->string('looking_type', 50)->default('need_room'); // have_room, need_room, shared_search
            $table->text('bio')->nullable();
            $table->timestamps();
        });

        Schema::create('roommate_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->string('preferred_gender', 50)->default('no_preference'); // men_only, women_only, no_preference
            $table->integer('preferred_age_min')->default(18);
            $table->integer('preferred_age_max')->default(60);
            $table->text('lifestyle_must_haves')->nullable();
            $table->timestamps();
        });

        Schema::create('compatibility_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_a_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('user_b_id')->constrained('users')->noActionOnDelete();
            $table->integer('score')->default(0); // 0 - 100%
            $table->string('match_tier', 50)->default('good'); // excellent, good, partial
            $table->text('reasons_json')->nullable();
            $table->timestamp('calculated_at');
            $table->timestamps();
            $table->unique(['user_a_id', 'user_b_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('compatibility_results');
        Schema::dropIfExists('roommate_preferences');
        Schema::dropIfExists('roommate_profiles');
    }
};
