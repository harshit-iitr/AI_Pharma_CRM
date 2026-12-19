<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Company;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        if ($user->role === 'admin') {
            return Company::latest()->get();
        }
        if ($user->company_id) {
            return Company::where('id', $user->company_id)->get();
        }
        return response()->json([]);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'website' => 'nullable|string|max:255',
            'address' => 'nullable|string',
            'gstin' => 'nullable|string|max:20',
            'max_users' => 'nullable|integer|min:1',
        ]);

        return Company::create($validated);
    }

    public function show(Request $request, Company $company)
    {
        $user = $request->user();
        if ($user->role !== 'admin' && $company->id !== $user->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return $company->load('customers');
    }

    public function update(Request $request, Company $company)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        if ($user->role !== 'admin' && $company->id !== $user->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $rules = [
            'name' => 'sometimes|required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'website' => 'nullable|string|max:255',
            'address' => 'nullable|string',
            'gstin' => 'nullable|string|max:20',
        ];

        if ($user->role === 'admin') {
            $rules['max_users'] = 'nullable|integer|min:1';
        }

        $validated = $request->validate($rules);

        $company->update($validated);
        return $company;
    }

    public function destroy(Request $request, Company $company)
    {
        $user = $request->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $company->delete();
        return response()->json(['message' => 'Company deleted successfully']);
    }
}
