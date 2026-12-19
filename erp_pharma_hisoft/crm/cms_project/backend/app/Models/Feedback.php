<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Feedback extends Model
{
    protected $table = 'feedbacks';

    protected $fillable = [
        'customer_id',
        'rating',
        'comment',
        'status'
    ];

    public function customer()
    {
        return $this->belongsTo(\App\Models\Customer::class);
    }
}
