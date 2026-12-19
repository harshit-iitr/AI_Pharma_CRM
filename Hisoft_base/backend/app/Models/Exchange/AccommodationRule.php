<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class AccommodationRule extends Model
{
    protected $fillable = [
        'listing_id',
        'smoking_allowed',
        'alcohol_allowed',
        'pets_allowed',
        'late_entry_allowed',
        'opposite_gender_visitors_allowed',
        'custom_rules',
    ];

    protected $casts = [
        'smoking_allowed' => 'boolean',
        'alcohol_allowed' => 'boolean',
        'pets_allowed' => 'boolean',
        'late_entry_allowed' => 'boolean',
        'opposite_gender_visitors_allowed' => 'boolean',
    ];

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }
}
