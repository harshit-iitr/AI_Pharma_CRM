<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trains', function (Blueprint $table) {
            $table->id();
            $table->string('train_number', 20)->unique();
            $table->string('train_name', 150);
            $table->string('source_station', 100);
            $table->string('destination_station', 100);
            $table->timestamps();
        });

        Schema::create('stations', function (Blueprint $table) {
            $table->id();
            $table->string('station_code', 20)->unique();
            $table->string('station_name', 150);
            $table->string('city', 100);
            $table->string('state', 100)->nullable();
            $table->timestamps();
        });

        Schema::create('train_stations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('train_id')->constrained('trains')->cascadeOnDelete();
            $table->foreignId('station_id')->constrained('stations')->cascadeOnDelete();
            $table->integer('stop_order')->default(1);
            $table->timestamps();
            $table->unique(['train_id', 'station_id']);
        });

        Schema::create('journeys', function (Blueprint $table) {
            $table->id();
            $table->foreignId('train_id')->constrained('trains')->cascadeOnDelete();
            $table->date('journey_date');
            $table->timestamps();
            $table->unique(['train_id', 'journey_date']);
        });

        Schema::create('passenger_journeys', function (Blueprint $table) {
            $table->id();
            $table->foreignId('journey_id')->constrained('journeys')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->noActionOnDelete();
            $table->string('coach', 20);
            $table->string('berth_number', 20);
            // PNR is stored hashed or masked for privacy protection - never exposed raw
            $table->string('pnr_hash', 64)->nullable();
            $table->timestamps();
        });

        Schema::create('exchange_offers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('listing_id')->nullable()->constrained('listings')->nullOnDelete();
            $table->string('train_number', 20);
            $table->string('train_name', 150);
            $table->string('source_station', 100);
            $table->string('destination_station', 100);
            $table->date('journey_date');
            $table->string('coach', 20);
            // Berths: Lower, Middle, Upper, Side Lower, Side Upper, Other
            $table->string('current_berth', 50);
            $table->string('desired_berth', 50); // Lower, Middle, Upper, Side Lower, Side Upper, Any
            $table->string('status', 30)->default('active'); // active, matched, agreed, closed, paused
            $table->text('description')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['train_number', 'journey_date', 'status']);
        });

        Schema::create('berth_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exchange_offer_id')->constrained('exchange_offers')->cascadeOnDelete();
            $table->string('preferred_berth', 50); // Lower, Side Lower, Middle, etc.
            $table->timestamps();
        });

        Schema::create('exchange_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exchange_offer_id')->constrained('exchange_offers')->cascadeOnDelete();
            $table->foreignId('requester_user_id')->constrained('users')->noActionOnDelete();
            $table->string('offered_coach', 20);
            $table->string('offered_berth', 50);
            $table->string('status', 30)->default('pending'); // pending, accepted, rejected, withdrawn, completed
            $table->text('message')->nullable();
            $table->timestamps();
        });

        Schema::create('mutual_agreements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exchange_offer_id')->constrained('exchange_offers')->noActionOnDelete();
            $table->foreignId('exchange_request_id')->constrained('exchange_requests')->noActionOnDelete();
            $table->foreignId('user_a_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('user_b_id')->constrained('users')->noActionOnDelete();
            $table->string('status', 30)->default('draft'); // draft, awaiting_consent, confirmed, cancelled
            $table->boolean('rules_disclaimer_accepted')->default(true);
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('agreement_consents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mutual_agreement_id')->constrained('mutual_agreements')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->noActionOnDelete();
            $table->boolean('has_consented')->default(false);
            $table->timestamp('consented_at')->nullable();
            $table->timestamps();
            $table->unique(['mutual_agreement_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agreement_consents');
        Schema::dropIfExists('mutual_agreements');
        Schema::dropIfExists('exchange_requests');
        Schema::dropIfExists('berth_preferences');
        Schema::dropIfExists('exchange_offers');
        Schema::dropIfExists('passenger_journeys');
        Schema::dropIfExists('journeys');
        Schema::dropIfExists('train_stations');
        Schema::dropIfExists('stations');
        Schema::dropIfExists('trains');
    }
};
