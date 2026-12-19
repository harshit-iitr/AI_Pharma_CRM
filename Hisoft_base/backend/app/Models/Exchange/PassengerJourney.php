<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class PassengerJourney extends Model
{
    protected $fillable = [
        'journey_id',
        'user_id',
        'coach',
        'berth_number',
        'pnr_hash',
    ];

    protected $hidden = ['pnr_hash'];

    public function journey()
    {
        return $this->belongsTo(Journey::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
