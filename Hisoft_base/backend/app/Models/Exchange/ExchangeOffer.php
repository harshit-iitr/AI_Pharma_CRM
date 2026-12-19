<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ExchangeOffer extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id',
        'listing_id',
        'train_number',
        'train_name',
        'source_station',
        'destination_station',
        'exchange_from_station',
        'exchange_to_station',
        'journey_date',
        'coach',
        'current_berth',
        'berth_number',
        'desired_berth',
        'coach_class',
        'coach_preference',
        'priority',
        'exchange_price',
        'exchange_fee_percent',
        'exchange_fee_amount',
        'registration_fee',
        'pnr_number',
        'internal_comment',
        'is_name_blocked',
        'blocked_with_user_id',
        'tte_stamped_at',
        'tte_stamped_by',
        'tte_signature_data',
        'liability_disclaimer_accepted',
        'status',
        'description',
    ];

    protected $casts = [
        'journey_date' => 'date',
        'is_name_blocked' => 'boolean',
        'liability_disclaimer_accepted' => 'boolean',
        'tte_stamped_at' => 'datetime',
        'exchange_price' => 'integer',
        'exchange_fee_percent' => 'float',
        'exchange_fee_amount' => 'float',
        'registration_fee' => 'float',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function blockedWithUser()
    {
        return $this->belongsTo(User::class, 'blocked_with_user_id');
    }

    public function berthPreferences()
    {
        return $this->hasMany(BerthPreference::class);
    }

    public function requests()
    {
        return $this->hasMany(ExchangeRequest::class);
    }

    public function mutualAgreements()
    {
        return $this->hasMany(MutualAgreement::class);
    }

    public function conversations()
    {
        return $this->hasMany(Conversation::class);
    }
}
