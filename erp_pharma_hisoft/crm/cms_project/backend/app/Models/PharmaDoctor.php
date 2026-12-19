<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PharmaDoctor extends Model
{
    protected $fillable = [
        'company_id', 'territory_id', 'name', 'code', 'speciality_id', 'qualification',
        'hospital_name', 'clinic_name', 'address', 'city', 'state', 'pincode',
        'phone', 'email', 'category', 'visit_frequency', 'is_active', 'notes'
    ];
    protected $casts = ['is_active' => 'boolean'];

    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function speciality() { return $this->belongsTo(PharmaSpeciality::class, 'speciality_id'); }
    public function visits() { return $this->hasMany(PharmaDcrDoctorVisit::class, 'doctor_id'); }
    public function samples() { return $this->hasMany(PharmaSample::class, 'doctor_id'); }
}
