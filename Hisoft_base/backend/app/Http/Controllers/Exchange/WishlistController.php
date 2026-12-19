<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\Listing;
use App\Models\Exchange\SavedListing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $saved = $user->savedListings()
            ->with(['category', 'primaryImage', 'property'])
            ->paginate(12);

        return response()->json($saved);
    }

    public function toggle(Request $request, int $listingId): JsonResponse
    {
        $user = $request->user();
        Listing::findOrFail($listingId);

        $exists = SavedListing::where('user_id', $user->id)
            ->where('listing_id', $listingId)
            ->first();

        if ($exists) {
            $exists->delete();
            $saved = false;
            $msg = 'Listing removed from saved collection';
        } else {
            SavedListing::create([
                'user_id' => $user->id,
                'listing_id' => $listingId,
            ]);
            $saved = true;
            $msg = 'Listing added to saved collection';
        }

        return response()->json([
            'message' => $msg,
            'is_saved' => $saved,
        ]);
    }

    public function destroy(Request $request, int $listingId): JsonResponse
    {
        $user = $request->user();

        SavedListing::where('user_id', $user->id)
            ->where('listing_id', $listingId)
            ->delete();

        return response()->json(['message' => 'Listing removed from saved collection']);
    }
}
