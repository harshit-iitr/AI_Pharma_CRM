<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    protected $fillable = [
        'property_id',
        'room_number',
        'room_type',
        'total_beds',
        'available_beds',
        'rent_per_bed',
        'has_attached_bathroom',
        'has_balcony',
        'has_ac',
    ];

    protected $casts = [
        'total_beds' => 'integer',
        'available_beds' => 'integer',
        'rent_per_bed' => 'decimal:2',
        'has_attached_bathroom' => 'boolean',
        'has_balcony' => 'boolean',
        'has_ac' => 'boolean',
    ];

    public function property()
    {
        return $this->belongsTo(Property::class);
    }

    public function beds()
    {
        return $this->hasMany(Bed::class);
    }

    public function availabilities()
    {
        return $this->hasMany(RoomAvailability::class);
    }
}
