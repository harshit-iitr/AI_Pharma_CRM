<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TrainingCourse extends Model
{
    use HasFactory;

    protected $table = 'training_courses';

    protected $fillable = [
        'title',
        'slug',
        'category',
        'duration',
        'fee',
        'original_fee',
        'badge',
        'description',
        'skills',
        'syllabus',
        'is_active',
    ];

    protected $casts = [
        'skills' => 'array',
        'syllabus' => 'array',
        'is_active' => 'boolean',
        'fee' => 'integer',
        'original_fee' => 'integer',
    ];

    public function materials()
    {
        return $this->hasMany(TrainingMaterial::class, 'course_id');
    }

    public function enrollments()
    {
        return $this->hasMany(TrainingEnrollment::class, 'course_id');
    }
}
