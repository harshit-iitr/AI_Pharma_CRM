<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'sku', 'description', 'price', 'stock_quantity', 'unit'
    ];

    public function transactions()
    {
        return $this->hasMany(InventoryTransaction::class);
    }
}
