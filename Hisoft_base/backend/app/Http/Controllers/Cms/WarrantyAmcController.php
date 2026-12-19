<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\WarrantyRecord;
use App\Models\Cms\AmcRecord;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WarrantyAmcController extends Controller
{
    private static function tableExists(string $t): bool
    {
        try {
            $r = DB::selectOne("SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?", [$t]);
            return ($r->cnt ?? 0) > 0;
        } catch (\Throwable $e) { return false; }
    }

    // ── Warranty ──────────────────────────────────────────────────────
    public function warrantyIndex(Request $request)
    {
        try {
            if (!self::tableExists('warranty_records')) return response()->json([]);
            $user = $request->user();
            $query = WarrantyRecord::with('customer')->latest();

            if ($user && $user->role !== 'admin' && $user->company_id) {
                $query->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id));
            }

            return response()->json($query->get());
        } catch (\Throwable $e) { return response()->json([]); }
    }

    public function warrantyStore(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $data = $request->validate([
            'customer_id'   => 'nullable|exists:customers,id',
            'product_name'  => 'required|string',
            'serial_number' => 'nullable|string',
            'start_date'    => 'nullable|date',
            'end_date'      => 'nullable|date',
            'amount'        => 'nullable|numeric',
            'notes'         => 'nullable|string',
        ]);
        return response()->json(WarrantyRecord::create($data)->load('customer'), 201);
    }

    public function warrantyUpdate(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $record = WarrantyRecord::findOrFail($id);
        $record->update($request->only([
            'customer_id', 'product_name', 'serial_number',
            'start_date', 'end_date', 'amount', 'notes',
        ]));
        return response()->json($record->load('customer'));
    }

    public function warrantyDestroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        WarrantyRecord::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    // ── AMC ───────────────────────────────────────────────────────────
    public function amcIndex(Request $request)
    {
        try {
            if (!self::tableExists('amc_records')) return response()->json([]);
            $user = $request->user();
            $query = AmcRecord::with('customer')->latest();

            if ($user && $user->role !== 'admin' && $user->company_id) {
                $query->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id));
            }

            return response()->json($query->get());
        } catch (\Throwable $e) { return response()->json([]); }
    }

    public function amcStore(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $data = $request->validate([
            'customer_id'   => 'nullable|exists:customers,id',
            'product_name'  => 'required|string',
            'serial_number' => 'nullable|string',
            'amc_type'      => 'nullable|string',
            'start_date'    => 'nullable|date',
            'end_date'      => 'nullable|date',
            'amount'        => 'nullable|numeric',
            'notes'         => 'nullable|string',
        ]);
        return response()->json(AmcRecord::create($data)->load('customer'), 201);
    }

    public function amcUpdate(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $record = AmcRecord::findOrFail($id);
        $record->update($request->only([
            'customer_id', 'product_name', 'serial_number',
            'amc_type', 'start_date', 'end_date', 'amount', 'notes',
        ]));
        return response()->json($record->load('customer'));
    }

    public function amcDestroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        AmcRecord::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
