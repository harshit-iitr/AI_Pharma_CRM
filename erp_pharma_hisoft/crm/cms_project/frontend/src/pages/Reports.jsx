import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  BarChart3, TrendingUp, Users, PhoneCall,
  FolderKanban, ShoppingBag, Download, RefreshCw,
  AlertCircle, Calendar, MessageSquare, IndianRupee,
  Activity, CheckCircle2, AlertTriangle, ArrowUpRight,
  UserCheck
} from "lucide-react";

function StatCard({ label, value, sub, icon: Icon, color = "text-teal-600 dark:text-teal-400", glowColor = "rgba(20,184,166,0.05)" }) {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#0d1527]/70 backdrop-blur-sm border border-slate-200 dark:border-slate-800/80 rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/30 group">
      <div 
        className="absolute -right-8 -top-8 w-16 h-16 rounded-full blur-2xl transition-opacity duration-300 opacity-40 group-hover:opacity-75"
        style={{ backgroundColor: glowColor }}
      />
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-[9px] font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider">{label}</p>
          <p className={`text-xl font-black tracking-tight ${color}`}>{value}</p>
        </div>
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/30 text-slate-500 dark:text-slate-400 group-hover:text-teal-600 dark:group-hover:text-white transition-all duration-200">
            <Icon size={13} />
          </div>
        )}
      </div>
      {sub && <p className="text-[8.5px] text-slate-450 dark:text-slate-500 mt-1.5 font-semibold">{sub}</p>}
    </div>
  );
}

