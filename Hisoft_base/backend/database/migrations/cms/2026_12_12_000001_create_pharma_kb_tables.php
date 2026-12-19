<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('pharma_kb_documents')) {
            Schema::create('pharma_kb_documents', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('company_id')->nullable()->index();
                $table->unsignedBigInteger('created_by')->nullable();
                $table->string('title');
                $table->string('category', 64)->default('company_policy'); // company_policy, medicine_policy, product_monograph, other
                $table->string('source_type', 32)->default('text'); // upload, url, text
                $table->string('source_url')->nullable();
                $table->string('file_name')->nullable();
                $table->integer('chunk_count')->default(0);
                $table->string('status', 32)->default('ready'); // ready, failed
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('pharma_kb_chunks')) {
            Schema::create('pharma_kb_chunks', function (Blueprint $table) {
                $table->id();
                $table->foreignId('document_id')->constrained('pharma_kb_documents')->onDelete('cascade');
                $table->unsignedBigInteger('company_id')->nullable()->index();
                $table->integer('chunk_index')->default(0);
                $table->longText('content');
                $table->longText('embedding')->nullable(); // JSON array of floats from Gemini text-embedding-004
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('pharma_kb_chunks');
        Schema::dropIfExists('pharma_kb_documents');
    }
};
