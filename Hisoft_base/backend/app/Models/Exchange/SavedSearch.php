<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class SavedSearch extends Model
{
    protected $fillable = [
        'user_id',
        'label',
        'category_slug',
        'city',
        'bhk_type',
        'max_price',
        'owner_only',
        'parking_only',
        'is_active',
    ];

    protected $casts = [
        'max_price' => 'decimal:2',
        'owner_only' => 'boolean',
        'parking_only' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
