<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Lead;
use App\Models\Cms\Customer;
use App\Models\Cms\Followup;
use App\Models\Cms\Task;
use App\Models\Cms\Order;
use App\Models\Cms\SupportTicket;
use App\Models\Cms\Project;
use App\Models\Cms\WarrantyRecord;
use App\Models\Cms\AmcRecord;
use App\Models\Cms\Quotation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ReportController extends Controller
{
    private static function tableExists(string $t): bool
    {
        try {
            $r = DB::selectOne("SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?", [$t]);
            return ($r->cnt ?? 0) > 0;
        } catch (\Throwable $e) { return false; }
    }
    public function leadReport(Request $request)
    {
        $user = $request->user();
        $from = $request->from ? Carbon::parse($request->from) : Carbon::now()->startOfMonth();
        $to = $request->to ? Carbon::parse($request->to) : Carbon::now()->endOfMonth();

        $query = Lead::whereBetween('created_at', [$from, $to]);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->whereHas('assignedUser', fn($q) => $q->where('company_id', $user->company_id));
        }
        $leads = $query->get();

        $trendQuery = Lead::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $trendQuery->whereHas('assignedUser', fn($q) => $q->where('company_id', $user->company_id));
        }

        $driver = DB::getDriverName();
        if ($driver === 'sqlsrv') {
            $monthly_trend = $trendQuery->selectRaw("FORMAT(created_at, 'yyyy-MM') as month, COUNT(*) as count")
                ->groupByRaw("FORMAT(created_at, 'yyyy-MM')")
                ->orderBy('month')
                ->take(12)
                ->get();
        } else {
            $monthly_trend = $trendQuery->selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, COUNT(*) as count")
                ->groupBy('month')
                ->orderBy('month')
                ->take(12)
                ->get();
        }

        return response()->json([
            'total' => $leads->count(),
            'by_status' => $leads->groupBy('status')->map->count(),
            'by_source' => $leads->groupBy('source')->map->count(),
            'by_priority' => $leads->groupBy('priority')->map->count(),
            'won' => $leads->where('status', 'Won')->count(),
            'lost' => $leads->where('status', 'Lost')->count(),
            'conversion_rate' => $leads->count() > 0
                ? round(($leads->where('status', 'Won')->count() / $leads->count()) * 100, 2)
                : 0,
            'monthly_trend' => $monthly_trend,
        ]);
    }

    public function customerReport(Request $request)
    {
        $user = $request->user();
        $query = Customer::withCount(['orders']);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->where('company_id', $user->company_id);
        }
        $customers = $query->get();

        $trendQuery = Customer::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $trendQuery->where('company_id', $user->company_id);
        }

        $driver = DB::getDriverName();
        if ($driver === 'sqlsrv') {
            $monthly_trend = $trendQuery->selectRaw("FORMAT(created_at, 'yyyy-MM') as month, COUNT(*) as count")
                ->groupByRaw("FORMAT(created_at, 'yyyy-MM')")
                ->orderBy('month')
                ->take(12)
                ->get();
        } else {
            $monthly_trend = $trendQuery->selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, COUNT(*) as count")
                ->groupBy('month')
                ->orderBy('month')
                ->take(12)
                ->get();
        }

        $newMonthQuery = Customer::whereMonth('created_at', now()->month);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $newMonthQuery->where('company_id', $user->company_id);
        }

        return response()->json([
            'total' => $customers->count(),
            'by_status' => $customers->groupBy('status')->map->count(),
            'new_this_month' => $newMonthQuery->count(),
            'monthly_trend' => $monthly_trend,
        ]);
    }

    public function followupReport(Request $request)
    {
        $user = $request->user();
        $from = $request->from ? Carbon::parse($request->from) : Carbon::now()->startOfMonth();
        $to = $request->to ? Carbon::parse($request->to) : Carbon::now()->endOfMonth();

        $query = Followup::with('assignedUser')->whereBetween('followup_date', [$from, $to]);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->where(function ($q) use ($user) {
                $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                  ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
            });
        }
        $followups = $query->get();

        $overdueQuery = Followup::where('status', '!=', 'Completed')->where('followup_date', '<', now());
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $overdueQuery->where(function ($q) use ($user) {
                $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                  ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
            });
        }

        return response()->json([
            'total' => $followups->count(),
            'by_status' => $followups->groupBy('status')->map->count(),
            'by_type' => $followups->groupBy('type')->map->count(),
            'by_user' => $followups->groupBy(fn($f) => optional($f->assignedUser)->name ?? 'Unassigned')->map->count(),
            'completed' => $followups->where('status', 'Completed')->count(),
            'overdue' => $overdueQuery->count(),
        ]);
    }

    public function projectReport(Request $request)
    {
        $user = $request->user();
        $query = Project::withCount(['members', 'milestones']);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->where('company_id', $user->company_id);
        }
        $projects = $query->get();

        return response()->json([
            'total' => $projects->count(),
            'by_status' => $projects->groupBy('status')->map->count(),
            'completed' => $projects->where('status', 'Completed')->count(),
            'avg_progress' => round($projects->avg('progress'), 1),
            'total_budget' => $projects->sum('budget'),
            'total_received' => $projects->sum('amount_received'),
        ]);
    }

    public function salesReport(Request $request)
    {
        $user = $request->user();
        $from = $request->from ? Carbon::parse($request->from) : Carbon::now()->startOfMonth();
        $to = $request->to ? Carbon::parse($request->to) : Carbon::now()->endOfMonth();

        $query = Order::whereBetween('created_at', [$from, $to]);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->whereHas('customer', fn($q) => $q->where('company_id', $user->company_id));
        }
        $orders = $query->get();

        $trendQuery = Order::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $trendQuery->whereHas('customer', fn($q) => $q->where('company_id', $user->company_id));
        }

        $driver = DB::getDriverName();
        if ($driver === 'sqlsrv') {
            $monthly_trend = $trendQuery->selectRaw("FORMAT(created_at, 'yyyy-MM') as month, COUNT(*) as count, SUM(total_amount) as revenue")
                ->groupByRaw("FORMAT(created_at, 'yyyy-MM')")
                ->orderBy('month')
                ->take(12)
                ->get();
        } else {
            $monthly_trend = $trendQuery->selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, COUNT(*) as count, SUM(total_amount) as revenue")
                ->groupBy('month')
                ->orderBy('month')
                ->take(12)
                ->get();
        }

        return response()->json([
            'total_orders' => $orders->count(),
            'total_revenue' => $orders->sum('total_amount'),
            'by_status' => $orders->groupBy('status')->map->count(),
            'monthly_trend' => $monthly_trend,
        ]);
    }

    public function userPerformanceReport(Request $request)
    {
        $user = $request->user();
        $query = DB::table('users')
            ->leftJoin('leads', 'users.id', '=', 'leads.assigned_user_id')
            ->leftJoin('followups', 'users.id', '=', 'followups.assigned_user_id')
            ->leftJoin('tasks', 'users.id', '=', 'tasks.assigned_user_id')
            ->select(
                'users.id',
                'users.name',
                'users.email',
                DB::raw('COUNT(DISTINCT leads.id) as leads_assigned'),
                DB::raw('COUNT(DISTINCT followups.id) as followups_done'),
                DB::raw('COUNT(DISTINCT tasks.id) as tasks_assigned'),
                DB::raw("SUM(CASE WHEN tasks.status = 'Completed' THEN 1 ELSE 0 END) as tasks_completed")
            );

        if ($user && $user->role !== 'admin' && $user->company_id) {
            $query->where('users.company_id', $user->company_id);
        }

        $users = $query->groupBy('users.id', 'users.name', 'users.email')->get();

        return response()->json($users);
    }

    public function dashboardSummary(Request $request)
    {
        $user = $request->user();

        // 1. Leads
        $leadQuery = Lead::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $leadQuery->whereHas('assignedUser', fn($q) => $q->where('company_id', $user->company_id));
        }

        // 2. Customers
        $customerQuery = Customer::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $customerQuery->where('company_id', $user->company_id);
        }

        // 3. Followups
        $followupQuery = Followup::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $followupQuery->where(function ($q) use ($user) {
                $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                  ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
            });
        }

        // 4. Tasks
        $taskQuery = Task::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $taskQuery->whereHas('assignedUser', fn($q) => $q->where('company_id', $user->company_id));
        }

        // 5. Projects
        $projectQuery = Project::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $projectQuery->where('company_id', $user->company_id);
        }

        // 6. Support Tickets
        $ticketQuery = SupportTicket::query();
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $ticketQuery->where(function ($q) use ($user) {
                $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                  ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
            });
        }

        // 7. Orders / Revenue Chart
        $orderQuery = Order::whereYear('created_at', now()->year);
        if ($user && $user->role !== 'admin' && $user->company_id) {
            $orderQuery->whereHas('customer', fn($q) => $q->where('company_id', $user->company_id));
        }

        $driver = DB::getDriverName();
        if ($driver === 'sqlsrv') {
            $revenue_chart = $orderQuery->selectRaw("FORMAT(created_at, 'MMM') as month, SUM(total_amount) as revenue")
                ->groupByRaw("FORMAT(created_at, 'MMM')")
                ->orderByRaw("MIN(created_at)")
                ->get();
        } else {
            $revenue_chart = $orderQuery->selectRaw("DATE_FORMAT(created_at, '%b') as month, SUM(total_amount) as revenue")
                ->groupBy('month')
                ->orderByRaw("MIN(created_at)")
                ->get();
        }

        // Expiring Warranties & AMCs (within next 30 days)
        $expiringWarranties = [];
        $expiringAmcs = [];
        try {
            if (self::tableExists('warranty_records')) {
                $wQuery = WarrantyRecord::with('customer')->whereBetween('end_date', [now(), now()->addDays(30)]);
                if ($user && $user->role !== 'admin' && $user->company_id) {
                    $wQuery->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id));
                }
                $expiringWarranties = $wQuery->take(5)->get();
            }
            if (self::tableExists('amc_records')) {
                $aQuery = AmcRecord::with('customer')->whereBetween('end_date', [now(), now()->addDays(30)]);
                if ($user && $user->role !== 'admin' && $user->company_id) {
                    $aQuery->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id));
                }
                $expiringAmcs = $aQuery->take(5)->get();
            }
        } catch (\Throwable $e) {}

        // Today & Overdue Followups List
        $todayFollowupsList = (clone $followupQuery)
            ->with(['lead', 'customer', 'assignedUser'])
            ->where('status', '!=', 'Completed')
            ->whereDate('followup_date', '<=', today())
            ->orderBy('followup_date', 'asc')
            ->take(6)
            ->get();

        // Urgent Support Tickets
        $urgentTickets = (clone $ticketQuery)
            ->with(['customer', 'assignedUser'])
            ->whereIn('priority', ['High', 'Critical'])
            ->whereNotIn('status', ['Closed', 'Resolved'])
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        // Quotations Summary
        $quotationsSummary = ['total_count' => 0, 'draft' => 0, 'sent' => 0, 'accepted' => 0, 'total_value' => 0];
        try {
            if (self::tableExists('quotations')) {
                $qQuery = Quotation::query();
                if ($user && $user->role !== 'admin' && $user->company_id) {
                    $qQuery->where('company_id', $user->company_id);
                }
                $allQuos = $qQuery->get();
                $quotationsSummary = [
                    'total_count' => $allQuos->count(),
                    'draft' => $allQuos->where('status', 'Draft')->count(),
                    'sent' => $allQuos->where('status', 'Sent')->count(),
                    'accepted' => $allQuos->where('status', 'Accepted')->count(),
                    'total_value' => $allQuos->sum('total'),
                ];
            }
        } catch (\Throwable $e) {}

        // Calculate Pipeline Distribution
        $pipelineDistribution = (clone $leadQuery)
            ->selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        return response()->json([
            'leads' => [
                'total' => (clone $leadQuery)->count(),
                'new_today' => (clone $leadQuery)->whereDate('created_at', today())->count(),
                'won' => (clone $leadQuery)->whereIn('status', ['Won', 'won'])->count(),
                'lost' => (clone $leadQuery)->whereIn('status', ['Lost', 'lost'])->count(),
            ],
            'customers' => [
                'total' => (clone $customerQuery)->count(),
                'active' => (clone $customerQuery)->where('status', 'Active')->count(),
            ],
            'followups' => [
                'today' => (clone $followupQuery)->whereDate('followup_date', today())->count(),
                'overdue' => (clone $followupQuery)->where('status', '!=', 'Completed')->where('followup_date', '<', now())->count(),
                'upcoming' => (clone $followupQuery)->where('status', '!=', 'Completed')->where('followup_date', '>', now())->count(),
                'list' => $todayFollowupsList,
            ],
            'tasks' => [
                'total' => (clone $taskQuery)->count(),
                'pending' => (clone $taskQuery)->where('status', '!=', 'Completed')->count(),
                'completed' => (clone $taskQuery)->where('status', 'Completed')->count(),
            ],
            'projects' => [
                'total' => (clone $projectQuery)->count(),
                'active' => (clone $projectQuery)->where('status', 'Active')->count(),
            ],
            'tickets' => [
                'open' => (clone $ticketQuery)->where('status', 'Open')->count(),
                'in_progress' => (clone $ticketQuery)->where('status', 'In Progress')->count(),
                'urgent_list' => $urgentTickets,
            ],
            'revenue_chart' => $revenue_chart,
            'pipeline_distribution' => $pipelineDistribution,
            'expiring_warranties' => $expiringWarranties,
            'expiring_amcs' => $expiringAmcs,
            'quotations_summary' => $quotationsSummary,
        ]);
    }

    public function customerDashboardSummary(Request $request)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        // Identify the customer record(s) linked to this user
        $customerIds = Customer::where('email', $user->email)
            ->orWhere('user_id', $user->id)
            ->pluck('id');

        // Recent Projects / Orders
        $recentProjects = collect();
        $activeProjects = 0;
        
        if (self::tableExists('orders')) {
            $orderQuery = Order::whereIn('customer_id', $customerIds)
                               ->orWhere('email', $user->email);
            
            $activeProjects += (clone $orderQuery)->whereNotIn('status', ['completed', 'cancelled'])->count();
            $recentProjects = $recentProjects->merge((clone $orderQuery)->orderBy('created_at', 'desc')->take(5)->get());
        }

        // Support Tickets
        $recentTickets = collect();
        $openTickets = 0;
        
        if (self::tableExists('support_tickets')) {
            $ticketQuery = SupportTicket::whereIn('customer_id', $customerIds);
            
            $openTickets += (clone $ticketQuery)->whereNotIn('status', ['Resolved', 'Closed'])->count();
            $recentTickets = (clone $ticketQuery)->orderBy('created_at', 'desc')->take(5)->get();
        }

        return response()->json([
            'activeProjects' => $activeProjects,
            'openTickets' => $openTickets,
            'recentProjects' => $recentProjects->take(5)->values(),
            'recentTickets' => $recentTickets->values(),
            'unreadMessages' => 0
        ]);
    }

    public function userDashboardSummary(Request $request)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $activeTasks = collect();
        if (self::tableExists('tasks')) {
            $activeTasks = \App\Models\Cms\Task::where('assigned_to', $user->id)
                ->whereNotIn('status', ['Completed'])
                ->orderBy('due_date', 'asc')
                ->take(5)
                ->get();
        }

        $activeLeads = collect();
        if (self::tableExists('leads')) {
            $activeLeads = \App\Models\Cms\Lead::where('assigned_to', $user->id)
                ->whereNotIn('status', ['Converted', 'Won', 'Lost'])
                ->orderBy('created_at', 'desc')
                ->take(5)
                ->get();
        }

        $todayFollowups = collect();
        if (self::tableExists('followups')) {
            $todayFollowups = \App\Models\Cms\Followup::where('assigned_to', $user->id)
                ->where('status', 'Pending')
                ->orderBy('followup_date', 'asc')
                ->take(5)
                ->get();
        }

        $activeTickets = collect();
        if (self::tableExists('support_tickets')) {
            $activeTickets = \App\Models\Cms\SupportTicket::where('assigned_to', $user->id)
                ->whereNotIn('status', ['Resolved', 'Closed'])
                ->orderBy('created_at', 'desc')
                ->take(5)
                ->get();
        }

        return response()->json([
            'activeTasks' => $activeTasks,
            'activeLeads' => $activeLeads,
            'todayFollowups' => $todayFollowups,
            'activeTickets' => $activeTickets,
            'counts' => [
                'tasks' => $activeTasks->count(),
                'leads' => $activeLeads->count(),
                'followups' => $todayFollowups->count(),
                'tickets' => $activeTickets->count()
            ]
        ]);
    }
}
