<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaDivision extends Model
{
    protected $fillable = ['company_id', 'name', 'code', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function products() { return $this->hasMany(PharmaProduct::class, 'division_id'); }
}
