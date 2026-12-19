<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained('listings')->cascadeOnDelete();
            $table->foreignId('sender_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('receiver_id')->constrained('users')->noActionOnDelete();
            // Statuses required: Pending, Shortlisted, Accepted for Discussion, Visit Scheduled, Approved, Rejected, Withdrawn, Expired, Closed
            $table->string('status', 40)->default('Pending');
            $table->text('message');
            $table->date('move_in_date')->nullable();
            $table->decimal('budget_offered', 12, 2)->nullable();
            $table->timestamps();

            $table->index(['listing_id', 'status']);
            $table->index(['receiver_id', 'status']);
        });

        Schema::create('enquiry_status_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('enquiry_id')->constrained('enquiries')->cascadeOnDelete();
            $table->foreignId('changed_by_user_id')->constrained('users')->noActionOnDelete();
            $table->string('from_status', 40)->nullable();
            $table->string('to_status', 40);
            $table->string('notes', 255)->nullable();
            $table->timestamps();
        });

        Schema::create('matches', function (Blueprint $table) {
            $table->id();
            $table->string('source_type', 50); // listing, train_offer, flatmate_profile
            $table->unsignedBigInteger('source_id');
            $table->unsignedBigInteger('target_id');
            $table->integer('score')->default(0);
            $table->string('match_level', 50); // Excellent Match, Good Match, Partial Match
            $table->text('match_details_json')->nullable();
            $table->timestamps();
        });

        Schema::create('conversations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->nullable()->constrained('listings')->noActionOnDelete();
            $table->foreignId('exchange_offer_id')->nullable()->constrained('exchange_offers')->noActionOnDelete();
            $table->foreignId('enquiry_id')->nullable()->constrained('enquiries')->noActionOnDelete();
            $table->foreignId('created_by_user_id')->constrained('users')->noActionOnDelete();
            $table->timestamp('last_message_at')->nullable();
            $table->timestamps();
        });

        Schema::create('conversation_participants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->constrained('conversations')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->noActionOnDelete();
            $table->boolean('is_blocked')->default(false);
            $table->timestamp('last_read_at')->nullable();
            $table->timestamps();
            $table->unique(['conversation_id', 'user_id']);
        });

        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->constrained('conversations')->cascadeOnDelete();
            $table->foreignId('sender_id')->constrained('users')->noActionOnDelete();
            $table->text('message_text');
            $table->string('attachment_url')->nullable();
            $table->boolean('is_read')->default(false);
            $table->timestamps();

            $table->index(['conversation_id', 'created_at']);
        });

        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('type', 50); // enquiry, train_offer, message, system, visit, verification
            $table->string('title', 150);
            $table->text('message');
            $table->string('action_url', 255)->nullable();
            $table->boolean('is_read')->default(false);
            $table->timestamp('read_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'is_read']);
        });

        Schema::create('reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('reporter_user_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('reported_user_id')->nullable()->constrained('users')->noActionOnDelete();
            $table->foreignId('listing_id')->nullable()->constrained('listings')->noActionOnDelete();
            $table->foreignId('exchange_offer_id')->nullable()->constrained('exchange_offers')->noActionOnDelete();
            $table->string('reason', 150);
            $table->text('details');
            $table->string('status', 30)->default('pending'); // pending, investigated, action_taken, dismissed
            $table->text('resolution_notes')->nullable();
            $table->timestamps();
        });

        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->nullable()->constrained('listings')->noActionOnDelete();
            $table->foreignId('reviewer_user_id')->constrained('users')->noActionOnDelete();
            $table->foreignId('reviewee_user_id')->constrained('users')->noActionOnDelete();
            $table->integer('rating')->default(5); // 1-5
            $table->text('comment');
            $table->string('status', 30)->default('published'); // published, pending, hidden
            $table->timestamps();
        });

        Schema::create('support_tickets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('ticket_number', 50)->unique();
            $table->string('subject', 200);
            $table->string('category', 100);
            $table->string('priority', 30)->default('medium'); // low, medium, high, urgent
            $table->string('status', 30)->default('open'); // open, in_progress, resolved, closed
            $table->text('description');
            $table->timestamps();
        });

        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->noActionOnDelete();
            $table->string('action', 100);
            $table->string('entity_type', 100);
            $table->unsignedBigInteger('entity_id')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->text('details_json')->nullable();
            $table->timestamps();
        });

        Schema::create('system_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 100)->unique();
            $table->text('value')->nullable();
            $table->string('type', 50)->default('string'); // string, boolean, integer, json
            $table->string('description', 255)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('system_settings');
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('support_tickets');
        Schema::dropIfExists('reviews');
        Schema::dropIfExists('reports');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('messages');
        Schema::dropIfExists('conversation_participants');
        Schema::dropIfExists('conversations');
        Schema::dropIfExists('matches');
        Schema::dropIfExists('enquiry_status_histories');
        Schema::dropIfExists('enquiries');
    }
};
