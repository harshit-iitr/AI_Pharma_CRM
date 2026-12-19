<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaPerson extends Model
{
    protected $table = 'people';

    public const TYPES = [
        'doctor',
        'chemist',
        'mr',
        'rm',
        'am',
        'md',
        'ceo',
        'other',
    ];

    protected $fillable = [
        'company_id',
        'territory_id',
        'speciality_id',
        'user_id',
        'type',
        'sub_type',
        'name',
        'code',
        'phone',
        'email',
        'place',
        'address',
        'city',
        'state',
        'pincode',
        'qualification',
        'speciality_name',
        'category',
        'visit_frequency',
        'contact_person',
        'credit_limit',
        'credit_days',
        'meta',
        'notes',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'visit_frequency' => 'integer',
        'credit_limit' => 'float',
        'credit_days' => 'integer',
        'meta' => 'array',
    ];

    public function territory()
    {
        return $this->belongsTo(PharmaTerritory::class, 'territory_id');
    }

    public function speciality()
    {
        return $this->belongsTo(PharmaSpeciality::class, 'speciality_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function doctorVisits()
    {
        return $this->hasMany(PharmaDcrDoctorVisit::class, 'doctor_id');
    }

    public function chemistVisits()
    {
        return $this->hasMany(PharmaDcrChemistVisit::class, 'chemist_id');
    }

    public function samples()
    {
        return $this->hasMany(PharmaSample::class, 'doctor_id');
    }
}
