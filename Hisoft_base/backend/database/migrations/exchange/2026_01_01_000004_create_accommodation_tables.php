<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->unique()->constrained('listings')->cascadeOnDelete();
            $table->string('property_name', 150);
            $table->string('property_type', 50); // apartment, independent_house, villa, hostel_building, pg_facility
            $table->integer('total_floors')->default(1);
            $table->integer('total_rooms')->default(1);
            $table->boolean('warden_available')->default(false);
            $table->string('curfew_time', 50)->nullable();
            $table->string('visitor_policy', 255)->nullable();
            $table->string('food_provided', 50)->default('none'); // none, breakfast, breakfast_dinner, all_meals
            $table->string('food_type', 50)->default('both'); // veg, non_veg, both
            $table->timestamps();
        });

        Schema::create('rooms', function (Blueprint $table) {
            $table->id();
            $table->foreignId('property_id')->constrained('properties')->cascadeOnDelete();
            $table->string('room_number', 50)->nullable();
            $table->string('room_type', 50)->default('shared'); // single, double_sharing, triple_sharing, four_sharing, master
            $table->integer('total_beds')->default(1);
            $table->integer('available_beds')->default(1);
            $table->decimal('rent_per_bed', 12, 2)->default(0);
            $table->boolean('has_attached_bathroom')->default(false);
            $table->boolean('has_balcony')->default(false);
            $table->boolean('has_ac')->default(false);
            $table->timestamps();
        });

        Schema::create('beds', function (Blueprint $table) {
            $table->id();
            $table->foreignId('room_id')->constrained('rooms')->cascadeOnDelete();
            $table->string('bed_label', 50); // Bed 1, Bed 2, Bed A, etc.
            $table->string('status', 30)->default('available'); // available, occupied, reserved
            $table->timestamps();
        });

        Schema::create('room_availability', function (Blueprint $table) {
            $table->id();
            $table->foreignId('room_id')->constrained('rooms')->cascadeOnDelete();
            $table->date('date');
            $table->boolean('is_available')->default(true);
            $table->timestamps();
            $table->unique(['room_id', 'date']);
        });

        Schema::create('accommodation_rules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->unique()->constrained('listings')->cascadeOnDelete();
            $table->boolean('smoking_allowed')->default(false);
            $table->boolean('alcohol_allowed')->default(false);
            $table->boolean('pets_allowed')->default(false);
            $table->boolean('late_entry_allowed')->default(false);
            $table->boolean('opposite_gender_visitors_allowed')->default(false);
            $table->text('custom_rules')->nullable();
            $table->timestamps();
        });

        Schema::create('accommodation_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->unique()->constrained('listings')->cascadeOnDelete();
            $table->string('tenant_type', 50)->default('all'); // students_only, working_professionals_only, all
            $table->string('gender_policy', 50)->default('no_preference'); // boys_only, girls_only, unisex_co_living, no_preference
            $table->integer('min_stay_months')->default(1);
            $table->timestamps();
        });

        Schema::create('property_facilities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('property_id')->constrained('properties')->cascadeOnDelete();
            $table->string('facility_name', 100);
            $table->boolean('is_available')->default(true);
            $table->timestamps();
        });

        Schema::create('property_verifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('property_id')->constrained('properties')->cascadeOnDelete();
            $table->foreignId('verified_by_user_id')->nullable()->constrained('users')->noActionOnDelete();
            $table->string('verification_status', 30)->default('pending'); // pending, verified, rejected
            $table->text('report_notes')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
        });

        Schema::create('property_visits', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('owner_id')->constrained('users')->noActionOnDelete();
            $table->date('visit_date');
            $table->string('time_slot', 50); // e.g. 10:00 AM - 11:00 AM
            $table->string('status', 30)->default('requested'); // requested, confirmed, rescheduled, completed, cancelled
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('property_visits');
        Schema::dropIfExists('property_verifications');
        Schema::dropIfExists('property_facilities');
        Schema::dropIfExists('accommodation_preferences');
        Schema::dropIfExists('accommodation_rules');
        Schema::dropIfExists('room_availability');
        Schema::dropIfExists('beds');
        Schema::dropIfExists('rooms');
        Schema::dropIfExists('properties');
    }
};
