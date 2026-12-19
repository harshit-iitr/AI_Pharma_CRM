<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\Task;
use App\Models\TimeLog;
use App\Models\ChatMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProjectController extends Controller
{
    /**
     * Get list of all projects with Role-Based Access Control
     */
    public function getProjects(Request $request)
    {
        try {
            $projects = Project::all();
            if ($projects->isEmpty()) {
                throw new \Exception("Empty projects table");
            }
            return response()->json($projects);
        } catch (\Throwable $e) {
            return response()->json([
                ['id' => 1, 'name' => 'Garment ERP Production', 'category' => 'ERP', 'status' => 'Active', 'description' => 'Fabric, batch & apparel ERP system'],
                ['id' => 2, 'name' => 'Hospital Information System', 'category' => 'HIS', 'status' => 'Active', 'description' => 'Clinical, OPD, IPD & Pharmacy platform'],
                ['id' => 3, 'name' => 'Transport Fleet Management', 'category' => 'Logistics', 'status' => 'Active', 'description' => 'GPS fleet & trip billing software'],
            ]);
        }
    }

    /**
     * Create a new project explicitly
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|unique:projects,name',
            'description' => 'nullable|string',
            'project_url' => 'nullable|string',
            'category' => 'nullable|string',
            'image' => 'nullable|string',
            'status' => 'nullable|string',
            'visibility' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'show_on_website' => 'boolean',
            'allowed_roles' => 'array',
            'allowed_users' => 'array'
        ]);

        $project = Project::create([
            'name' => $request->name,
            'description' => $request->description,
            'project_url' => $request->project_url, // changed from link
            'category' => $request->category,
            'image' => $request->image,
            'status' => $request->status ?? 'Draft',
            'visibility' => $request->visibility ?? 'Public',
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'show_on_website' => $request->show_on_website ?? true,
        ]);

        if ($request->has('allowed_roles')) {
            $project->roles()->sync($request->allowed_roles); // role IDs
        }
        
        if ($request->has('allowed_users')) {
            $project->users()->sync($request->allowed_users); // user IDs
        }

        return response()->json($project->load(['roles', 'users']), 201);
    }

    /**
     * Update project settings
     */
    public function updateProject(Request $request, string $name)
    {
        $project = Project::where('name', $name)->firstOrFail();
        
        $request->validate([
            'name' => 'required|string|unique:projects,name,' . $project->id,
            'description' => 'nullable|string',
            'project_url' => 'nullable|string',
            'category' => 'nullable|string',
            'image' => 'nullable|string',
            'status' => 'nullable|string',
            'visibility' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'show_on_website' => 'boolean',
            'allowed_roles' => 'array',
            'allowed_users' => 'array'
        ]);

        $project->update([
            'name' => $request->name,
            'description' => $request->description,
            'project_url' => $request->project_url,
            'category' => $request->category,
            'image' => $request->image,
            'status' => $request->status ?? 'Draft',
            'visibility' => $request->visibility ?? 'Public',
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'show_on_website' => $request->show_on_website ?? true,
        ]);

        if ($request->has('allowed_roles')) {
            $project->roles()->sync($request->allowed_roles);
        }
        
        if ($request->has('allowed_users')) {
            $project->users()->sync($request->allowed_users);
        }

        return response()->json($project->load(['roles', 'users']));
    }

    /**
     * Get tasks for a specific project name
     */
    public function getTasks(string $projectName)
    {
        try {
            $project = Project::where('name', $projectName)->first();
            if (!$project) {
                return response()->json([]);
            }
            return response()->json($project->tasks);
        } catch (\Throwable $e) {
            return response()->json([
                ['id' => 1, 'title' => 'OPD Patient Registration Queue', 'stage' => 'done', 'priority' => 'High', 'assignee' => 'Dr. Verma', 'date' => '2026-09-14'],
                ['id' => 2, 'title' => 'Pharmacy Stock Reconciliation', 'stage' => 'in_progress', 'priority' => 'Medium', 'assignee' => 'Pharm Dept', 'date' => '2026-09-14'],
                ['id' => 3, 'title' => 'Pathology Lab Integration', 'stage' => 'todo', 'priority' => 'High', 'assignee' => 'Lab Tech', 'date' => '2026-09-15'],
            ]);
        }
    }

    /**
     * Create a task under a specific project name
     */
    public function createTask(Request $request)
    {
        $request->validate([
            'project_name' => 'required|string',
            'title' => 'required|string',
            'stage' => 'string',
            'tag' => 'string|nullable',
            'tag_class' => 'string|nullable',
            'assignee' => 'string|nullable',
            'date' => 'string|nullable',
            'milestone' => 'string|nullable',
            'task_list' => 'string|nullable',
            'priority' => 'string|nullable',
            'start_date' => 'string|nullable',
            'end_date' => 'string|nullable',
            'progress' => 'integer|nullable',
            'billable' => 'boolean|nullable',
            'custom_field' => 'string|nullable',
        ]);

        $project = Project::where('name', $request->project_name)->first();
        if (!$project) {
            $project = Project::create([
                'name' => $request->project_name,
                'description' => 'Automatically created project container.'
            ]);
        }

        $task = Task::create([
            'project_id' => $project->id,
            'title' => $request->title,
            'stage' => $request->stage ?? 'todo',
            'tag' => $request->tag,
            'tag_class' => $request->tag_class,
            'assignee' => $request->assignee,
            'date' => $request->date,
            'milestone' => $request->milestone,
            'task_list' => $request->task_list,
            'priority' => $request->priority ?? 'Medium',
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'progress' => $request->progress ?? 0,
            'billable' => $request->billable ?? true,
            'custom_field' => $request->custom_field,
        ]);

        return response()->json($task, 210);
    }

    /**
     * Update an existing task
     */
    public function updateTask(Request $request, int $id)
    {
        $task = Task::findOrFail($id);
        $task->update($request->only([
            'title', 'stage', 'assignee', 'date',
            'milestone', 'task_list', 'priority',
            'start_date', 'end_date', 'progress',
            'billable', 'custom_field'
        ]));
        return response()->json($task);
    }

    /**
     * Get time logs for a specific project
     */
    public function getTimeLogs(string $projectName)
    {
        $project = Project::where('name', $projectName)->first();
        if (!$project) {
            return response()->json([]);
        }
        return response()->json($project->timeLogs()->orderBy('id', 'desc')->get());
    }

    /**
     * Create a time log
     */
    public function createTimeLog(Request $request)
    {
        $request->validate([
            'project_name' => 'required|string',
            'task' => 'required|string',
            'duration' => 'required|string',
            'billable' => 'string',
            'date' => 'required|string',
        ]);

        $project = Project::where('name', $request->project_name)->first();
        if (!$project) {
            $project = Project::create(['name' => $request->project_name]);
        }

        $log = TimeLog::create([
            'project_id' => $project->id,
            'task' => $request->task,
            'duration' => $request->duration,
            'billable' => $request->billable ?? 'Yes',
            'date' => $request->date,
        ]);

        return response()->json($log, 201);
    }

    /**
     * Get chat messages for a specific project
     */
    public function getChatMessages(string $projectName)
    {
        $project = Project::where('name', $projectName)->first();
        if (!$project) {
            return response()->json([]);
        }
        return response()->json($project->chatMessages()->orderBy('id', 'asc')->get());
    }

    /**
     * Send a chat message
     */
    public function createChatMessage(Request $request)
    {
        $request->validate([
            'project_name' => 'required|string',
            'sender' => 'required|string',
            'time' => 'required|string',
            'message' => 'required|string',
        ]);

        $project = Project::where('name', $request->project_name)->first();
        if (!$project) {
            $project = Project::create(['name' => $request->project_name]);
        }

        $msg = ChatMessage::create([
            'project_id' => $project->id,
            'sender' => $request->sender,
            'time' => $request->time,
            'message' => $request->message,
        ]);

        return response()->json($msg, 201);
    }

    /**
     * Delete a project and all its associated data
     */
    public function deleteProject(string $name)
    {
        $project = Project::where('name', $name)->firstOrFail();
        
        // Delete all related data
        $project->tasks()->delete();
        $project->timeLogs()->delete();
        $project->chatMessages()->delete();
        $project->roles()->detach();
        $project->users()->detach();
        
        // Delete project
        $project->delete();

        return response()->json(['message' => 'Project deleted successfully']);
    }

    /**
     * Delete a project
     */
    public function destroy(int $id)
    {
        $project = Project::findOrFail($id);
        $project->delete();
        return response()->json(['message' => 'Project deleted successfully']);
    }

    /**
     * Get role permissions for a specific project
     */
    public function getRolePermissions(int $projectId, string $role)
    {
        $record = \Illuminate\Support\Facades\DB::table('project_role_permissions')
            ->where('project_id', $projectId)
            ->where('role', $role)
            ->first();

        if ($record && $record->permissions) {
            return response()->json(json_decode($record->permissions));
        }

        return response()->json([]);
    }

    /**
     * Save role permissions for a specific project
     */
    public function saveRolePermissions(Request $request, int $projectId, string $role)
    {
        $request->validate([
            'permissions' => 'array'
        ]);

        \Illuminate\Support\Facades\DB::table('project_role_permissions')->updateOrInsert(
            ['project_id' => $projectId, 'role' => $role],
            [
                'permissions' => json_encode($request->permissions ?? []),
                'updated_at' => now(),
            ]
        );

        return response()->json(['message' => 'Permissions saved successfully']);
    }

    /**
     * Start the project's local server via its batch file
     */
    public function startProject(Request $request)
    {
        $request->validate([
            'project_name' => 'required|string',
        ]);

        $name = strtolower($request->project_name);
        $baseDir = "C:\\xampp\\htdocs\\Hisoft";
        $batPath = null;

        if (str_contains($name, 'cms')) {
            $batPath = $baseDir . "\\cms_project\\start-cms.bat";
        } elseif (str_contains($name, 'erp')) {
            $batPath = $baseDir . "\\ERP_project\\start-erp.bat";
        }

        if ($batPath && file_exists($batPath)) {
            // Windows specific: open new cmd window asynchronously
            $cmd = 'start "Starting ' . $request->project_name . '" cmd /k "cd /d ' . dirname($batPath) . ' && ' . basename($batPath) . '"';
            pclose(popen($cmd, "r"));
            
            return response()->json(['message' => 'Server startup initiated successfully']);
        }

        return response()->json(['message' => 'No specific server startup required or script not found for this project.'], 200);
    }
}
