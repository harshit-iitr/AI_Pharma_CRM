<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Product;
use App\Models\InventoryTransaction;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class InventoryController extends Controller
{
    // Get all products with stock
    public function index()
    {
        try {
            $products = Product::orderBy('id', 'desc')->get();
            return response()->json($products);
        } catch (\Exception $e) {
            // Mock data if DB migration hasn't run
            return response()->json([
                [
                    'id' => 1,
                    'name' => 'Sample Product (DB Not Migrated)',
                    'sku' => 'SKU-001',
                    'price' => 100,
                    'stock_quantity' => 5,
                    'unit' => 'pcs'
                ]
            ]);
        }
    }

    // Add new product
    public function storeProduct(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'sku' => 'nullable|string|unique:products,sku',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'unit' => 'required|string',
        ]);

        $product = Product::create($validated);

        // Record initial stock if greater than 0
        if ($product->stock_quantity > 0) {
            InventoryTransaction::create([
                'product_id' => $product->id,
                'type' => 'in',
                'quantity' => $product->stock_quantity,
                'remarks' => 'Initial Stock',
            ]);
        }

        return response()->json(['message' => 'Product added successfully', 'product' => $product], 201);
    }

    // Add or Remove Stock
    public function updateStock(Request $request, $id)
    {
        $validated = $request->validate([
            'type' => ['required', Rule::in(['in', 'out'])],
            'quantity' => 'required|integer|min:1',
            'reference_number' => 'nullable|string',
            'remarks' => 'nullable|string',
        ]);

        $product = Product::findOrFail($id);

        if ($validated['type'] === 'out' && $product->stock_quantity < $validated['quantity']) {
            return response()->json(['message' => 'Insufficient stock!'], 400);
        }

        DB::beginTransaction();
        try {
            // Record transaction
            $transaction = InventoryTransaction::create([
                'product_id' => $product->id,
                'type' => $validated['type'],
                'quantity' => $validated['quantity'],
                'reference_number' => $validated['reference_number'] ?? null,
                'remarks' => $validated['remarks'] ?? null,
            ]);

            // Update product stock
            if ($validated['type'] === 'in') {
                $product->increment('stock_quantity', $validated['quantity']);
            } else {
                $product->decrement('stock_quantity', $validated['quantity']);
            }

            DB::commit();
            return response()->json([
                'message' => 'Stock updated successfully',
                'product' => $product->fresh()
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Failed to update stock'], 500);
        }
    }
}
