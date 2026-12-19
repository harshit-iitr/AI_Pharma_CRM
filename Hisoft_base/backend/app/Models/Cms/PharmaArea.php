<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaArea extends Model
{
    protected $fillable = ['company_id', 'region_id', 'name', 'code', 'asm_user_id', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function region() { return $this->belongsTo(PharmaRegion::class, 'region_id'); }
    public function asm() { return $this->belongsTo(User::class, 'asm_user_id'); }
    public function territories() { return $this->hasMany(PharmaTerritory::class, 'area_id'); }
}
