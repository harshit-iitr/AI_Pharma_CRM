<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

use App\Traits\LogsActivity;

class Lead extends Model
{
    use HasFactory, LogsActivity;

    protected $fillable = [
        'name',
        'company_name',
        'phone',
        'email',
        'source',
        'priority',
        'status',
        'lost_reason',
        'assigned_user_id',
        'notes',
        'category',
        'location',
        'requirements',
        'expected_close_date',
        'lead_value',
    ];

    public function assignedUser()
    {
        return $this->belongsTo(User::class, 'assigned_user_id');
    }

    public function followups()
    {
        return $this->hasMany(Followup::class);
    }
}
