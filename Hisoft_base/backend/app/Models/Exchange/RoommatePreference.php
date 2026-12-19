<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class RoommatePreference extends Model
{
    protected $fillable = [
        'user_id',
        'preferred_gender',
        'preferred_age_min',
        'preferred_age_max',
        'lifestyle_must_haves',
    ];

    protected $casts = [
        'preferred_age_min' => 'integer',
        'preferred_age_max' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
