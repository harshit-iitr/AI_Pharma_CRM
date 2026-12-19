<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaZone extends Model
{
    protected $fillable = ['company_id', 'name', 'code', 'description', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function regions() { return $this->hasMany(PharmaRegion::class, 'zone_id'); }
}
