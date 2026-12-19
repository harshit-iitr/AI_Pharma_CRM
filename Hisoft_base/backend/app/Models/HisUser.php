<?php

namespace App\Models;

use Laravel\Sanctum\HasApiTokens;

class HisUser extends User
{
    use HasApiTokens;

    protected $table = 'users';

    protected $guard_name = 'web';

    protected $fillable = [
        'name',
        'email',
        'password',
        'verification_otp',
        'verification_otp_expires_at',
        'organization_id',
        'approval_status',
        'requested_role',
    ];

    public function organization()
    {
        return $this->belongsTo(Organization::class);
    }

    public function specificProjects()
    {
        return $this->belongsToMany(Project::class, 'project_user');
    }
}
