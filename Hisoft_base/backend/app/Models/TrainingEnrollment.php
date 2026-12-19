<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TrainingEnrollment extends Model
{
    use HasFactory;

    protected $table = 'training_enrollments';

    protected $fillable = [
        'enrollment_id',
        'course_id',
        'course_title',
        'full_name',
        'email',
        'phone',
        'college',
        'degree',
        'amount',
        'payment_status',
        'utr_number',
        'access_granted',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'amount' => 'integer',
        'access_granted' => 'boolean',
    ];

    public function course()
    {
        return $this->belongsTo(TrainingCourse::class, 'course_id');
    }
}
