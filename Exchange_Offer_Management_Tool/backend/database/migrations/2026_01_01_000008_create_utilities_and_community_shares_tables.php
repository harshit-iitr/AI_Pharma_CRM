<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('utility_records', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->cascadeOnDelete();
            $table->string('utility_type', 50)->index(); // maid_tracker, ac_electricity_split, water_tanker_split, rent_split, deposit_settlement
            $table->string('title', 200);
            $table->decimal('summary_amount', 12, 2)->nullable();
            $table->string('status', 30)->default('active'); // active, settled, archived
            $table->longText('data_json'); // stores full structured parameters & records
            $table->timestamps();

            $table->index(['user_id', 'utility_type']);
        });

        Schema::create('community_shares', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->cascadeOnDelete();
            $table->string('share_type', 50)->index(); // food_share, parcel_share, cab_pool, cook_share, furniture_swap, box_swap, item_share, pet_sitting
            $table->string('title', 200);
            $table->text('description')->nullable();
            $table->string('location_or_route', 255)->nullable();
            $table->string('target_date', 50)->nullable();
            $table->string('contact_info', 100)->nullable();
            $table->string('cost_or_share', 100)->nullable();
            $table->string('status', 30)->default('active'); // active, fulfilled, closed
            $table->longText('meta_json')->nullable();
            $table->timestamps();

            $table->index(['share_type', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('community_shares');
        Schema::dropIfExists('utility_records');
    }
};
