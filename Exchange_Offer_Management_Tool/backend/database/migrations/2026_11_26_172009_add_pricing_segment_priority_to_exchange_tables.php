<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('exchange_offers', function (Blueprint $table) {
            $table->string('exchange_from_station', 100)->nullable();
            $table->string('exchange_to_station', 100)->nullable();
            $table->string('coach_class', 30)->default('AC'); // AC, Sleeper
            $table->string('coach_preference', 30)->default('any_coach'); // same_coach, any_coach
            $table->string('priority', 30)->default('Moderate'); // Urgent, High, Moderate
            $table->integer('exchange_price')->default(100); // 50, 100, 200, 300, 400, 500, etc.
            $table->decimal('exchange_fee_percent', 5, 2)->default(3.00); // 3% for AC, 5% for Sleeper
            $table->decimal('exchange_fee_amount', 8, 2)->default(3.00);
            $table->decimal('registration_fee', 8, 2)->default(10.00); // 10 Rs for registration
            $table->string('pnr_number', 20)->nullable();
            $table->text('internal_comment')->nullable(); // internal use comments
            $table->boolean('is_name_blocked')->default(false); // two passengers block their name for exchange
            $table->unsignedBigInteger('blocked_with_user_id')->nullable();
            $table->boolean('liability_disclaimer_accepted')->default(true);
        });

        Schema::table('exchange_requests', function (Blueprint $table) {
            $table->integer('offered_price')->nullable();
            $table->string('coach_class', 30)->nullable();
            $table->string('priority', 30)->nullable();
            $table->string('pnr_number', 20)->nullable();
            $table->text('passenger_comment')->nullable();
            $table->boolean('is_blocked')->default(false);
            $table->boolean('is_agreed')->default(false);
        });
    }

    public function down(): void
    {
        Schema::table('exchange_requests', function (Blueprint $table) {
            $table->dropColumn([
                'offered_price',
                'coach_class',
                'priority',
                'pnr_number',
                'passenger_comment',
                'is_blocked',
                'is_agreed',
            ]);
        });

        Schema::table('exchange_offers', function (Blueprint $table) {
            $table->dropColumn([
                'exchange_from_station',
                'exchange_to_station',
                'coach_class',
                'coach_preference',
                'priority',
                'exchange_price',
                'exchange_fee_percent',
                'exchange_fee_amount',
                'registration_fee',
                'pnr_number',
                'internal_comment',
                'is_name_blocked',
                'blocked_with_user_id',
                'liability_disclaimer_accepted',
            ]);
        });
    }
};
