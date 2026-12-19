<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class CommunityShare extends Model
{
    protected $fillable = [
        'user_id',
        'share_type',
        'title',
        'description',
        'location_or_route',
        'target_date',
        'contact_info',
        'cost_or_share',
        'status',
        'meta_json',
    ];

    protected $casts = [
        'meta_json' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
