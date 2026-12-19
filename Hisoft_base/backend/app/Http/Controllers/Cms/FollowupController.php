<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Followup;
use Illuminate\Http\Request;

class FollowupController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Followup::with(['lead', 'customer', 'assignedUser']);

        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->where(function ($q) use ($user) {
                $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                  ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
            });
        }

        if ($request->has('lead_id')) $query->where('lead_id', $request->lead_id);
        if ($request->has('customer_id')) $query->where('customer_id', $request->customer_id);
        if ($request->has('assigned_user_id')) $query->where('assigned_user_id', $request->assigned_user_id);

        // Filter by tab
        $filter = $request->filter;
        if ($filter === 'today') {
            $query->whereDate('followup_date', today());
        } elseif ($filter === 'upcoming') {
            $query->where('status', '!=', 'Completed')->whereDate('followup_date', '>', today());
        } elseif ($filter === 'overdue') {
            $query->where('status', '!=', 'Completed')->whereDate('followup_date', '<', today());
        } elseif ($filter === 'completed') {
            $query->where('status', 'Completed');
        }

        return response()->json($query->orderBy('followup_date', 'desc')->get());
    }

    public function stats(Request $request)
    {
        $user = $request->user();
        $query = Followup::query();

        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->where(function ($q) use ($user) {
                $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                  ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
            });
        }

        return response()->json([
            'total' => (clone $query)->count(),
            'today' => (clone $query)->whereDate('followup_date', today())->count(),
            'upcoming' => (clone $query)->where('status', '!=', 'Completed')->whereDate('followup_date', '>', today())->count(),
            'overdue' => (clone $query)->where('status', '!=', 'Completed')->whereDate('followup_date', '<', today())->count(),
            'completed' => (clone $query)->where('status', 'Completed')->count(),
        ]);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $validated = $request->validate([
            'lead_id' => 'nullable|exists:leads,id',
            'customer_id' => 'nullable|exists:customers,id',
            'type' => 'required|string',
            'remarks' => 'required|string',
            'followup_date' => 'required|date',
            'next_followup_date' => 'nullable|date',
            'status' => 'required|string',
            'assigned_user_id' => 'nullable|exists:users,id',
        ]);

        $followup = Followup::create($validated);

        if ($followup->assigned_user_id) {
            NotificationController::notify(
                $followup->assigned_user_id,
                'followup',
                'New Follow-up Scheduled',
                "Follow-up ({$followup->type}) scheduled for {$followup->followup_date}.",
                'Followup',
                $followup->id,
                '/followups'
            );
        }

        return response()->json($followup->load(['lead', 'customer', 'assignedUser']), 201);
    }

    public function show($id)
    {
        $followup = Followup::with(['lead', 'customer', 'assignedUser'])->findOrFail($id);
        return response()->json($followup);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $followup = Followup::findOrFail($id);
        
        if ($user && $user->role === 'user' && $followup->assigned_user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized. You can only edit followups assigned to you.'], 403);
        }
        $validated = $request->validate([
            'lead_id' => 'nullable|exists:leads,id',
            'customer_id' => 'nullable|exists:customers,id',
            'type' => 'sometimes|required|string',
            'remarks' => 'sometimes|required|string',
            'followup_date' => 'sometimes|required|date',
            'next_followup_date' => 'nullable|date',
            'status' => 'sometimes|required|string',
            'assigned_user_id' => 'nullable|exists:users,id',
        ]);

        $followup->update($validated);
        return response()->json($followup->load(['lead', 'customer', 'assignedUser']));
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $followup = Followup::findOrFail($id);
        $followup->delete();
        return response()->json(['message' => 'Follow-up log deleted successfully']);
    }
}
