<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class AccommodationPreference extends Model
{
    protected $fillable = [
        'listing_id',
        'tenant_type',
        'gender_policy',
        'min_stay_months',
    ];

    protected $casts = [
        'min_stay_months' => 'integer',
    ];

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }
}
