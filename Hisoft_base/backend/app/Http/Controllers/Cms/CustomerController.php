<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Customer::with(['company', 'user', 'group']);
        
        if ($user->role !== 'admin') {
            $query->where('company_id', $user->company_id);
        }
        
        return $query->latest('id')->get();
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot create customers.'], 403);
        }
        
        $rules = [
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|unique:customers,email',
            'mobile' => 'required|string|max:15',
            'city' => 'nullable|string|max:100',
            'address' => 'nullable|string',
            'gstin' => 'nullable|string|max:20',
            'capacity' => 'nullable|string|max:50',
            'status' => 'nullable|string|in:Lead,Contacted,Qualified,Converted,Lost,Active,Inactive,Suspended',
            'remark' => 'nullable|string',
            'date' => 'nullable|date',
            'followup_stage' => 'nullable|string',
            'group_id' => 'nullable|exists:customer_groups,id',
            'pan_number' => 'nullable|string|max:20',
            'website' => 'nullable|string|max:255',
            'alternate_phone' => 'nullable|string|max:20',
        ];

        if ($user->role === 'admin') {
            $rules['company_id'] = 'nullable|exists:companies,id';
            $rules['user_id'] = 'nullable|exists:users,id';
        } else {
            $rules['user_id'] = 'nullable|exists:users,id,company_id,' . $user->company_id;
        }

        $validated = $request->validate($rules);
        
        if ($user->role !== 'admin') {
            $validated['company_id'] = $user->company_id;
        }

        return Customer::create($validated);
    }

    public function show(Request $request, Customer $customer)
    {
        $user = $request->user();
        if ($user->role !== 'admin' && $customer->company_id !== $user->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return $customer->load(['orders', 'company', 'user', 'group']);
    }

    public function update(Request $request, Customer $customer)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot edit customers.'], 403);
        }

        if ($user->role !== 'admin' && $customer->company_id !== $user->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($user->role === 'user' && $customer->user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized. You can only edit customers assigned to you.'], 403);
        }

        $rules = [
            'name' => 'sometimes|required|string|max:255',
            'email' => 'nullable|email|unique:customers,email,' . $customer->id,
            'mobile' => 'sometimes|required|string|max:15',
            'city' => 'nullable|string|max:100',
            'address' => 'nullable|string',
            'gstin' => 'nullable|string|max:20',
            'capacity' => 'nullable|string|max:50',
            'status' => 'nullable|string|in:Lead,Contacted,Qualified,Converted,Lost,Active,Inactive,Suspended',
            'remark' => 'nullable|string',
            'date' => 'nullable|date',
            'followup_stage' => 'nullable|string',
            'group_id' => 'nullable|exists:customer_groups,id',
            'pan_number' => 'nullable|string|max:20',
            'website' => 'nullable|string|max:255',
            'alternate_phone' => 'nullable|string|max:20',
        ];

        if ($user->role === 'admin') {
            $rules['company_id'] = 'nullable|exists:companies,id';
            $rules['user_id'] = 'nullable|exists:users,id';
        } else {
            $rules['user_id'] = 'nullable|exists:users,id,company_id,' . $user->company_id;
        }

        $validated = $request->validate($rules);
        
        if ($user->role !== 'admin') {
            $validated['company_id'] = $user->company_id;
        }

        $customer->update($validated);
        return $customer->load(['company', 'user', 'group']);
    }

    public function destroy(Request $request, Customer $customer)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) {
            return response()->json(['message' => 'Unauthorized. Only admins and managers can delete customers.'], 403);
        }

        if ($user->role !== 'admin' && $customer->company_id !== $user->company_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $customer->delete();
        return response()->json(['message' => 'Customer deleted successfully']);
    }
}
