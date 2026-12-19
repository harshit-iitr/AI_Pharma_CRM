<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InternshipEnrollment extends Model
{
    use HasFactory;

    protected $table = 'internship_enrollments';

    protected $fillable = [
        'enrollment_id',
        'preview_cert_id',
        'full_name',
        'email',
        'phone',
        'college',
        'degree',
        'track',
        'duration',
        'mode',
        'internship_type',
        'payment_status',
        'payment_reference',
        'portfolio_url',
        'statement',
        'status',
        'admin_notes',
    ];
}
