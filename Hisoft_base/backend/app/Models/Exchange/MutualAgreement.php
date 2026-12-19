<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class MutualAgreement extends Model
{
    protected $fillable = [
        'exchange_offer_id',
        'exchange_request_id',
        'user_a_id',
        'user_b_id',
        'status',
        'rules_disclaimer_accepted',
        'confirmed_at',
    ];

    protected $casts = [
        'rules_disclaimer_accepted' => 'boolean',
        'confirmed_at' => 'datetime',
    ];

    public function exchangeOffer()
    {
        return $this->belongsTo(ExchangeOffer::class);
    }

    public function exchangeRequest()
    {
        return $this->belongsTo(ExchangeRequest::class);
    }

    public function userA()
    {
        return $this->belongsTo(User::class, 'user_a_id');
    }

    public function userB()
    {
        return $this->belongsTo(User::class, 'user_b_id');
    }

    public function consents()
    {
        return $this->hasMany(AgreementConsent::class);
    }
}
