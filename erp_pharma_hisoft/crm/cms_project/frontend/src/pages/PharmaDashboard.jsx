import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  Pill, MapPin, Users, Target, TrendingUp, Calendar, ClipboardList,
  CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, Plus, Activity,
  BarChart3, Clock, Stethoscope, ShoppingBag, FileText, Star, Sparkles, Bot
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts';

// ── Metric Card ──────────────────────────────────────────────────────────────
function MetricCard({ label, value, sub, icon: Icon, color = "teal", trend }) {
  const colors = {
    teal: "text-teal-600 dark:text-teal-400 bg-teal-500/10",
    blue: "text-blue-600 dark:text-blue-400 bg-blue-500/10",
    violet: "text-violet-600 dark:text-violet-400 bg-violet-500/10",
    amber: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
    rose: "text-rose-600 dark:text-rose-400 bg-rose-500/10",
    emerald: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  };
  return (
    <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4 hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-3">
        <div className={`p-2 rounded-lg ${colors[color]}`}>
          <Icon size={15} />
        </div>
        {trend !== undefined && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${trend >= 0 ? 'text-emerald-600 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-slate-800 dark:text-white mt-0.5 tracking-tight">{value}</p>
      {sub && <p className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{sub}</p>}
    </div>
  );
}

// ── TVA Progress Bar ─────────────────────────────────────────────────────────
function TvaBar({ label, achieved, target, pct, color = "teal" }) {
  const barColors = {
    teal: "from-teal-500 to-emerald-500",
    blue: "from-blue-500 to-indigo-500",
    violet: "from-violet-500 to-purple-500",
    amber: "from-amber-500 to-orange-500",
    rose: "from-rose-500 to-red-500",
  };
  const statusColor = pct >= 100 ? "text-emerald-600" : pct >= 75 ? "text-amber-600" : "text-rose-500";
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{label}</span>
        <span className={`text-[11px] font-black ${statusColor}`}>{pct}%</span>
      </div>
      <div className="relative h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${barColors[color]} transition-all duration-700`}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
      <div className="flex justify-between text-[8.5px] text-slate-400">
        <span>Achieved: ₹{Number(achieved || 0).toLocaleString()}</span>
        <span>Target: ₹{Number(target || 0).toLocaleString()}</span>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MR Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function MrDashboard({ data }) {
  const today = data.today || {};
  const mtd = data.mtd || {};
  const tva = data.tva || {};
  const coverage = data.coverage || {};
  const dailyTrend = data.daily_trend || [];

  return (
    <div className="space-y-5">
      {/* Today Status Banner */}
      <div className={`rounded-xl p-4 border ${today.has_dcr ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-amber-500/5 border-amber-500/20'} flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${today.has_dcr ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>
            {today.has_dcr ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
          </div>
          <div>
            <p className="text-sm font-black text-slate-800 dark:text-white">
              {today.has_dcr ? "Today's DCR Submitted ✓" : "DCR Pending for Today"}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {today.day_name}, {today.date}
              {today.has_dcr && today.dcr && ` — ${today.dcr.total_doctors_called} doctors, ${today.dcr.total_chemists_called} chemists`}
            </p>
          </div>
        </div>
        {!today.has_dcr && (
          <button
            onClick={() => window.location.href = '/pharma/dcr/new'}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Plus size={13} /> File DCR
          </button>
        )}
      </div>

      {/* MTD Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard label="MTD Working Days" value={mtd.worked_days || 0} icon={Calendar} color="teal" sub="Days filed" />
        <MetricCard label="Doctors Called" value={mtd.total_doctors_called || 0} icon={Stethoscope} color="blue" sub={`Avg ${mtd.avg_doctors_per_day || 0}/day`} />
        <MetricCard label="Chemists Called" value={mtd.total_chemists_called || 0} icon={ShoppingBag} color="violet" sub="MTD total" />
        <MetricCard label="Samples Distributed" value={data.samples_distributed_mtd || 0} icon={Pill} color="amber" sub="This month" />
      </div>

      {/* TVA + Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* TVA Card */}
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Target size={12} className="text-teal-500" /> Target vs Achievement
            </h3>
            <span className="text-[8px] bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold px-2 py-0.5 rounded">TVA</span>
          </div>
          <div className="space-y-4">
            <TvaBar label="Monthly MTD" achieved={tva.monthly_achieved} target={tva.monthly_target} pct={tva.monthly_pct || 0} color="teal" />
            <TvaBar label="Yearly YTD" achieved={tva.ytd_achieved} target={tva.ytd_target} pct={tva.ytd_pct || 0} color="blue" />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="text-center">
              <p className="text-lg font-black text-teal-600 dark:text-teal-400">₹{Number(tva.monthly_achieved || 0).toLocaleString()}</p>
              <p className="text-[8.5px] text-slate-400 font-semibold uppercase">MTD Achieved</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-black text-blue-600 dark:text-blue-400">₹{Number(tva.ytd_achieved || 0).toLocaleString()}</p>
              <p className="text-[8.5px] text-slate-400 font-semibold uppercase">YTD Achieved</p>
            </div>
          </div>
        </div>

        {/* Doctor Coverage */}
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Stethoscope size={12} className="text-blue-500" /> Doctor Coverage
            </h3>
            <span className="text-[8px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded">MTD</span>
          </div>
          
          {/* Coverage Donut-style */}
          <div className="flex items-center justify-center py-4">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3.2" />
                <circle
                  cx="18" cy="18" r="15.9" fill="none"
                  stroke="#3b82f6" strokeWidth="3.2"
                  strokeDasharray={`${coverage.coverage_pct || 0} 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-slate-800 dark:text-white">{coverage.coverage_pct || 0}%</span>
                <span className="text-[8px] font-bold text-slate-400 uppercase">Coverage</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between text-center">
            <div>
              <p className="text-lg font-black text-blue-600 dark:text-blue-400">{coverage.covered_mtd || 0}</p>
              <p className="text-[8.5px] text-slate-400 font-semibold uppercase">Covered</p>
            </div>
            <div>
              <p className="text-lg font-black text-slate-600 dark:text-slate-400">{coverage.total_doctors_in_territory || 0}</p>
              <p className="text-[8.5px] text-slate-400 font-semibold uppercase">Total Doctors</p>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Trend Chart */}
      {dailyTrend.length > 0 && (
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <BarChart3 size={12} className="text-violet-500" /> 14-Day Activity Trend
          </h3>
          <div className="h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyTrend} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 600 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ fontSize: '11px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                <Bar dataKey="doctors" name="Doctors" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="chemists" name="Chemists" fill="#0d9488" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2 justify-center">
            <span className="flex items-center gap-1 text-[9px] text-slate-500"><span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" />Doctors</span>
            <span className="flex items-center gap-1 text-[9px] text-slate-500"><span className="w-2.5 h-2.5 rounded-sm bg-teal-500 inline-block" />Chemists</span>
          </div>
        </div>
      )}

      {/* Tour Plan Status */}
      <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <ClipboardList size={12} className="text-amber-500" /> Monthly Tour Plan
          </h3>
          <button onClick={() => window.location.href = '/pharma/tour-plans'} className="text-[9px] text-teal-600 dark:text-teal-400 font-bold hover:underline flex items-center gap-1">
            View <ArrowRight size={10} />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
            data.tour_plan?.status === 'approved' ? 'bg-emerald-500/10 text-emerald-600' :
            data.tour_plan?.status === 'submitted' ? 'bg-blue-500/10 text-blue-600' :
            data.tour_plan?.status === 'draft' ? 'bg-amber-500/10 text-amber-600' :
            'bg-slate-100 text-slate-500'
          }`}>
            {(data.tour_plan?.status || 'not_created').toUpperCase().replace('_', ' ')}
          </span>
          {data.tour_plan?.status === 'not_created' && (
            <button onClick={() => window.location.href = '/pharma/tour-plans/new'} className="text-[10px] text-teal-600 font-bold hover:underline">
              + Create Tour Plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ASM Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function AsmDashboard({ data }) {
  const mrSummary = data.mr_summary || [];
  const areaTva = data.area_tva || {};
  const jointWorks = data.joint_works || {};

  return (
    <div className="space-y-5">
      {/* Area KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard label="MRs Under Area" value={data.mr_count || 0} icon={Users} color="teal" sub="Active field reps" />
        <MetricCard label="Pending Approvals" value={data.pending_approvals || 0} icon={ClipboardList} color="amber" sub="Tour plans" />
        <MetricCard label="Joint Works" value={jointWorks.total || 0} icon={Activity} color="blue" sub={`${jointWorks.completed || 0} completed`} />
        <MetricCard label="Area Achievement" value={`${areaTva.pct || 0}%`} icon={Target} color={areaTva.pct >= 75 ? "emerald" : "rose"} sub={`₹${Number(areaTva.achieved || 0).toLocaleString()}`} />
      </div>

      {/* Area TVA */}
      <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <Target size={12} className="text-teal-500" /> Area Target vs Achievement (MTD)
          </h3>
        </div>
        <TvaBar label="Area MTD" achieved={areaTva.achieved} target={areaTva.target} pct={areaTva.pct || 0} color="teal" />
      </div>

      {/* MR Performance Table */}
      <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <Users size={12} className="text-blue-500" /> MR Performance Monitor
          </h3>
          <span className="text-[8px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded">LIVE</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[10px]">
            <thead>
              <tr className="text-slate-400 dark:text-slate-500 border-b border-slate-200 dark:border-slate-800/60 text-[8px] uppercase tracking-wider font-bold">
                <th className="pb-2 pr-3">MR Name</th>
                <th className="pb-2 text-center">Today DCR</th>
                <th className="pb-2 text-center">Working Days</th>
                <th className="pb-2 text-center">Doctors</th>
                <th className="pb-2 text-center">Achievement</th>
                <th className="pb-2 text-center">Tour Plan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {mrSummary.length > 0 ? mrSummary.map((m, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/20">
                  <td className="py-2 pr-3 font-bold text-slate-800 dark:text-white">{m.mr?.name}</td>
                  <td className="py-2 text-center">
                    <span className={`w-2 h-2 rounded-full inline-block ${m.today_dcr ? 'bg-emerald-500' : 'bg-rose-400'}`} />
                  </td>
                  <td className="py-2 text-center text-slate-600 dark:text-slate-400 font-bold">{m.worked_days}</td>
                  <td className="py-2 text-center text-blue-600 dark:text-blue-400 font-bold">{m.doctors_called}</td>
                  <td className="py-2 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${m.achievement_pct >= 100 ? 'bg-emerald-500/10 text-emerald-600' : m.achievement_pct >= 75 ? 'bg-amber-500/10 text-amber-600' : 'bg-rose-500/10 text-rose-500'}`}>
                      {m.achievement_pct}%
                    </span>
                  </td>
                  <td className="py-2 text-center">
                    <span className={`text-[8px] font-bold ${m.tour_plan_status === 'approved' ? 'text-emerald-600' : m.tour_plan_status === 'submitted' ? 'text-blue-500' : 'text-slate-400'}`}>
                      {m.tour_plan_status?.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={6} className="text-center text-slate-400 py-6">No MRs found in this area</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Joint Works */}
      {jointWorks.list?.length > 0 && (
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Activity size={12} className="text-violet-500" /> Joint Working Schedule
          </h3>
          <div className="space-y-2">
            {jointWorks.list.map((jw, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900/30 rounded-lg">
                <div>
                  <p className="text-[10.5px] font-bold text-slate-800 dark:text-white">{jw.mr?.name}</p>
                  <p className="text-[9px] text-slate-400">{jw.territory?.name} — {jw.work_date}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${jw.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600' : jw.status === 'planned' ? 'bg-blue-500/10 text-blue-500' : 'bg-slate-100 text-slate-400'}`}>
                  {jw.status?.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RM Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function RmDashboard({ data }) {
  const regionTva = data.region_tva || {};
  const areaSummary = data.area_summary || [];
  const ytdTrend = data.ytd_trend || [];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard label="Areas" value={data.area_count || 0} icon={MapPin} color="teal" />
        <MetricCard label="Territories" value={data.territory_count || 0} icon={MapPin} color="blue" />
        <MetricCard label="MRs" value={data.mr_count || 0} icon={Users} color="violet" />
        <MetricCard label="Region Achievement" value={`${regionTva.pct || 0}%`} icon={Target} color={regionTva.pct >= 75 ? "emerald" : "rose"} />
      </div>

      <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
        <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <Target size={12} className="text-teal-500" /> Region TVA — MTD
        </h3>
        <TvaBar label="Region MTD" achieved={regionTva.achieved} target={regionTva.target} pct={regionTva.pct || 0} color="teal" />
        <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="text-center">
            <p className="text-base font-black text-teal-600">₹{Number(regionTva.achieved || 0).toLocaleString()}</p>
            <p className="text-[8.5px] text-slate-400 uppercase">Achieved</p>
          </div>
          <div className="text-center">
            <p className="text-base font-black text-slate-600">₹{Number(regionTva.target || 0).toLocaleString()}</p>
            <p className="text-[8.5px] text-slate-400 uppercase">Target</p>
          </div>
          <div className="text-center">
            <p className="text-base font-black text-rose-500">₹{Number(regionTva.gap || 0).toLocaleString()}</p>
            <p className="text-[8.5px] text-slate-400 uppercase">Gap</p>
          </div>
        </div>
      </div>

      {/* Area Comparison */}
      <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
        <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <BarChart3 size={12} className="text-violet-500" /> Area Performance Comparison
        </h3>
        <div className="space-y-3">
          {areaSummary.map((a, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-300">{a.area?.name}</span>
                <span className={`text-[10px] font-black ${a.pct >= 100 ? 'text-emerald-600' : a.pct >= 75 ? 'text-amber-600' : 'text-rose-500'}`}>{a.pct}%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full" style={{ width: `${Math.min(a.pct, 100)}%` }} />
              </div>
              <p className="text-[8.5px] text-slate-400">{a.mr_count} MRs · ₹{Number(a.achieved || 0).toLocaleString()} / ₹{Number(a.target || 0).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* YTD Trend */}
      {ytdTrend.length > 0 && (
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <TrendingUp size={12} className="text-amber-500" /> YTD Monthly Trend
          </h3>
          <div className="h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ytdTrend} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 600 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v > 1000 ? (v/1000).toFixed(0)+'k' : v}`} />
                <RechartsTooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} formatter={v => [`₹${Number(v).toLocaleString()}`]} />
                <Area type="monotone" dataKey="target" name="Target" stroke="#e2e8f0" fill="#f1f5f9" strokeWidth={1.5} dot={false} />
                <Area type="monotone" dataKey="achieved" name="Achieved" stroke="#0d9488" fill="rgba(13,148,136,0.1)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Director Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function DirectorDashboard({ data }) {
  const zoneTva = data.zone_tva || {};
  const regionSummary = data.region_summary || [];
  const coverage = data.coverage || {};

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <MetricCard label="Regions" value={data.region_count || 0} icon={MapPin} color="teal" />
        <MetricCard label="Areas" value={data.area_count || 0} icon={MapPin} color="blue" />
        <MetricCard label="Territories" value={data.territory_count || 0} icon={MapPin} color="violet" />
        <MetricCard label="MRs" value={data.mr_count || 0} icon={Users} color="amber" />
        <MetricCard label="Zone Achievement" value={`${zoneTva.pct || 0}%`} icon={Target} color={zoneTva.pct >= 75 ? "emerald" : "rose"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Target size={12} className="text-teal-500" /> Zone TVA
          </h3>
          <TvaBar label="Zone MTD" achieved={zoneTva.achieved} target={zoneTva.target} pct={zoneTva.pct || 0} color="teal" />
        </div>
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Stethoscope size={12} className="text-blue-500" /> Doctor Coverage (MTD)
          </h3>
          <TvaBar label="Coverage" achieved={coverage.covered_mtd} target={coverage.total_doctors} pct={coverage.pct || 0} color="blue" />
          <div className="flex justify-between mt-3 text-[9px] text-slate-400">
            <span>Covered: {coverage.covered_mtd || 0} doctors</span>
            <span>Total: {coverage.total_doctors || 0} doctors</span>
          </div>
        </div>
      </div>

      {/* Region Ranking */}
      <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
        <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <Star size={12} className="text-amber-500" /> Region Performance Ranking
        </h3>
        <div className="space-y-3">
          {regionSummary.map((r, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-black text-white ${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-slate-400' : i === 2 ? 'bg-amber-700' : 'bg-slate-300 dark:bg-slate-700'}`}>
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-slate-800 dark:text-white">{r.region?.name}</span>
                  <span className={`text-[10px] font-black ${r.pct >= 100 ? 'text-emerald-600' : r.pct >= 75 ? 'text-amber-600' : 'text-rose-500'}`}>{r.pct}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full" style={{ width: `${Math.min(r.pct, 100)}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CEO Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function CeoDashboard({ data }) {
  const team = data.national_team || {};
  const nationalTva = data.national_tva || {};
  const zoneSummary = data.zone_summary || [];
  const ytdTrend = data.ytd_trend || [];
  const topPerformers = data.top_performers || [];

  return (
    <div className="space-y-5">
      {/* National KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <MetricCard label="Total MRs" value={team.total_mrs || 0} icon={Users} color="teal" />
        <MetricCard label="Total ASMs" value={team.total_asms || 0} icon={Users} color="blue" />
        <MetricCard label="Total RMs" value={team.total_rms || 0} icon={Users} color="violet" />
        <MetricCard label="Doctors Covered" value={team.total_doctors || 0} icon={Stethoscope} color="amber" />
        <MetricCard label="Chemists" value={team.total_chemists || 0} icon={ShoppingBag} color="emerald" />
      </div>

      {/* National TVA */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/60 rounded-xl p-5">
        <h3 className="text-[11px] font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <Target size={12} className="text-teal-400" /> National Target vs Achievement
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Monthly MTD</p>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-1">
              <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full" style={{ width: `${Math.min(nationalTva.monthly_pct || 0, 100)}%` }} />
            </div>
            <div className="flex justify-between text-[9px] text-slate-400">
              <span>₹{Number(nationalTva.monthly_achieved || 0).toLocaleString()} achieved</span>
              <span className="text-teal-400 font-bold">{nationalTva.monthly_pct || 0}%</span>
            </div>
          </div>
          <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Yearly YTD</p>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-1">
              <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full" style={{ width: `${Math.min(nationalTva.ytd_pct || 0, 100)}%` }} />
            </div>
            <div className="flex justify-between text-[9px] text-slate-400">
              <span>₹{Number(nationalTva.ytd_achieved || 0).toLocaleString()} achieved</span>
              <span className="text-blue-400 font-bold">{nationalTva.ytd_pct || 0}%</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-700">
          <div className="text-center">
            <p className="text-xl font-black text-teal-400">₹{(Number(nationalTva.monthly_achieved || 0) / 100000).toFixed(1)}L</p>
            <p className="text-[8.5px] text-slate-500 uppercase">MTD Achieved</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-black text-blue-400">₹{(Number(nationalTva.ytd_achieved || 0) / 100000).toFixed(1)}L</p>
            <p className="text-[8.5px] text-slate-500 uppercase">YTD Achieved</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-black text-emerald-400">₹{(Number(nationalTva.yearly_target || 0) / 100000).toFixed(1)}L</p>
            <p className="text-[8.5px] text-slate-500 uppercase">Annual Target</p>
          </div>
        </div>
      </div>

      {/* YTD Chart + Zone Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* YTD Chart */}
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <TrendingUp size={12} className="text-blue-500" /> 12-Month National Trend
          </h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ytdTrend} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 600 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="target" name="Target" stroke="#e2e8f0" fill="#f1f5f9" strokeWidth={1.5} dot={false} />
                <Area type="monotone" dataKey="achieved" name="Achieved" stroke="#0d9488" fill="rgba(13,148,136,0.1)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Zone Summary */}
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <MapPin size={12} className="text-violet-500" /> Zone Performance
          </h3>
          <div className="space-y-3">
            {zoneSummary.length > 0 ? zoneSummary.map((z, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-300">{z.zone?.name || `Zone ${i + 1}`}</span>
                  <span className={`text-[10px] font-black ${z.pct >= 100 ? 'text-emerald-600' : z.pct >= 75 ? 'text-amber-600' : 'text-rose-500'}`}>{z.pct}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full" style={{ width: `${Math.min(z.pct, 100)}%` }} />
                </div>
                <p className="text-[8.5px] text-slate-400 mt-0.5">{z.mr_count} MRs · {z.region_count} Regions</p>
              </div>
            )) : (
              <p className="text-[9px] text-slate-400 text-center py-4">No zone data configured</p>
            )}
          </div>
        </div>
      </div>

      {/* Top Performers */}
      {topPerformers.length > 0 && (
        <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
          <h3 className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Star size={12} className="text-amber-500" /> Top Performing MRs — National Leaderboard
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[10px]">
              <thead>
                <tr className="text-slate-400 dark:text-slate-500 border-b border-slate-200 dark:border-slate-800/60 text-[8px] uppercase tracking-wider font-bold">
                  <th className="pb-2 text-left">Rank</th>
                  <th className="pb-2 text-left">MR Name</th>
                  <th className="pb-2 text-right">Achieved</th>
                  <th className="pb-2 text-right">Target</th>
                  <th className="pb-2 text-right">Achievement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {topPerformers.slice(0, 8).map((p, i) => (
                  <tr key={i} className={`${i < 3 ? 'font-bold' : ''} hover:bg-slate-50 dark:hover:bg-slate-800/20`}>
                    <td className="py-2">
                      <span className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[8px] font-black text-white ${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-slate-400' : i === 2 ? 'bg-amber-700' : 'bg-slate-300 dark:bg-slate-700'}`}>
                        {i + 1}
                      </span>
                    </td>
                    <td className="py-2 text-slate-800 dark:text-white">{p.user?.name}</td>
                    <td className="py-2 text-right text-teal-600 dark:text-teal-400">₹{Number(p.achieved || 0).toLocaleString()}</td>
                    <td className="py-2 text-right text-slate-500">₹{Number(p.target || 0).toLocaleString()}</td>
                    <td className="py-2 text-right">
                      <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${p.pct >= 100 ? 'bg-emerald-500/10 text-emerald-600' : p.pct >= 75 ? 'bg-amber-500/10 text-amber-600' : 'bg-rose-500/10 text-rose-500'}`}>
                        {p.pct}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PHARMA DASHBOARD — Main Component (role router)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function PharmaDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pharmaRole, setPharmaRole] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  const ROLE_ENDPOINTS = {
    mr: '/pharma/dashboard/mr',
    asm: '/pharma/dashboard/asm',
    rm: '/pharma/dashboard/rm',
    director: '/pharma/dashboard/director',
    ceo: '/pharma/dashboard/ceo',
    admin: '/pharma/dashboard/ceo',
  };

  const ROLE_LABELS = {
    mr: 'Medical Representative',
    asm: 'Area Sales Manager',
    rm: 'Regional Manager',
    director: 'Director',
    ceo: 'CEO',
    admin: 'Admin (CEO View)',
  };

  const loadDashboard = async (role, m, y) => {
    if (!role) return;
    setLoading(true);
    setError(null);
    try {
      const endpoint = ROLE_ENDPOINTS[role] || ROLE_ENDPOINTS.mr;
      const res = await api.get(endpoint, { params: { month: m, year: y } });
      setData(res.data);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load pharma dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load pharma profile to determine role
    const loadProfile = async () => {
      try {
        const res = await api.get('/pharma/my-profile');
        const role = res.data?.pharma_role || 'mr';
        setPharmaRole(role);
        await loadDashboard(role, month, year);
      } catch {
        // Fallback: use system role
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const role = user.role === 'admin' ? 'admin' : 'mr';
        setPharmaRole(role);
        await loadDashboard(role, month, year);
      }
    };
    loadProfile();
  }, []);

  const handleRefresh = () => {
    if (pharmaRole) loadDashboard(pharmaRole, month, year);
  };

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#060d1f]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0b1021]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-6 py-3.5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-lg shadow-sm">
                <Pill size={14} className="text-white" />
              </div>
              <h1 className="text-base font-black text-slate-800 dark:text-white tracking-tight">
                Pharma CRM Dashboard
              </h1>
              {pharmaRole && (
                <span className="px-2 py-0.5 bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[9px] font-bold rounded-full uppercase tracking-wider">
                  {ROLE_LABELS[pharmaRole] || pharmaRole}
                </span>
              )}
            </div>
            <p className="text-[9px] text-slate-400 font-medium mt-0.5 ml-9">
              Real-time field force analytics & performance tracking
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Month Selector */}
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5">
              <Calendar size={11} className="text-teal-500" />
              <select
                value={month}
                onChange={e => { setMonth(+e.target.value); loadDashboard(pharmaRole, +e.target.value, year); }}
                className="bg-transparent text-[10px] font-bold text-slate-700 dark:text-white outline-none cursor-pointer"
              >
                {months.map((m, i) => <option key={i} value={i+1}>{m}</option>)}
              </select>
              <select
                value={year}
                onChange={e => { setYear(+e.target.value); loadDashboard(pharmaRole, month, +e.target.value); }}
                className="bg-transparent text-[10px] font-bold text-slate-700 dark:text-white outline-none cursor-pointer"
              >
                {[2024,2025,2026,2027].map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <Link
              to="/pharma/agent"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white rounded-lg text-[10px] font-bold shadow-md shadow-teal-500/20 transition-all active:scale-95"
            >
              <Sparkles size={12} className="animate-pulse" />
              <span>Pharma AI Agent</span>
            </Link>
            <button
              onClick={handleRefresh}
              className="p-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 hover:text-teal-600 transition-all"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        <div className="p-5 max-w-7xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-3">
              <div className="w-10 h-10 border-3 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loading pharma dashboard...</p>
            </div>
          ) : error ? (
            <div className="flex justify-center py-20">
              <div className="bg-white dark:bg-[#18111e]/90 border border-rose-500/20 rounded-xl p-6 max-w-md w-full text-center">
                <AlertTriangle className="text-rose-500 mx-auto mb-3" size={28} />
                <h3 className="text-rose-600 font-extrabold text-sm mb-2">Failed to Load Dashboard</h3>
                <p className="text-slate-500 text-[10px] mb-4">{error}</p>
                <p className="text-[9px] text-slate-400 mb-3">Make sure you have a pharma profile configured and the backend migration is run.</p>
                <button
                  onClick={handleRefresh}
                  className="px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 border border-teal-500/20 rounded-lg text-[10px] font-bold transition-all"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : data ? (
            <>
              {/* AI Agent Field Copilot Banner */}
              <div className="mb-5 rounded-2xl bg-gradient-to-r from-teal-900/30 via-slate-900/60 to-emerald-900/20 border border-teal-500/30 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-teal-500/5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-400">
                    <Sparkles size={18} className="animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      Pharma AI Agent & Field Copilot Active
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono">
                        LLM Ready
                      </span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Synthesize spoken field notes into DCRs, generate scientific detailing pitches, and diagnose TVA gaps.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <Link
                    to="/pharma/prompts"
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition"
                  >
                    Prompts Library
                  </Link>
                  <Link
                    to="/pharma/agent"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white text-xs font-bold shadow-md shadow-teal-500/20 transition active:scale-95"
                  >
                    <span>Launch AI Copilot</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
              {pharmaRole === 'mr' && <MrDashboard data={data} />}
              {pharmaRole === 'asm' && <AsmDashboard data={data} />}
              {pharmaRole === 'rm' && <RmDashboard data={data} />}
              {pharmaRole === 'director' && <DirectorDashboard data={data} />}
              {(pharmaRole === 'ceo' || pharmaRole === 'admin') && <CeoDashboard data={data} />}
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}
