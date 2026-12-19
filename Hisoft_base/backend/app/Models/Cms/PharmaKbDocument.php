<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaKbDocument extends Model
{
    protected $table = 'pharma_kb_documents';

    protected $fillable = [
        'company_id',
        'created_by',
        'title',
        'category',
        'source_type',
        'source_url',
        'file_name',
        'chunk_count',
        'status',
    ];

    public function chunks()
    {
        return $this->hasMany(PharmaKbChunk::class, 'document_id');
    }
}
