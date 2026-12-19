<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Task;
use App\Models\Project;

class TaskController extends Controller
{
    public function index($project_name)
    {
        $project = Project::firstOrCreate(['name' => $project_name]);
        $tasks = Task::where('project_id', $project->id)->get();
        return response()->json($tasks);
    }

    public function store(Request $request)
    {
        $request->validate([
            'project_name' => 'required|string',
            'title' => 'required|string',
            'stage' => 'required|string',
            'date' => 'nullable|string',
            'priority' => 'nullable|string',
            'assignee' => 'nullable|string'
        ]);

        $project = Project::firstOrCreate(['name' => $request->project_name]);
        
        $task = Task::create([
            'project_id' => $project->id,
            'title' => $request->title,
            'stage' => $request->stage,
            'date' => $request->date,
            'priority' => $request->priority ?? 'Medium',
            'assignee' => $request->assignee ?? 'SA',
        ]);

        return response()->json($task, 201);
    }

    public function update(Request $request, $id)
    {
        $task = Task::findOrFail($id);
        if ($request->has('stage')) {
            $task->stage = $request->stage;
        }
        $task->save();
        return response()->json($task);
    }
}
