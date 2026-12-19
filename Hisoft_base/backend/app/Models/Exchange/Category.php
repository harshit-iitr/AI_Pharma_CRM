<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'icon',
        'badge',
        'description',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function listings()
    {
        return $this->hasMany(Listing::class);
    }

    public function fields()
    {
        return $this->hasMany(CategoryField::class);
    }
}
