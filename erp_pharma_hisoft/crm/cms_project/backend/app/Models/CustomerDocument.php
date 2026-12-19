<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class CustomerDocument extends Model
{
    protected $fillable = ['customer_id', 'title', 'file_path', 'file_type', 'uploaded_by'];

    public function uploader()
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
}
