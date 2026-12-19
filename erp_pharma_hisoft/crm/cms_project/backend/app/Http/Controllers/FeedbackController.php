<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Feedback;

class FeedbackController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'rating'      => 'required|integer|min:1|max:5',
            'comment'     => 'nullable|string',
        ]);

        $user = auth()->user();
        if ($user && $user->role !== 'admin') {
            $customer = \App\Models\Customer::findOrFail($validated['customer_id']);
            if ($customer->company_id !== $user->company_id) {
                return response()->json(['message' => 'Unauthorized customer feedback access'], 403);
            }
        }

        $feedback = Feedback::create($validated);

        return response()->json([
            'message'  => 'Feedback submitted successfully!',
            'feedback' => $feedback
        ], 201);
    }
}
