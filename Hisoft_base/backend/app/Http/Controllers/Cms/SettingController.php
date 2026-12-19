<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Setting;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index()
    {
        $settings = Setting::all()->pluck('value', 'key');
        return response()->json($settings);
    }

    public function update(Request $request)
    {
        $currentUser = $request->user();
        if (!$currentUser || $currentUser->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Only admins can update settings.'], 403);
        }

        $validated = $request->validate([
            'company_name' => 'nullable|string|max:255',
            'accent_color' => 'nullable|string|max:20',
        ]);

        foreach ($validated as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return response()->json(['message' => 'Settings updated successfully']);
    }
}
