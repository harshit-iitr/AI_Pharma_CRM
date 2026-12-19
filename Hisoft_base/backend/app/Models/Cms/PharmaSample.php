<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaSample extends Model
{
    protected $fillable = [
        'company_id', 'user_id', 'dcr_id', 'doctor_id', 'product_id',
        'quantity', 'lot_number', 'expiry_date', 'distributed_on', 'notes'
    ];
    protected $casts = ['expiry_date' => 'date', 'distributed_on' => 'date'];

    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function doctor() { return $this->belongsTo(PharmaDoctor::class, 'doctor_id'); }
    public function product() { return $this->belongsTo(PharmaProduct::class, 'product_id'); }
    public function dcr() { return $this->belongsTo(PharmaDcr::class, 'dcr_id'); }
}
