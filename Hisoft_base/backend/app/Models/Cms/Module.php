<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Module extends Model
{
    use HasFactory;

    protected $fillable = ['package_id', 'name', 'description'];

    public function package()
    {
        return $this->belongsTo(Package::class);
    }

    public function permissions()
    {
        return $this->hasMany(Permission::class);
    }
}
