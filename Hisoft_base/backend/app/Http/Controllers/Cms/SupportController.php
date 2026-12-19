<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\SupportMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SupportController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user->role === 'admin') {
            return SupportMessage::with('user')->latest()->get();
        }
        if ($user->company_id) {
            return SupportMessage::whereHas('user', function($q) use ($user) {
                $q->where('company_id', $user->company_id);
            })->with('user')->latest()->get();
        }
        return SupportMessage::where('user_id', $user->id)->with('user')->latest()->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'subject' => 'required|string|max:255',
            'message' => 'required|string'
        ]);

        $supportMessage = SupportMessage::create([
            'user_id' => Auth::id(),
            'subject' => $request->subject,
            'message' => $request->message,
            'status' => 'pending'
        ]);

        return response()->json($supportMessage, 201);
    }

    public function update(Request $request, SupportMessage $supportMessage)
    {
        $request->validate([
            'status' => 'required|in:pending,in_progress,resolved'
        ]);
        $supportMessage->update($request->only('status'));
        return response()->json($supportMessage);
    }

    public function destroy(SupportMessage $supportMessage)
    {
        $supportMessage->delete();
        return response()->json(null, 204);
    }
}
