<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Train extends Model
{
    protected $fillable = [
        'train_number',
        'train_name',
        'source_station',
        'destination_station',
    ];

    public function stations()
    {
        return $this->belongsToMany(Station::class, 'train_stations')->withPivot('stop_order');
    }

    public function journeys()
    {
        return $this->hasMany(Journey::class);
    }
}
