<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class MatchRecord extends Model
{
    protected $table = 'matches';

    protected $fillable = [
        'source_type',
        'source_id',
        'target_id',
        'score',
        'match_level',
        'match_details_json',
    ];

    protected $casts = [
        'score' => 'integer',
        'match_details_json' => 'array',
    ];
}
