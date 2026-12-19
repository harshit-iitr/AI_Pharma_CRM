<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class CategoryField extends Model
{
    protected $fillable = [
        'category_id',
        'field_name',
        'field_label',
        'field_type',
        'is_required',
        'options_json',
    ];

    protected $casts = [
        'is_required' => 'boolean',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
