<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class ListingStatusHistory extends Model
{
    protected $fillable = [
        'listing_id',
        'old_status',
        'new_status',
        'reason',
        'changed_by_user_id',
    ];

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }

    public function changedBy()
    {
        return $this->belongsTo(User::class, 'changed_by_user_id');
    }
}
