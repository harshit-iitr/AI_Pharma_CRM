<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class UserProfile extends Model
{
    protected $fillable = [
        'user_id',
        'avatar',
        'bio',
        'gender',
        'gender_self_described',
        'date_of_birth',
        'city',
        'state',
        'occupation',
        'organization_name',
    ];

    protected $casts = [
        'date_of_birth' => 'date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
