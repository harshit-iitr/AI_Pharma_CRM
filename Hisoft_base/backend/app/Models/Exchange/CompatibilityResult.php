<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class CompatibilityResult extends Model
{
    protected $fillable = [
        'user_a_id',
        'user_b_id',
        'score',
        'match_tier',
        'reasons_json',
        'calculated_at',
    ];

    protected $casts = [
        'score' => 'integer',
        'reasons_json' => 'array',
        'calculated_at' => 'datetime',
    ];

    public function userA()
    {
        return $this->belongsTo(User::class, 'user_a_id');
    }

    public function userB()
    {
        return $this->belongsTo(User::class, 'user_b_id');
    }
}
