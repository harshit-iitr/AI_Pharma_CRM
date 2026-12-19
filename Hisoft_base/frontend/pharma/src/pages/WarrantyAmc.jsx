import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { ShieldCheck, Plus, Search, Pencil, Trash2, X, AlertTriangle, AlertCircle, Calendar } from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const TABS = [
  { id: "warranty", label: "Warranty Records" },
  { id: "amc", label: "AMC Contracts" },
];

const STATUS_COLORS = {
  active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30",
  expired: "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30",
  expiring_soon: "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30",
};

function daysLeft(dateStr) {
  if (!dateStr) return null;
  const diff = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
  return diff;
}

function getStatus(endDate) {
  const days = daysLeft(endDate);
  if (days === null) return "active";
  if (days < 0) return "expired";
  if (days <= 30) return "expiring_soon";
  return "active";
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function RecordForm({ type, initial, customers, onSave, onClose }) {
  const [form, setForm] = useState({
    customer_id: "", product_name: "", serial_number: "",
    start_date: "", end_date: "", notes: "", amount: "",
    ...(type === "amc" ? { amc_type: "Comprehensive" } : {}),
    ...initial,
  });
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await onSave(form); } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Customer *</label>
          <select required value={form.customer_id} onChange={e => set("customer_id", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
            <option value="">Select Customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Product/Item *</label>
          <input required value={form.product_name} onChange={e => set("product_name", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="Product name..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Serial Number</label>
          <input value={form.serial_number} onChange={e => set("serial_number", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="SN-..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Start Date *</label>
          <input required type="date" value={form.start_date} onChange={e => set("start_date", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">End Date *</label>
          <input required type="date" value={form.end_date} onChange={e => set("end_date", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Amount (₹)</label>
          <input type="number" value={form.amount} onChange={e => set("amount", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="0" />
        </div>
        {type === "amc" && (
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">AMC Type</label>
            <select value={form.amc_type} onChange={e => set("amc_type", e.target.value)}
              className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
              {["Comprehensive", "Non-Comprehensive", "Parts Only", "Labour Only"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        )}
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Notes</label>
          <textarea value={form.notes} onChange={e => set("notes", e.target.value)} rows={3}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors resize-none"
            placeholder="Additional notes..." />
        </div>
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-655 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

export default function WarrantyAmc() {
  const [activeTab, setActiveTab] = useState("warranty");
  const [warranty, setWarranty] = useState([]);
  const [amc, setAmc] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));
  const apiBase = activeTab === "warranty" ? "/warranty" : "/amc";

  useEffect(() => {
    Promise.all([api.get("/warranty"), api.get("/amc"), api.get("/customers")])
      .then(([wRes, aRes, cRes]) => { setWarranty(wRes.data || []); setAmc(aRes.data || []); setCustomers(cRes.data || []); })
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const records = activeTab === "warranty" ? warranty : amc;
  const setRecords = activeTab === "warranty" ? setWarranty : setAmc;

  const handleSave = async (form) => {
    try {
      if (editItem) {
        const res = await api.put(`${apiBase}/${editItem.id}`, form);
        setRecords(prev => prev.map(r => r.id === editItem.id ? res.data : r));
        toast("Updated!", "success");
      } else {
        const res = await api.post(apiBase, form);
        setRecords(prev => [res.data, ...prev]);
        toast("Created!", "success");
      }
      setShowForm(false); setEditItem(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete?")) return;
    try { await api.delete(`${apiBase}/${id}`); setRecords(prev => prev.filter(r => r.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const filtered = records.filter(r =>
    !search || r.product_name?.toLowerCase().includes(search.toLowerCase()) ||
    r.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
    r.serial_number?.toLowerCase().includes(search.toLowerCase())
  );

  const expiringSoon = records.filter(r => getStatus(r.end_date) === "expiring_soon").length;
  const expired = records.filter(r => getStatus(r.end_date) === "expired").length;

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <ShieldCheck className="text-brand" size={26} /> Warranty & AMC
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track warranty and AMC contracts</p>
          </div>
          {canCreate(userRole) && (
          <button onClick={() => { setEditItem(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
            <Plus size={16} /> New Record
          </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 w-fit shadow-sm">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === t.id ? "bg-brand text-white" : "text-slate-655 dark:text-slate-450 hover:text-slate-800 dark:hover:text-white"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total", value: records.length, color: "text-slate-850 dark:text-white" },
            { label: "Expiring Soon", value: expiringSoon, color: "text-amber-600 dark:text-amber-400" },
            { label: "Expired", value: expired, color: "text-rose-600 dark:text-rose-400" },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-[9px] text-slate-550 dark:text-slate-500 uppercase tracking-wider mb-1">{s.label}</p>
              <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by product, customer..."
            className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-450 focus:outline-none focus:border-brand max-w-sm shadow-sm" />
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-transparent">
                  {["Customer", "Product", "Serial No.", activeTab === "amc" ? "AMC Type" : "Duration", "Start", "End", "Days Left", "Amount", "Status", "Actions"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-black text-slate-555 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {loading ? (
                  <tr><td colSpan={10} className="text-center py-10 text-slate-500">Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={10} className="text-center py-10 text-slate-500">No records found</td></tr>
                ) : filtered.map(r => {
                  const status = getStatus(r.end_date);
                  const days = daysLeft(r.end_date);
                  return (
                    <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-3 text-sm font-bold text-slate-800 dark:text-white">{r.customer?.name || "—"}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{r.product_name}</td>
                      <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-500 font-mono">{r.serial_number || "—"}</td>
                      <td className="px-4 py-3 text-xs text-slate-555 dark:text-slate-400">{activeTab === "amc" ? r.amc_type : `${r.start_date && r.end_date ? Math.ceil((new Date(r.end_date) - new Date(r.start_date)) / (1000 * 60 * 60 * 24 * 30)) + " mo." : "—"}`}</td>
                      <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{r.start_date ? new Date(r.start_date).toLocaleDateString() : "—"}</td>
                      <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{r.end_date ? new Date(r.end_date).toLocaleDateString() : "—"}</td>
                      <td className="px-4 py-3 text-xs">
                        {days === null ? "—" : (
                          <span className={days < 0 ? "text-rose-600 dark:text-rose-400 font-bold" : days <= 30 ? "text-amber-600 dark:text-amber-400 font-bold" : "text-emerald-600 dark:text-emerald-400 font-bold"}>
                            {days < 0 ? `${Math.abs(days)}d ago` : `${days}d`}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-brand font-bold">{r.amount ? `₹${Number(r.amount).toLocaleString()}` : "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${STATUS_COLORS[status]}`}>
                          {status === "expiring_soon" ? "Expiring" : status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2 shrink-0">
                          {canEdit(userRole) && (
                          <button onClick={() => { setEditItem(r); setShowForm(true); }} className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer"><Pencil size={12} /></button>
                          )}
                          {canDelete(userRole) && (
                          <button onClick={() => handleDelete(r.id)} className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 rounded-lg cursor-pointer"><Trash2 size={12} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showForm && (
        <Modal title={`${editItem ? "Edit" : "New"} ${activeTab === "warranty" ? "Warranty Record" : "AMC Contract"}`}
          onClose={() => { setShowForm(false); setEditItem(null); }}>
          <RecordForm type={activeTab} initial={editItem} customers={customers}
            onSave={handleSave} onClose={() => { setShowForm(false); setEditItem(null); }} />
        </Modal>
      )}
    </div>
  );
}
