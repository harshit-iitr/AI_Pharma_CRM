<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;

class AmcRecord extends Model
{
    protected $fillable = [
        'customer_id', 'product_name', 'serial_number',
        'amc_type', 'start_date', 'end_date', 'amount', 'notes'
    ];
    protected $casts = [
        'start_date' => 'date',
        'end_date'   => 'date',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
}
