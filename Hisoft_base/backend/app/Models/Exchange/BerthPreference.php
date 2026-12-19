<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class BerthPreference extends Model
{
    protected $fillable = ['exchange_offer_id', 'preferred_berth'];

    public function exchangeOffer()
    {
        return $this->belongsTo(ExchangeOffer::class);
    }
}
