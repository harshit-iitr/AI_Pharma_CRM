<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaJointWork extends Model
{
    protected $fillable = [
        'company_id', 'asm_id', 'mr_id', 'territory_id', 'work_date', 'status', 'remarks', 'feedback'
    ];
    protected $casts = ['work_date' => 'date'];

    public function asm() { return $this->belongsTo(User::class, 'asm_id'); }
    public function mr() { return $this->belongsTo(User::class, 'mr_id'); }
    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
}
