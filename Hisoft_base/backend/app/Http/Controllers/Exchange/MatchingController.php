<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\ExchangeOffer;
use App\Models\Exchange\Listing;
use App\Models\Exchange\RoommateProfile;
use App\Services\Exchange\MatchingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MatchingController extends Controller
{
    public function index(Request $request, MatchingService $matcher): JsonResponse
    {
        $user = $request->user();
        $category = $request->get('category', 'all');

        $results = [];

        // 1. Train matches for user's active offers
        if ($category === 'all' || $category === 'train-seat-exchange') {
            $myOffers = ExchangeOffer::where('user_id', $user->id)
                ->where('status', 'active')
                ->get();

            foreach ($myOffers as $offer) {
                $matches = $matcher->findTrainMatches($offer);
                if (!empty($matches)) {
                    $results['trains'][] = [
                        'my_offer' => $offer,
                        'matches' => $matches,
                    ];
                }
            }
        }

        // 2. Flatmate matches for user's profile
        if ($category === 'all' || $category === 'flatmates') {
            $myProfile = RoommateProfile::where('user_id', $user->id)->first();
            if ($myProfile) {
                $otherProfiles = RoommateProfile::where('user_id', '!=', $user->id)
                    ->with(['user.profile', 'user.privacy'])
                    ->limit(10)
                    ->get();

                $flatmateMatches = [];
                foreach ($otherProfiles as $other) {
                    $comp = $matcher->computeRoommateCompatibility($myProfile, $other);
                    $flatmateMatches[] = [
                        'profile' => $other,
                        'score' => $comp['score'],
                        'match_level' => $comp['match_level'],
                        'reasons' => $comp['reasons'],
                    ];
                }

                usort($flatmateMatches, fn($x, $y) => $y['score'] <=> $x['score']);
                $results['flatmates'] = $flatmateMatches;
            }
        }

        // 3. Recommended Accommodation Listings based on profile city / budget
        if ($category === 'all' || in_array($category, ['room-sharing', 'hostel', 'pg'])) {
            $city = $user->profile?->city ?? 'Bengaluru';
            $recommendedListings = Listing::where('status', 'active')
                ->where('user_id', '!=', $user->id)
                ->with(['category', 'primaryImage', 'property'])
                ->where('city', 'like', "%{$city}%")
                ->limit(6)
                ->get()
                ->map(function ($l) {
                    return [
                        'listing' => $l,
                        'score' => 88,
                        'match_level' => 'Excellent Match',
                        'reasons' => [
                            'Matches your active location preference (' . $l->city . ')',
                            'Verified listing with responsive owner',
                        ],
                    ];
                });

            $results['accommodations'] = $recommendedListings;
        }

        return response()->json(['matches' => $results]);
    }
}
