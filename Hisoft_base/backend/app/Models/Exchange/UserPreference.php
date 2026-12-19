<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class UserPreference extends Model
{
    protected $fillable = [
        'user_id',
        'roommate_gender_preference',
        'notifications_email',
        'notifications_sms',
        'notifications_push',
    ];

    protected $casts = [
        'notifications_email' => 'boolean',
        'notifications_sms' => 'boolean',
        'notifications_push' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
