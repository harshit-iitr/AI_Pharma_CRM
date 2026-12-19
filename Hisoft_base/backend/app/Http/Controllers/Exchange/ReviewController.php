<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\Notification;
use App\Models\Exchange\Review;
use App\Models\Exchange\User;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewController extends Controller
{
    /**
     * Submit a new rating and review for another user (swapper / host / flatmate).
     */
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'reviewee_user_id' => 'required|exists:users,id',
            'listing_id' => 'nullable|exists:listings,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|min:5|max:1000',
        ]);

        if ((int)$validated['reviewee_user_id'] === (int)$user->id) {
            return response()->json(['message' => 'You cannot submit a review for yourself.'], 422);
        }

        $targetUser = User::findOrFail($validated['reviewee_user_id']);

        // Check if reviewer already reviewed this target user for this listing
        $existing = Review::where('reviewer_user_id', $user->id)
            ->where('reviewee_user_id', $targetUser->id)
            ->when(!empty($validated['listing_id']), fn($q) => $q->where('listing_id', $validated['listing_id']))
            ->first();

        if ($existing) {
            $existing->update([
                'rating' => $validated['rating'],
                'comment' => $validated['comment'],
                'status' => 'published',
            ]);
            $review = $existing;
        } else {
            $review = Review::create([
                'reviewer_user_id' => $user->id,
                'reviewee_user_id' => $targetUser->id,
                'listing_id' => $validated['listing_id'] ?? null,
                'rating' => $validated['rating'],
                'comment' => $validated['comment'],
                'status' => 'published',
            ]);
        }

        // Notify target user of new review
        Notification::create([
            'user_id' => $targetUser->id,
            'type' => 'review',
            'title' => "New {$validated['rating']}-Star Rating Received",
            'message' => "{$user->name} left you a review: \"" . substr($validated['comment'], 0, 80) . "...\"",
            'action_url' => "/dashboard/profile",
            'is_read' => false,
        ]);

        AuditService::log('REVIEW_SUBMITTED', 'Review', $review->id);

        return response()->json([
            'message' => 'Review submitted successfully.',
            'data' => $review->load('reviewer.profile'),
        ], 201);
    }

    /**
     * Get all published reviews for a specific user, plus trust metrics.
     */
    public function getUserReviews(int $id): JsonResponse
    {
        $targetUser = User::with('verifications')->findOrFail($id);

        $reviews = Review::where('reviewee_user_id', $id)
            ->where('status', 'published')
            ->with('reviewer:id,name,role', 'reviewer.profile:id,user_id,avatar')
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        $totalReviews = Review::where('reviewee_user_id', $id)->where('status', 'published')->count();
        $avgRating = $totalReviews > 0
            ? (float) Review::where('reviewee_user_id', $id)->where('status', 'published')->avg('rating')
            : 5.0; // Default clean rating if brand new

        $isVerified = $targetUser->verifications()->where('status', 'approved')->exists();

        // Calculate trust score (0 - 100)
        // 50 base points for verified ID, plus up to 50 points based on reviews
        $trustScore = 50;
        if ($isVerified) {
            $trustScore += 25;
        }
        if ($totalReviews > 0) {
            $trustScore += min(25, (int)(($avgRating / 5.0) * 25));
        } else {
            $trustScore += 15; // newcomer trust baseline
        }

        $badge = 'Verified Member';
        if ($avgRating >= 4.8 && $totalReviews >= 3) {
            $badge = 'Top Rated Swapper';
        } elseif ($isVerified) {
            $badge = 'Government ID Verified';
        }

        return response()->json([
            'user' => [
                'id' => $targetUser->id,
                'name' => $targetUser->name,
                'is_verified' => $isVerified,
            ],
            'metrics' => [
                'total_reviews' => $totalReviews,
                'average_rating' => round($avgRating, 1),
                'trust_score' => $trustScore,
                'trust_badge' => $badge,
            ],
            'reviews' => $reviews,
        ]);
    }
}
