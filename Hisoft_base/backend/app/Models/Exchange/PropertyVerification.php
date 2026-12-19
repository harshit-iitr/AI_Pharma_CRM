<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class PropertyVerification extends Model
{
    protected $fillable = [
        'property_id',
        'verified_by_user_id',
        'verification_status',
        'report_notes',
        'verified_at',
    ];

    protected $casts = [
        'verified_at' => 'datetime',
    ];

    public function property()
    {
        return $this->belongsTo(Property::class);
    }

    public function verifiedBy()
    {
        return $this->belongsTo(User::class, 'verified_by_user_id');
    }
}
