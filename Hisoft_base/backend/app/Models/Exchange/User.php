<?php

namespace App\Models\Exchange;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    protected $table = 'users';
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'role',
        'status',
        'password',
        'email_verified_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function isAdmin(): bool
    {
        return in_array($this->role, ['admin', 'super_admin']);
    }

    public function isSuperAdmin(): bool
    {
        return $this->role === 'super_admin';
    }

    public function hasRole(string $role): bool
    {
        return $this->role === $role || $this->roles()->where('slug', $role)->exists();
    }

    /**
     * Resolve all effective permission slugs for this user from their primary role and attached roles.
     *
     * @return array<int, string>
     */
    public function permissionSlugs(): array
    {
        try {
            if ($this->isSuperAdmin()) {
                return Permission::pluck('slug')->all();
            }

            $slugs = collect();

            if ($this->role) {
                $primaryRole = Role::with('permissions')->where('slug', $this->role)->first();
                if ($primaryRole) {
                    $slugs = $slugs->merge($primaryRole->permissions->pluck('slug'));
                }
            }

            $attachedRoles = $this->roles()->with('permissions')->get();
            foreach ($attachedRoles as $role) {
                $slugs = $slugs->merge($role->permissions->pluck('slug'));
            }

            return $slugs->unique()->values()->all();
        } catch (\Throwable $e) {
            return [];
        }
    }

    public function hasPermission(string $permission): bool
    {
        if ($this->isSuperAdmin()) {
            return true;
        }

        return in_array($permission, $this->permissionSlugs(), true);
    }

    public function profile()
    {
        return $this->hasOne(UserProfile::class);
    }

    public function preferences()
    {
        return $this->hasOne(UserPreference::class);
    }

    public function privacy()
    {
        return $this->hasOne(PrivacySetting::class);
    }

    public function roles()
    {
        return $this->belongsToMany(Role::class, 'role_user');
    }

    public function verifications()
    {
        return $this->hasMany(UserVerification::class);
    }

    public function listings()
    {
        return $this->hasMany(Listing::class);
    }

    public function savedListings()
    {
        return $this->belongsToMany(Listing::class, 'saved_listings');
    }

    public function exchangeOffers()
    {
        return $this->hasMany(ExchangeOffer::class);
    }

    public function roommateProfile()
    {
        return $this->hasOne(RoommateProfile::class);
    }

    public function roommatePreference()
    {
        return $this->hasOne(RoommatePreference::class);
    }

    public function enquiriesSent()
    {
        return $this->hasMany(Enquiry::class, 'sender_id');
    }

    public function enquiriesReceived()
    {
        return $this->hasMany(Enquiry::class, 'receiver_id');
    }

    public function conversations()
    {
        return $this->belongsToMany(Conversation::class, 'conversation_participants')
            ->withPivot('is_blocked', 'last_read_at')
            ->withTimestamps();
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    public function reviewsReceived()
    {
        return $this->hasMany(Review::class, 'reviewee_user_id');
    }

    public function supportTickets()
    {
        return $this->hasMany(SupportTicket::class);
    }
}
