<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PharmaDcrChemistVisit extends Model
{
    protected $table = 'pharma_dcr_chemist_visits';
    protected $fillable = ['dcr_id', 'chemist_id', 'order_value', 'products_ordered', 'notes'];
    protected $casts = ['order_value' => 'float', 'products_ordered' => 'array'];

    public function dcr() { return $this->belongsTo(PharmaDcr::class, 'dcr_id'); }
    public function chemist() { return $this->belongsTo(PharmaChemist::class, 'chemist_id'); }
}
