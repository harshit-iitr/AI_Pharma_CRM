<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaPrompt extends Model
{
    protected $table = 'pharma_prompts';

    protected $fillable = [
        'company_id',
        'user_id',
        'category',
        'title',
        'description',
        'prompt_text',
        'target_role',
        'suggested_action',
        'variables',
        'is_system',
        'is_favorite',
        'usage_count',
        'tags'
    ];

    protected $casts = [
        'variables' => 'array',
        'is_system' => 'boolean',
        'is_favorite' => 'boolean',
        'usage_count' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
