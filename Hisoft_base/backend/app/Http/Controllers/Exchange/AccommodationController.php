<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\Bed;
use App\Models\Exchange\Category;
use App\Models\Exchange\Listing;
use App\Models\Exchange\PropertyVisit;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AccommodationController extends Controller
{
    private function listingsByCategorySlug(Request $request, string $slug): JsonResponse
    {
        $cat = Category::where('slug', $slug)->firstOrFail();
        $request->merge(['category' => $cat->slug]);

        return app(ListingController::class)->index($request);
    }

    public function rooms(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'room-sharing');
    }

    public function hostels(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'hostel');
    }

    public function pgs(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'pg');
    }

    public function flats(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'flat-rent');
    }

    public function offices(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'office-rent');
    }

    public function carpooling(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'carpooling');
    }

    public function equipment(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'equipment');
    }

    public function buySell(Request $request): JsonResponse
    {
        return $this->listingsByCategorySlug($request, 'buy-sell');
    }

    public function scheduleVisit(Request $request, int $listingId): JsonResponse
    {
        $listing = Listing::findOrFail($listingId);
        $user = $request->user();

        $validated = $request->validate([
            'visit_date' => 'required|date|after_or_equal:today',
            'time_slot' => 'required|string|max:50',
            'notes' => 'nullable|string|max:500',
        ]);

        $visit = PropertyVisit::create([
            'listing_id' => $listing->id,
            'user_id' => $user->id,
            'owner_id' => $listing->user_id,
            'visit_date' => $validated['visit_date'],
            'time_slot' => $validated['time_slot'],
            'status' => 'requested',
            'notes' => $validated['notes'] ?? null,
        ]);

        // Send notification to owner
        $listing->user->notifications()->create([
            'type' => 'visit',
            'title' => 'Property Visit Requested',
            'message' => "{$user->name} requested a visit for '{$listing->title}' on {$validated['visit_date']} ({$validated['time_slot']}).",
            'action_url' => "/listings/{$listing->id}",
        ]);

        AuditService::log('VISIT_SCHEDULED', 'PropertyVisit', $visit->id);

        return response()->json([
            'message' => 'Property visit requested successfully',
            'visit' => $visit,
        ], 201);
    }

    public function visits(Request $request): JsonResponse
    {
        $user = $request->user();

        $received = PropertyVisit::where('owner_id', $user->id)
            ->with(['listing.primaryImage', 'user.profile'])
            ->orderBy('id', 'desc')
            ->get();

        $sent = PropertyVisit::where('user_id', $user->id)
            ->with(['listing.primaryImage', 'owner.profile'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'received_visits' => $received,
            'sent_visits' => $sent,
        ]);
    }

    public function updateVisitStatus(Request $request, int $id): JsonResponse
    {
        $visit = PropertyVisit::with('listing')->findOrFail($id);
        $user = $request->user();

        $isOwner = (int) $visit->owner_id === (int) $user->id;
        $isVisitor = (int) $visit->user_id === (int) $user->id;
        $canModerate = $user->isAdmin() || $user->hasPermission('admin.listings.moderate');

        if (!$isOwner && !$isVisitor && !$canModerate) {
            return response()->json(['message' => 'Unauthorized visit action'], 403);
        }

        $validated = $request->validate([
            'status' => 'required|string|in:confirmed,rescheduled,completed,cancelled',
            'visit_date' => 'nullable|date|after_or_equal:today',
            'time_slot' => 'nullable|string|max:50',
            'notes' => 'nullable|string|max:500',
        ]);

        if (!$isOwner && !$canModerate && !in_array($validated['status'], ['cancelled', 'rescheduled'], true)) {
            return response()->json(['message' => 'Only the property owner can confirm or complete visits.'], 403);
        }

        $visit->update([
            'status' => $validated['status'],
            'visit_date' => $validated['visit_date'] ?? $visit->visit_date,
            'time_slot' => $validated['time_slot'] ?? $visit->time_slot,
            'notes' => $validated['notes'] ?? $visit->notes,
        ]);

        $recipient = $isOwner ? $visit->user : $visit->owner;
        if ($recipient) {
            $recipient->notifications()->create([
                'type' => 'visit',
                'title' => 'Property Visit ' . ucfirst($validated['status']),
                'message' => "Visit for '{$visit->listing?->title}' on {$visit->visit_date->format('Y-m-d')} ({$visit->time_slot}) is now {$validated['status']}.",
                'action_url' => $isOwner ? '/dashboard/sent-requests' : '/dashboard/requests',
            ]);
        }

        AuditService::log('VISIT_STATUS_UPDATED', 'PropertyVisit', $visit->id, [
            'status' => $validated['status'],
        ]);

        return response()->json([
            'message' => 'Visit status updated to ' . $validated['status'],
            'visit' => $visit->fresh(['listing.primaryImage', 'user.profile', 'owner.profile']),
        ]);
    }

    public function updateBedStatus(Request $request, int $id): JsonResponse
    {
        $bed = Bed::with('room.property.listing')->findOrFail($id);
        $listing = $bed->room?->property?->listing;
        $user = $request->user();

        if (!$listing || ((int) $listing->user_id !== (int) $user->id && !$user->isAdmin() && !$user->hasPermission('admin.listings.moderate'))) {
            return response()->json(['message' => 'Only the property owner can update bed availability.'], 403);
        }

        $validated = $request->validate([
            'status' => 'required|string|in:available,occupied,reserved',
        ]);

        $bed->update(['status' => $validated['status']]);

        $room = $bed->room;
        $availableCount = $room->beds()->where('status', 'available')->count();
        $room->update(['available_beds' => $availableCount]);

        return response()->json([
            'message' => "Bed '{$bed->bed_label}' marked as {$validated['status']}.",
            'bed' => $bed->fresh(),
            'available_beds' => $availableCount,
        ]);
    }
}
