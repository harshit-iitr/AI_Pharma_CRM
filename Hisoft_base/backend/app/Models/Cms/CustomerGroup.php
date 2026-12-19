<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;

class CustomerGroup extends Model
{
    protected $fillable = ['name', 'description'];

    public function customers()
    {
        return $this->hasMany(Customer::class, 'group_id');
    }
}
