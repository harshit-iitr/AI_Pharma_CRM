<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Department;
use App\Models\Cms\Designation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DepartmentController extends Controller
{
    private static function tableExists(string $t): bool
    {
        try {
            $r = DB::selectOne("SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?", [$t]);
            return ($r->cnt ?? 0) > 0;
        } catch (\Throwable $e) { return false; }
    }

    public function departments()
    {
        try {
            if (!self::tableExists('departments')) return response()->json([]);
            return response()->json(Department::with('designations')->get());
        } catch (\Throwable $e) { return response()->json([]); }
    }

    public function storeDepartment(Request $request)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }
        $data = $request->validate(['name' => 'required|string|max:100', 'description' => 'nullable|string']);
        return response()->json(Department::create($data), 201);
    }

    public function updateDepartment(Request $request, $id)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }
        $dept = Department::findOrFail($id);
        $dept->update($request->validate(['name' => 'required|string', 'description' => 'nullable|string']));
        return response()->json($dept);
    }

    public function destroyDepartment(Request $request, $id)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }
        Department::findOrFail($id)->delete();
        return response()->json(['message' => 'Department deleted']);
    }

    public function designations()
    {
        try {
            if (!self::tableExists('designations')) return response()->json([]);
            return response()->json(Designation::with('department')->get());
        } catch (\Throwable $e) { return response()->json([]); }
    }

    public function storeDesignation(Request $request)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'department_id' => 'nullable|exists:departments,id',
        ]);
        return response()->json(Designation::create($data)->load('department'), 201);
    }

    public function updateDesignation(Request $request, $id)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }
        $des = Designation::findOrFail($id);
        $des->update($request->validate([
            'name' => 'required|string',
            'department_id' => 'nullable|exists:departments,id',
        ]));
        return response()->json($des->load('department'));
    }

    public function destroyDesignation(Request $request, $id)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }
        Designation::findOrFail($id)->delete();
        return response()->json(['message' => 'Designation deleted']);
    }
}
