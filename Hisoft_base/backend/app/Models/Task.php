<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = [
        'project_id',
        'title',
        'stage',
        'tag',
        'tag_class',
        'assignee',
        'date',
        'milestone',
        'task_list',
        'priority',
        'start_date',
        'end_date',
        'progress',
        'billable',
        'custom_field'
    ];

    public function project()
    {
        return $this->belongsTo(Project::class);
    }
}
