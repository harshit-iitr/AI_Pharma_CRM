<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class PropertyFacility extends Model
{
    protected $fillable = ['property_id', 'facility_name', 'is_available'];

    protected $casts = [
        'is_available' => 'boolean',
    ];

    public function property()
    {
        return $this->belongsTo(Property::class);
    }
}
