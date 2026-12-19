<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

use App\Traits\LogsActivity;

class Followup extends Model
{
    use HasFactory, LogsActivity;

    protected $fillable = [
        'lead_id',
        'customer_id',
        'type',
        'remarks',
        'followup_date',
        'next_followup_date',
        'status',
        'assigned_user_id',
    ];

    protected $casts = [
        'followup_date' => 'datetime',
        'next_followup_date' => 'datetime',
    ];

    public function lead()
    {
        return $this->belongsTo(Lead::class);
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function assignedUser()
    {
        return $this->belongsTo(User::class, 'assigned_user_id');
    }
}
