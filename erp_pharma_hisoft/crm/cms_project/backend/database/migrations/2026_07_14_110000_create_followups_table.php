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
        if (!Schema::hasTable('followups')) {
            Schema::create('followups', function (Blueprint $table) {
                $table->id();
                $table->foreignId('lead_id')->nullable()->constrained('leads')->onDelete('cascade');
                $table->foreignId('customer_id')->nullable()->constrained('customers')->onDelete('cascade');
                $table->string('type')->default('Call'); // Call, WhatsApp, Meeting, Site Visit, Email
                $table->text('remarks');
                $table->dateTime('followup_date');
                $table->dateTime('next_followup_date')->nullable();
                $table->string('status')->default('Pending'); // Pending, Completed, Overdue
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
        Schema::dropIfExists('followups');
    }
};
