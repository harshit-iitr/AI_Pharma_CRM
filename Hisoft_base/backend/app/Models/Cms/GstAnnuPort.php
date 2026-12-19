<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class GstAnnuPort extends Model
{
    protected $table = 'gst_annu_port';

    protected $fillable = [
        'mth', 
        'yr', 
        'taxable', 
        'igst', 
        'sgst', 
        'cgst', 
        'bill_amount'
    ];
}
