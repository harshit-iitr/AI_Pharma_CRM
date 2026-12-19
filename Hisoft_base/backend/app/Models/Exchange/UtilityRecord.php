<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class UtilityRecord extends Model
{
    protected $fillable = [
        'user_id',
        'utility_type',
        'title',
        'summary_amount',
        'status',
        'data_json',
    ];

    protected $casts = [
        'summary_amount' => 'decimal:2',
        'data_json' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
