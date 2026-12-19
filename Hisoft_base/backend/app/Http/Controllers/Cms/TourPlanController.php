<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\PharmaTourPlan;
use App\Models\Cms\PharmaTourPlanDetail;
use Carbon\Carbon;

class TourPlanController extends Controller
{
    // ── List Tour Plans ───────────────────────────────────────────────────────────
    public function index(Request $r) {
        $user = $r->user();
        $q = PharmaTourPlan::with(['user','territory','approvedBy','details'])
            ->when($r->month, fn($q, $v) => $q->where('plan_month', $v))
            ->when($r->year, fn($q, $v) => $q->where('plan_year', $v))
            ->when($r->status, fn($q, $v) => $q->where('status', $v))
            ->when($r->user_id, fn($q, $v) => $q->where('user_id', $v));

        if ($user->role === 'user') {
            $q->where('user_id', $user->id);
        }

        return response()->json($q->orderByDesc('plan_year')->orderByDesc('plan_month')->get());
    }

    // ── Create Tour Plan ─────────────────────────────────────────────────────────
    public function store(Request $r) {
        $r->validate([
            'plan_month' => 'required|integer|between:1,12',
            'plan_year'  => 'required|integer',
        ]);

        $user = $r->user();

        // Check duplicate
        $exists = PharmaTourPlan::where('user_id', $user->id)
            ->where('plan_month', $r->plan_month)
            ->where('plan_year', $r->plan_year)
            ->exists();
        if ($exists) {
            return response()->json(['message' => 'Tour plan already exists for this month/year.'], 422);
        }

        $plan = PharmaTourPlan::create([
            'company_id' => $user->company_id,
            'user_id' => $user->id,
            'territory_id' => $r->territory_id,
            'plan_month' => $r->plan_month,
            'plan_year' => $r->plan_year,
            'status' => 'draft',
            'remarks' => $r->remarks,
        ]);

        // Save daily details
        if ($r->days && is_array($r->days)) {
            foreach ($r->days as $day) {
                PharmaTourPlanDetail::create([
                    'tour_plan_id' => $plan->id,
                    'visit_date' => $day['visit_date'],
                    'territory_id' => $day['territory_id'] ?? $r->territory_id,
                    'area_name' => $day['area_name'] ?? null,
                    'type' => $day['type'] ?? 'hq',
                    'planned_doctors' => $day['planned_doctors'] ?? null,
                    'planned_chemists' => $day['planned_chemists'] ?? null,
                    'notes' => $day['notes'] ?? null,
                ]);
            }
        }

        return response()->json($plan->load(['user','territory','details']), 201);
    }

    // ── Show Tour Plan ────────────────────────────────────────────────────────────
    public function show($id) {
        $plan = PharmaTourPlan::with(['user','territory','approvedBy','details.territory'])->findOrFail($id);
        return response()->json($plan);
    }

    // ── Update Tour Plan ─────────────────────────────────────────────────────────
    public function update(Request $r, $id) {
        $plan = PharmaTourPlan::findOrFail($id);

        if (in_array($plan->status, ['approved'])) {
            return response()->json(['message' => 'Cannot edit an approved tour plan.'], 422);
        }

        $plan->update($r->only(['territory_id','remarks']));

        if ($r->has('days')) {
            $plan->details()->delete();
            foreach ($r->days as $day) {
                PharmaTourPlanDetail::create(array_merge($day, ['tour_plan_id' => $plan->id]));
            }
        }

        return response()->json($plan->fresh(['details']));
    }

    // ── Submit for Approval ────────────────────────────────────────────────────────
    public function submit($id) {
        $plan = PharmaTourPlan::findOrFail($id);
        $plan->update(['status' => 'submitted', 'submitted_at' => now()]);
        return response()->json(['message' => 'Tour plan submitted for approval', 'plan' => $plan]);
    }

    // ── Approve / Reject (ASM/RM) ─────────────────────────────────────────────────
    public function approve(Request $r, $id) {
        $r->validate(['action' => 'required|in:approved,rejected', 'approval_notes' => 'nullable|string']);
        $plan = PharmaTourPlan::findOrFail($id);
        $plan->update([
            'status' => $r->action,
            'approved_by' => $r->user()->id,
            'approval_notes' => $r->approval_notes,
            'approved_at' => $r->action === 'approved' ? now() : null,
        ]);
        return response()->json(['message' => "Tour plan {$r->action}", 'plan' => $plan]);
    }

    // ── Destroy ────────────────────────────────────────────────────────────────────
    public function destroy($id) {
        $plan = PharmaTourPlan::findOrFail($id);
        if ($plan->status === 'approved') {
            return response()->json(['message' => 'Cannot delete an approved plan.'], 422);
        }
        $plan->details()->delete();
        $plan->delete();
        return response()->json(['message' => 'Tour plan deleted']);
    }

    // ── Calendar View (current month) ─────────────────────────────────────────────
    public function calendarView(Request $r) {
        $user = $r->user();
        $month = $r->month ?? now()->month;
        $year  = $r->year  ?? now()->year;

        $userId = ($user->role !== 'user' && $r->user_id) ? $r->user_id : $user->id;

        $plan = PharmaTourPlan::where('user_id', $userId)
            ->where('plan_month', $month)
            ->where('plan_year', $year)
            ->with('details')
            ->first();

        // Build calendar days
        $daysInMonth = Carbon::create($year, $month, 1)->daysInMonth;
        $calendar = [];
        for ($d = 1; $d <= $daysInMonth; $d++) {
            $date = Carbon::create($year, $month, $d)->format('Y-m-d');
            $detail = null;
            if ($plan) {
                $detail = $plan->details->firstWhere('visit_date', $date);
            }
            $calendar[] = [
                'date' => $date,
                'day' => $d,
                'day_name' => Carbon::create($year, $month, $d)->format('l'),
                'is_weekend' => in_array(Carbon::create($year, $month, $d)->dayOfWeek, [0, 6]),
                'plan_detail' => $detail,
            ];
        }

        return response()->json([
            'month' => $month,
            'year' => $year,
            'plan' => $plan,
            'calendar' => $calendar,
        ]);
    }

    // ── Pending approvals (for ASM/RM) ────────────────────────────────────────────
    public function pendingApprovals() {
        return response()->json(
            PharmaTourPlan::where('status', 'submitted')
                ->with(['user','territory'])
                ->orderByDesc('submitted_at')
                ->get()
        );
    }
}
