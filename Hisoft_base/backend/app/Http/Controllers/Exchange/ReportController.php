<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\ExchangeOffer;
use App\Models\Exchange\Listing;
use App\Models\Exchange\Report;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'listing_id' => 'nullable|integer|exists:listings,id',
            'exchange_offer_id' => 'nullable|integer|exists:exchange_offers,id',
            'reason' => 'required|string|max:150',
            'details' => 'required|string|min:5|max:1000',
        ]);

        if (empty($validated['listing_id']) && empty($validated['exchange_offer_id'])) {
            return response()->json([
                'message' => 'Please specify a listing or train offer to report.',
            ], 422);
        }

        $user = $request->user();
        $reportedUserId = null;

        if (!empty($validated['listing_id'])) {
            $listing = Listing::findOrFail($validated['listing_id']);
            if ((int) $listing->user_id === (int) $user->id) {
                return response()->json(['message' => 'You cannot report your own listing.'], 422);
            }
            $reportedUserId = $listing->user_id;

            $alreadyReported = Report::where('reporter_user_id', $user->id)
                ->where('listing_id', $listing->id)
                ->where('status', 'pending')
                ->exists();
            if ($alreadyReported) {
                return response()->json(['message' => 'You already have a pending report for this listing.'], 422);
            }
        }

        if (!empty($validated['exchange_offer_id'])) {
            $offer = ExchangeOffer::findOrFail($validated['exchange_offer_id']);
            $reportedUserId = $offer->user_id;
        }

        $report = Report::create([
            'reporter_user_id' => $user->id,
            'reported_user_id' => $reportedUserId,
            'listing_id' => $validated['listing_id'] ?? null,
            'exchange_offer_id' => $validated['exchange_offer_id'] ?? null,
            'reason' => $validated['reason'],
            'details' => $validated['details'],
            'status' => 'pending',
        ]);

        AuditService::log('REPORT_SUBMITTED', 'Report', $report->id, [
            'reason' => $validated['reason'],
            'listing_id' => $validated['listing_id'] ?? null,
        ]);

        return response()->json([
            'message' => 'Report submitted to our moderation team. Thank you for keeping the marketplace safe.',
            'report' => $report,
        ], 201);
    }
}
