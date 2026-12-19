<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaAchievement extends Model
{
    protected $fillable = [
        'company_id', 'user_id', 'territory_id', 'product_id', 'period_month', 'period_year',
        'achieved_value', 'achieved_units', 'growth_pct'
    ];
    protected $casts = ['achieved_value' => 'float', 'growth_pct' => 'float'];

    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function product() { return $this->belongsTo(PharmaProduct::class, 'product_id'); }
}
