<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Project;
use App\Models\Cms\ProjectMember;
use App\Models\Cms\ProjectMilestone;
use App\Models\Cms\ProjectDocument;
use App\Models\Cms\ProjectNote;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;

class ProjectController extends Controller
{
    private static function tableExists(string $table): bool
    {
        try {
            $count = DB::selectOne(
                "SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?",
                [$table]
            );
            return ($count->cnt ?? 0) > 0;
        } catch (\Throwable $e) {
            return false;
        }
    }

    public function index(Request $request)
    {
        try {
            if (!self::tableExists('projects')) return response()->json([]);
            $user  = $request->user();
            $query = Project::with(['customer', 'manager', 'members.user', 'milestones']);
            if ($user->role !== 'admin') {
                $query->where('company_id', $user->company_id);
            }
            return response()->json($query->latest()->get());
        } catch (\Throwable $e) {
            return response()->json([]);
        }
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot create projects.'], 403);
        }

        $data = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'customer_id'     => 'nullable|exists:customers,id',
            'budget'          => 'nullable|numeric|min:0',
            'amount_received' => 'nullable|numeric|min:0',
            'start_date'      => 'nullable|date',
            'deadline'        => 'nullable|date',
            'status'          => 'nullable|string',
            'progress'        => 'nullable|integer|min:0|max:100',
            'category'        => 'nullable|string',
            'managed_by'      => 'nullable|exists:users,id',
        ]);
        $data['company_id'] = $request->user()->company_id;
        $project = Project::create($data);
        return response()->json($project->load(['customer', 'manager']), 201);
    }

    public function show(Request $request, $id)
    {
        try {
            return response()->json(Project::with([
                'customer', 'manager', 'company',
                'members.user', 'milestones',
                'documents.uploader', 'notes.user'
            ])->findOrFail($id));
        } catch (\Throwable $e) {
            return response()->json(['error' => 'Not found'], 404);
        }
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot edit projects.'], 403);
        }

        $project = Project::findOrFail($id);

        if ($user && $user->role === 'user' && $project->managed_by !== $user->id) {
            return response()->json(['message' => 'Unauthorized. You can only edit projects you manage.'], 403);
        }

        $data = $request->validate([
            'name'            => 'sometimes|required|string|max:255',
            'description'     => 'nullable|string',
            'customer_id'     => 'nullable|exists:customers,id',
            'budget'          => 'nullable|numeric|min:0',
            'amount_received' => 'nullable|numeric|min:0',
            'start_date'      => 'nullable|date',
            'deadline'        => 'nullable|date',
            'status'          => 'nullable|string',
            'progress'        => 'nullable|integer|min:0|max:100',
            'category'        => 'nullable|string',
            'managed_by'      => 'nullable|exists:users,id',
        ]);
        $project->update($data);
        return response()->json($project->load(['customer', 'manager']));
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) {
            return response()->json(['message' => 'Unauthorized. Only admins and managers can delete projects.'], 403);
        }

        Project::findOrFail($id)->delete();
        return response()->json(['message' => 'Project deleted']);
    }

    // ── Members ───────────────────────────────────────────────────────
    public function addMember(Request $request, $id)
    {
        $data = $request->validate(['user_id' => 'required|exists:users,id', 'role' => 'nullable|string']);
        $member = ProjectMember::firstOrCreate(
            ['project_id' => $id, 'user_id' => $data['user_id']],
            ['role' => $data['role'] ?? 'Member']
        );
        return response()->json($member->load('user'), 201);
    }

    public function removeMember($id, $userId)
    {
        ProjectMember::where('project_id', $id)->where('user_id', $userId)->delete();
        return response()->json(['message' => 'Member removed']);
    }

    // ── Milestones ────────────────────────────────────────────────────
    public function storeMilestone(Request $request, $id)
    {
        $data = $request->validate([
            'title' => 'required|string', 'description' => 'nullable|string',
            'due_date' => 'nullable|date', 'status' => 'nullable|string',
        ]);
        $data['project_id'] = $id;
        return response()->json(ProjectMilestone::create($data), 201);
    }

    public function updateMilestone(Request $request, $id, $mid)
    {
        $m = ProjectMilestone::where('project_id', $id)->findOrFail($mid);
        $m->update($request->all());
        return response()->json($m);
    }

    public function destroyMilestone($id, $mid)
    {
        ProjectMilestone::where('project_id', $id)->findOrFail($mid)->delete();
        return response()->json(['message' => 'Milestone deleted']);
    }

    // ── Documents ─────────────────────────────────────────────────────
    public function storeDocument(Request $request, $id)
    {
        $request->validate(['title' => 'required|string', 'file' => 'required|file|max:10240']);
        $path = $request->file('file')->store('project-documents', 'public');
        $doc  = ProjectDocument::create([
            'project_id'  => $id,
            'title'       => $request->title,
            'file_path'   => $path,
            'uploaded_by' => $request->user()->id,
        ]);
        return response()->json($doc->load('uploader'), 201);
    }

    public function destroyDocument($id, $docId)
    {
        $doc = ProjectDocument::where('project_id', $id)->findOrFail($docId);
        Storage::disk('public')->delete($doc->file_path);
        $doc->delete();
        return response()->json(['message' => 'Document deleted']);
    }

    // ── Notes ─────────────────────────────────────────────────────────
    public function storeNote(Request $request, $id)
    {
        $data = $request->validate(['note' => 'required|string']);
        $note = ProjectNote::create([
            'project_id' => $id,
            'user_id'    => $request->user()->id,
            'note'       => $data['note'],
        ]);
        return response()->json($note->load('user'), 201);
    }

    public function destroyNote($id, $noteId)
    {
        ProjectNote::where('project_id', $id)->findOrFail($noteId)->delete();
        return response()->json(['message' => 'Note deleted']);
    }

    // ── Stats ─────────────────────────────────────────────────────────
    public function stats()
    {
        $empty = ['total' => 0, 'active' => 0, 'completed' => 0, 'on_hold' => 0, 'planning' => 0];
        try {
            if (!self::tableExists('projects')) return response()->json($empty);
            return response()->json([
                'total'     => Project::count(),
                'active'    => Project::where('status', 'Active')->count(),
                'completed' => Project::where('status', 'Completed')->count(),
                'on_hold'   => Project::where('status', 'On Hold')->count(),
                'planning'  => Project::where('status', 'Planning')->count(),
            ]);
        } catch (\Throwable $e) {
            return response()->json($empty);
        }
    }
}
