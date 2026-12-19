<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;

class RoomAvailability extends Model
{
    protected $table = 'room_availability';

    protected $fillable = ['room_id', 'date', 'is_available'];

    protected $casts = [
        'date' => 'date',
        'is_available' => 'boolean',
    ];

    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}
