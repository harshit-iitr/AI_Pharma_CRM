<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;

class Quotation extends Model
{
    protected $fillable = [
        'quotation_number', 'customer_id', 'company_id', 'items',
        'subtotal', 'tax_percent', 'tax_amount', 'discount', 'total',
        'status', 'valid_until', 'notes', 'created_by'
    ];

    protected $casts = [
        'items' => 'array',
        'valid_until' => 'date',
        'subtotal' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'discount' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
