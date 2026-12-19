<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaDcrExpense extends Model
{
    protected $table = 'pharma_dcr_expenses';
    protected $fillable = ['dcr_id', 'type', 'description', 'amount'];
    protected $casts = ['amount' => 'float'];

    public function dcr() { return $this->belongsTo(PharmaDcr::class, 'dcr_id'); }
}
