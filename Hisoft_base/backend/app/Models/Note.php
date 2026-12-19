<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    use HasFactory;

    protected $fillable = ['type', 'title', 'content', 'items', 'mediaUrl', 'color'];
    
    protected $casts = [
        'items' => 'array',
    ];
}
