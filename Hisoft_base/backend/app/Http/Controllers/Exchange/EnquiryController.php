<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\Conversation;
use App\Models\Exchange\ConversationParticipant;
use App\Models\Exchange\Enquiry;
use App\Models\Exchange\EnquiryStatusHistory;
use App\Models\Exchange\Listing;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EnquiryController extends Controller
{
    public function store(Request $request, int $listingId): JsonResponse
    {
        $listing = Listing::findOrFail($listingId);
        $user = $request->user();

        if ($listing->user_id === $user->id) {
            return response()->json(['message' => 'You cannot enquire about your own listing.'], 422);
        }

        $validated = $request->validate([
            'message' => 'required|string|max:1000',
            'move_in_date' => 'nullable|date|after_or_equal:today',
            'budget_offered' => 'nullable|numeric|min:0',
        ]);

        $enquiry = Enquiry::create([
            'listing_id' => $listing->id,
            'sender_id' => $user->id,
            'receiver_id' => $listing->user_id,
            'status' => 'Pending',
            'message' => $validated['message'],
            'move_in_date' => $validated['move_in_date'] ?? null,
            'budget_offered' => $validated['budget_offered'] ?? $listing->price,
        ]);

        EnquiryStatusHistory::create([
            'enquiry_id' => $enquiry->id,
            'changed_by_user_id' => $user->id,
            'from_status' => null,
            'to_status' => 'Pending',
            'notes' => 'Enquiry submitted by user.',
        ]);

        // Notify listing owner
        $listing->user->notifications()->create([
            'type' => 'enquiry',
            'title' => 'New Enquiry Received',
            'message' => "{$user->name} sent an enquiry for '{$listing->title}'.",
            'action_url' => "/dashboard/requests",
        ]);

        AuditService::log('ENQUIRY_CREATED', 'Enquiry', $enquiry->id);

        return response()->json([
            'message' => 'Enquiry sent successfully',
            'enquiry' => $enquiry->load(['listing', 'sender.profile']),
        ], 201);
    }

    public function received(Request $request): JsonResponse
    {
        $user = $request->user();

        $enquiries = Enquiry::where('receiver_id', $user->id)
            ->with(['listing.primaryImage', 'sender.profile', 'statusHistories'])
            ->orderBy('id', 'desc')
            ->paginate(15);

        return response()->json($enquiries);
    }

    public function sent(Request $request): JsonResponse
    {
        $user = $request->user();

        $enquiries = Enquiry::where('sender_id', $user->id)
            ->with(['listing.primaryImage', 'receiver.profile', 'statusHistories'])
            ->orderBy('id', 'desc')
            ->paginate(15);

        return response()->json($enquiries);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $enquiry = Enquiry::with('listing')->findOrFail($id);
        $user = $request->user();

        $allowedStatuses = [
            'Pending',
            'Shortlisted',
            'Accepted for Discussion',
            'Visit Scheduled',
            'Approved',
            'Rejected',
            'Withdrawn',
            'Closed',
        ];

        $validated = $request->validate([
            'status' => 'required|string|in:' . implode(',', $allowedStatuses),
            'notes' => 'nullable|string|max:255',
        ]);

        $newStatus = $validated['status'];
        $oldStatus = $enquiry->status;

        // Permissions: sender can withdraw; receiver can shortlist/accept/reject/approve/close
        if ($newStatus === 'Withdrawn') {
            if ((int)$enquiry->sender_id !== (int)$user->id && !$user->isAdmin()) {
                return response()->json(['message' => 'Only the applicant can withdraw an enquiry.'], 403);
            }
        } else {
            if ((int)$enquiry->receiver_id !== (int)$user->id && !$user->isAdmin()) {
                return response()->json(['message' => 'Only the listing owner can update this enquiry.'], 403);
            }
        }

        $enquiry->update(['status' => $newStatus]);

        EnquiryStatusHistory::create([
            'enquiry_id' => $enquiry->id,
            'changed_by_user_id' => $user->id,
            'from_status' => $oldStatus,
            'to_status' => $newStatus,
            'notes' => $validated['notes'] ?? "Status updated to {$newStatus}",
        ]);

        // If status is 'Accepted for Discussion', auto-create conversation if not exists
        if ($newStatus === 'Accepted for Discussion') {
            $conv = Conversation::firstOrCreate(
                ['enquiry_id' => $enquiry->id],
                [
                    'listing_id' => $enquiry->listing_id,
                    'created_by_user_id' => $user->id,
                    'last_message_at' => now(),
                ]
            );

            ConversationParticipant::firstOrCreate([
                'conversation_id' => $conv->id,
                'user_id' => $enquiry->sender_id,
            ]);

            ConversationParticipant::firstOrCreate([
                'conversation_id' => $conv->id,
                'user_id' => $enquiry->receiver_id,
            ]);
        }

        // Notify other party
        $recipientId = ($user->id === $enquiry->sender_id) ? $enquiry->receiver_id : $enquiry->sender_id;
        $recipient = \App\Models\Exchange\User::find($recipientId);
        if ($recipient) {
            $recipient->notifications()->create([
                'type' => 'enquiry',
                'title' => "Enquiry Status: {$newStatus}",
                'message' => "Your enquiry for '{$enquiry->listing->title}' is now '{$newStatus}'.",
                'action_url' => "/dashboard/requests",
            ]);
        }

        AuditService::log('ENQUIRY_STATUS_CHANGED', 'Enquiry', $enquiry->id, [
            'from' => $oldStatus,
            'to' => $newStatus,
        ]);

        return response()->json([
            'message' => "Enquiry marked as {$newStatus}",
            'enquiry' => $enquiry->fresh(['listing', 'sender.profile', 'statusHistories']),
        ]);
    }
}
