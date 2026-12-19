<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class PrivacySetting extends Model
{
    protected $fillable = [
        'user_id',
        'show_phone_to_matches',
        'show_email_publicly',
        'show_gender_publicly',
        'allow_direct_messages',
    ];

    protected $casts = [
        'show_phone_to_matches' => 'boolean',
        'show_email_publicly' => 'boolean',
        'show_gender_publicly' => 'boolean',
        'allow_direct_messages' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
