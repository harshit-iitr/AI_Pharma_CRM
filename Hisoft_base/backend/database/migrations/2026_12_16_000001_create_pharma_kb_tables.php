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
                $table->string('category', 80)->default('company_policy')->index();
                $table->string('source_type', 40)->default('text');
                $table->string('source_url')->nullable();
                $table->string('file_name')->nullable();
                $table->unsignedInteger('chunk_count')->default(0);
                $table->string('status', 30)->default('indexed');
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('pharma_kb_chunks')) {
            Schema::create('pharma_kb_chunks', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('document_id')->index();
                $table->unsignedBigInteger('company_id')->nullable()->index();
                $table->unsignedInteger('chunk_index')->default(0);
                $table->longText('content');
                $table->longText('embedding')->nullable();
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
