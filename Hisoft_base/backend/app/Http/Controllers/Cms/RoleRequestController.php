<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\RoleRequest;
use App\Models\Cms\User;
use Illuminate\Http\Request;

class RoleRequestController extends Controller
{
    public function index(Request $request)
    {
        // Only admin should view all requests
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $requests = RoleRequest::with('user')->orderBy('created_at', 'desc')->get();
        return response()->json($requests);
    }

    public function store(Request $request)
    {
        $request->validate([
            'requested_role' => 'required|string',
            'notes' => 'nullable|string'
        ]);

        $user = $request->user();

        // Check if a pending request already exists
        $existing = RoleRequest::where('user_id', $user->id)
                               ->where('status', 'pending')
                               ->first();

        if ($existing) {
            return response()->json(['message' => 'You already have a pending request.'], 400);
        }

        $roleRequest = RoleRequest::create([
            'user_id' => $user->id,
            'requested_role' => $request->requested_role,
            'notes' => $request->notes,
            'status' => 'pending'
        ]);

        return response()->json(['message' => 'Role request submitted successfully.', 'data' => $roleRequest]);
    }

    public function approve(Request $request, $id)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'status' => 'required|in:approved,rejected'
        ]);

        $roleRequest = RoleRequest::findOrFail($id);
        $roleRequest->status = $request->status;
        $roleRequest->save();

        if ($request->status === 'approved') {
            $user = User::find($roleRequest->user_id);
            if ($user) {
                $user->role = $roleRequest->requested_role;
                $user->save();
            }
        }

        return response()->json(['message' => 'Role request updated successfully.']);
    }
}
