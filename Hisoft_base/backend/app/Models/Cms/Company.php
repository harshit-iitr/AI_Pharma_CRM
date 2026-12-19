<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'website',
        'address',
        'gstin',
        'max_users'
    ];

    // RELATIONSHIP: A company has many associated customers/employees (foreign key: customers.company_id -> companies.id)
    public function customers()
    {
        return $this->hasMany(Customer::class);
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function packages()
    {
        return $this->belongsToMany(Package::class, 'company_packages', 'company_id', 'package_id')
                    ->withPivot('start_date', 'end_date', 'status')
                    ->withTimestamps();
    }
}
