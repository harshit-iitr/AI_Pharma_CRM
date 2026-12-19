<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DynamicContent extends Model
{
    use HasFactory;

    protected $fillable = [
        'page',
        'section',
        'heading',
        'sub_heading',
        'para',
        'brief',
        'short_description',
        'detailed_description',
        'items',
    ];

    protected $casts = [
        'items' => 'array',
    ];
}
