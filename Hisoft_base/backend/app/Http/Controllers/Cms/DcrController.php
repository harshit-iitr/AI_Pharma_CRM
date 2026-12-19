<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\PharmaDcr;
use App\Models\Cms\PharmaDcrDoctorVisit;
use App\Models\Cms\PharmaDcrChemistVisit;
use App\Models\Cms\PharmaDcrExpense;
use App\Models\Cms\PharmaSample;
use Carbon\Carbon;

class DcrController extends Controller
{
    // ── DCR List ─────────────────────────────────────────────────────────────────
    public function index(Request $r) {
        $user = $r->user();
        $q = PharmaDcr::with(['user','territory','doctorVisits.doctor','chemistVisits.chemist','expenses'])
            ->when($r->date, fn($q, $v) => $q->whereDate('visit_date', $v))
            ->when($r->from, fn($q, $v) => $q->whereDate('visit_date', '>=', $v))
            ->when($r->to, fn($q, $v) => $q->whereDate('visit_date', '<=', $v))
            ->when($r->user_id, fn($q, $v) => $q->where('user_id', $v));

        // MR sees only own DCRs
        if ($user->role === 'user') {
            $q->where('user_id', $user->id);
        }

        return response()->json($q->orderByDesc('visit_date')->get());
    }

    // ── Create / Save DCR ─────────────────────────────────────────────────────────
    public function store(Request $r) {
        $r->validate([
            'visit_date' => 'required|date',
            'work_type'  => 'required|string',
        ]);

        $user = $r->user();

        // One DCR per day per user
        $existing = PharmaDcr::where('user_id', $user->id)->whereDate('visit_date', $r->visit_date)->first();
        if ($existing) {
            return response()->json(['message' => 'DCR already exists for this date. Update instead.'], 422);
        }

        $dcr = PharmaDcr::create([
            'company_id' => $user->company_id,
            'user_id' => $user->id,
            'territory_id' => $r->territory_id,
            'tour_plan_detail_id' => $r->tour_plan_detail_id,
            'visit_date' => $r->visit_date,
            'work_type' => $r->work_type,
            'remarks' => $r->remarks,
        ]);

        // Save Doctor Visits
        if ($r->doctor_visits && is_array($r->doctor_visits)) {
            foreach ($r->doctor_visits as $dv) {
                PharmaDcrDoctorVisit::create([
                    'dcr_id' => $dcr->id,
                    'doctor_id' => $dv['doctor_id'],
                    'visit_time' => $dv['visit_time'] ?? null,
                    'products_detailed' => $dv['products_detailed'] ?? null,
                    'is_new_call' => $dv['is_new_call'] ?? false,
                    'feedback' => $dv['feedback'] ?? null,
                    'next_action' => $dv['next_action'] ?? null,
                ]);
            }
        }

        // Save Chemist Visits
        if ($r->chemist_visits && is_array($r->chemist_visits)) {
            foreach ($r->chemist_visits as $cv) {
                PharmaDcrChemistVisit::create([
                    'dcr_id' => $dcr->id,
                    'chemist_id' => $cv['chemist_id'],
                    'order_value' => $cv['order_value'] ?? 0,
                    'products_ordered' => $cv['products_ordered'] ?? null,
                    'notes' => $cv['notes'] ?? null,
                ]);
            }
        }

        // Save Expenses
        $totalExpense = 0;
        if ($r->expenses && is_array($r->expenses)) {
            foreach ($r->expenses as $exp) {
                PharmaDcrExpense::create([
                    'dcr_id' => $dcr->id,
                    'type' => $exp['type'],
                    'description' => $exp['description'] ?? null,
                    'amount' => $exp['amount'] ?? 0,
                ]);
                $totalExpense += ($exp['amount'] ?? 0);
            }
        }

        // Save Samples
        if ($r->samples && is_array($r->samples)) {
            foreach ($r->samples as $sample) {
                PharmaSample::create([
                    'company_id' => $user->company_id,
                    'user_id' => $user->id,
                    'dcr_id' => $dcr->id,
                    'doctor_id' => $sample['doctor_id'] ?? null,
                    'product_id' => $sample['product_id'],
                    'quantity' => $sample['quantity'],
                    'lot_number' => $sample['lot_number'] ?? null,
                    'expiry_date' => $sample['expiry_date'] ?? null,
                    'distributed_on' => $r->visit_date,
                    'notes' => $sample['notes'] ?? null,
                ]);
            }
        }

        // Update totals
        $dcr->update([
            'total_doctors_called' => $dcr->doctorVisits()->count(),
            'total_chemists_called' => $dcr->chemistVisits()->count(),
            'total_expense' => $totalExpense,
        ]);

        return response()->json($dcr->load(['doctorVisits.doctor','chemistVisits.chemist','expenses']), 201);
    }

