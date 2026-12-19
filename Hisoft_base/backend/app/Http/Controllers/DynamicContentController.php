<?php

namespace App\Http\Controllers;

use App\Models\DynamicContent;
use Illuminate\Http\Request;

class DynamicContentController extends Controller
{
    /**
     * Get dynamic contents by page and optional section.
     */
    public function index(Request $request)
    {
        $query = DynamicContent::query();

        if ($request->has('page')) {
            $query->where('page', $request->query('page'));
        }

        if ($request->has('section')) {
            $query->where('section', $request->query('section'));
        }

        $contents = $query->get();

        if ($request->query('format') === 'keyed') {
            $keyed = [];
            foreach ($contents as $item) {
                $keyed[$item->section] = $item;
            }
            return response()->json($keyed);
        }

        return response()->json($contents);
    }

    /**
     * Update or create a dynamic content section.
     */
    public function storeOrUpdate(Request $request)
    {
        $validated = $request->validate([
            'page' => 'required|string',
            'section' => 'required|string',
            'heading' => 'nullable|string',
            'sub_heading' => 'nullable|string',
            'para' => 'nullable|string',
            'brief' => 'nullable|string',
            'short_description' => 'nullable|string',
            'detailed_description' => 'nullable|string',
            'items' => 'nullable|array',
        ]);

        $content = DynamicContent::updateOrCreate(
            ['page' => $validated['page'], 'section' => $validated['section']],
            $validated
        );

        return response()->json(['message' => 'Content saved successfully', 'data' => $content]);
    }

    /**
     * Update multiple dynamic content sections in a batch.
     */
    public function updateBatch(Request $request)
    {
        $validated = $request->validate([
            'contents' => 'required|array',
            'contents.*.page' => 'required|string',
            'contents.*.section' => 'required|string',
        ]);

        $saved = [];
        foreach ($validated['contents'] as $item) {
            $saved[] = DynamicContent::updateOrCreate(
                ['page' => $item['page'], 'section' => $item['section']],
                $item
            );
        }

        return response()->json(['message' => 'Batch updated successfully', 'data' => $saved]);
    }
}
