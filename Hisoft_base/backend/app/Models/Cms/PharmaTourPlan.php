<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaTourPlan extends Model
{
    protected $fillable = [
        'company_id', 'user_id', 'territory_id', 'approved_by', 'plan_month', 'plan_year',
        'status', 'remarks', 'approval_notes', 'submitted_at', 'approved_at'
    ];
    protected $casts = ['submitted_at' => 'datetime', 'approved_at' => 'datetime'];

    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function approvedBy() { return $this->belongsTo(User::class, 'approved_by'); }
    public function details() { return $this->hasMany(PharmaTourPlanDetail::class, 'tour_plan_id'); }
}
