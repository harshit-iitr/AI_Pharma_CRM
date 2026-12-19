<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\SupportTicket;
use App\Models\Exchange\User;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SupportTicketController extends Controller
{
    /**
     * Submit a contact inquiry / support ticket
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:150',
            'subject' => 'required|string|max:200',
            'category' => 'nullable|string|max:100',
            'message' => 'required|string|min:10|max:2000',
        ]);

        // Resolve user_id: logged in user, or find by email, or assign to admin/system user
        $userId = null;
        if ($request->user()) {
            $userId = $request->user()->id;
        } else {
            $existingUser = User::where('email', $validated['email'])->first();
            $userId = $existingUser ? $existingUser->id : 1; // Default to administrator ID if anonymous
        }

        // Generate unique human-readable ticket number
        $ticketNumber = 'TKT-' . date('Ymd') . '-' . strtoupper(substr(md5(uniqid(mt_rand(), true)), 0, 5));

        $ticket = SupportTicket::create([
            'user_id' => $userId,
            'ticket_number' => $ticketNumber,
            'subject' => $validated['subject'],
            'category' => $validated['category'] ?? 'general_inquiry',
            'priority' => 'medium',
            'status' => 'open',
            'description' => "From: {$validated['name']} ({$validated['email']})\n\n" . $validated['message'],
        ]);

        AuditService::log('SUPPORT_TICKET_CREATED', 'SupportTicket', $ticket->id, [
            'ticket_number' => $ticketNumber,
            'email' => $validated['email'],
        ]);

        try {
            \Illuminate\Support\Facades\Mail::raw(
                "Dear {$validated['name']},\n\nThank you for reaching out to Unified Sharing Marketplace Support.\n\nYour support inquiry has been received with Ticket ID: {$ticketNumber}\nSubject: {$validated['subject']}\n\nOur support desk is reviewing your ticket and will respond back shortly.\n\nBest regards,\nUnified Sharing Marketplace Support Team",
                function ($message) use ($validated, $ticketNumber) {
                    $message->to($validated['email'])
                            ->subject("Support Ticket Received [{$ticketNumber}]: {$validated['subject']}");
                }
            );
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('Support ticket confirmation email failed: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Your inquiry has been logged. Our support desk will reach out shortly.',
            'ticket' => [
                'id' => $ticket->id,
                'ticket_number' => $ticket->ticket_number,
                'subject' => $ticket->subject,
                'status' => $ticket->status,
                'created_at' => $ticket->created_at->toIso8601String(),
            ]
        ], 201);
    }

    /**
     * Get list of tickets (for admin)
     */
    public function adminTickets(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user || (!$user->isAdmin() && !$user->hasPermission('admin.reports.handle'))) {
            abort(403, 'Unauthorized.');
        }

        $tickets = SupportTicket::with('user')
            ->orderBy('id', 'desc')
            ->paginate(15);

        return response()->json($tickets);
    }
}
