<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InternshipMaterial extends Model
{
    use HasFactory;

    protected $table = 'internship_materials';

    protected $fillable = [
        'title',
        'track',
        'category',
        'level',
        'access_type',
        'short_description',
        'detailed_description',
        'resource_url',
        'duration',
        'company_name',
        'tags',
        'is_published',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_published' => 'boolean',
    ];
}
