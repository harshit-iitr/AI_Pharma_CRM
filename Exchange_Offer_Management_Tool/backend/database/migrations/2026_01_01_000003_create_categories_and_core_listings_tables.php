<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('slug', 100)->unique();
            $table->string('icon', 100)->nullable();
            $table->string('badge', 50)->nullable();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('category_fields', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('categories')->cascadeOnDelete();
            $table->string('field_name', 100);
            $table->string('field_label', 100);
            $table->string('field_type', 50); // text, number, select, multiselect, boolean, date
            $table->boolean('is_required')->default(false);
            $table->text('options_json')->nullable();
            $table->timestamps();
        });

        Schema::create('amenities', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('icon', 100)->nullable();
            $table->string('category_slug', 50)->default('all');
            $table->timestamps();
        });

        Schema::create('listings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('category_id')->constrained('categories');
            $table->string('title', 200);
            $table->string('slug', 220)->unique();
            $table->text('description');
            $table->string('city', 100);
            $table->string('locality', 150);
            $table->string('approx_address', 255)->nullable();
            $table->decimal('price', 12, 2)->default(0);
            $table->decimal('deposit', 12, 2)->nullable();
            $table->string('status', 30)->default('active'); // active, pending, paused, closed, rejected
            // Privacy-conscious and occupancy policy
            $table->string('occupancy_type', 50)->default('single'); // single, double, triple, four, multiple, private, shared, family
            $table->string('occupancy_policy', 50)->default('no_preference'); // men_only, women_only, mixed, no_preference, family_only
            $table->date('available_from')->nullable();
            $table->integer('minimum_stay_months')->default(1);
            $table->string('furnishing_status', 50)->default('semi_furnished'); // furnished, semi_furnished, unfurnished
            $table->boolean('is_featured')->default(false);
            $table->unsignedBigInteger('views_count')->default(0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['category_id', 'status', 'city']);
        });

        Schema::create('listing_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->string('image_url');
            $table->boolean('is_primary')->default(false);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('listing_amenities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->foreignId('amenity_id')->constrained('amenities')->cascadeOnDelete();
            $table->timestamps();
            $table->unique(['listing_id', 'amenity_id']);
        });

        Schema::create('listing_status_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->string('old_status', 30)->nullable();
            $table->string('new_status', 30);
            $table->string('reason', 255)->nullable();
            $table->foreignId('changed_by_user_id')->constrained('users')->noActionOnDelete();
            $table->timestamps();
        });

        Schema::create('saved_listings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->timestamps();
            $table->unique(['user_id', 'listing_id']);
        });

        Schema::create('listing_views', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained('users')->noActionOnDelete();
            $table->string('ip_address', 45)->nullable();
            $table->timestamp('viewed_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('listing_views');
        Schema::dropIfExists('saved_listings');
        Schema::dropIfExists('listing_status_histories');
        Schema::dropIfExists('listing_amenities');
        Schema::dropIfExists('listing_images');
        Schema::dropIfExists('listings');
        Schema::dropIfExists('amenities');
        Schema::dropIfExists('category_fields');
        Schema::dropIfExists('categories');
    }
};
