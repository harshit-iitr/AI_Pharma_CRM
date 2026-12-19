<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Journey extends Model
{
    protected $fillable = ['train_id', 'journey_date'];

    protected $casts = [
        'journey_date' => 'date',
    ];

    public function train()
    {
        return $this->belongsTo(Train::class);
    }

    public function passengers()
    {
        return $this->hasMany(PassengerJourney::class);
    }
}
