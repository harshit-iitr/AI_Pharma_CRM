<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TimeLog extends Model
{
    protected $fillable = [
        'project_id',
        'task',
        'duration',
        'billable',
        'date'
    ];

    public function project()
    {
        return $this->belongsTo(Project::class);
    }
}
