<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class PharmaDoctor extends Model
{
    protected $table = 'people';

    protected $fillable = [
        'company_id', 'territory_id', 'speciality_id', 'user_id', 'type', 'sub_type',
        'name', 'code', 'phone', 'email', 'place', 'address', 'city', 'state', 'pincode',
        'qualification', 'speciality_name', 'category', 'visit_frequency',
        'hospital_name', 'clinic_name', 'meta', 'notes', 'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'visit_frequency' => 'integer',
        'meta' => 'array',
    ];

    protected static function booted(): void
    {
        static::addGlobalScope('type_doctor', function (Builder $builder) {
            $builder->where('people.type', 'doctor');
        });

        static::creating(function ($model) {
            $model->type = 'doctor';
        });
    }

    public function getHospitalNameAttribute(): ?string
    {
        return $this->attributes['place'] ?? null;
    }

    public function setHospitalNameAttribute($value): void
    {
        if (!empty($value)) {
            $this->attributes['place'] = $value;
        }
    }

    public function getClinicNameAttribute(): ?string
    {
        return $this->attributes['place'] ?? null;
    }

    public function setClinicNameAttribute($value): void
    {
        if (!empty($value) && empty($this->attributes['place'])) {
            $this->attributes['place'] = $value;
        }
    }

    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function speciality() { return $this->belongsTo(PharmaSpeciality::class, 'speciality_id'); }
    public function visits() { return $this->hasMany(PharmaDcrDoctorVisit::class, 'doctor_id'); }
    public function samples() { return $this->hasMany(PharmaSample::class, 'doctor_id'); }
}
