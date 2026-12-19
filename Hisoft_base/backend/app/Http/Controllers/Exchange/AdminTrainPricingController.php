<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\ExchangeOffer;
use App\Models\Exchange\ExchangeRequest;
use App\Models\Exchange\SystemSetting;
use App\Models\Exchange\User;
use App\Services\Exchange\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminTrainPricingController extends Controller
{
    /**
     * Get active train exchange pricing, commission rules and options.
     */
    public function getConfig(): JsonResponse
    {
        $settings = SystemSetting::whereIn('key', [
            'registration_fee',
            'ac_exchange_fee_percent',
            'sleeper_exchange_fee_percent',
            'tte_commission_flat',
            'rpf_staff_fee',
            'exchange_price_options',
            'pnr_role_mode',
            'liability_disclaimer_text',
            'train_exchange_enabled',
            'request_expiry_minutes',
            'admin_upi_id',
            'support_helpline_phone',
            'live_announcement_banner',
        ])->pluck('value', 'key');

        $priceOptionsRaw = $settings['exchange_price_options'] ?? '50,100,200,300,400,500,750,1000';
        $priceOptions = array_map('intval', explode(',', $priceOptionsRaw));

        return response()->json([
            'status' => 'success',
            'config' => [
                'registration_fee' => floatval($settings['registration_fee'] ?? 10.00),
                'ac_exchange_fee_percent' => floatval($settings['ac_exchange_fee_percent'] ?? 3.00),
                'sleeper_exchange_fee_percent' => floatval($settings['sleeper_exchange_fee_percent'] ?? 5.00),
                'tte_commission_flat' => floatval($settings['tte_commission_flat'] ?? 50.00),
                'rpf_staff_fee' => floatval($settings['rpf_staff_fee'] ?? 20.00),
                'exchange_price_options' => $priceOptions,
                'pnr_role_mode' => $settings['pnr_role_mode'] ?? 'all',
                'liability_disclaimer_text' => $settings['liability_disclaimer_text'] ?? 'We are not responsible for anything. It is totally your responsibility.',
                'train_exchange_enabled' => $settings['train_exchange_enabled'] ?? 'true',
                'request_expiry_minutes' => intval($settings['request_expiry_minutes'] ?? 30),
                'admin_upi_id' => $settings['admin_upi_id'] ?? 'railwayswap@upi',
                'support_helpline_phone' => $settings['support_helpline_phone'] ?? '139 (Railway Helpline) / +91 98765 43210',
                'live_announcement_banner' => $settings['live_announcement_banner'] ?? '',
            ],
        ]);
    }

    /**
     * Admin Controller Form: Update pricing, commission & PNR role-based settings.
     */
    public function updatePricing(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user || (!$user->isAdmin() && !$user->hasPermission('admin.settings.manage'))) {
            return response()->json(['message' => 'Unauthorized pricing configuration access.'], 403);
        }

        $validated = $request->validate([
            'registration_fee' => 'required|numeric|min:0',
            'ac_exchange_fee_percent' => 'required|numeric|min:0|max:100',
            'sleeper_exchange_fee_percent' => 'required|numeric|min:0|max:100',
            'tte_commission_flat' => 'required|numeric|min:0',
            'rpf_staff_fee' => 'required|numeric|min:0',
            'exchange_price_options' => 'required|string',
            'pnr_role_mode' => 'required|string|in:all,verified_only,admin_override',
            'liability_disclaimer_text' => 'required|string|max:1000',
            'train_exchange_enabled' => 'nullable|string|in:true,false',
            'request_expiry_minutes' => 'nullable|numeric|min:5|max:180',
            'admin_upi_id' => 'nullable|string|max:100',
            'support_helpline_phone' => 'nullable|string|max:150',
            'live_announcement_banner' => 'nullable|string|max:500',
        ]);

        foreach ($validated as $key => $value) {
            SystemSetting::updateOrCreate(
                ['key' => $key],
                [
                    'value' => strval($value),
                    'type' => is_numeric($value) ? 'number' : 'string',
                    'description' => "Train pricing configuration for {$key}",
                ]
            );
        }

        AuditService::log('TRAIN_PRICING_UPDATED', 'SystemSetting', null, $validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Train exchange pricing, commission and PNR role settings successfully updated in SQL Server.',
            'updated_settings' => $validated,
        ]);
    }

    /**
     * Phase 2: Generate TTE Seat Exchange Chart & Staff Commission Sharing Roster.
     * "share seat exchange chart with TT on phone with certain commission like 50 rs.
     * To take him in confidence. As we started the exchange in huge amount will increase the commission."
     */
    public function getTteChart(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user || (!$user->isAdmin() && !$user->hasPermission('train.tte.view') && !$user->hasPermission('admin.settings.manage'))) {
            return response()->json(['message' => 'Unauthorized access to TTE Roster.'], 403);
        }

        $trainNumber = $request->query('train_number');
        $journeyDate = $request->query('journey_date');

        $query = ExchangeOffer::with(['user.profile', 'blockedWithUser.profile', 'requests.requester.profile'])
            ->whereIn('status', ['active', 'matched', 'agreed', 'completed']);

        if ($trainNumber) {
            $query->where('train_number', 'like', "%{$trainNumber}%");
        }

        if ($journeyDate) {
            $query->where('journey_date', $journeyDate);
        }

        $offers = $query->orderBy('journey_date', 'asc')->get();

        $tteCommission = floatval(SystemSetting::where('key', 'tte_commission_flat')->value('value') ?? 50.00);
        $rpfStaffFee = floatval(SystemSetting::where('key', 'rpf_staff_fee')->value('value') ?? 20.00);

        $roster = $offers->map(function ($offer) use ($tteCommission, $rpfStaffFee) {
            $matchedRequest = $offer->requests->whereIn('status', ['accepted', 'completed'])->first();
            $requester = $matchedRequest ? $matchedRequest->requester : $offer->blockedWithUser;

            $isSameCoach = $matchedRequest && strtolower($matchedRequest->offered_coach) === strtolower($offer->coach);

            return [
                'id' => $offer->id,
                'train_number' => $offer->train_number,
                'train_name' => $offer->train_name,
                'journey_date' => $offer->journey_date?->format('Y-m-d') ?? '2026-12-04',
                'coach_class' => $offer->coach_class ?? 'AC',
                'exchange_segment' => [
                    'from' => $offer->exchange_from_station ?: $offer->source_station,
                    'to' => $offer->exchange_to_station ?: $offer->destination_station,
                ],
                'passenger_holder' => [
                    'name' => $offer->user?->name ?? 'Passenger',
                    'pnr' => $offer->pnr_number ? (substr($offer->pnr_number, 0, 3) . 'XXXX' . substr($offer->pnr_number, -3)) : 'CNF-CONFIRMED',
                    'coach' => $offer->coach,
                    'berth' => $offer->current_berth,
                    'berth_number' => $offer->berth_number,
                ],
                'passenger_requester' => $requester ? [
                    'name' => $requester->name,
                    'pnr' => $matchedRequest?->pnr_number ? (substr($matchedRequest->pnr_number, 0, 3) . 'XXXX' . substr($matchedRequest->pnr_number, -3)) : 'CNF-CONFIRMED',
                    'coach' => $matchedRequest?->offered_coach ?? $offer->coach,
                    'berth' => $matchedRequest?->offered_berth ?? $offer->desired_berth,
                ] : null,
                'coach_relation' => $isSameCoach ? 'Same Coach' : 'Different Coach',
                'priority' => $offer->priority ?? 'Moderate',
                'exchange_price' => $offer->exchange_price,
                'is_name_blocked' => (bool)$offer->is_name_blocked,
                'status' => $offer->status,
                'tte_commission' => $tteCommission,
                'rpf_coordination_fee' => $rpfStaffFee,
                'internal_comment' => $offer->internal_comment,
                'tte_stamped' => (bool) $offer->tte_stamped_at,
                'tte_stamped_at' => $offer->tte_stamped_at?->toIso8601String(),
                'tte_signature_data' => $offer->tte_signature_data,
            ];
        });

        $totalTteCommission = $roster->where('status', 'agreed')->count() * $tteCommission;
        $totalRpfFee = $roster->where('status', 'agreed')->count() * $rpfStaffFee;

        return response()->json([
            'status' => 'success',
            'train_number' => $trainNumber ?: 'All Trains',
            'total_swaps' => $roster->count(),
            'agreed_swaps' => $roster->where('status', 'agreed')->count(),
            'commission_summary' => [
                'tte_per_swap' => $tteCommission,
                'total_tte_commission' => $totalTteCommission,
                'rpf_per_swap' => $rpfStaffFee,
                'total_rpf_fee' => $totalRpfFee,
            ],
            'roster' => $roster,
        ]);
    }

    /**
     * Two passengers agree to block their name for exchange on app.
     */
    public function blockExchange(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'priority' => 'nullable|string|in:Urgent,High,Moderate,Medical,Senior_Citizen,Senior_Medical',
            'coach_preference' => 'nullable|string|in:same_coach,any_coach',
            'pnr_number' => 'nullable|string|max:20',
            'comment' => 'nullable|string|max:500',
        ]);

        $user = $request->user();
        $offer = ExchangeOffer::findOrFail($id);

        $offer->is_name_blocked = true;
        $offer->blocked_with_user_id = $user->id;
        $offer->status = 'agreed';

        if (!empty($validated['priority'])) {
            $offer->priority = $validated['priority'];
        }
        if (!empty($validated['coach_preference'])) {
            $offer->coach_preference = $validated['coach_preference'];
        }
        if (!empty($validated['comment'])) {
            $offer->internal_comment = $validated['comment'];
        }

        $offer->save();

        AuditService::log('SEAT_EXCHANGE_NAME_BLOCKED', 'ExchangeOffer', $offer->id, [
            'blocked_by' => $user->id,
            'offer_owner' => $offer->user_id,
            'train_number' => $offer->train_number,
            'priority' => $offer->priority,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Two passenger names successfully locked & blocked for mutual exchange on Train ' . $offer->train_number . '!',
            'offer' => $offer->fresh(['user']),
        ]);
    }

    /**
     * Persist on-duty TTE stamp and optional digital signature for roster offers.
     */
    public function stampExchange(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user || (!$user->isAdmin() && !$user->hasPermission('train.tte.view') && !$user->hasPermission('admin.settings.manage'))) {
            return response()->json(['message' => 'Unauthorized to stamp TTE roster.'], 403);
        }

        $validated = $request->validate([
            'offer_ids' => 'required|array|min:1',
            'offer_ids.*' => 'integer|exists:exchange_offers,id',
            'stamped' => 'nullable|boolean',
            'signature_data' => 'nullable|string|max:500000',
        ]);

        $stamped = $validated['stamped'] ?? true;
        $offers = ExchangeOffer::whereIn('id', $validated['offer_ids'])->get();

        foreach ($offers as $offer) {
            $offer->tte_stamped_at = $stamped ? now() : null;
            $offer->tte_stamped_by = $stamped ? $user->id : null;
            if (array_key_exists('signature_data', $validated)) {
                $offer->tte_signature_data = $stamped ? $validated['signature_data'] : null;
            }
            $offer->save();
        }

        AuditService::log('TTE_ROSTER_STAMPED', 'ExchangeOffer', $validated['offer_ids'][0] ?? null, [
            'offer_ids' => $validated['offer_ids'],
            'stamped' => $stamped,
            'stamped_by' => $user->id,
        ]);

        return response()->json([
            'status' => 'success',
            'stamped' => $stamped,
            'updated_count' => $offers->count(),
            'stamped_at' => $stamped ? now()->toIso8601String() : null,
        ]);
    }
}

