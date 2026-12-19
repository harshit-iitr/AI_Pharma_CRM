<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    protected $fillable = [
        'listing_id',
        'sender_id',
        'receiver_id',
        'status',
        'message',
        'move_in_date',
        'budget_offered',
    ];

    protected $casts = [
        'move_in_date' => 'date',
        'budget_offered' => 'decimal:2',
    ];

    public function listing()
    {
        return $this->belongsTo(Listing::class);
    }

    public function sender()
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    public function receiver()
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }

    public function statusHistories()
    {
        return $this->hasMany(EnquiryStatusHistory::class);
    }

    public function conversation()
    {
        return $this->hasOne(Conversation::class);
    }
}
