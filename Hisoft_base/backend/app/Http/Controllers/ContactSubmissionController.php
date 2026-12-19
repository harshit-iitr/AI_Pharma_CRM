<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ContactSubmission;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class ContactSubmissionController extends Controller
{
    public function index()
    {
        $inquiries = ContactSubmission::orderBy('created_at', 'desc')->get();
        return response()->json($inquiries);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $submission = ContactSubmission::create($validated);

        try {
            Mail::raw("New Inquiry from: {$validated['name']}\nEmail: {$validated['email']}\nCompany: {$validated['company']}\nSubject: {$validated['subject']}\n\nMessage:\n{$validated['message']}", function ($message) use ($validated) {
                $message->to(env('MAIL_USERNAME', 'hyperinfosoft2012@gmail.com'))
                        ->subject('New Website Inquiry: ' . $validated['subject']);
            });
        } catch (\Exception $e) {
            Log::error('Failed to send contact email: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Thank you! Your message has been received.',
            'data' => $submission
        ], 201);
    }
}
