<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaDcrDoctorVisit extends Model
{
    protected $table = 'pharma_dcr_doctor_visits';
    protected $fillable = ['dcr_id', 'doctor_id', 'visit_time', 'products_detailed', 'is_new_call', 'feedback', 'next_action'];
    protected $casts = ['is_new_call' => 'boolean', 'products_detailed' => 'array'];

    public function dcr() { return $this->belongsTo(PharmaDcr::class, 'dcr_id'); }
    public function doctor() { return $this->belongsTo(PharmaDoctor::class, 'doctor_id'); }
}
