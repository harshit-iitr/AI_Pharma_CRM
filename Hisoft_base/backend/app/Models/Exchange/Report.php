<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = [
        'reporter_user_id',
        'reported_user_id',
        'listing_id',
        'exchange_offer_id',
        'reason',
        'details',
        'status',
        'resolution_notes',
    ];

    public function reporter()
    {
        return $this->belongsTo(User::class, 'reporter_user_id');
    }

    public function reportedUser()
    {
        return $this->belongsTo(User::class, 'reported_user_id');
    }

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }

    public function exchangeOffer()
    {
        return $this->belongsTo(ExchangeOffer::class);
    }
}
