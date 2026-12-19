<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\CustomerNote;
use App\Models\Cms\CustomerDocument;
use App\Models\Cms\CustomerGroup;
use App\Models\Cms\LeadSource;
use App\Models\Cms\LeadCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CrmMetaController extends Controller
{
    // ── Lead Sources ──────────────────────────────────────────────────
    public function leadSources()
    {
        return response()->json(LeadSource::where('is_active', true)->get());
    }
    public function storeLeadSource(Request $request)
    {
        $data = $request->validate(['name' => 'required|string', 'color' => 'nullable|string']);
        return response()->json(LeadSource::create($data), 201);
    }
    public function updateLeadSource(Request $request, $id)
    {
        $s = LeadSource::findOrFail($id);
        $s->update($request->validate(['name' => 'required|string', 'color' => 'nullable|string', 'is_active' => 'nullable|boolean']));
        return response()->json($s);
    }
    public function destroyLeadSource($id)
    {
        LeadSource::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    // ── Lead Categories ───────────────────────────────────────────────
    public function leadCategories()
    {
        return response()->json(LeadCategory::all());
    }
    public function storeLeadCategory(Request $request)
    {
        $data = $request->validate(['name' => 'required|string', 'color' => 'nullable|string']);
        return response()->json(LeadCategory::create($data), 201);
    }
    public function destroyLeadCategory($id)
    {
        LeadCategory::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    // ── Customer Groups ────────────────────────────────────────────────
    public function customerGroups()
    {
        return response()->json(CustomerGroup::withCount('customers')->get());
    }
    public function storeCustomerGroup(Request $request)
    {
        $data = $request->validate(['name' => 'required|string', 'description' => 'nullable|string']);
        return response()->json(CustomerGroup::create($data), 201);
    }
    public function updateCustomerGroup(Request $request, $id)
    {
        $g = CustomerGroup::findOrFail($id);
        $g->update($request->validate(['name' => 'required|string', 'description' => 'nullable|string']));
        return response()->json($g);
    }
    public function destroyCustomerGroup($id)
    {
        CustomerGroup::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    // ── Customer Notes ─────────────────────────────────────────────────
    public function customerNotes($customerId)
    {
        return response()->json(CustomerNote::with('user')->where('customer_id', $customerId)->latest()->get());
    }
    public function storeCustomerNote(Request $request, $customerId)
    {
        $data = $request->validate(['note' => 'required|string']);
        $note = CustomerNote::create([
            'customer_id' => $customerId,
            'user_id' => $request->user()->id,
            'note' => $data['note'],
        ]);
        return response()->json($note->load('user'), 201);
    }
    public function destroyCustomerNote($customerId, $noteId)
    {
        CustomerNote::where('customer_id', $customerId)->findOrFail($noteId)->delete();
        return response()->json(['message' => 'Note deleted']);
    }

    // ── Customer Documents ─────────────────────────────────────────────
    public function customerDocuments($customerId)
    {
        return response()->json(CustomerDocument::with('uploader')->where('customer_id', $customerId)->latest()->get());
    }
    public function storeCustomerDocument(Request $request, $customerId)
    {
        $request->validate([
            'title' => 'required|string',
            'file' => 'required|file|max:10240',
        ]);
        $path = $request->file('file')->store('customer-documents', 'public');
        $doc = CustomerDocument::create([
            'customer_id' => $customerId,
            'title' => $request->title,
            'file_path' => $path,
            'file_type' => $request->file('file')->getClientOriginalExtension(),
            'uploaded_by' => $request->user()->id,
        ]);
        return response()->json($doc->load('uploader'), 201);
    }
    public function destroyCustomerDocument($customerId, $docId)
    {
        $doc = CustomerDocument::where('customer_id', $customerId)->findOrFail($docId);
        Storage::disk('public')->delete($doc->file_path);
        $doc->delete();
        return response()->json(['message' => 'Document deleted']);
    }
}
