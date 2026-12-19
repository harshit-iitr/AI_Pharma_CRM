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
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->string('stage')->default('todo');
            $table->string('tag')->nullable();
            $table->string('tag_class')->nullable();
            $table->string('assignee')->nullable();
            $table->string('date')->nullable();
            $table->string('milestone')->nullable();
            $table->string('task_list')->nullable();
            $table->string('priority')->default('Medium');
            $table->string('start_date')->nullable();
            $table->string('end_date')->nullable();
            $table->integer('progress')->default(0);
            $table->boolean('billable')->default(true);
            $table->string('custom_field')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
