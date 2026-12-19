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
        if (!Schema::hasTable('leads')) {
            Schema::create('leads', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('company_name')->nullable();
                $table->string('phone');
                $table->string('email')->nullable();
                $table->string('source')->default('Website'); // Website, Reference, Social Media, Google Ads
                $table->string('priority')->default('Medium'); // Low, Medium, High
                $table->string('status')->default('New'); // New, Contacted, Interested, Lost, Won
                $table->text('lost_reason')->nullable();
                $table->foreignId('assigned_user_id')->nullable()->constrained('users')->onDelete('set null');
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
