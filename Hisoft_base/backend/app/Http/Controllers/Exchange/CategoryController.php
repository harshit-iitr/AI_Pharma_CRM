<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\Amenity;
use App\Models\Exchange\Category;
use Illuminate\Http\JsonResponse;

class CategoryController extends Controller
{
    public function amenities(): JsonResponse
    {
        return response()->json([
            'amenities' => Amenity::orderBy('id')->get(),
        ]);
    }
    public function index(): JsonResponse
    {
        $categories = Category::where('is_active', true)
            ->withCount(['listings' => fn($q) => $q->where('status', 'active')])
            ->orderBy('sort_order', 'asc')
            ->get();

        return response()->json(['categories' => $categories]);
    }

    public function show(string $slug): JsonResponse
    {
        $category = Category::where('slug', $slug)
            ->with(['fields'])
            ->withCount(['listings' => fn($q) => $q->where('status', 'active')])
            ->firstOrFail();

        return response()->json(['category' => $category]);
    }
}
