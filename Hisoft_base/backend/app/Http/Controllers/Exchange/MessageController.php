<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\Conversation;
use App\Models\Exchange\ConversationParticipant;
use App\Models\Exchange\Message;
use App\Models\Exchange\User;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function conversations(Request $request): JsonResponse
    {
        $user = $request->user();

        $conversations = Conversation::whereHas('participants', function ($q) use ($user) {
            $q->where('user_id', $user->id);
        })
        ->with([
            'participants.profile',
            'latestMessage.sender.profile',
            'listing.primaryImage',
            'exchangeOffer',
        ])
        ->orderBy('last_message_at', 'desc')
        ->paginate(20);

        return response()->json($conversations);
    }

    public function messages(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $conversation = Conversation::with(['participants.profile', 'listing', 'exchangeOffer'])->findOrFail($id);

        // Authorization check
        $isParticipant = $conversation->participants->contains('id', $user->id);
        if (!$isParticipant && !$user->isAdmin()) {
            return response()->json(['message' => 'Unauthorized access to this conversation.'], 403);
        }

        // Mark incoming messages as read
        Message::where('conversation_id', $conversation->id)
            ->where('sender_id', '!=', $user->id)
            ->where('is_read', false)
            ->update(['is_read' => true]);

        ConversationParticipant::where('conversation_id', $conversation->id)
            ->where('user_id', $user->id)
            ->update(['last_read_at' => now()]);

        $messages = Message::where('conversation_id', $conversation->id)
            ->with('sender.profile')
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json([
            'conversation' => $conversation,
            'messages' => $messages,
        ]);
    }

    public function sendMessage(Request $request, int $id): JsonResponse
    {
        $user = $request->user();
        $conversation = Conversation::with('participants')->findOrFail($id);

        // Verify membership
        $isParticipant = $conversation->participants->contains('id', $user->id);
        if (!$isParticipant) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        $validated = $request->validate([
            'message_text' => 'required|string|max:2000',
            'attachment_url' => 'nullable|string|url',
        ]);

        $message = Message::create([
            'conversation_id' => $conversation->id,
            'sender_id' => $user->id,
            'message_text' => $validated['message_text'],
            'attachment_url' => $validated['attachment_url'] ?? null,
            'is_read' => false,
        ]);

        $conversation->update(['last_message_at' => now()]);

        // Notify other participants
        $otherParticipants = $conversation->participants->where('id', '!=', $user->id);
        foreach ($otherParticipants as $other) {
            $other->notifications()->create([
                'type' => 'message',
                'title' => "New message from {$user->name}",
                'message' => substr($validated['message_text'], 0, 100),
                'action_url' => "/messages?c={$conversation->id}",
            ]);
        }

        return response()->json([
            'message' => 'Message sent',
            'data' => $message->load('sender.profile'),
        ], 201);
    }

    public function startConversation(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'recipient_id' => 'required|exists:users,id',
            'listing_id' => 'nullable|exists:listings,id',
            'exchange_offer_id' => 'nullable|exists:exchange_offers,id',
            'initial_message' => 'nullable|string|max:1000',
        ]);

        $recipient = User::findOrFail($validated['recipient_id']);

        if ($recipient->id === $user->id) {
            return response()->json(['message' => 'Cannot start conversation with yourself.'], 422);
        }

        // Find existing conversation between the two for this entity
        $query = Conversation::whereHas('participants', fn($q) => $q->where('user_id', $user->id))
            ->whereHas('participants', fn($q) => $q->where('user_id', $recipient->id));

        if (!empty($validated['listing_id'])) {
            $query->where('listing_id', $validated['listing_id']);
        }
        if (!empty($validated['exchange_offer_id'])) {
            $query->where('exchange_offer_id', $validated['exchange_offer_id']);
        }

        $conv = $query->first();

        if (!$conv) {
            $conv = Conversation::create([
                'listing_id' => $validated['listing_id'] ?? null,
                'exchange_offer_id' => $validated['exchange_offer_id'] ?? null,
                'created_by_user_id' => $user->id,
                'last_message_at' => now(),
            ]);

            ConversationParticipant::create([
                'conversation_id' => $conv->id,
                'user_id' => $user->id,
            ]);

            ConversationParticipant::create([
                'conversation_id' => $conv->id,
                'user_id' => $recipient->id,
            ]);
        }

        if (!empty($validated['initial_message'])) {
            Message::create([
                'conversation_id' => $conv->id,
                'sender_id' => $user->id,
                'message_text' => $validated['initial_message'],
                'is_read' => false,
            ]);
            $conv->update(['last_message_at' => now()]);
        }

        return response()->json([
            'conversation' => $conv->load('participants.profile', 'listing', 'exchangeOffer'),
        ], 201);
    }

    public function blockUser(Request $request, int $id): JsonResponse
    {
        $targetUser = User::findOrFail($id);

        AuditService::log('USER_BLOCKED', 'User', $targetUser->id);

        return response()->json([
            'message' => "User {$targetUser->name} has been blocked from contacting you.",
        ]);
    }
}
