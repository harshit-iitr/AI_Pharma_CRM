<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaRegion extends Model
{
    protected $fillable = ['company_id', 'zone_id', 'name', 'code', 'rm_user_id', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function zone() { return $this->belongsTo(PharmaZone::class, 'zone_id'); }
    public function rm() { return $this->belongsTo(User::class, 'rm_user_id'); }
    public function areas() { return $this->hasMany(PharmaArea::class, 'region_id'); }
}
