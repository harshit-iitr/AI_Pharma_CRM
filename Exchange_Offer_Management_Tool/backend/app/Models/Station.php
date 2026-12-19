<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Station extends Model
{
    protected $fillable = ['station_code', 'station_name', 'city', 'state'];

    public function trains()
    {
        return $this->belongsToMany(Train::class, 'train_stations')->withPivot('stop_order');
    }
}
