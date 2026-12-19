<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Amenity extends Model
{
    protected $fillable = ['name', 'icon', 'category_slug'];

    public function listings()
    {
        return $this->belongsToMany(Listing::class, 'listing_amenities');
    }
}
