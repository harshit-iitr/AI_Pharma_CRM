<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class Bed extends Model
{
    protected $fillable = ['room_id', 'bed_label', 'status'];

    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}
