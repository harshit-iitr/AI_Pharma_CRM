<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Note;

class NoteController extends Controller
{
    public function index()
    {
        return response()->json(Note::orderBy('id', 'desc')->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'type' => 'required|string',
            'title' => 'nullable|string',
            'content' => 'nullable|string',
            'items' => 'nullable|array',
            'mediaUrl' => 'nullable|string',
            'color' => 'nullable|string',
        ]);
        
        $note = Note::create($data);
        return response()->json($note, 201);
    }
}
