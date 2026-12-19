<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaTourPlanDetail extends Model
{
    protected $fillable = [
        'tour_plan_id', 'visit_date', 'territory_id', 'area_name', 'type',
        'planned_doctors', 'planned_chemists', 'notes'
    ];
    protected $casts = [
        'visit_date' => 'date',
        'planned_doctors' => 'array',
        'planned_chemists' => 'array',
    ];

    public function tourPlan() { return $this->belongsTo(PharmaTourPlan::class, 'tour_plan_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
}
