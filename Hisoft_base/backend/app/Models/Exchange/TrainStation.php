<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class TrainStation extends Model
{
    protected $table = 'train_stations';

    protected $fillable = ['train_id', 'station_id', 'stop_order'];

    public function train()
    {
        return $this->belongsTo(Train::class);
    }

    public function station()
    {
        return $this->belongsTo(Station::class);
    }
}
