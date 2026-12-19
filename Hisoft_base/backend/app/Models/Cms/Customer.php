<?php

namespace App\Models\Cms;

use Illuminate\Database\Eloquent\Model;
use App\Traits\LogsActivity;

class Customer extends Model
{
    use LogsActivity;
    public $timestamps = false;

    protected $fillable = [
        'name',
        'email',
        'mobile',
        'city',
        'address',
        'gstin',
        'capacity',
        'status',
        'company_id',
        'remark',
        'date',
        'followup_stage',
        'user_id',
        'group_id',
        'pan_number',
        'website',
        'alternate_phone',
    ];
    
    // RELATIONSHIP: A customer belongs to a company (foreign key: customers.company_id -> companies.id)
    public function company()
    {
        return $this->belongsTo(Company::class);
    }
    public function group()
    {
        return $this->belongsTo(CustomerGroup::class, 'group_id');
    }
    public function orders()
    {
        return $this->hasMany(Order::class);
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
