<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;

class PharmaTerritory extends Model
{
    protected $fillable = ['company_id', 'area_id', 'name', 'code', 'mr_user_id', 'description', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function area() { return $this->belongsTo(PharmaArea::class, 'area_id'); }
    public function mr() { return $this->belongsTo(User::class, 'mr_user_id'); }
    public function doctors() { return $this->hasMany(PharmaDoctor::class, 'territory_id'); }
    public function chemists() { return $this->hasMany(PharmaChemist::class, 'territory_id'); }
}
