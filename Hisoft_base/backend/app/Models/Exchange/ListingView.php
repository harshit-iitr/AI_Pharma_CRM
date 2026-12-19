<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class ListingView extends Model
{
    public $timestamps = false;

    protected $fillable = ['listing_id', 'user_id', 'ip_address', 'viewed_at'];

    protected $casts = [
        'viewed_at' => 'datetime',
    ];

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
