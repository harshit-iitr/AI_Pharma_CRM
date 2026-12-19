<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'description', 'price'];

    public function companies()
    {
        return $this->belongsToMany(Company::class, 'company_packages', 'package_id', 'company_id')
                    ->withPivot('start_date', 'end_date', 'status')
                    ->withTimestamps();
    }

    public function modules()
    {
        return $this->hasMany(Module::class);
    }
}
