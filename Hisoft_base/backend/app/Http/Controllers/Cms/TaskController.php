<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Task::with('assignedUser')->orderBy('due_date', 'asc');

        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->whereHas('assignedUser', function ($q) use ($user) {
                $q->where('company_id', $user->company_id);
            });
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot create tasks.'], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'priority' => 'required|string',
            'status' => 'required|string',
            'assigned_user_id' => 'nullable|exists:users,id',
        ]);

        $task = Task::create($validated);

        if ($task->assigned_user_id) {
            NotificationController::notify(
                $task->assigned_user_id,
                'task',
                'New Task Assigned',
                "Task '{$task->title}' with {$task->priority} priority has been assigned to you.",
                'Task',
                $task->id,
                '/tasks'
            );
        }

        return response()->json($task->load('assignedUser'), 201);
    }

    public function show($id)
    {
        $task = Task::with('assignedUser')->findOrFail($id);
        return response()->json($task);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot edit tasks.'], 403);
        }

        $task = Task::findOrFail($id);
        
        if ($user && $user->role === 'user' && $task->assigned_user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized. You can only edit tasks assigned to you.'], 403);
        }

        $oldUser = $task->assigned_user_id;

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'priority' => 'sometimes|required|string',
            'status' => 'sometimes|required|string',
            'assigned_user_id' => 'nullable|exists:users,id',
        ]);

        $task->update($validated);

        if ($task->assigned_user_id && $task->assigned_user_id !== $oldUser) {
            NotificationController::notify(
                $task->assigned_user_id,
                'task',
                'Task Re-assigned',
                "Task '{$task->title}' has been assigned to you.",
                'Task',
                $task->id,
                '/tasks'
            );
        }
        return response()->json($task->load('assignedUser'));
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) {
            return response()->json(['message' => 'Unauthorized. Only admins and managers can delete tasks.'], 403);
        }

        $task = Task::findOrFail($id);
        $task->delete();
        return response()->json(['message' => 'Task deleted successfully']);
    }
}
