<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\PharmaTarget;
use App\Models\Cms\PharmaAchievement;
use App\Models\Cms\PharmaUserProfile;
use App\Models\Cms\User;
use Carbon\Carbon;

class TargetController extends Controller
{
    // ── Set / Update Targets ──────────────────────────────────────────────────────
    public function index(Request $r) {
        $q = PharmaTarget::with(['user','territory','product','division','setBy'])
            ->when($r->user_id, fn($q, $v) => $q->where('user_id', $v))
            ->when($r->territory_id, fn($q, $v) => $q->where('territory_id', $v))
            ->when($r->month, fn($q, $v) => $q->where('target_month', $v))
            ->when($r->year, fn($q, $v) => $q->where('target_year', $v))
            ->when($r->period_type, fn($q, $v) => $q->where('period_type', $v));

        return response()->json($q->get());
    }

    public function store(Request $r) {
        $r->validate([
            'user_id' => 'required|integer',
            'target_year' => 'required|integer',
            'target_value' => 'required|numeric',
        ]);

        $target = PharmaTarget::updateOrCreate(
            [
                'user_id' => $r->user_id,
                'territory_id' => $r->territory_id,
                'product_id' => $r->product_id,
                'target_month' => $r->target_month,
                'target_year' => $r->target_year,
                'period_type' => $r->period_type ?? 'monthly',
            ],
            [
                'company_id' => $r->user()->company_id,
                'division_id' => $r->division_id,
                'target_value' => $r->target_value,
                'target_units' => $r->target_units ?? 0,
                'set_by' => $r->user()->id,
                'notes' => $r->notes,
            ]
        );

        return response()->json($target->load(['user','product','territory']), 201);
    }

    public function update(Request $r, $id) {
        $target = PharmaTarget::findOrFail($id);
        $target->update($r->only(['target_value','target_units','notes']));
        return response()->json($target);
    }

    public function destroy($id) {
        PharmaTarget::findOrFail($id)->delete();
        return response()->json(['message' => 'Target deleted']);
    }

    // ── Achievements ──────────────────────────────────────────────────────────────
    public function achievements(Request $r) {
        $q = PharmaAchievement::with(['user','territory','product'])
            ->when($r->user_id, fn($q, $v) => $q->where('user_id', $v))
            ->when($r->month, fn($q, $v) => $q->where('period_month', $v))
            ->when($r->year, fn($q, $v) => $q->where('period_year', $v));

        return response()->json($q->get());
    }

    public function storeAchievement(Request $r) {
        $r->validate(['user_id' => 'required', 'period_month' => 'required', 'period_year' => 'required', 'achieved_value' => 'required|numeric']);
        $ach = PharmaAchievement::updateOrCreate(
            ['user_id' => $r->user_id, 'territory_id' => $r->territory_id, 'product_id' => $r->product_id, 'period_month' => $r->period_month, 'period_year' => $r->period_year],
            ['company_id' => $r->user()->company_id, 'achieved_value' => $r->achieved_value, 'achieved_units' => $r->achieved_units ?? 0, 'growth_pct' => $r->growth_pct ?? 0]
        );
        return response()->json($ach, 201);
    }

