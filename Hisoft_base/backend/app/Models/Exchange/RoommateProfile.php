<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class RoommateProfile extends Model
{
    protected $fillable = [
        'user_id',
        'listing_id',
        'budget_min',
        'budget_max',
        'preferred_city',
        'preferred_localities',
        'move_in_date',
        'occupation_status',
        'cleanliness_level',
        'sleep_schedule',
        'noise_level',
        'smoking_habit',
        'pet_friendly',
        'food_preference',
        'work_from_home',
        'looking_type',
        'bio',
    ];

    protected $casts = [
        'budget_min' => 'decimal:2',
        'budget_max' => 'decimal:2',
        'move_in_date' => 'date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }
}
