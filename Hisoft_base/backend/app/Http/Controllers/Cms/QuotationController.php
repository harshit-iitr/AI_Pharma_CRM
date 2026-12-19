<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Quotation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class QuotationController extends Controller
{
    private static function tableExists(string $t): bool
    {
        try {
            $r = DB::selectOne("SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?", [$t]);
            return ($r->cnt ?? 0) > 0;
        } catch (\Throwable $e) { return false; }
    }
    private function nextNumber(): string
    {
        try {
            $last = Quotation::latest('id')->first();
            $num  = $last ? (intval(substr($last->quotation_number, 4)) + 1) : 1;
        } catch (\Exception $e) { $num = 1; }
        return 'QUO-' . str_pad($num, 5, '0', STR_PAD_LEFT);
    }

    public function index(Request $request)
    {
        try {
            if (!self::tableExists('quotations')) return response()->json([]);
            $user  = $request->user();
            $query = Quotation::with(['customer', 'createdBy'])->latest();
            if ($user->role !== 'admin') {
                $query->where('company_id', $user->company_id);
            }
            return response()->json($query->get());
        } catch (\Throwable $e) {
            return response()->json([]);
        }
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $data = $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'items' => 'required|array',
            'subtotal' => 'required|numeric',
            'tax_percent' => 'nullable|numeric',
            'tax_amount' => 'nullable|numeric',
            'discount' => 'nullable|numeric',
            'total' => 'required|numeric',
            'status' => 'nullable|string',
            'valid_until' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);
        $data['quotation_number'] = $this->nextNumber();
        $data['company_id'] = $request->user()->company_id;
        $data['created_by'] = $request->user()->id;

        $quotation = Quotation::create($data);
        return response()->json($quotation->load(['customer', 'createdBy']), 201);
    }

    public function show($id)
    {
        return response()->json(Quotation::with(['customer', 'createdBy'])->findOrFail($id));
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $quotation = Quotation::findOrFail($id);
        $data = $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'items' => 'sometimes|array',
            'subtotal' => 'sometimes|numeric',
            'tax_percent' => 'nullable|numeric',
            'tax_amount' => 'nullable|numeric',
            'discount' => 'nullable|numeric',
            'total' => 'sometimes|numeric',
            'status' => 'nullable|string',
            'valid_until' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);
        $quotation->update($data);
        return response()->json($quotation->load(['customer', 'createdBy']));
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        Quotation::findOrFail($id)->delete();
        return response()->json(['message' => 'Quotation deleted']);
    }
}
