<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\PharmaDcr;
use App\Models\Cms\PharmaTourPlan;
use App\Models\Cms\PharmaTarget;
use App\Models\Cms\PharmaAchievement;
use App\Models\Cms\PharmaDoctor;
use App\Models\Cms\PharmaChemist;
use App\Models\Cms\PharmaTerritory;
use App\Models\Cms\PharmaArea;
use App\Models\Cms\PharmaRegion;
use App\Models\Cms\PharmaJointWork;
use App\Models\Cms\PharmaSample;
use App\Models\Cms\PharmaUserProfile;
use App\Models\Cms\User;
use Carbon\Carbon;

class PharmaDashboardController extends Controller
{
    private function currentPeriod($r) {
        return [
            'month' => $r->month ?? now()->month,
            'year'  => $r->year  ?? now()->year,
            'today' => now()->toDateString(),
        ];
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // MR DASHBOARD — Daily operations, DCR, visit tracking
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    public function mrDashboard(Request $r) {
        $user = $r->user();
        $p = $this->currentPeriod($r);
        $profile = PharmaUserProfile::where('user_id', $user->id)->first();
        $territoryId = $profile?->territory_id;

        // Today's DCR
        $todayDcr = PharmaDcr::where('user_id', $user->id)
            ->whereDate('visit_date', $p['today'])
            ->with(['doctorVisits.doctor', 'chemistVisits.chemist', 'expenses'])
            ->first();

        // MTD stats
        $mtdDcrs = PharmaDcr::where('user_id', $user->id)
            ->whereMonth('visit_date', $p['month'])
            ->whereYear('visit_date', $p['year'])
            ->get();

        $mtdDoctors = $mtdDcrs->sum('total_doctors_called');
        $mtdChemists = $mtdDcrs->sum('total_chemists_called');
        $mtdExpense = $mtdDcrs->sum('total_expense');
        $workedDays = $mtdDcrs->count();

        // Tour Plan for month
        $tourPlan = PharmaTourPlan::where('user_id', $user->id)
            ->where('plan_month', $p['month'])
            ->where('plan_year', $p['year'])
            ->with('details')
            ->first();

        // TVA
        $monthlyTarget = PharmaTarget::where('user_id', $user->id)
            ->where('target_month', $p['month'])->where('target_year', $p['year'])
            ->sum('target_value');
        $monthlyAchieved = PharmaAchievement::where('user_id', $user->id)
            ->where('period_month', $p['month'])->where('period_year', $p['year'])
            ->sum('achieved_value');
        $ytdTarget = PharmaTarget::where('user_id', $user->id)
            ->where('target_year', $p['year'])->where('period_type', 'yearly')
            ->sum('target_value');
        $ytdAchieved = PharmaAchievement::where('user_id', $user->id)
            ->where('period_year', $p['year'])
            ->sum('achieved_value');

        // Doctor coverage
        $totalDoctors = PharmaDoctor::where('territory_id', $territoryId)->count();
        $coveredDoctors = PharmaDcr::where('user_id', $user->id)
            ->whereMonth('visit_date', $p['month'])->whereYear('visit_date', $p['year'])
            ->join('pharma_dcr_doctor_visits', 'pharma_dcr.id', '=', 'pharma_dcr_doctor_visits.dcr_id')
            ->distinct('pharma_dcr_doctor_visits.doctor_id')
            ->count('pharma_dcr_doctor_visits.doctor_id');

        // Samples this month
        $samplesDistributed = PharmaSample::where('user_id', $user->id)
            ->whereMonth('distributed_on', $p['month'])->whereYear('distributed_on', $p['year'])
            ->count();

        // Daily trend (last 14 days)
        $dailyTrend = PharmaDcr::where('user_id', $user->id)
            ->whereDate('visit_date', '>=', now()->subDays(14)->toDateString())
            ->orderBy('visit_date')
            ->get(['visit_date', 'total_doctors_called', 'total_chemists_called'])
            ->map(fn($d) => [
                'date' => $d->visit_date->format('d M'),
                'doctors' => $d->total_doctors_called,
                'chemists' => $d->total_chemists_called,
            ]);

        return response()->json([
            'role' => 'mr',
            'user' => ['id' => $user->id, 'name' => $user->name],
            'profile' => $profile,
            'today' => [
                'date' => $p['today'],
                'has_dcr' => !is_null($todayDcr),
                'dcr' => $todayDcr,
                'day_name' => now()->format('l'),
            ],
            'mtd' => [
                'worked_days' => $workedDays,
                'total_doctors_called' => $mtdDoctors,
                'total_chemists_called' => $mtdChemists,
                'total_expense' => $mtdExpense,
                'avg_doctors_per_day' => $workedDays > 0 ? round($mtdDoctors / $workedDays, 1) : 0,
            ],
            'tva' => [
                'monthly_target' => $monthlyTarget,
                'monthly_achieved' => $monthlyAchieved,
                'monthly_pct' => $monthlyTarget > 0 ? round(($monthlyAchieved / $monthlyTarget) * 100, 1) : 0,
                'ytd_target' => $ytdTarget,
                'ytd_achieved' => $ytdAchieved,
                'ytd_pct' => $ytdTarget > 0 ? round(($ytdAchieved / $ytdTarget) * 100, 1) : 0,
            ],
            'coverage' => [
                'total_doctors_in_territory' => $totalDoctors,
                'covered_mtd' => $coveredDoctors,
                'coverage_pct' => $totalDoctors > 0 ? round(($coveredDoctors / $totalDoctors) * 100, 1) : 0,
            ],
            'tour_plan' => [
                'status' => $tourPlan?->status ?? 'not_created',
                'plan' => $tourPlan,
            ],
            'samples_distributed_mtd' => $samplesDistributed,
            'daily_trend' => $dailyTrend,
        ]);
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ASM DASHBOARD — Team monitoring, joint working, area-level analytics
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    public function asmDashboard(Request $r) {
        $user = $r->user();
        $p = $this->currentPeriod($r);
        $profile = PharmaUserProfile::where('user_id', $user->id)->first();
        $areaId = $profile?->area_id;

        // Get MRs under this ASM's area
        $territories = PharmaTerritory::where('area_id', $areaId)->pluck('id', 'name');
        $mrIds = PharmaUserProfile::whereIn('territory_id', $territories->values())->pluck('user_id');
        $mrs = User::whereIn('id', $mrIds)->get(['id', 'name']);

        // MR-wise MTD summary
        $mrSummary = $mrs->map(function ($mr) use ($p) {
            $dcrs = PharmaDcr::where('user_id', $mr->id)
                ->whereMonth('visit_date', $p['month'])->whereYear('visit_date', $p['year'])
                ->get();

            $target = PharmaTarget::where('user_id', $mr->id)
                ->where('target_month', $p['month'])->where('target_year', $p['year'])
                ->sum('target_value');
            $achieved = PharmaAchievement::where('user_id', $mr->id)
                ->where('period_month', $p['month'])->where('period_year', $p['year'])
                ->sum('achieved_value');
            $tourPlanStatus = PharmaTourPlan::where('user_id', $mr->id)
                ->where('plan_month', $p['month'])->where('plan_year', $p['year'])
                ->value('status') ?? 'not_created';

            return [
                'mr' => $mr,
                'worked_days' => $dcrs->count(),
                'doctors_called' => $dcrs->sum('total_doctors_called'),
                'chemists_called' => $dcrs->sum('total_chemists_called'),
                'expense' => $dcrs->sum('total_expense'),
                'target' => $target,
                'achieved' => $achieved,
                'achievement_pct' => $target > 0 ? round(($achieved / $target) * 100, 1) : 0,
                'tour_plan_status' => $tourPlanStatus,
                'today_dcr' => PharmaDcr::where('user_id', $mr->id)->whereDate('visit_date', $p['today'])->exists(),
            ];
        });

        // Joint works this month
        $jointWorks = PharmaJointWork::where('asm_id', $user->id)
            ->whereMonth('work_date', $p['month'])->whereYear('work_date', $p['year'])
            ->with(['mr', 'territory'])
            ->get();

        // Pending tour plan approvals
        $pendingApprovals = PharmaTourPlan::where('status', 'submitted')
            ->whereIn('user_id', $mrIds)
            ->with('user')
            ->count();

        // Area totals
        $areaTarget = PharmaTarget::whereIn('user_id', $mrIds)
            ->where('target_month', $p['month'])->where('target_year', $p['year'])
            ->sum('target_value');
        $areaAchieved = PharmaAchievement::whereIn('user_id', $mrIds)
            ->where('period_month', $p['month'])->where('period_year', $p['year'])
            ->sum('achieved_value');

        return response()->json([
            'role' => 'asm',
            'user' => ['id' => $user->id, 'name' => $user->name],
            'profile' => $profile,
            'area' => PharmaArea::with('region')->find($areaId),
            'mr_count' => $mrs->count(),
            'mr_summary' => $mrSummary,
            'area_tva' => [
                'target' => $areaTarget,
                'achieved' => $areaAchieved,
                'pct' => $areaTarget > 0 ? round(($areaAchieved / $areaTarget) * 100, 1) : 0,
            ],
            'joint_works' => [
                'total' => $jointWorks->count(),
                'planned' => $jointWorks->where('status', 'planned')->count(),
                'completed' => $jointWorks->where('status', 'completed')->count(),
                'list' => $jointWorks->take(5)->values(),
            ],
            'pending_approvals' => $pendingApprovals,
            'today' => $p['today'],
        ]);
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // RM DASHBOARD — Regional view, area comparison, territory analytics
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    public function rmDashboard(Request $r) {
        $user = $r->user();
        $p = $this->currentPeriod($r);
        $profile = PharmaUserProfile::where('user_id', $user->id)->first();
        $regionId = $profile?->region_id;

        $areas = PharmaArea::where('region_id', $regionId)->with('asm:id,name')->get();
        $areaIds = $areas->pluck('id');
        $territories = PharmaTerritory::whereIn('area_id', $areaIds)->get();
        $allMrIds = PharmaUserProfile::whereIn('territory_id', $territories->pluck('id'))->pluck('user_id');

        // Area-wise performance
        $areaSummary = $areas->map(function ($area) use ($p) {
            $terrIds = PharmaTerritory::where('area_id', $area->id)->pluck('id');
            $mrIds = PharmaUserProfile::whereIn('territory_id', $terrIds)->pluck('user_id');

            $target = PharmaTarget::whereIn('user_id', $mrIds)
                ->where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
            $achieved = PharmaAchievement::whereIn('user_id', $mrIds)
                ->where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');

            return [
                'area' => $area,
                'mr_count' => $mrIds->count(),
                'target' => $target,
                'achieved' => $achieved,
                'pct' => $target > 0 ? round(($achieved / $target) * 100, 1) : 0,
            ];
        });

        $regionTarget = PharmaTarget::whereIn('user_id', $allMrIds)
            ->where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
        $regionAchieved = PharmaAchievement::whereIn('user_id', $allMrIds)
            ->where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');

        // YTD monthly trend
        $ytdMonths = [];
        for ($m = 1; $m <= $p['month']; $m++) {
            $t = PharmaTarget::whereIn('user_id', $allMrIds)->where('target_month', $m)->where('target_year', $p['year'])->sum('target_value');
            $a = PharmaAchievement::whereIn('user_id', $allMrIds)->where('period_month', $m)->where('period_year', $p['year'])->sum('achieved_value');
            $ytdMonths[] = ['month' => Carbon::create($p['year'], $m)->format('M'), 'target' => $t, 'achieved' => $a];
        }

        return response()->json([
            'role' => 'rm',
            'user' => ['id' => $user->id, 'name' => $user->name],
            'profile' => $profile,
            'region' => PharmaRegion::with('zone')->find($regionId),
            'area_count' => $areas->count(),
            'territory_count' => $territories->count(),
            'mr_count' => $allMrIds->count(),
            'area_summary' => $areaSummary,
            'region_tva' => [
                'target' => $regionTarget,
                'achieved' => $regionAchieved,
                'pct' => $regionTarget > 0 ? round(($regionAchieved / $regionTarget) * 100, 1) : 0,
                'gap' => $regionTarget - $regionAchieved,
            ],
            'ytd_trend' => $ytdMonths,
            'period' => $p,
        ]);
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // DIRECTOR DASHBOARD — Multi-region BI, zone-level analytics
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    public function directorDashboard(Request $r) {
        $user = $r->user();
        $p = $this->currentPeriod($r);
        $profile = PharmaUserProfile::where('user_id', $user->id)->first();
        $zoneId = $profile?->zone_id;

        $regions = PharmaRegion::where('zone_id', $zoneId)->with('rm:id,name')->get();
        $regionIds = $regions->pluck('id');
        $areaIds = PharmaArea::whereIn('region_id', $regionIds)->pluck('id');
        $terrIds = PharmaTerritory::whereIn('area_id', $areaIds)->pluck('id');
        $allMrIds = PharmaUserProfile::whereIn('territory_id', $terrIds)->pluck('user_id');

        // Region-wise performance
        $regionSummary = $regions->map(function ($region) use ($p) {
            $areaIds = PharmaArea::where('region_id', $region->id)->pluck('id');
            $terrIds = PharmaTerritory::whereIn('area_id', $areaIds)->pluck('id');
            $mrIds = PharmaUserProfile::whereIn('territory_id', $terrIds)->pluck('user_id');

            $target = PharmaTarget::whereIn('user_id', $mrIds)->where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
            $achieved = PharmaAchievement::whereIn('user_id', $mrIds)->where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');

            return [
                'region' => $region,
                'area_count' => $areaIds->count(),
                'mr_count' => $mrIds->count(),
                'target' => $target,
                'achieved' => $achieved,
                'pct' => $target > 0 ? round(($achieved / $target) * 100, 1) : 0,
            ];
        })->sortByDesc('pct')->values();

        $zoneTarget = PharmaTarget::whereIn('user_id', $allMrIds)->where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
        $zoneAchieved = PharmaAchievement::whereIn('user_id', $allMrIds)->where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');

        // Doctor coverage across zone
        $totalDoctors = PharmaDoctor::whereIn('territory_id', $terrIds)->count();
        $coveredDoctors = PharmaDcr::whereIn('user_id', $allMrIds)
            ->whereMonth('visit_date', $p['month'])->whereYear('visit_date', $p['year'])
            ->join('pharma_dcr_doctor_visits', 'pharma_dcr.id', '=', 'pharma_dcr_doctor_visits.dcr_id')
            ->distinct('doctor_id')->count('doctor_id');

        // Samples distributed
        $totalSamples = PharmaSample::whereIn('user_id', $allMrIds)
            ->whereMonth('distributed_on', $p['month'])->whereYear('distributed_on', $p['year'])->count();

        return response()->json([
            'role' => 'director',
            'user' => ['id' => $user->id, 'name' => $user->name],
            'profile' => $profile,
            'zone' => PharmaRegion::where('zone_id', $zoneId)->count() ? ['id' => $zoneId] : null,
            'region_count' => $regions->count(),
            'area_count' => $areaIds->count(),
            'territory_count' => $terrIds->count(),
            'mr_count' => $allMrIds->count(),
            'region_summary' => $regionSummary,
            'zone_tva' => [
                'target' => $zoneTarget,
                'achieved' => $zoneAchieved,
                'pct' => $zoneTarget > 0 ? round(($zoneAchieved / $zoneTarget) * 100, 1) : 0,
            ],
            'coverage' => [
                'total_doctors' => $totalDoctors,
                'covered_mtd' => $coveredDoctors,
                'pct' => $totalDoctors > 0 ? round(($coveredDoctors / $totalDoctors) * 100, 1) : 0,
            ],
            'samples_mtd' => $totalSamples,
            'period' => $p,
        ]);
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // CEO DASHBOARD — National view, all zones, yearly strategy
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    public function ceoDashboard(Request $r) {
        $p = $this->currentPeriod($r);
        $user = $r->user();

        // National totals
        $totalMrs = PharmaUserProfile::where('pharma_role', 'mr')->count();
        $totalAsms = PharmaUserProfile::where('pharma_role', 'asm')->count();
        $totalRms = PharmaUserProfile::where('pharma_role', 'rm')->count();
        $totalDoctors = PharmaDoctor::count();
        $totalChemists = PharmaChemist::count();

        $nationalTarget = PharmaTarget::where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
        $nationalAchieved = PharmaAchievement::where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');

        $yearlyTarget = PharmaTarget::where('target_year', $p['year'])->where('period_type', 'yearly')->sum('target_value');
        $ytdAchieved = PharmaAchievement::where('period_year', $p['year'])->sum('achieved_value');

        // Zone-wise performance
        $zones = \App\Models\Cms\PharmaZone::all();
        $zoneSummary = $zones->map(function ($zone) use ($p) {
            $regionIds = PharmaRegion::where('zone_id', $zone->id)->pluck('id');
            $areaIds = PharmaArea::whereIn('region_id', $regionIds)->pluck('id');
            $terrIds = PharmaTerritory::whereIn('area_id', $areaIds)->pluck('id');
            $mrIds = PharmaUserProfile::whereIn('territory_id', $terrIds)->pluck('user_id');

            $target = PharmaTarget::whereIn('user_id', $mrIds)->where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
            $achieved = PharmaAchievement::whereIn('user_id', $mrIds)->where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');

            return [
                'zone' => $zone,
                'region_count' => $regionIds->count(),
                'mr_count' => $mrIds->count(),
                'target' => $target,
                'achieved' => $achieved,
                'pct' => $target > 0 ? round(($achieved / $target) * 100, 1) : 0,
            ];
        })->sortByDesc('pct')->values();

        // 12-month YTD trend
        $ytdMonths = [];
        for ($m = 1; $m <= 12; $m++) {
            $t = PharmaTarget::where('target_month', $m)->where('target_year', $p['year'])->sum('target_value');
            $a = PharmaAchievement::where('period_month', $m)->where('period_year', $p['year'])->sum('achieved_value');
            $ytdMonths[] = [
                'month' => Carbon::create($p['year'], $m)->format('M'),
                'month_num' => $m,
                'target' => $t,
                'achieved' => $a,
                'pct' => $t > 0 ? round(($a / $t) * 100, 1) : 0,
            ];
        }

        // Top performing MRs
        $topMrs = User::where('role', 'user')->get(['id','name'])->map(function ($u) use ($p) {
            $a = PharmaAchievement::where('user_id', $u->id)->where('period_month', $p['month'])->where('period_year', $p['year'])->sum('achieved_value');
            $t = PharmaTarget::where('user_id', $u->id)->where('target_month', $p['month'])->where('target_year', $p['year'])->sum('target_value');
            return ['user' => $u, 'achieved' => $a, 'target' => $t, 'pct' => $t > 0 ? round(($a/$t)*100,1) : 0];
        })->sortByDesc('pct')->take(10)->values();

        // DCR compliance (MTD)
        $totalWorkedDays = PharmaDcr::whereMonth('visit_date', $p['month'])->whereYear('visit_date', $p['year'])->distinct('user_id')->count('user_id');
        $totalSamples = PharmaSample::whereMonth('distributed_on', $p['month'])->whereYear('distributed_on', $p['year'])->count();

        return response()->json([
            'role' => 'ceo',
            'user' => ['id' => $user->id, 'name' => $user->name],
            'national_team' => [
                'total_mrs' => $totalMrs,
                'total_asms' => $totalAsms,
                'total_rms' => $totalRms,
                'total_doctors' => $totalDoctors,
                'total_chemists' => $totalChemists,
            ],
            'national_tva' => [
                'monthly_target' => $nationalTarget,
                'monthly_achieved' => $nationalAchieved,
                'monthly_pct' => $nationalTarget > 0 ? round(($nationalAchieved / $nationalTarget) * 100, 1) : 0,
                'yearly_target' => $yearlyTarget,
                'ytd_achieved' => $ytdAchieved,
                'ytd_pct' => $yearlyTarget > 0 ? round(($ytdAchieved / $yearlyTarget) * 100, 1) : 0,
            ],
            'zone_summary' => $zoneSummary,
            'ytd_trend' => $ytdMonths,
            'top_performers' => $topMrs,
            'samples_mtd' => $totalSamples,
            'period' => $p,
        ]);
    }
}
