<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('saved_searches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('label', 150);
            $table->string('category_slug', 100)->nullable();
            $table->string('city', 100)->nullable();
            $table->string('bhk_type', 50)->nullable();
            $table->decimal('max_price', 12, 2)->nullable();
            $table->boolean('owner_only')->default(false);
            $table->boolean('parking_only')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['user_id', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('saved_searches');
    }
};
