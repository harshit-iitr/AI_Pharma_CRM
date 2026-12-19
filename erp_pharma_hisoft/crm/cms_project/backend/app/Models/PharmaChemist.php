<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PharmaChemist extends Model
{
    protected $fillable = [
        'company_id', 'territory_id', 'name', 'code', 'type', 'drug_license_no', 'gst_no',
        'address', 'city', 'state', 'pincode', 'phone', 'email', 'contact_person',
        'credit_limit', 'credit_days', 'is_active', 'notes'
    ];
    protected $casts = ['is_active' => 'boolean', 'credit_limit' => 'float', 'credit_days' => 'integer'];

    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function visits() { return $this->hasMany(PharmaDcrChemistVisit::class, 'chemist_id'); }
}
