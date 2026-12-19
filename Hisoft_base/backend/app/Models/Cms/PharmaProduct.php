<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaProduct extends Model
{
    protected $fillable = [
        'company_id', 'division_id', 'category_id', 'name', 'brand_name', 'generic_name',
        'composition', 'pack_size', 'mrp', 'ptr', 'pts', 'unit', 'is_sample', 'is_active', 'description'
    ];
    protected $casts = ['is_sample' => 'boolean', 'is_active' => 'boolean'];

    public function division() { return $this->belongsTo(PharmaDivision::class, 'division_id'); }
    public function category() { return $this->belongsTo(PharmaProductCategory::class, 'category_id'); }
}
