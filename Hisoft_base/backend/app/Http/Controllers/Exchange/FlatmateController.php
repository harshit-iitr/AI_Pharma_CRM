<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\RoommateProfile;
use App\Services\Exchange\AuditService;
use App\Services\Exchange\MatchingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FlatmateController extends Controller
{
    public function index(Request $request, MatchingService $matcher): JsonResponse
    {
        $currentUser = $request->user();
        $myProfile = $currentUser ? RoommateProfile::where('user_id', $currentUser->id)->first() : null;

        $query = RoommateProfile::query()->with(['user.profile', 'user.privacy']);

        if ($currentUser) {
            $query->where('user_id', '!=', $currentUser->id);
        }

        if ($request->filled('city')) {
            $query->where('preferred_city', 'like', '%' . $request->city . '%');
        }

        if ($request->filled('looking_type')) {
            $query->where('looking_type', $request->looking_type);
        }

        if ($request->filled('cleanliness_level')) {
            $query->where('cleanliness_level', $request->cleanliness_level);
        }

        if ($request->filled('food_preference')) {
            $query->where('food_preference', $request->food_preference);
        }

        if ($request->filled('budget_max')) {
            $query->where('budget_min', '<=', (float) $request->budget_max);
        }

        $profiles = $query->paginate(12);

        // Add compatibility breakdown to each item
        $profiles->getCollection()->transform(function ($profile) use ($matcher, $myProfile) {
            if ($myProfile) {
                $comp = $matcher->computeRoommateCompatibility($myProfile, $profile);
                $profile->compatibility = $comp;
            } else {
                $profile->compatibility = [
                    'score' => 85,
                    'match_level' => 'Good Match',
                    'reasons' => ['Login to see tailored personalized lifestyle compatibility.'],
                ];
            }
            return $profile;
        });

        return response()->json($profiles);
    }

    public function myProfile(Request $request): JsonResponse
    {
        $profile = RoommateProfile::where('user_id', $request->user()->id)->first();

        return response()->json(['profile' => $profile]);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'budget_min' => 'required|numeric|min:0',
            'budget_max' => 'required|numeric|min:0',
            'preferred_city' => 'required|string|max:100',
            'preferred_localities' => 'nullable|string|max:255',
            'move_in_date' => 'nullable|date',
            'occupation_status' => 'required|string|in:student,working_professional,self_employed,other',
            'cleanliness_level' => 'required|string|in:high,moderate,relaxed',
            'sleep_schedule' => 'required|string|in:early_bird,night_owl,flexible',
            'noise_level' => 'required|string|in:quiet,moderate,energetic',
            'smoking_habit' => 'required|string|in:no,yes,outside_only',
            'pet_friendly' => 'required|string|in:yes,no,loves_pets',
            'food_preference' => 'required|string|in:pure_veg,non_veg_flexible,vegan',
            'work_from_home' => 'required|string|in:yes,hybrid,no',
            'looking_type' => 'required|string|in:have_room,need_room,shared_search',
            'bio' => 'nullable|string|max:1000',
        ]);

        $profile = RoommateProfile::updateOrCreate(
            ['user_id' => $user->id],
            $validated
        );

        AuditService::log('ROOMMATE_PROFILE_UPDATED', 'RoommateProfile', $profile->id);

        return response()->json([
            'message' => 'Flatmate profile updated successfully',
            'profile' => $profile,
        ]);
    }
}
