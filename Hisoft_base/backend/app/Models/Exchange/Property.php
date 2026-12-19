<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    protected $fillable = [
        'listing_id',
        'property_name',
        'property_type',
        'total_floors',
        'total_rooms',
        'warden_available',
        'curfew_time',
        'visitor_policy',
        'food_provided',
        'food_type',
    ];

    protected $casts = [
        'warden_available' => 'boolean',
        'total_floors' => 'integer',
        'total_rooms' => 'integer',
    ];

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }

    public function rooms()
    {
        return $this->hasMany(Room::class);
    }

    public function facilities()
    {
        return $this->hasMany(PropertyFacility::class);
    }

    public function verifications()
    {
        return $this->hasMany(PropertyVerification::class);
    }
}
