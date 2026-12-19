<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class PharmaChemist extends Model
{
    protected $table = 'people';

    protected $fillable = [
        'company_id', 'territory_id', 'type', 'sub_type', 'name', 'code',
        'place', 'address', 'city', 'state', 'pincode', 'phone', 'email',
        'contact_person', 'credit_limit', 'credit_days', 'meta', 'is_active', 'notes',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'credit_limit' => 'float',
        'credit_days' => 'integer',
        'meta' => 'array',
    ];

    protected static function booted(): void
    {
        static::addGlobalScope('type_chemist', function (Builder $builder) {
            $builder->where('people.type', 'chemist');
        });

        static::creating(function ($model) {
            $model->type = 'chemist';
        });
    }

    public function territory() { return $this->belongsTo(PharmaTerritory::class, 'territory_id'); }
    public function visits() { return $this->hasMany(PharmaDcrChemistVisit::class, 'chemist_id'); }
}