    // ── Show DCR Detail ───────────────────────────────────────────────────────────
    public function show($id) {
        $dcr = PharmaDcr::with(['user','territory','doctorVisits.doctor','chemistVisits.chemist','expenses','samples.product','samples.doctor'])->findOrFail($id);
        return response()->json($dcr);
    }

    // ── Update DCR ────────────────────────────────────────────────────────────────
    public function update(Request $r, $id) {
        $dcr = PharmaDcr::findOrFail($id);

        if ($dcr->is_submitted) {
            return response()->json(['message' => 'Cannot edit a submitted DCR.'], 422);
        }

        $dcr->update($r->only(['work_type','remarks','territory_id']));

        // Re-sync doctor visits
        if ($r->has('doctor_visits')) {
            $dcr->doctorVisits()->delete();
            foreach ($r->doctor_visits as $dv) {
                PharmaDcrDoctorVisit::create(array_merge($dv, ['dcr_id' => $dcr->id]));
            }
        }

        // Re-sync chemist visits
        if ($r->has('chemist_visits')) {
            $dcr->chemistVisits()->delete();
            foreach ($r->chemist_visits as $cv) {
                PharmaDcrChemistVisit::create(array_merge($cv, ['dcr_id' => $dcr->id]));
            }
        }

        // Re-sync expenses
        if ($r->has('expenses')) {
            $dcr->expenses()->delete();
            $total = 0;
            foreach ($r->expenses as $exp) {
                PharmaDcrExpense::create(array_merge($exp, ['dcr_id' => $dcr->id]));
                $total += ($exp['amount'] ?? 0);
            }
            $dcr->update(['total_expense' => $total]);
        }

        $dcr->update([
            'total_doctors_called' => $dcr->doctorVisits()->count(),
            'total_chemists_called' => $dcr->chemistVisits()->count(),
        ]);

        return response()->json($dcr->fresh(['doctorVisits.doctor','chemistVisits.chemist','expenses']));
    }

    // ── Submit DCR ────────────────────────────────────────────────────────────────
    public function submit($id) {
        $dcr = PharmaDcr::findOrFail($id);
        $dcr->update(['is_submitted' => true, 'submitted_at' => now()]);
        return response()->json(['message' => 'DCR submitted successfully', 'dcr' => $dcr]);
    }

    // ── Delete DCR ────────────────────────────────────────────────────────────────
    public function destroy($id) {
        $dcr = PharmaDcr::findOrFail($id);
        if ($dcr->is_submitted) {
            return response()->json(['message' => 'Cannot delete a submitted DCR.'], 422);
        }
        $dcr->doctorVisits()->delete();
        $dcr->chemistVisits()->delete();
        $dcr->expenses()->delete();
        $dcr->delete();
        return response()->json(['message' => 'DCR deleted']);
    }

    // ── DCR Analytics ────────────────────────────────────────────────────────────
    public function analytics(Request $r) {
        $user = $r->user();
        $month = $r->month ?? now()->month;
        $year  = $r->year  ?? now()->year;

        $q = PharmaDcr::whereMonth('visit_date', $month)->whereYear('visit_date', $year);

        if ($user->role === 'user') {
            $q->where('user_id', $user->id);
        } elseif ($r->user_id) {
            $q->where('user_id', $r->user_id);
        }

        $dcrs = $q->with(['doctorVisits','chemistVisits','expenses'])->get();

        $totalDays = now()->daysInMonth;
        $workedDays = $dcrs->count();
        $totalDoctors = $dcrs->sum('total_doctors_called');
        $totalChemists = $dcrs->sum('total_chemists_called');
        $totalExpense = $dcrs->sum('total_expense');
        $avgDoctorsPerDay = $workedDays > 0 ? round($totalDoctors / $workedDays, 1) : 0;

        $byWorkType = $dcrs->groupBy('work_type')->map->count();
        $submittedCount = $dcrs->where('is_submitted', true)->count();

        return response()->json([
            'month' => $month, 'year' => $year,
            'total_days_in_month' => $totalDays,
            'worked_days' => $workedDays,
            'submitted_dcrs' => $submittedCount,
            'pending_dcrs' => $workedDays - $submittedCount,
            'total_doctors_called' => $totalDoctors,
            'total_chemists_called' => $totalChemists,
            'total_expense' => $totalExpense,
            'avg_doctors_per_day' => $avgDoctorsPerDay,
            'by_work_type' => $byWorkType,
            'daily_trend' => $dcrs->mapWithKeys(fn($d) => [$d->visit_date->format('Y-m-d') => $d->total_doctors_called]),
        ]);
    }

    // ── Today's DCR Status ────────────────────────────────────────────────────────
    public function todayStatus(Request $r) {
        $today = now()->toDateString();
        $dcr = PharmaDcr::where('user_id', $r->user()->id)
            ->whereDate('visit_date', $today)
            ->with(['doctorVisits.doctor','chemistVisits.chemist','expenses'])
            ->first();

        return response()->json([
            'has_dcr' => !is_null($dcr),
            'dcr' => $dcr,
            'date' => $today,
        ]);
    }
}
