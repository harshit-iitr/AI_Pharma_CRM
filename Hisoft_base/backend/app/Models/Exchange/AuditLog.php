<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class AuditLog extends Model
{
    protected $fillable = [
        'user_id',
        'action',
        'entity_type',
        'entity_id',
        'ip_address',
        'details_json',
    ];

    protected $casts = [
        'details_json' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
