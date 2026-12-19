<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('pharma_prompts')) {
            Schema::create('pharma_prompts', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('company_id')->nullable();
                $table->unsignedBigInteger('user_id')->nullable();
                $table->string('category', 60)->default('general');
                $table->string('title', 255);
                $table->text('description')->nullable();
                $table->text('prompt_text');
                $table->string('target_role', 50)->default('all');
                $table->string('suggested_action', 80)->nullable();
                $table->json('variables')->nullable();
                $table->boolean('is_system')->default(false);
                $table->boolean('is_favorite')->default(false);
                $table->integer('usage_count')->default(0);
                $table->string('tags', 255)->nullable();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('pharma_agent_messages')) {
            Schema::create('pharma_agent_messages', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('company_id')->nullable();
                $table->unsignedBigInteger('user_id');
                $table->string('session_id', 100)->nullable();
                $table->string('sender', 20)->default('user'); // user, assistant, system
                $table->text('message');
                $table->string('action_type', 80)->nullable();
                $table->json('action_data')->nullable();
                $table->string('model_used', 80)->nullable();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_agent_messages');
        Schema::dropIfExists('pharma_prompts');
    }
};
