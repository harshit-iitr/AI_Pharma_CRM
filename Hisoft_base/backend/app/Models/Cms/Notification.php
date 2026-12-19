<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    protected $fillable = [
        'user_id', 'type', 'title', 'message', 'is_read',
        'related_type', 'related_id', 'action_url'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
