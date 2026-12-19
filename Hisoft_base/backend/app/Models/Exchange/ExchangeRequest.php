<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class ExchangeRequest extends Model
{
    protected $fillable = [
        'exchange_offer_id',
        'requester_user_id',
        'offered_coach',
        'offered_berth',
        'offered_price',
        'coach_class',
        'priority',
        'pnr_number',
        'passenger_comment',
        'is_blocked',
        'is_agreed',
        'status',
        'message',
    ];

    protected $casts = [
        'is_blocked' => 'boolean',
        'is_agreed' => 'boolean',
        'offered_price' => 'integer',
    ];

    public function exchangeOffer()
    {
        return $this->belongsTo(ExchangeOffer::class);
    }

    public function requester()
    {
        return $this->belongsTo(User::class, 'requester_user_id');
    }

    public function mutualAgreement()
    {
        return $this->hasOne(MutualAgreement::class);
    }
}