    // ── TVA — Target vs Achievement ───────────────────────────────────────────────
    public function tva(Request $r) {
        $month = $r->month ?? now()->month;
        $year  = $r->year  ?? now()->year;
        $userId = $r->user_id;

        $targets = PharmaTarget::where('target_year', $year)
            ->where('target_month', $month)
            ->when($userId, fn($q) => $q->where('user_id', $userId))
            ->with(['user','territory','product'])
            ->get();

        $achievements = PharmaAchievement::where('period_year', $year)
            ->where('period_month', $month)
            ->when($userId, fn($q) => $q->where('user_id', $userId))
            ->get();

        // Build TVA data: merge targets with achievements
        $tvaData = $targets->map(function ($target) use ($achievements) {
            $ach = $achievements->where('user_id', $target->user_id)
                ->where('product_id', $target->product_id)
                ->first();
            $achieved = $ach ? $ach->achieved_value : 0;
            $pct = $target->target_value > 0 ? round(($achieved / $target->target_value) * 100, 1) : 0;
            return [
                'user' => $target->user,
                'territory' => $target->territory,
                'product' => $target->product,
                'target_value' => $target->target_value,
                'target_units' => $target->target_units,
                'achieved_value' => $achieved,
                'achieved_units' => $ach?->achieved_units ?? 0,
                'achievement_pct' => $pct,
                'gap' => $target->target_value - $achieved,
                'status' => $pct >= 100 ? 'achieved' : ($pct >= 75 ? 'near' : 'below'),
            ];
        });

        // Yearly target and MTD achievement summary
        $yearlyTarget = PharmaTarget::where('target_year', $year)
            ->where('period_type', 'yearly')
            ->when($userId, fn($q) => $q->where('user_id', $userId))
            ->sum('target_value');

        $ytdAchievement = PharmaAchievement::where('period_year', $year)
            ->where('period_month', '<=', $month)
            ->when($userId, fn($q) => $q->where('user_id', $userId))
            ->sum('achieved_value');

        return response()->json([
            'month' => $month, 'year' => $year,
            'tva' => $tvaData,
            'summary' => [
                'monthly_target' => $targets->sum('target_value'),
                'monthly_achieved' => $achievements->sum('achieved_value'),
                'monthly_pct' => $targets->sum('target_value') > 0
                    ? round(($achievements->sum('achieved_value') / $targets->sum('target_value')) * 100, 1)
                    : 0,
                'yearly_target' => $yearlyTarget,
                'ytd_achieved' => $ytdAchievement,
                'ytd_pct' => $yearlyTarget > 0 ? round(($ytdAchievement / $yearlyTarget) * 100, 1) : 0,
            ]
        ]);
    }

    // ── Leaderboard ────────────────────────────────────────────────────────────────
    public function leaderboard(Request $r) {
        $month = $r->month ?? now()->month;
        $year  = $r->year  ?? now()->year;

        $users = User::where('role', 'user')
            ->when($r->user()->company_id, fn($q, $v) => $q->where('company_id', $v))
            ->get(['id', 'name']);

        $leaderboard = $users->map(function ($user) use ($month, $year) {
            $target = PharmaTarget::where('user_id', $user->id)
                ->where('target_month', $month)->where('target_year', $year)
                ->sum('target_value');

            $achieved = PharmaAchievement::where('user_id', $user->id)
                ->where('period_month', $month)->where('period_year', $year)
                ->sum('achieved_value');

            $pct = $target > 0 ? round(($achieved / $target) * 100, 1) : 0;

            return [
                'user' => $user,
                'target' => $target,
                'achieved' => $achieved,
                'achievement_pct' => $pct,
            ];
        })->sortByDesc('achievement_pct')->values();

        return response()->json(['month' => $month, 'year' => $year, 'leaderboard' => $leaderboard]);
    }

    // ── YTD Summary (all months in year) ──────────────────────────────────────────
    public function ytdSummary(Request $r) {
        $year = $r->year ?? now()->year;
        $userId = $r->user_id;

        $months = [];
        for ($m = 1; $m <= 12; $m++) {
            $target = PharmaTarget::where('target_year', $year)->where('target_month', $m)
                ->when($userId, fn($q) => $q->where('user_id', $userId))->sum('target_value');
            $achieved = PharmaAchievement::where('period_year', $year)->where('period_month', $m)
                ->when($userId, fn($q) => $q->where('user_id', $userId))->sum('achieved_value');
            $months[] = [
                'month' => $m,
                'month_name' => Carbon::create($year, $m)->format('M'),
                'target' => $target,
                'achieved' => $achieved,
                'pct' => $target > 0 ? round(($achieved / $target) * 100, 1) : 0,
            ];
        }

        return response()->json(['year' => $year, 'months' => $months]);
    }
}
