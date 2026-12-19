<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\UtilityRecord;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UtilityController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user('sanctum') ?? auth('sanctum')->user();
        $query = UtilityRecord::query();

        if ($user) {
            $query->where('user_id', $user->id);
        }

        if ($request->filled('type')) {
            $query->where('utility_type', $request->type);
        }

        $records = $query->orderBy('id', 'desc')->get();

        return response()->json([
            'records' => $records,
        ]);
    }

    public function show(Request $request, string $type): JsonResponse
    {
        $user = $request->user('sanctum') ?? auth('sanctum')->user();
        $query = UtilityRecord::where('utility_type', $type);

        if ($user) {
            $query->where('user_id', $user->id);
        }

        $record = $query->orderBy('id', 'desc')->first();

        return response()->json([
            'record' => $record,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'utility_type' => 'required|string|max:50',
            'title' => 'required|string|max:200',
            'summary_amount' => 'nullable|numeric',
            'status' => 'nullable|string|max:30',
            'data_json' => 'required',
        ]);

        $user = $request->user('sanctum') ?? auth('sanctum')->user();

        // Check if an active record of this type already exists for this user to update or create new
        $existing = null;
        if ($user) {
            $existing = UtilityRecord::where('user_id', $user->id)
                ->where('utility_type', $validated['utility_type'])
                ->first();
        }

        $payload = [
            'user_id' => $user?->id,
            'utility_type' => $validated['utility_type'],
            'title' => $validated['title'],
            'summary_amount' => $validated['summary_amount'] ?? null,
            'status' => $validated['status'] ?? 'active',
            'data_json' => $validated['data_json'],
        ];

        if ($existing) {
            $existing->update($payload);
            $record = $existing;
        } else {
            $record = UtilityRecord::create($payload);
        }

        return response()->json([
            'message' => 'Utility data stored in database successfully',
            'record' => $record,
        ], 201);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $record = UtilityRecord::findOrFail($id);
        $user = $request->user();

        if (!$user || (((int) $record->user_id !== (int) $user->id) && !$user->isAdmin())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $record->delete();

        return response()->json(['message' => 'Record deleted successfully']);
    }
}
