<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\CommunityShare;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CommunityShareController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = CommunityShare::with('user:id,name,email');

        if ($request->filled('type')) {
            $query->where('share_type', $request->type);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        } else {
            $query->where('status', 'active');
        }

        $shares = $query->orderBy('id', 'desc')->paginate(20);

        return response()->json($shares);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'share_type' => 'required|string|max:50',
            'title' => 'required|string|max:200',
            'description' => 'nullable|string',
            'location_or_route' => 'nullable|string|max:255',
            'target_date' => 'nullable|string|max:50',
            'contact_info' => 'nullable|string|max:100',
            'cost_or_share' => 'nullable|string|max:100',
            'meta_json' => 'nullable',
        ]);

        $user = $request->user('sanctum') ?? auth('sanctum')->user();

        $share = CommunityShare::create([
            'user_id' => $user?->id,
            'share_type' => $validated['share_type'],
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'location_or_route' => $validated['location_or_route'] ?? null,
            'target_date' => $validated['target_date'] ?? null,
            'contact_info' => $validated['contact_info'] ?? null,
            'cost_or_share' => $validated['cost_or_share'] ?? null,
            'status' => 'active',
            'meta_json' => $validated['meta_json'] ?? null,
        ]);

        return response()->json([
            'message' => 'Community sharing post created successfully in database',
            'share' => $share->load('user:id,name,email'),
        ], 201);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $share = CommunityShare::findOrFail($id);
        $user = $request->user();

        if (!$user || (((int) $share->user_id !== (int) $user->id) && !$user->isAdmin() && !$user->hasPermission('admin.listings.moderate'))) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $share->delete();

        return response()->json(['message' => 'Post deleted successfully from database']);
    }
}
