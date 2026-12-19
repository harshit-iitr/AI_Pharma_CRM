<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaAgentMessage extends Model
{
    protected $table = 'pharma_agent_messages';

    protected $fillable = [
        'company_id',
        'user_id',
        'session_id',
        'sender',
        'message',
        'action_type',
        'action_data',
        'model_used'
    ];

    protected $casts = [
        'action_data' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
