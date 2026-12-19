<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaKbChunk extends Model
{
    protected $table = 'pharma_kb_chunks';

    protected $fillable = [
        'document_id',
        'company_id',
        'chunk_index',
        'content',
        'embedding',
    ];

    protected $casts = [
        'embedding' => 'array',
    ];

    public function document()
    {
        return $this->belongsTo(PharmaKbDocument::class, 'document_id');
    }
}
