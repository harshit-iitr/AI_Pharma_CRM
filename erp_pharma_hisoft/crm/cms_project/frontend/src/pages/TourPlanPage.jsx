import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  CalendarDays, Plus, X, Check, ChevronLeft, ChevronRight, Send, RefreshCw,
  CheckCircle2, Clock, AlertTriangle, Eye, Trash2, MapPin, FileText, Users
} from "lucide-react";

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_TYPES = ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training'];
const TYPE_COLORS = {
  hq: 'bg-blue-500/90 text-white',
  ex_hq: 'bg-violet-500/90 text-white',
  out_station: 'bg-amber-500/90 text-white',
  joint_work: 'bg-teal-500/90 text-white',
  leave: 'bg-rose-500/90 text-white',
  holiday: 'bg-slate-400/90 text-white',
  training: 'bg-emerald-500/90 text-white',
};
const TYPE_ABBR = { hq: 'HQ', ex_hq: 'EX', out_station: 'OS', joint_work: 'JW', leave: 'LV', holiday: 'HO', training: 'TR' };

function StatusBadge({ status }) {
  const colors = {
    draft: 'bg-slate-100 text-slate-500',
    submitted: 'bg-blue-500/10 text-blue-600',
    approved: 'bg-emerald-500/10 text-emerald-600',
    rejected: 'bg-rose-500/10 text-rose-500',
    not_created: 'bg-slate-100 text-slate-400',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[8.5px] font-bold uppercase ${colors[status] || colors.not_created}`}>
      {status?.replace('_', ' ') || 'Not Created'}
    </span>
  );
}

// ── Calendar Grid with Plan Overlay ──────────────────────────────────────────
function TourCalendar({ year, month, planDetails, onDayClick, editable }) {
  const startDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const detailsMap = {};
  if (planDetails) {
    planDetails.forEach(d => {
      const key = d.visit_date instanceof Date ? d.visit_date.toISOString().slice(0, 10) : String(d.visit_date).slice(0, 10);
      detailsMap[key] = d;
    });
  }

  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isWeekend = (dayIndex) => dayIndex % 7 === 0 || dayIndex % 7 === 6;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden">
      {/* Day headers */}
      <div className="grid grid-cols-7 bg-slate-50 dark:bg-slate-900/40">
        {dayNames.map(d => (
          <div key={d} className="py-2 text-center text-[8.5px] font-bold text-slate-500 uppercase border-b border-slate-200 dark:border-slate-800">{d}</div>
        ))}
      </div>

      {/* Calendar cells */}
      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} className="h-14 border-b border-r border-slate-100 dark:border-slate-800/60" />;
          
          const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const detail = detailsMap[date];
          const isToday = date === today;
          const weekend = isWeekend(idx);

          return (
            <div
              key={date}
              onClick={() => editable && onDayClick && onDayClick(date, detail)}
              className={`h-14 border-b border-r border-slate-100 dark:border-slate-800/60 p-1 transition-all
                ${editable ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/20' : ''}
                ${weekend ? 'bg-slate-50/60 dark:bg-slate-900/30' : ''}
                ${isToday ? 'ring-2 ring-inset ring-teal-500/40' : ''}`}
            >
              <div className="flex flex-col h-full">
                <span className={`text-[9px] font-bold self-end leading-none ${isToday ? 'text-teal-600 dark:text-teal-400' : weekend ? 'text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>
                  {day}
                </span>
                {detail && (
                  <div className={`flex-1 mt-0.5 rounded px-1 py-0.5 text-[7.5px] font-bold flex items-center justify-center ${TYPE_COLORS[detail.type] || 'bg-slate-200 text-slate-600'}`}>
                    {TYPE_ABBR[detail.type] || detail.type?.slice(0, 2).toUpperCase()}
                  </div>
                )}
                {editable && !detail && !weekend && (
                  <div className="flex-1 mt-0.5 rounded border border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Plus size={8} className="text-slate-300" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Day Plan Modal ────────────────────────────────────────────────────────────
function DayPlanModal({ date, existingDetail, onSave, onClose }) {
  const [type, setType] = useState(existingDetail?.type || 'hq');
  const [areaNotes, setAreaNotes] = useState(existingDetail?.notes || '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-[#0c1428] rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full max-w-sm p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-2">
            <CalendarDays size={15} className="text-teal-500" />
            Plan for {new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={16} /></button>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1.5">Work Type</label>
            <div className="grid grid-cols-4 gap-1.5">
              {DAY_TYPES.map(t => (
                <button key={t} onClick={() => setType(t)}
                  className={`px-1.5 py-1.5 rounded-lg text-[8px] font-bold text-center transition-all ${type === t ? TYPE_COLORS[t] : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200'}`}>
                  {TYPE_ABBR[t]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Area / Notes</label>
            <input value={areaNotes} onChange={e => setAreaNotes(e.target.value)} placeholder="Area to visit or notes..."
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] text-slate-800 dark:text-white outline-none focus:border-teal-500" />
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button onClick={onClose} className="flex-1 py-2 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-xl text-[10px] font-bold">Cancel</button>
          <button onClick={() => onSave({ visit_date: date, type, notes: areaNotes })}
            className="flex-1 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-[10px] font-bold">
            Save Day Plan
          </button>
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN TOUR PLAN PAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function TourPlanPage() {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth() + 1);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [planData, setPlanData] = useState(null);
  const [dayDetails, setDayDetails] = useState([]); // local day entries for new plan
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeDayModal, setActiveDayModal] = useState(null); // { date, existingDetail }
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [activeTab, setActiveTab] = useState('calendar'); // 'calendar' | 'pending'
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const canApprove = ['admin', 'manager'].includes(user.role);

  const loadCalendar = async () => {
    setLoading(true);
    try {
      const [calRes, pendingRes] = await Promise.all([
        api.get('/pharma/tour-plans/calendar', { params: { month: viewMonth, year: viewYear } }),
        canApprove ? api.get('/pharma/tour-plans/pending-approvals') : Promise.resolve({ data: [] }),
      ]);
      setPlanData(calRes.data);
      setDayDetails(calRes.data.plan?.details || []);
      setPendingApprovals(Array.isArray(pendingRes.data) ? pendingRes.data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCalendar(); }, [viewMonth, viewYear]);

  const handleDayClick = (date, existing) => {
    if (planData?.plan?.status === 'approved') return;
    setActiveDayModal({ date, existingDetail: existing });
  };

  const handleDaySave = (dayData) => {
    setDayDetails(prev => {
      const filtered = prev.filter(d => {
        const key = d.visit_date instanceof Date ? d.visit_date.toISOString().slice(0, 10) : String(d.visit_date).slice(0, 10);
        return key !== dayData.visit_date;
      });
      return [...filtered, dayData];
    });
    setActiveDayModal(null);
  };

  const savePlan = async () => {
    setSaving(true);
    try {
      const payload = { plan_month: viewMonth, plan_year: viewYear, days: dayDetails };
      if (planData?.plan?.id) {
        await api.put(`/pharma/tour-plans/${planData.plan.id}`, payload);
      } else {
        await api.post('/pharma/tour-plans', payload);
      }
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Tour plan saved!', type: 'success' } }));
      loadCalendar();
    } catch (e) {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: e?.response?.data?.message || 'Failed to save', type: 'error' } }));
    } finally {
      setSaving(false);
    }
  };

  const submitPlan = async () => {
    if (!planData?.plan?.id) return;
    try {
      await api.post(`/pharma/tour-plans/${planData.plan.id}/submit`);
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Tour plan submitted for approval!', type: 'success' } }));
      loadCalendar();
    } catch (e) {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Failed to submit', type: 'error' } }));
    }
  };

  const approvePlan = async (id, action) => {
    try {
      await api.post(`/pharma/tour-plans/${id}/approve`, { action });
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: `Plan ${action}!`, type: action === 'approved' ? 'success' : 'info' } }));
      loadCalendar();
    } catch {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Failed to process', type: 'error' } }));
    }
  };

  const legend = Object.entries(TYPE_COLORS).map(([k, v]) => ({ type: k, color: v }));

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#060d1f]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0b1021]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-6 py-3.5 flex items-center justify-between">
          <div>
            <h1 className="text-base font-black text-slate-800 dark:text-white flex items-center gap-2">
              <CalendarDays size={16} className="text-teal-500" /> Monthly Tour Plan
            </h1>
            <p className="text-[9px] text-slate-400 mt-0.5">Plan and track your field visits for the month</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Month Navigator */}
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5">
              <button onClick={() => { const d = new Date(viewYear, viewMonth - 2); setViewMonth(d.getMonth() + 1); setViewYear(d.getFullYear()); }} className="text-slate-400 hover:text-teal-500 transition-all">
                <ChevronLeft size={14} />
              </button>
              <span className="text-[10px] font-black text-slate-800 dark:text-white px-2 min-w-[100px] text-center">
                {MONTHS[viewMonth - 1]} {viewYear}
              </span>
              <button onClick={() => { const d = new Date(viewYear, viewMonth); setViewMonth(d.getMonth() + 1); setViewYear(d.getFullYear()); }} className="text-slate-400 hover:text-teal-500 transition-all">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 max-w-7xl mx-auto space-y-4">
          {/* Tabs */}
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-900/50 rounded-xl p-1 w-fit">
            {[{ id: 'calendar', label: 'Calendar' }, canApprove && { id: 'pending', label: `Pending Approvals (${pendingApprovals.length})` }].filter(Boolean).map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${activeTab === tab.id ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'calendar' && (
            <>
              {/* Status Bar */}
              <div className="flex items-center justify-between bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <StatusBadge status={planData?.plan?.status || 'not_created'} />
                  <span className="text-[10px] text-slate-500">
                    {dayDetails.length} days planned
                    {planData?.plan?.approved_by && ` · Approved by ${planData.plan.approved_by?.name}`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {(!planData?.plan?.status || planData?.plan?.status === 'draft' || planData?.plan?.status === 'rejected') && (
                    <button onClick={savePlan} disabled={saving}
                      className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-[10px] font-bold hover:bg-slate-200 transition-all">
                      {saving ? <RefreshCw size={11} className="animate-spin" /> : <Check size={11} />} Save Draft
                    </button>
                  )}
                  {planData?.plan?.id && planData?.plan?.status === 'draft' && (
                    <button onClick={submitPlan}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-lg text-[10px] font-bold hover:opacity-90 transition-all">
                      <Send size={11} /> Submit for Approval
                    </button>
                  )}
                </div>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-8 h-8 border-2 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
                </div>
              ) : (
                <>
                  {/* Legend */}
                  <div className="flex flex-wrap gap-2">
                    {legend.map(({ type, color }) => (
                      <span key={type} className={`px-2 py-0.5 rounded text-[8px] font-bold ${color}`}>
                        {TYPE_ABBR[type]} = {type.replace('_', ' ').toUpperCase()}
                      </span>
                    ))}
                  </div>

                  {/* Calendar Grid */}
                  <div className="group">
                    <TourCalendar
                      year={viewYear}
                      month={viewMonth}
                      planDetails={dayDetails}
                      onDayClick={handleDayClick}
                      editable={!planData?.plan?.status || ['draft', 'rejected'].includes(planData?.plan?.status)}
                    />
                  </div>

                  {planData?.plan?.status === 'approved' && (
                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Tour Plan Approved</p>
                        <p className="text-[9px] text-emerald-600/70">Your tour plan for {MONTHS[viewMonth - 1]} {viewYear} has been approved. You can now start filing DCRs.</p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {activeTab === 'pending' && canApprove && (
            <div className="space-y-3">
              {pendingApprovals.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-[#0d1527]/70 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <CheckCircle2 size={28} className="mx-auto text-emerald-400 mb-2" />
                  <p className="text-sm font-bold text-slate-500">All tour plans reviewed!</p>
                </div>
              ) : pendingApprovals.map(plan => (
                <div key={plan.id} className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-black text-slate-800 dark:text-white">
                        {plan.user?.name} — {MONTHS[plan.plan_month - 1]} {plan.plan_year}
                      </p>
                      <p className="text-[9px] text-slate-400 mt-0.5">Territory: {plan.territory?.name} · Submitted: {new Date(plan.submitted_at).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => approvePlan(plan.id, 'approved')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 rounded-lg text-[9px] font-bold hover:bg-emerald-500/20 transition-all">
                        <Check size={11} /> Approve
                      </button>
                      <button onClick={() => approvePlan(plan.id, 'rejected')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-rose-500/10 text-rose-600 border border-rose-500/20 rounded-lg text-[9px] font-bold hover:bg-rose-500/20 transition-all">
                        <X size={11} /> Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {activeDayModal && (
        <DayPlanModal
          date={activeDayModal.date}
          existingDetail={activeDayModal.existingDetail}
          onSave={handleDaySave}
          onClose={() => setActiveDayModal(null)}
        />
      )}
    </div>
  );
}