function MiniBar({ label, value, max, color = "bg-teal-500", isCurrency = false }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  const displayVal = isCurrency ? `₹${value.toLocaleString()}` : value;
  
  return (
    <div className="flex items-center gap-2.5 py-0.5">
      <div className="w-20 text-[9.5px] font-semibold text-slate-600 dark:text-slate-400 truncate" title={label}>{label}</div>
      <div className="flex-1 bg-slate-100 dark:bg-slate-800/40 rounded-full h-1.5 overflow-hidden border border-slate-200/60 dark:border-slate-850">
        <div 
          className={`h-full rounded-full ${color} transition-all duration-400`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="w-12 text-[9.5px] font-black text-slate-800 dark:text-white text-right">{displayVal}</div>
    </div>
  );
}

export default function Reports() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const today = new Date().toISOString().slice(0, 10);
  const firstOfMonth = (() => { const d = new Date(); d.setDate(1); return d.toISOString().slice(0, 10); })();

  const [from, setFrom] = useState(firstOfMonth);
  const [to,   setTo]   = useState(today);

  const loadAllReports = async (fromDate, toDate) => {
    setLoading(true);
    setError(null);
    try {
      const [dashboard, leads, customers, followups, projects, sales, performance] = await Promise.all([
        api.get("/reports/dashboard", { params: { from: fromDate, to: toDate } }),
        api.get("/reports/leads", { params: { from: fromDate, to: toDate } }),
        api.get("/reports/customers", { params: { from: fromDate, to: toDate } }),
        api.get("/reports/followups", { params: { from: fromDate, to: toDate } }),
        api.get("/reports/projects", { params: { from: fromDate, to: toDate } }),
        api.get("/reports/sales", { params: { from: fromDate, to: toDate } }),
        api.get("/reports/user-performance", { params: { from: fromDate, to: toDate } }),
      ]);

      setData({
        dashboard: dashboard.data,
        leads: leads.data,
        customers: customers.data,
        followups: followups.data,
        projects: projects.data,
        sales: sales.data,
        performance: performance.data,
      });
    } catch (e) {
      const msg =
        e?.response?.data?.message ||
        e?.response?.statusText ||
        e?.message ||
        "Data load nahi ho saka. Database check karein.";
      setError(msg);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAllReports(from, to); }, []);

  const exportAllCSV = () => {
    if (!data) return;

    let csvContent = "\uFEFF"; 
    csvContent += `HYPER INFO SOFT - COMBINED EXECUTIVE REPORT\n`;
    csvContent += `Generated,${new Date().toLocaleString()}\n`;
    csvContent += `Date Range,${from} to ${to}\n\n`;

    csvContent += `OVERVIEW METRICS\n`;
    csvContent += `Metric,Value\n`;
    csvContent += `Total Leads,${data.dashboard?.leads?.total || 0}\n`;
    csvContent += `Won Leads,${data.dashboard?.leads?.won || 0}\n`;
    csvContent += `Total Customers,${data.dashboard?.customers?.total || 0}\n`;
    csvContent += `Active Projects,${data.dashboard?.projects?.active || 0}\n`;
    csvContent += `Overdue Followups,${data.dashboard?.followups?.overdue || 0}\n`;
    csvContent += `Open Tickets,${data.dashboard?.tickets?.open || 0}\n\n`;

    csvContent += `LEAD ANALYSIS\n`;
    csvContent += `Total Leads,Won,Lost,Conversion Rate\n`;
    csvContent += `${data.leads?.total || 0},${data.leads?.won || 0},${data.leads?.lost || 0},${data.leads?.conversion_rate || 0}%\n\n`;

    csvContent += `TEAM PERFORMANCE\n`;
    csvContent += `Name,Leads Assigned,Followups Done,Tasks Assigned,Tasks Completed\n`;
    if (Array.isArray(data.performance)) {
      data.performance.forEach(u => {
        csvContent += `"${u.name}",${u.leads_assigned},${u.followups_done},${u.tasks_assigned},${u.tasks_completed}\n`;
      });
    }

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `executive-summary-report-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 150);
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] dark:bg-[var(--bg-primary,#060d1f)] font-sans antialiased text-slate-700 dark:text-slate-300">
      <Sidebar />
      
      <main className="flex-1 p-3.5 lg:p-4.5 overflow-y-auto max-w-[1400px] mx-auto w-full space-y-4">

        {/* Executive Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h1 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2 tracking-tight">
              <BarChart3 className="text-teal-600 dark:text-teal-500 drop-shadow-[0_0_4px_rgba(20,184,166,0.15)]" size={18} /> 
              Executive Dashboard
            </h1>
            <p className="text-slate-500 dark:text-slate-450 text-[10px] mt-0.5 font-medium">Single-page analytical view of business KPIs and team statistics</p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white dark:bg-[#0c1325] border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 shadow-sm">
              <Calendar size={11} className="text-teal-600 dark:text-teal-500" />
              <input
                type="date" value={from}
                onChange={e => setFrom(e.target.value)}
                className="bg-transparent text-[9.5px] text-slate-800 dark:text-white font-bold outline-none border-none cursor-pointer"
              />
              <span className="text-slate-400 dark:text-slate-600 text-[9px] px-0.5">to</span>
              <input
                type="date" value={to}
                onChange={e => setTo(e.target.value)}
                className="bg-transparent text-[9.5px] text-slate-800 dark:text-white font-bold outline-none border-none cursor-pointer"
              />
              <button
                onClick={() => loadAllReports(from, to)}
                className="ml-1.5 text-[8.5px] font-black text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 transition-colors uppercase tracking-wider px-1.5 py-0.5 rounded bg-teal-500/10"
              >
                Apply
              </button>
            </div>

            <button
              onClick={() => loadAllReports(from, to)}
              className="flex items-center justify-center p-2.5 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-350 hover:text-slate-800 dark:hover:text-white rounded-lg text-xs font-bold transition-all"
              title="Refresh All"
            >
              <RefreshCw size={11} />
            </button>

            <button
              onClick={exportAllCSV}
              disabled={!data}
              className="flex items-center gap-1 px-3 py-2 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 disabled:from-slate-100 disabled:to-slate-100 dark:disabled:from-slate-800 dark:disabled:to-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-[10px] font-bold shadow-sm transition-all"
            >
              <Download size={11} /> Export Report
            </button>
          </div>
        </div>

        {/* Content Views */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-36 gap-2">
            <div className="w-8 h-8 rounded-full border-2 border-teal-500/20 border-t-teal-500 animate-spin" />
            <p className="text-slate-450 dark:text-slate-500 text-[10px] font-semibold tracking-wide">Assembling executive reports…</p>
          </div>
        ) : error ? (
          <div className="flex justify-center py-16">
            <div className="bg-white dark:bg-[#18111e]/90 border border-rose-500/20 rounded-xl p-5 max-w-sm w-full text-center shadow-lg">
              <AlertCircle className="text-rose-500 dark:text-rose-400 mx-auto mb-2" size={22} />
              <h3 className="text-rose-600 dark:text-rose-300 font-extrabold text-xs mb-1">Failed to assemble Dashboard</h3>
              <p className="text-slate-550 dark:text-slate-400 text-[9px] mb-3 break-all leading-normal">{error}</p>
              <button
                onClick={() => loadAllReports(from, to)}
                className="px-3.5 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-500/20 rounded-lg text-[9px] font-extrabold transition-all"
              >
                Retry Loading
              </button>
            </div>
          </div>
        ) : !data ? (
          <div className="text-center py-20 text-slate-450 dark:text-slate-500 font-semibold border border-dashed border-slate-200 dark:border-slate-850 rounded-xl">
            No report data generated.
          </div>
        ) : (
          <div className="space-y-4 animate-fadeIn">

            {/* 1. Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <StatCard label="Total Leads"      value={data.dashboard?.leads?.total || 0} sub={`${data.dashboard?.leads?.new_today || 0} today`} icon={TrendingUp} color="text-blue-600 dark:text-blue-400" glowColor="rgba(96,165,250,0.04)" />
              <StatCard label="Won Leads"        value={data.dashboard?.leads?.won || 0} icon={CheckCircle2} color="text-emerald-600 dark:text-emerald-400" glowColor="rgba(52,211,153,0.04)" />
              <StatCard label="Total Customers"  value={data.dashboard?.customers?.total || 0} icon={Users} color="text-violet-650 dark:text-violet-400" glowColor="rgba(167,139,250,0.04)" />
              <StatCard label="Active Projects"  value={data.dashboard?.projects?.active || 0} icon={FolderKanban} color="text-indigo-600 dark:text-indigo-400" glowColor="rgba(129,140,248,0.04)" />
              <StatCard label="Overdue Tasks"    value={data.dashboard?.followups?.overdue || 0} icon={AlertTriangle} color="text-rose-650 dark:text-rose-400" glowColor="rgba(244,63,94,0.04)" />
              <StatCard label="Open Tickets"     value={data.dashboard?.tickets?.open || 0} icon={MessageSquare} color="text-orange-600 dark:text-orange-400" glowColor="rgba(251,146,60,0.04)" />
            </div>

            {/* 2. Visual Analytics Split: CRM & Financial Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
              
              {/* Left Column: Lead Distribution & Sources (7 Cols) */}
              <div className="lg:col-span-7 bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3.5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800/60 pb-1.5">
                  <h3 className="text-[10.5px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="text-blue-500" size={12} /> Lead & Campaign Distribution
                  </h3>
                  <span className="text-[8px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-1.5 py-0.5 rounded">CRM</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Lead Sources */}
                  <div className="space-y-1.5">
                    <h4 className="text-[8.5px] font-bold text-slate-400 dark:text-slate-500 uppercase">Acquisition Source</h4>
                    <div className="space-y-1">
                      {data.leads?.by_source && Object.keys(data.leads.by_source).length > 0 ? (
                        Object.entries(data.leads.by_source).map(([k, v]) => (
                          <MiniBar key={k} label={k} value={v} max={Math.max(...Object.values(data.leads.by_source))} color="bg-gradient-to-r from-blue-500 to-teal-500" />
                        ))
                      ) : (
                        <p className="text-[9px] text-slate-400 py-2">No sources recorded</p>
                      )}
                    </div>
                  </div>

                  {/* Lead Status */}
                  <div className="space-y-1.5">
                    <h4 className="text-[8.5px] font-bold text-slate-400 dark:text-slate-500 uppercase">Pipeline Status</h4>
                    <div className="space-y-1">
                      {data.leads?.by_status && Object.keys(data.leads.by_status).length > 0 ? (
                        Object.entries(data.leads.by_status).map(([k, v]) => (
                          <MiniBar key={k} label={k} value={v} max={Math.max(...Object.values(data.leads.by_status))} color="bg-gradient-to-r from-violet-500 to-indigo-500" />
                        ))
                      ) : (
                        <p className="text-[9px] text-slate-400 py-2">No status updates</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Financial Revenue Overview (5 Cols) */}
              <div className="lg:col-span-5 bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3.5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800/60 pb-1.5">
                  <h3 className="text-[10.5px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <IndianRupee className="text-emerald-500" size={12} /> Revenue Stream Overview
                  </h3>
                  <span className="text-[8px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-1.5 py-0.5 rounded">Financials</span>
                </div>

                <div className="space-y-2">
                  {data.dashboard?.revenue_chart?.length > 0 ? (
                    data.dashboard.revenue_chart.map(r => (
                      <MiniBar 
                        key={r.month} label={r.month} 
                        value={Number(r.revenue || r.count || 0)} 
                        max={Math.max(...data.dashboard.revenue_chart.map(x => Number(x.revenue || x.count || 0)))}
                        color="bg-gradient-to-r from-emerald-500 to-teal-500"
                        isCurrency={!!r.revenue}
                      />
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-455 dark:text-slate-500 text-[9px]">No sales recorded this year</div>
                  )}
                </div>
              </div>

            </div>

            {/* 3. Projects & Performance Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
              
              {/* Left Column: Team KPIs & Activity (7 Cols) */}
              <div className="lg:col-span-7 bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3.5 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800/60 pb-1.5">
                  <h3 className="text-[10.5px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <UserCheck className="text-teal-500" size={12} /> Team Activity & Performance
                  </h3>
                  <span className="text-[8px] bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold px-1.5 py-0.5 rounded">Staff</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px]">
                    <thead>
                      <tr className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800/60 text-[8px] uppercase tracking-wider font-extrabold bg-slate-50 dark:bg-[#0d1627]/40">
                        <th className="py-1.5 px-2">Member</th>
                        <th className="py-1.5 text-center">Leads</th>
                        <th className="py-1.5 text-center">Follow-ups</th>
                        <th className="py-1.5 text-center">Tasks</th>
                        <th className="py-1.5 text-center">Success</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                      {Array.isArray(data.performance) && data.performance.length > 0 ? (
                        data.performance.map((u, i) => (
                          <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                            <td className="py-1.5 px-2 text-slate-800 dark:text-white font-bold">{u.name}</td>
                            <td className="py-1.5 text-center text-blue-600 dark:text-blue-450 font-bold">{u.leads_assigned}</td>
                            <td className="py-1.5 text-center text-amber-600 dark:text-amber-450 font-bold">{u.followups_done}</td>
                            <td className="py-1.5 text-center text-violet-650 dark:text-violet-450 font-bold">{u.tasks_assigned}</td>
                            <td className="py-1.5 text-center text-emerald-600 dark:text-emerald-400 font-bold">
                              <span className="px-1 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[8px]">
                                {u.tasks_completed}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="text-center text-slate-400 py-4">No performance records</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Project Delivery Metrics (5 Cols) */}
              <div className="lg:col-span-5 bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3.5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800/60 pb-1.5">
                  <h3 className="text-[10.5px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <FolderKanban className="text-indigo-500" size={12} /> Project Budgets & Execution
                  </h3>
                  <span className="text-[8px] bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 font-bold px-1.5 py-0.5 rounded">Delivery</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-lg">
                    <p className="text-[7.5px] font-bold text-slate-400 dark:text-slate-500 uppercase">Total Projects</p>
                    <p className="text-base font-black text-slate-800 dark:text-white mt-0.5">{data.projects?.total || 0}</p>
                    <p className="text-[7.5px] text-emerald-600 dark:text-emerald-400 font-bold mt-1">✓ {data.projects?.completed || 0} completed</p>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-lg">
                    <p className="text-[7.5px] font-bold text-slate-400 dark:text-slate-500 uppercase">Average Progress</p>
                    <p className="text-base font-black text-amber-500 dark:text-amber-400 mt-0.5">{data.projects?.avg_progress || 0}%</p>
                    <div className="w-full bg-slate-150 dark:bg-slate-800 rounded-full h-1 mt-2 overflow-hidden">
                      <div className="bg-amber-400 h-full" style={{ width: `${data.projects?.avg_progress || 0}%` }} />
                    </div>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-lg">
                    <p className="text-[7.5px] font-bold text-slate-400 dark:text-slate-500 uppercase">Total Budget</p>
                    <p className="text-sm font-black text-violet-600 dark:text-violet-400 mt-0.5">₹{Number(data.projects?.total_budget || 0).toLocaleString()}</p>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-lg">
                    <p className="text-[7.5px] font-bold text-slate-400 dark:text-slate-500 uppercase">Payments Received</p>
                    <p className="text-sm font-black text-teal-650 dark:text-teal-400 mt-0.5">₹{Number(data.projects?.total_received || 0).toLocaleString()}</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}
      </main>
    </div>
  );
}
