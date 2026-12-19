<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        if ($user && $user->role === 'admin') {
            return Order::with('customer')->latest()->get();
        }

        if ($user && $user->role === 'user') {
            return Order::whereHas('customer', function ($q) use ($user) {
                $q->where('company_id', $user->company_id);
            })->with('customer')->latest()->get();
        }

        if ($user) {
            $customer = \App\Models\Cms\Customer::where('email', $user->email)->first();
            if ($customer) {
                return Order::where('customer_id', $customer->id)->with('customer')->latest()->get();
            }
        }

        return response()->json([]);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot create orders.'], 403);
        }
        
        $rules = [
            'customer_id' => 'required|exists:customers,id',
            'order_date' => 'required|date',
            'total_amount' => 'nullable|numeric',
            'status' => 'required|string|in:pending,processing,installation,completed,cancelled',
        ];

        if ($user->role !== 'admin') {
            $rules['customer_id'] .= ',company_id,' . $user->company_id;
        }

        $validated = $request->validate($rules);

        // Make amount optional (default to 0)
        if (!isset($validated['total_amount']) || $validated['total_amount'] === '') {
            $validated['total_amount'] = 0.00;
        }

        return Order::create($validated);
    }

    public function show(Request $request, Order $order)
    {
        $user = $request->user();
        $order->load('customer');

        if ($user->role !== 'admin') {
            if ($user->role === 'user') {
                if (!$order->customer || $order->customer->company_id !== $user->company_id) {
                    return response()->json(['message' => 'Unauthorized'], 403);
                }
            } else {
                if (!$order->customer || $order->customer->email !== $user->email) {
                    return response()->json(['message' => 'Unauthorized'], 403);
                }
            }
        }

        return $order;
    }

    public function update(Request $request, Order $order)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) {
            return response()->json(['message' => 'Unauthorized. Viewers cannot edit orders.'], 403);
        }

        $order->load('customer');

        if ($user->role !== 'admin' && (!$order->customer || $order->customer->company_id !== $user->company_id)) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($user->role === 'user' && (!$order->customer || $order->customer->user_id !== $user->id)) {
            return response()->json(['message' => 'Unauthorized. You can only edit orders for your assigned customers.'], 403);
        }

        $rules = [
            'customer_id' => 'sometimes|required|exists:customers,id',
            'order_date' => 'sometimes|required|date',
            'total_amount' => 'nullable|numeric',
            'status' => 'sometimes|required|string|in:pending,processing,installation,completed,cancelled',
        ];

        if ($user->role !== 'admin') {
            $rules['customer_id'] .= ',company_id,' . $user->company_id;
        }

        $validated = $request->validate($rules);

        if (array_key_exists('total_amount', $validated) && ($validated['total_amount'] === null || $validated['total_amount'] === '')) {
            $validated['total_amount'] = 0.00;
        }

        $order->update($validated);
        return $order;
    }

    public function destroy(Request $request, Order $order)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) {
            return response()->json(['message' => 'Unauthorized. Only admins and managers can delete orders.'], 403);
        }

        $order->load('customer');

        if ($user->role !== 'admin' && (!$order->customer || $order->customer->company_id !== $user->company_id)) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $order->delete();
        return response()->json(['message' => 'Order deleted successfully']);
    }
}
