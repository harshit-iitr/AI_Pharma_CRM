<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;
use App\Traits\LogsActivity;

class Project extends Model
{
    use LogsActivity;
    protected $fillable = [
        'name', 'description', 'customer_id', 'company_id',
        'budget', 'amount_received', 'start_date', 'deadline',
        'status', 'progress', 'category', 'managed_by'
    ];

    protected $casts = [
        'start_date' => 'date',
        'deadline' => 'date',
        'budget' => 'decimal:2',
        'amount_received' => 'decimal:2',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
    public function company()
    {
        return $this->belongsTo(Company::class);
    }
    public function manager()
    {
        return $this->belongsTo(User::class, 'managed_by');
    }
    public function members()
    {
        return $this->hasMany(ProjectMember::class);
    }
    public function milestones()
    {
        return $this->hasMany(ProjectMilestone::class);
    }
    public function documents()
    {
        return $this->hasMany(ProjectDocument::class);
    }
    public function notes()
    {
        return $this->hasMany(ProjectNote::class);
    }
}
