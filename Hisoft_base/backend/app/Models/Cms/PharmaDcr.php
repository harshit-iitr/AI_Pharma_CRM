<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaDcr extends Model
{
    protected $table = 'pharma_dcr';
    protected $fillable = [
        'company_id', 'user_id', 'territory_id', 'tour_plan_detail_id', 'visit_date',
        'work_type', 'total_doctors_called', 'total_chemists_called', 'total_expense',
        'remarks', 'is_submitted', 'submitted_at'
    ];
    protected $casts = [
        'is_submitted' => 'boolean',
        'visit_date' => 'date',
        'submitted_at' => 'datetime',
        'total_expense' => 'float',
    ];

    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function doctorVisits() { return $this->hasMany(PharmaDcrDoctorVisit::class, 'dcr_id'); }
    public function chemistVisits() { return $this->hasMany(PharmaDcrChemistVisit::class, 'dcr_id'); }
    public function expenses() { return $this->hasMany(PharmaDcrExpense::class, 'dcr_id'); }
    public function samples() { return $this->hasMany(PharmaSample::class, 'dcr_id'); }
}
