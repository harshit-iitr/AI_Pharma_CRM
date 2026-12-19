<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaUserProfile extends Model
{
    protected $fillable = [
        'user_id', 'pharma_role', 'territory_id', 'area_id', 'region_id', 'zone_id',
        'employee_code', 'joining_date', 'hq_city', 'monthly_allowance'
    ];
    protected $casts = ['joining_date' => 'date', 'monthly_allowance' => 'float'];

    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function area() { return $this->belongsTo(PharmaArea::class, 'area_id'); }
    public function region() { return $this->belongsTo(PharmaRegion::class, 'region_id'); }
    public function zone() { return $this->belongsTo(PharmaZone::class, 'zone_id'); }
}
