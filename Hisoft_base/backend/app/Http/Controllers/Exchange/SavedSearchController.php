<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\SavedSearch;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SavedSearchController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $searches = SavedSearch::where('user_id', $request->user()->id)
            ->orderBy('id', 'desc')
            ->get();

        return response()->json(['saved_searches' => $searches]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'label' => 'required|string|max:150',
            'category_slug' => 'nullable|string|max:100',
            'city' => 'nullable|string|max:100',
            'bhk_type' => 'nullable|string|max:50',
            'max_price' => 'nullable|numeric|min:0',
            'owner_only' => 'nullable|boolean',
            'parking_only' => 'nullable|boolean',
        ]);

        $search = SavedSearch::create([
            'user_id' => $request->user()->id,
            'label' => $validated['label'],
            'category_slug' => $validated['category_slug'] ?? null,
            'city' => $validated['city'] ?? null,
            'bhk_type' => $validated['bhk_type'] ?? null,
            'max_price' => $validated['max_price'] ?? null,
            'owner_only' => (bool) ($validated['owner_only'] ?? false),
            'parking_only' => (bool) ($validated['parking_only'] ?? false),
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Search alert saved! You will be notified when matching properties are posted.',
            'saved_search' => $search,
        ], 201);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $search = SavedSearch::where('user_id', $request->user()->id)->findOrFail($id);
        $search->delete();

        return response()->json(['message' => 'Saved search alert removed']);
    }
}
