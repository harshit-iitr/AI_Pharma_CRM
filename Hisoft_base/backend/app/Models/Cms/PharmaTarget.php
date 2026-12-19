<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaTarget extends Model
{
    protected $fillable = [
        'company_id', 'user_id', 'territory_id', 'product_id', 'division_id',
        'target_month', 'target_year', 'period_type', 'target_value', 'target_units', 'set_by', 'notes'
    ];
    protected $casts = ['target_value' => 'float', 'target_units' => 'integer'];

    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function product() { return $this->belongsTo(PharmaProduct::class, 'product_id'); }
    public function division() { return $this->belongsTo(PharmaDivision::class, 'division_id'); }
    public function setBy() { return $this->belongsTo(User::class, 'set_by'); }
}
