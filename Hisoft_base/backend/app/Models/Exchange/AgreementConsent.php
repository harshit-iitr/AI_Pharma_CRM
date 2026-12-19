<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class AgreementConsent extends Model
{
    protected $fillable = [
        'mutual_agreement_id',
        'user_id',
        'has_consented',
        'consented_at',
    ];

    protected $casts = [
        'has_consented' => 'boolean',
        'consented_at' => 'datetime',
    ];

    public function mutualAgreement()
    {
        return $this->belongsTo(MutualAgreement::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
