<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Lead;
use App\Models\Cms\Customer;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Lead::with('assignedUser')->orderBy('created_at', 'desc');

        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->whereHas('assignedUser', function ($q) use ($user) {
                $q->where('company_id', $user->company_id);
            });
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot create leads.'], 403);
        }
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'company_name' => 'nullable|string|max:255',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'source' => 'required|string',
            'priority' => 'required|string',
            'status' => 'required|string',
            'notes' => 'nullable|string',
            'category' => 'nullable|string',
            'location' => 'nullable|string',
            'requirements' => 'nullable|string',
            'expected_close_date' => 'nullable|date',
            'lead_value' => 'nullable|numeric',
            'assigned_user_id' => 'nullable|exists:users,id',
        ]);

        $lead = Lead::create($validated);

        if ($lead->assigned_user_id) {
            NotificationController::notify(
                $lead->assigned_user_id,
                'lead',
                'New Lead Assigned',
                "Lead '{$lead->name}' from {$lead->source} has been assigned to you.",
                'Lead',
                $lead->id,
                '/leads'
            );
        }

        return response()->json($lead->load('assignedUser'), 201);
    }

    public function show($id)
    {
        $lead = Lead::with(['assignedUser', 'followups.assignedUser'])->findOrFail($id);
        return response()->json($lead);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot edit leads.'], 403);
        }

        $lead = Lead::findOrFail($id);
        
        // Ensure regular users can only edit their own assigned leads
        if ($user && $user->role === 'user' && $lead->assigned_user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized. You can only edit leads assigned to you.'], 403);
        }

        $oldAssignedUser = $lead->assigned_user_id;

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'company_name' => 'nullable|string|max:255',
            'phone' => 'sometimes|required|string|max:20',
            'email' => 'nullable|email|max:255',
            'source' => 'sometimes|required|string',
            'priority' => 'sometimes|required|string',
            'status' => 'sometimes|required|string',
            'lost_reason' => 'nullable|string',
            'notes' => 'nullable|string',
            'category' => 'nullable|string',
            'location' => 'nullable|string',
            'requirements' => 'nullable|string',
            'expected_close_date' => 'nullable|date',
            'lead_value' => 'nullable|numeric',
            'assigned_user_id' => 'nullable|exists:users,id',
        ]);

        $lead->update($validated);

        if ($lead->assigned_user_id && $lead->assigned_user_id !== $oldAssignedUser) {
            NotificationController::notify(
                $lead->assigned_user_id,
                'lead',
                'Lead Re-assigned',
                "Lead '{$lead->name}' has been assigned to you.",
                'Lead',
                $lead->id,
                '/leads'
            );
        }
        return response()->json($lead->load('assignedUser'));
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) {
            return response()->json(['message' => 'Unauthorized. Only admins and managers can delete leads.'], 403);
        }

        $lead = Lead::findOrFail($id);
        $lead->delete();
        return response()->json(['message' => 'Lead deleted successfully']);
    }

    public function convert(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot convert leads.'], 403);
        }

        $lead = Lead::findOrFail($id);

        if ($user && $user->role === 'user' && $lead->assigned_user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized. You can only convert leads assigned to you.'], 403);
        }

        $companyId = null;
        if ($lead->assignedUser && $lead->assignedUser->company_id) {
            $companyId = $lead->assignedUser->company_id;
        } elseif ($user && $user->company_id) {
            $companyId = $user->company_id;
        }

        // Create Customer with correct columns
        $customer = Customer::create([
            'name' => $lead->name,
            'email' => $lead->email,
            'mobile' => $lead->phone,
            'status' => 'Active',
            'remark' => 'Converted from Lead ID: ' . $lead->id,
            'user_id' => $lead->assigned_user_id,
            'company_id' => $companyId,
        ]);

        // Update Lead Status to Won
        $lead->update(['status' => 'Won']);

        return response()->json([
            'message' => 'Lead converted to customer successfully!',
            'customer' => $customer,
            'lead' => $lead
        ]);
    }

    public function webToLead(Request $request)
    {
        // Simple security check using a static API key header (can be improved later)
        $apiKey = $request->header('X-API-KEY');
        if ($apiKey !== 'crm-web-to-lead-secret-2026') {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'source' => 'nullable|string',
        ]);

        $validated['source'] = $validated['source'] ?? 'Website Form';
        $validated['priority'] = 'Medium';
        $validated['status'] = 'New';
        
        // Find default company to assign (optional logic, defaults to first company or null)
        $defaultCompany = \App\Models\Cms\Company::first();
        if ($defaultCompany) {
            $validated['company_id'] = $defaultCompany->id;
        }

        $lead = Lead::create($validated);

        return response()->json(['message' => 'Lead created successfully', 'lead_id' => $lead->id], 201);
    }
}
