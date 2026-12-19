<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Block extends Model
{
    protected $fillable = ['blocker_user_id', 'blocked_user_id', 'reason'];

    public function blocker()
    {
        return $this->belongsTo(User::class, 'blocker_user_id');
    }

    public function blocked()
    {
        return $this->belongsTo(User::class, 'blocked_user_id');
    }
}
