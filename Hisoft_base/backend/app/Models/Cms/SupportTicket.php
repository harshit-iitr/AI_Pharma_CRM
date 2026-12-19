<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;

class SupportTicket extends Model
{
    protected $fillable = [
        'ticket_number', 'customer_id', 'title', 'description',
        'priority', 'status', 'category', 'assigned_to', 'resolved_at'
    ];

    protected $casts = ['resolved_at' => 'datetime'];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
    public function assignedUser()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
