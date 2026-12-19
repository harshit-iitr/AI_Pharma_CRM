<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaProductCategory extends Model
{
    protected $fillable = ['name', 'code', 'segment'];

    public function products() { return $this->hasMany(PharmaProduct::class, 'category_id'); }
}
