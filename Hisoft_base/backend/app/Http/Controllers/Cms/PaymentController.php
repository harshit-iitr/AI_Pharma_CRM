<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\Order;
use App\Models\Cms\Payment;
use Illuminate\Support\Facades\Http;

class PaymentController extends Controller
{
    // Create a Razorpay Order
    public function createRazorpayOrder(Request $request, $orderId)
    {
        $order = Order::findOrFail($orderId);
        $user = $request->user();
        
        if ($user->role !== 'admin') {
            if ($user->role === 'user') {
                $customer = $order->customer;
                if (!$customer || $customer->company_id !== $user->company_id) {
                    return response()->json(['message' => 'Unauthorized'], 403);
                }
            } else {
                $customer = $order->customer;
                if (!$customer || $customer->email !== $user->email) {
                    return response()->json(['message' => 'Unauthorized'], 403);
                }
            }
        }
        
        // Calculate pending amount (assuming a basic scenario where total amount needs to be paid)
        // If you already have paid amounts, you can subtract them here.
        $amountToPay = $order->total_amount;
        
        $keyId = env('RAZORPAY_KEY');
        $keySecret = env('RAZORPAY_SECRET');

        // Create Razorpay order via HTTP request
        $response = Http::withBasicAuth($keyId, $keySecret)
            ->post('https://api.razorpay.com/v1/orders', [
                'amount' => $amountToPay * 100, // Amount in paise
                'currency' => 'INR',
                'receipt' => 'receipt_order_' . $order->id,
            ]);

        if ($response->successful()) {
            $data = $response->json();
            
            // Create a pending payment record in our DB
            $payment = Payment::create([
                'order_id' => $order->id,
                'razorpay_order_id' => $data['id'],
                'amount' => $amountToPay,
                'payment_method' => 'razorpay',
                'status' => 'pending'
            ]);

            return response()->json([
                'razorpay_order_id' => $data['id'],
                'amount' => $amountToPay,
                'payment_id' => $payment->id,
                'key' => env('RAZORPAY_KEY')
            ]);
        }

        return response()->json(['error' => 'Unable to create Razorpay Order', 'details' => $response->json()], 500);
    }

    // Verify the payment signature from frontend
    public function verifyPayment(Request $request)
    {
        $request->validate([
            'razorpay_order_id' => 'required',
            'razorpay_payment_id' => 'required',
            'razorpay_signature' => 'required'
        ]);

        $keySecret = env('RAZORPAY_SECRET');

        $signatureData = $request->razorpay_order_id . '|' . $request->razorpay_payment_id;
        $generatedSignature = hash_hmac('sha256', $signatureData, $keySecret);

        $payment = Payment::where('razorpay_order_id', $request->razorpay_order_id)->first();

        if ($generatedSignature === $request->razorpay_signature) {
            if ($payment) {
                $payment->update([
                    'razorpay_payment_id' => $request->razorpay_payment_id,
                    'razorpay_signature' => $request->razorpay_signature,
                    'status' => 'success'
                ]);
            }
            return response()->json(['message' => 'Payment verified successfully']);
        } else {
            if ($payment) {
                $payment->update(['status' => 'failed']);
            }
            return response()->json(['error' => 'Payment verification failed'], 400);
        }
    }

    // Get payments for a specific order
    public function getOrderPayments(Request $request, $orderId)
    {
        $user = $request->user();
        $order = Order::findOrFail($orderId);
        
        if ($user->role !== 'admin') {
            if ($user->role === 'user') {
                $customer = $order->customer;
                if (!$customer || $customer->company_id !== $user->company_id) {
                    return response()->json(['message' => 'Unauthorized'], 403);
                }
            } else {
                $customer = $order->customer;
                if (!$customer || $customer->email !== $user->email) {
                    return response()->json(['message' => 'Unauthorized'], 403);
                }
            }
        }
        
        $payments = Payment::where('order_id', $orderId)->get();
        return response()->json($payments);
    }

    // Get all payments (for Admin ledger)
    public function getAllPayments(Request $request)
    {
        $user = $request->user();
        $query = Payment::with(['order', 'order.customer']);
        
        if ($user->role !== 'admin') {
            $query->whereHas('order.customer', function($q) use ($user) {
                $q->where('company_id', $user->company_id);
            });
        }
        
        $payments = $query->latest()->get();
        return response()->json($payments);
    }
}
