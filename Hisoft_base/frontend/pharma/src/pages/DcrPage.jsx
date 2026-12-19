import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  ClipboardList, Plus, X, Check, Calendar, Stethoscope, ShoppingBag,
  Wallet, RefreshCw, AlertCircle, ChevronDown, ChevronUp, Edit2, Trash2,
  Send, Eye, BarChart3, Clock, CheckCircle2, FileText
} from "lucide-react";

const WORK_TYPES = ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training'];
const EXPENSE_TYPES = ['travel', 'lodging', 'food', 'misc'];

function WorkTypeBadge({ type }) {
  const colors = {
    hq: 'bg-blue-500/10 text-blue-600',
    ex_hq: 'bg-violet-500/10 text-violet-600',
    out_station: 'bg-amber-500/10 text-amber-600',
    joint_work: 'bg-teal-500/10 text-teal-600',
    leave: 'bg-rose-500/10 text-rose-600',
    holiday: 'bg-slate-100 text-slate-500',
    training: 'bg-emerald-500/10 text-emerald-600',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[8.5px] font-bold uppercase ${colors[type] || 'bg-slate-100 text-slate-500'}`}>
      {type?.replace('_', ' ')}
    </span>
  );
}

// ── DCR Form Modal ────────────────────────────────────────────────────────────
function DcrFormModal({ onClose, onSaved, existingDcr = null }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    visit_date: new Date().toISOString().slice(0, 10),
    work_type: 'hq',
    territory_id: '',
    remarks: '',
    doctor_visits: [],
    chemist_visits: [],
    expenses: [],
    samples: [],
  });
  const [doctors, setDoctors] = useState([]);
  const [chemists, setChemists] = useState([]);
  const [products, setProducts] = useState([]);
  const [territories, setTerritories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingDcr) {
      setForm({ ...existingDcr, doctor_visits: existingDcr.doctor_visits || [], chemist_visits: existingDcr.chemist_visits || [], expenses: existingDcr.expenses || [], samples: [] });
    }
    Promise.all([
      api.get('/pharma/doctors').catch(() => ({ data: [] })),
      api.get('/pharma/chemists').catch(() => ({ data: [] })),
      api.get('/pharma/products').catch(() => ({ data: [] })),
      api.get('/pharma/territories').catch(() => ({ data: [] })),
    ]).then(([d, c, p, t]) => {
      setDoctors(Array.isArray(d.data) ? d.data : []);
      setChemists(Array.isArray(c.data) ? c.data : []);
      setProducts(Array.isArray(p.data) ? p.data : []);
      setTerritories(Array.isArray(t.data) ? t.data : []);
    });
  }, []);

  const addDoctorVisit = () => setForm(f => ({ ...f, doctor_visits: [...f.doctor_visits, { doctor_id: '', feedback: '', next_action: '', is_new_call: false }] }));
  const removeDoctorVisit = (i) => setForm(f => ({ ...f, doctor_visits: f.doctor_visits.filter((_, idx) => idx !== i) }));
  const updateDoctorVisit = (i, key, val) => setForm(f => {
    const visits = [...f.doctor_visits]; visits[i] = { ...visits[i], [key]: val }; return { ...f, doctor_visits: visits };
  });

  const addChemistVisit = () => setForm(f => ({ ...f, chemist_visits: [...f.chemist_visits, { chemist_id: '', order_value: 0, notes: '' }] }));
  const removeChemistVisit = (i) => setForm(f => ({ ...f, chemist_visits: f.chemist_visits.filter((_, idx) => idx !== i) }));
  const updateChemistVisit = (i, key, val) => setForm(f => {
    const visits = [...f.chemist_visits]; visits[i] = { ...visits[i], [key]: val }; return { ...f, chemist_visits: visits };
  });

  const addExpense = () => setForm(f => ({ ...f, expenses: [...f.expenses, { type: 'travel', description: '', amount: 0 }] }));
  const removeExpense = (i) => setForm(f => ({ ...f, expenses: f.expenses.filter((_, idx) => idx !== i) }));
  const updateExpense = (i, key, val) => setForm(f => {
    const exps = [...f.expenses]; exps[i] = { ...exps[i], [key]: val }; return { ...f, expenses: exps };
  });

  const totalExpense = form.expenses.reduce((s, e) => s + parseFloat(e.amount || 0), 0);

  const handleSave = async () => {
    setLoading(true);
    try {
      let res;
      if (existingDcr?.id) {
        res = await api.put(`/pharma/dcr/${existingDcr.id}`, form);
      } else {
        res = await api.post('/pharma/dcr', form);
      }
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'DCR saved successfully!', type: 'success' } }));
      onSaved(res.data);
    } catch (e) {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: e?.response?.data?.message || 'Failed to save DCR', type: 'error' } }));
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { label: 'Basic Info', icon: FileText },
    { label: 'Doctor Visits', icon: Stethoscope },
    { label: 'Chemist Visits', icon: ShoppingBag },
    { label: 'Expenses', icon: Wallet },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0c1428] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-2">
              <ClipboardList size={16} className="text-teal-500" />
              {existingDcr ? 'Edit DCR' : 'File Daily Call Report (DCR)'}
            </h2>
            <p className="text-[9px] text-slate-400 mt-0.5">Step {step} of {steps.length} — {steps[step-1].label}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white"><X size={18} /></button>
        </div>

        {/* Step Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <button key={i} onClick={() => setStep(i + 1)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2.5 text-[9px] font-bold uppercase tracking-wider transition-all ${step === i + 1 ? 'text-teal-600 dark:text-teal-400 border-b-2 border-teal-500 bg-teal-500/5' : 'text-slate-400 hover:text-slate-600'}`}>
                <Icon size={11} /> {s.label}
              </button>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {step === 1 && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Visit Date *</label>
                  <input type="date" value={form.visit_date} onChange={e => setForm({ ...form, visit_date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white outline-none focus:border-teal-500" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Work Type *</label>
                  <select value={form.work_type} onChange={e => setForm({ ...form, work_type: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white outline-none focus:border-teal-500">
                    {WORK_TYPES.map(t => <option key={t} value={t}>{t.replace('_', ' ').toUpperCase()}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Territory</label>
                <select value={form.territory_id} onChange={e => setForm({ ...form, territory_id: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white outline-none focus:border-teal-500">
                  <option value="">Select Territory</option>
                  {territories.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Daily Remarks</label>
                <textarea value={form.remarks} onChange={e => setForm({ ...form, remarks: e.target.value })} rows={3}
                  placeholder="Summary of today's activities, feedback, observations..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white outline-none focus:border-teal-500 resize-none" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{form.doctor_visits.length} doctor visits logged</p>
                <button onClick={addDoctorVisit} className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-[10px] font-bold hover:bg-blue-600 transition-all">
                  <Plus size={12} /> Add Visit
                </button>
              </div>
              {form.doctor_visits.map((dv, i) => (
                <div key={i} className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold text-blue-600 uppercase">Visit #{i + 1}</span>
                    <button onClick={() => removeDoctorVisit(i)} className="text-rose-400 hover:text-rose-600"><X size={13} /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Doctor *</label>
                      <select value={dv.doctor_id} onChange={e => updateDoctorVisit(i, 'doctor_id', e.target.value)}
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none">
                        <option value="">Select Doctor</option>
                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.speciality?.name || d.city})</option>)}
                      </select>
                    </div>
                    <div className="flex items-center gap-2 pt-4">
                      <input type="checkbox" id={`new-call-${i}`} checked={dv.is_new_call} onChange={e => updateDoctorVisit(i, 'is_new_call', e.target.checked)} className="accent-teal-500" />
                      <label htmlFor={`new-call-${i}`} className="text-[9px] font-bold text-slate-600 dark:text-slate-400">New Call</label>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Doctor Feedback</label>
                      <input value={dv.feedback || ''} onChange={e => updateDoctorVisit(i, 'feedback', e.target.value)}
                        placeholder="Doctor's response..."
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none" />
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Next Action</label>
                      <input value={dv.next_action || ''} onChange={e => updateDoctorVisit(i, 'next_action', e.target.value)}
                        placeholder="Follow-up plan..."
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none" />
                    </div>
                  </div>
                </div>
              ))}
              {form.doctor_visits.length === 0 && (
                <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <Stethoscope size={24} className="mx-auto mb-2 opacity-40" />
                  <p className="text-[10px] font-semibold">No doctor visits added yet</p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{form.chemist_visits.length} chemist visits</p>
                <button onClick={addChemistVisit} className="flex items-center gap-1 px-3 py-1.5 bg-teal-500 text-white rounded-lg text-[10px] font-bold hover:bg-teal-600 transition-all">
                  <Plus size={12} /> Add Visit
                </button>
              </div>
              {form.chemist_visits.map((cv, i) => (
                <div key={i} className="bg-teal-500/5 border border-teal-500/20 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold text-teal-600 uppercase">Chemist Visit #{i + 1}</span>
                    <button onClick={() => removeChemistVisit(i)} className="text-rose-400 hover:text-rose-600"><X size={13} /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Chemist *</label>
                      <select value={cv.chemist_id} onChange={e => updateChemistVisit(i, 'chemist_id', e.target.value)}
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none">
                        <option value="">Select Chemist</option>
                        {chemists.map(c => <option key={c.id} value={c.id}>{c.name} ({c.city})</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Order Value (₹)</label>
                      <input type="number" value={cv.order_value || 0} onChange={e => updateChemistVisit(i, 'order_value', e.target.value)}
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Notes</label>
                    <input value={cv.notes || ''} onChange={e => updateChemistVisit(i, 'notes', e.target.value)}
                      placeholder="Products ordered, feedback..."
                      className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none" />
                  </div>
                </div>
              ))}
              {form.chemist_visits.length === 0 && (
                <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <ShoppingBag size={24} className="mx-auto mb-2 opacity-40" />
                  <p className="text-[10px] font-semibold">No chemist visits added yet</p>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{form.expenses.length} expense entries</p>
                  <p className="text-xs font-black text-teal-600 dark:text-teal-400">Total: ₹{totalExpense.toLocaleString()}</p>
                </div>
                <button onClick={addExpense} className="flex items-center gap-1 px-3 py-1.5 bg-amber-500 text-white rounded-lg text-[10px] font-bold hover:bg-amber-600 transition-all">
                  <Plus size={12} /> Add Expense
                </button>
              </div>
              {form.expenses.map((exp, i) => (
                <div key={i} className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-bold text-amber-600 uppercase">Expense #{i + 1}</span>
                    <button onClick={() => removeExpense(i)} className="text-rose-400 hover:text-rose-600"><X size={13} /></button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Type</label>
                      <select value={exp.type} onChange={e => updateExpense(i, 'type', e.target.value)}
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none">
                        {EXPENSE_TYPES.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Description</label>
                      <input value={exp.description || ''} onChange={e => updateExpense(i, 'description', e.target.value)}
                        placeholder="Details..."
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none" />
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-400 uppercase mb-0.5">Amount (₹)</label>
                      <input type="number" value={exp.amount || 0} onChange={e => updateExpense(i, 'amount', e.target.value)}
                        className="w-full px-2 py-1.5 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] text-slate-800 dark:text-white outline-none" />
                    </div>
                  </div>
                </div>
              ))}
              {form.expenses.length === 0 && (
                <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <Wallet size={24} className="mx-auto mb-2 opacity-40" />
                  <p className="text-[10px] font-semibold">No expenses added yet</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30">
          <button onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}
            className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-[10px] font-bold disabled:opacity-40 hover:bg-slate-100 transition-all">
            ← Previous
          </button>
          <div className="flex gap-2">
            {step < steps.length ? (
              <button onClick={() => setStep(s => Math.min(steps.length, s + 1))}
                className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-[10px] font-bold transition-all">
                Next →
              </button>
            ) : (
              <button onClick={handleSave} disabled={loading}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:opacity-90 text-white rounded-xl text-[10px] font-bold transition-all disabled:opacity-60">
                {loading ? <RefreshCw size={12} className="animate-spin" /> : <Check size={12} />}
                Save DCR
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN DCR PAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function DcrPage() {
  const [dcrs, setDcrs] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editDcr, setEditDcr] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [filter, setFilter] = useState({ from: new Date(new Date().setDate(1)).toISOString().slice(0, 10), to: new Date().toISOString().slice(0, 10) });

  const loadData = async () => {
    setLoading(true);
    try {
      const [dcrRes, analyticsRes] = await Promise.all([
        api.get('/pharma/dcr', { params: { from: filter.from, to: filter.to } }),
        api.get('/pharma/dcr/analytics', { params: { month: new Date().getMonth() + 1, year: new Date().getFullYear() } }),
      ]);
      setDcrs(Array.isArray(dcrRes.data) ? dcrRes.data : []);
      setAnalytics(analyticsRes.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmitDcr = async (id) => {
    try {
      await api.post(`/pharma/dcr/${id}/submit`);
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'DCR submitted for approval!', type: 'success' } }));
      loadData();
    } catch {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Failed to submit DCR', type: 'error' } }));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this DCR?')) return;
    try {
      await api.delete(`/pharma/dcr/${id}`);
      loadData();
    } catch (e) {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: e?.response?.data?.message || 'Failed to delete', type: 'error' } }));
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#060d1f]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0b1021]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-6 py-3.5 flex items-center justify-between">
          <div>
            <h1 className="text-base font-black text-slate-800 dark:text-white flex items-center gap-2">
              <ClipboardList size={16} className="text-teal-500" /> Daily Call Reports (DCR)
            </h1>
            <p className="text-[9px] text-slate-400 mt-0.5">Log daily doctor & chemist visits, expenses and samples</p>
          </div>
          <button
            onClick={() => { setEditDcr(null); setShowForm(true); }}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-[10px] font-bold shadow-md shadow-teal-500/20 hover:opacity-90 transition-all"
          >
            <Plus size={13} /> File DCR
          </button>
        </div>

        <div className="p-5 max-w-6xl mx-auto space-y-5">
          {/* Analytics Summary */}
          {analytics && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                { label: 'Worked Days', value: analytics.worked_days, sub: `of ${analytics.total_days_in_month}`, color: 'teal' },
                { label: 'Submitted', value: analytics.submitted_dcrs, color: 'emerald' },
                { label: 'Pending', value: analytics.pending_dcrs, color: 'amber' },
                { label: 'Doctors Called', value: analytics.total_doctors_called, sub: `Avg ${analytics.avg_doctors_per_day}/day`, color: 'blue' },
                { label: 'Total Expense', value: `₹${Number(analytics.total_expense || 0).toFixed(0)}`, color: 'violet' },
              ].map((m, i) => (
                <div key={i} className={`bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3 text-center`}>
                  <p className="text-[8.5px] font-bold text-slate-400 uppercase">{m.label}</p>
                  <p className={`text-lg font-black mt-0.5 ${m.color === 'emerald' ? 'text-emerald-600' : m.color === 'amber' ? 'text-amber-600' : m.color === 'blue' ? 'text-blue-600' : m.color === 'violet' ? 'text-violet-600' : 'text-teal-600'} dark:${m.color === 'emerald' ? 'text-emerald-400' : m.color === 'amber' ? 'text-amber-400' : m.color === 'blue' ? 'text-blue-400' : m.color === 'violet' ? 'text-violet-400' : 'text-teal-400'}`}>{m.value}</p>
                  {m.sub && <p className="text-[8px] text-slate-400 mt-0.5">{m.sub}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Date Filter */}
          <div className="flex items-center gap-2 bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-2.5">
            <Calendar size={13} className="text-teal-500" />
            <input type="date" value={filter.from} onChange={e => setFilter({ ...filter, from: e.target.value })}
              className="bg-transparent text-[10px] font-bold text-slate-700 dark:text-white outline-none" />
            <span className="text-slate-400 text-[10px]">to</span>
            <input type="date" value={filter.to} onChange={e => setFilter({ ...filter, to: e.target.value })}
              className="bg-transparent text-[10px] font-bold text-slate-700 dark:text-white outline-none" />
            <button onClick={loadData} className="ml-2 px-3 py-1 bg-teal-500/10 text-teal-600 rounded-lg text-[9px] font-bold hover:bg-teal-500/20 transition-all">Apply</button>
          </div>

          {/* DCR List */}
          <div className="space-y-2">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="w-8 h-8 border-2 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
              </div>
            ) : dcrs.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-[#0d1527]/70 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <ClipboardList size={32} className="mx-auto text-slate-300 mb-3" />
                <p className="text-sm font-bold text-slate-500">No DCRs in this date range</p>
                <button onClick={() => { setEditDcr(null); setShowForm(true); }} className="mt-3 text-teal-600 text-xs font-bold hover:underline">+ File your first DCR</button>
              </div>
            ) : dcrs.map(dcr => (
              <div key={dcr.id} className="bg-white dark:bg-[#0d1527]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden">
                {/* DCR Row */}
                <div className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white text-[9px] font-black ${dcr.is_submitted ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                      {dcr.is_submitted ? <CheckCircle2 size={15} /> : <Clock size={15} />}
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-slate-800 dark:text-white">
                        {new Date(dcr.visit_date).toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <WorkTypeBadge type={dcr.work_type} />
                        <span className="text-[8.5px] text-slate-400">{dcr.territory?.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center hidden sm:block">
                      <p className="text-sm font-black text-blue-600 dark:text-blue-400">{dcr.total_doctors_called}</p>
                      <p className="text-[7.5px] text-slate-400 uppercase">Doctors</p>
                    </div>
                    <div className="text-center hidden sm:block">
                      <p className="text-sm font-black text-teal-600 dark:text-teal-400">{dcr.total_chemists_called}</p>
                      <p className="text-[7.5px] text-slate-400 uppercase">Chemists</p>
                    </div>
                    <div className="text-center hidden sm:block">
                      <p className="text-sm font-black text-amber-600">₹{Number(dcr.total_expense || 0).toFixed(0)}</p>
                      <p className="text-[7.5px] text-slate-400 uppercase">Expense</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setExpandedId(expandedId === dcr.id ? null : dcr.id)}
                        className="p-1.5 text-slate-400 hover:text-teal-600 transition-all">
                        {expandedId === dcr.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                      {!dcr.is_submitted && (
                        <>
                          <button onClick={() => { setEditDcr(dcr); setShowForm(true); }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-all"><Edit2 size={13} /></button>
                          <button onClick={() => handleSubmitDcr(dcr.id)} className="p-1.5 text-slate-400 hover:text-emerald-600 transition-all" title="Submit DCR"><Send size={13} /></button>
                          <button onClick={() => handleDelete(dcr.id)} className="p-1.5 text-slate-400 hover:text-rose-500 transition-all"><Trash2 size={13} /></button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded View */}
                {expandedId === dcr.id && (
                  <div className="border-t border-slate-100 dark:border-slate-800/60 px-4 pb-4 pt-3 space-y-3 bg-slate-50/50 dark:bg-slate-900/20">
                    {dcr.remarks && (
                      <div>
                        <p className="text-[8.5px] font-bold text-slate-400 uppercase mb-1">Remarks</p>
                        <p className="text-[10px] text-slate-600 dark:text-slate-300">{dcr.remarks}</p>
                      </div>
                    )}
                    {dcr.doctor_visits?.length > 0 && (
                      <div>
                        <p className="text-[8.5px] font-bold text-blue-600 uppercase mb-1.5 flex items-center gap-1"><Stethoscope size={9} /> Doctor Visits ({dcr.doctor_visits.length})</p>
                        <div className="space-y-1">
                          {dcr.doctor_visits.map((dv, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900/30 rounded-lg p-2 text-[9.5px]">
                              <span className="font-bold text-slate-800 dark:text-white">{dv.doctor?.name}</span>
                              {dv.is_new_call && <span className="ml-2 px-1.5 py-0.5 bg-blue-500/10 text-blue-600 rounded text-[8px] font-bold">New Call</span>}
                              {dv.feedback && <p className="text-slate-400 mt-0.5">Feedback: {dv.feedback}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {dcr.chemist_visits?.length > 0 && (
                      <div>
                        <p className="text-[8.5px] font-bold text-teal-600 uppercase mb-1.5 flex items-center gap-1"><ShoppingBag size={9} /> Chemist Visits ({dcr.chemist_visits.length})</p>
                        <div className="space-y-1">
                          {dcr.chemist_visits.map((cv, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900/30 rounded-lg p-2 text-[9.5px]">
                              <span className="font-bold text-slate-800 dark:text-white">{cv.chemist?.name}</span>
                              {cv.order_value > 0 && <span className="ml-2 text-teal-600 font-bold">₹{Number(cv.order_value).toLocaleString()}</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {dcr.expenses?.length > 0 && (
                      <div>
                        <p className="text-[8.5px] font-bold text-amber-600 uppercase mb-1.5 flex items-center gap-1"><Wallet size={9} /> Expenses</p>
                        <div className="flex flex-wrap gap-2">
                          {dcr.expenses.map((exp, i) => (
                            <span key={i} className="px-2 py-1 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-lg text-[9px] font-semibold">
                              {exp.type}: ₹{Number(exp.amount).toFixed(0)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      {showForm && (
        <DcrFormModal
          existingDcr={editDcr}
          onClose={() => { setShowForm(false); setEditDcr(null); }}
          onSaved={() => { setShowForm(false); setEditDcr(null); loadData(); }}
        />
      )}
    </div>
  );
}
