<?php
namespace App\Models\Cms;
use Illuminate\Database\Eloquent\Model;

class LeadSource extends Model
{
    protected $fillable = ['name', 'color', 'is_active'];
}
