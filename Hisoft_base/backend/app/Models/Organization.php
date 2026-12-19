<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Organization extends Model
{
    protected $fillable = [
        'org_name',
        'portal_name',
        'contact_number',
    ];

    public function users()
    {
        return $this->hasMany(User::class);
    }
}
