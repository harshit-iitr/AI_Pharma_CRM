<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class EnquiryStatusHistory extends Model
{
    protected $fillable = [
        'enquiry_id',
        'changed_by_user_id',
        'from_status',
        'to_status',
        'notes',
    ];

    public function enquiry()
    {
        return $this->belongsTo(Enquiry::class);
    }

    public function changedBy()
    {
        return $this->belongsTo(User::class, 'changed_by_user_id');
    }
}
