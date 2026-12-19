import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  FileText, Plus, Search, Pencil, Trash2, X, Eye, FileSpreadsheet, Send
} from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const STATUS_COLORS = {
  Draft: "bg-slate-500/10 text-slate-500 border-slate-500/20 dark:bg-slate-500/20 dark:text-slate-400 dark:border-slate-500/30",
  Sent: "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/30",
  Accepted: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30",
  Rejected: "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30",
};

const STATUSES = ["Draft", "Sent", "Accepted", "Rejected"];

function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className={`bg-white dark:bg-[#0f1629] border border-slate-205 dark:border-slate-800 rounded-2xl w-full ${wide ? "max-w-4xl" : "max-w-xl"} max-h-[90vh] overflow-y-auto shadow-2xl`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function LineItems({ items, setItems }) {
  const addRow = () => setItems(prev => [...prev, { name: "", qty: 1, rate: 0, amount: 0 }]);
  const removeRow = (i) => setItems(prev => prev.filter((_, idx) => idx !== i));
  const updateRow = (i, key, value) => {
    setItems(prev => prev.map((row, idx) => {
      if (idx !== i) return row;
      const updated = { ...row, [key]: value };
      updated.amount = parseFloat(updated.qty || 0) * parseFloat(updated.rate || 0);
      return updated;
    }));
  };

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-12 gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">
        <div className="col-span-5">Description</div>
        <div className="col-span-2 text-center">Qty</div>
        <div className="col-span-2 text-right">Rate</div>
        <div className="col-span-2 text-right">Amount</div>
        <div className="col-span-1"></div>
      </div>
      {items.map((row, i) => (
        <div key={i} className="grid grid-cols-12 gap-2 items-center">
          <input value={row.name} onChange={e => updateRow(i, "name", e.target.value)} placeholder="Item description"
            className="col-span-5 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-brand" />
          <input type="number" value={row.qty} onChange={e => updateRow(i, "qty", e.target.value)}
            className="col-span-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-800 dark:text-white text-center focus:outline-none focus:border-brand" />
          <input type="number" value={row.rate} onChange={e => updateRow(i, "rate", e.target.value)}
            className="col-span-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-800 dark:text-white text-right focus:outline-none focus:border-brand" />
          <div className="col-span-2 text-right text-xs font-bold text-brand">₹{Number(row.amount || 0).toLocaleString()}</div>
          <button onClick={() => removeRow(i)} className="col-span-1 text-slate-400 hover:text-rose-500 cursor-pointer flex justify-center"><X size={13} /></button>
        </div>
      ))}
      <button onClick={addRow} className="w-full py-2 border border-dashed border-slate-350 dark:border-slate-700 hover:border-brand text-slate-500 hover:text-brand rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer">
        <Plus size={13} /> Add Item
      </button>
    </div>
  );
}

function QuotationForm({ initial, customers, onSave, onClose }) {
  const [form, setForm] = useState({
    customer_id: "", status: "Draft", valid_until: "",
    notes: "", tax_percent: 18, discount: 0, ...initial,
  });
  const [items, setItems] = useState(initial?.items || [{ name: "", qty: 1, rate: 0, amount: 0 }]);
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const subtotal = items.reduce((s, i) => s + parseFloat(i.amount || 0), 0);
  const taxAmount = (subtotal * (form.tax_percent || 0)) / 100;
  const total = subtotal + taxAmount - parseFloat(form.discount || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ ...form, items, subtotal, tax_amount: taxAmount, total });
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Customer</label>
          <select value={form.customer_id} onChange={e => set("customer_id", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand cursor-pointer">
            <option value="">Select Customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Status</label>
          <select value={form.status} onChange={e => set("status", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand cursor-pointer">
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Valid Until</label>
          <input type="date" value={form.valid_until} onChange={e => set("valid_until", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Tax %</label>
          <input type="number" value={form.tax_percent} onChange={e => set("tax_percent", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-550 dark:text-slate-450 mb-3 uppercase tracking-wider">Line Items</label>
        <LineItems items={items} setItems={setItems} />
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 ml-auto max-w-xs space-y-2">
        <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Subtotal</span><span className="font-bold text-slate-800 dark:text-white">₹{subtotal.toLocaleString()}</span></div>
        <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Tax ({form.tax_percent}%)</span><span className="font-bold text-amber-500 dark:text-amber-400">₹{taxAmount.toFixed(0)}</span></div>
        <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400"><span>Discount</span>
          <input type="number" value={form.discount} onChange={e => set("discount", e.target.value)}
            className="w-20 bg-transparent border-b border-slate-300 dark:border-slate-750 text-right text-sm text-slate-800 dark:text-white focus:outline-none" />
        </div>
        <div className="flex justify-between text-base font-black text-slate-800 dark:text-white border-t border-slate-200 dark:border-slate-700 pt-2"><span>Total</span><span className="text-brand">₹{total.toFixed(0)}</span></div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Notes</label>
        <textarea value={form.notes} onChange={e => set("notes", e.target.value)} rows={2}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand resize-none"
          placeholder="Terms, conditions, notes..." />
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update" : "Create Quotation"}
        </button>
      </div>
    </form>
  );
}

export default function Quotations() {
  const [quotations, setQuotations] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editQ, setEditQ] = useState(null);
  const [viewQ, setViewQ] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    Promise.all([api.get("/quotations"), api.get("/customers")]).then(([qRes, cRes]) => {
      setQuotations(qRes.data);
      setCustomers(cRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleSave = async (form) => {
    try {
      if (editQ) {
        const res = await api.put(`/quotations/${editQ.id}`, form);
        setQuotations(prev => prev.map(q => q.id === editQ.id ? res.data : q));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/quotations", form);
        setQuotations(prev => [res.data, ...prev]);
        toast("Quotation created!", "success");
      }
      setShowForm(false); setEditQ(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete?")) return;
    try {
      await api.delete(`/quotations/${id}`);
      setQuotations(prev => prev.filter(q => q.id !== id));
      toast("Deleted!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const filtered = quotations.filter(q => {
    const matchSearch = !search || q.quotation_number.includes(search) || q.customer?.name?.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filterStatus === "All" || q.status === filterStatus);
  });

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <FileText className="text-brand" size={26} /> Quotations
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Create and manage client quotations</p>
          </div>
          {canCreate(userRole) && (
          <button onClick={() => { setEditQ(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
            <Plus size={16} /> New Quotation
          </button>
          )}
        </div>

        <div className="flex gap-3 mb-6 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search quotations..."
              className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-450 focus:outline-none focus:border-brand shadow-sm" />
          </div>
          <div className="flex gap-2">
            {["All", ...STATUSES].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm ${filterStatus === s ? "bg-brand text-white" : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-transparent">
                  {["Quotation #", "Customer", "Total", "Status", "Valid Until", "Actions"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-black text-slate-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {loading ? (
                  <tr><td colSpan={6} className="text-center py-10 text-slate-500">Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-10 text-slate-500">No quotations found</td></tr>
                ) : filtered.map(q => (
                  <tr key={q.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-black text-brand">{q.quotation_number}</td>
                    <td className="px-4 py-3 text-sm text-slate-800 dark:text-white">{q.customer?.name || "—"}</td>
                    <td className="px-4 py-3 text-sm font-bold text-emerald-600 dark:text-emerald-400">₹{Number(q.total || 0).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${STATUS_COLORS[q.status] || STATUS_COLORS.Draft}`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{q.valid_until || "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => setViewQ(q)} className="p-1.5 bg-brand/10 hover:bg-brand/20 text-brand rounded-lg transition-colors cursor-pointer" title="View"><Eye size={13} /></button>
                        {canEdit(userRole) && (
                        <button onClick={() => { setEditQ(q); setShowForm(true); }} className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg transition-colors cursor-pointer" title="Edit"><Pencil size={13} /></button>
                        )}
                        {canDelete(userRole) && (
                        <button onClick={() => handleDelete(q.id)} className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 rounded-lg transition-colors cursor-pointer" title="Delete"><Trash2 size={13} /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showForm && (
        <Modal title={editQ ? "Edit Quotation" : "New Quotation"} onClose={() => { setShowForm(false); setEditQ(null); }} wide>
          <QuotationForm initial={editQ} customers={customers} onSave={handleSave} onClose={() => { setShowForm(false); setEditQ(null); }} />
        </Modal>
      )}

      {viewQ && (
        <Modal title={`Quotation — ${viewQ.quotation_number}`} onClose={() => setViewQ(null)} wide>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-850 rounded-xl p-3 text-center">
                <p className="text-[9px] text-slate-550 dark:text-slate-500 uppercase tracking-wider">Customer</p>
                <p className="text-sm font-black text-slate-850 dark:text-white mt-0.5">{viewQ.customer?.name || "—"}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-850 rounded-xl p-3 text-center">
                <p className="text-[9px] text-slate-550 dark:text-slate-500 uppercase tracking-wider">Total</p>
                <p className="text-sm font-black text-brand mt-0.5">₹{Number(viewQ.total || 0).toLocaleString()}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-850 rounded-xl p-3 text-center">
                <p className="text-[9px] text-slate-550 dark:text-slate-500 uppercase tracking-wider">Status</p>
                <div className="mt-0.5">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${STATUS_COLORS[viewQ.status]}`}>{viewQ.status}</span>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto bg-slate-50/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-transparent">
                  {["Description", "Qty", "Rate", "Amount"].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-xs font-black text-slate-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr></thead>
                <tbody className="divide-y divide-slate-150 dark:divide-slate-800/40">
                  {(viewQ.items || []).map((item, i) => (
                    <tr key={i}>
                      <td className="px-4 py-2 text-slate-800 dark:text-white">{item.name}</td>
                      <td className="px-4 py-2 text-slate-500 dark:text-slate-400">{item.qty}</td>
                      <td className="px-4 py-2 text-slate-555 dark:text-slate-400">₹{Number(item.rate || 0).toLocaleString()}</td>
                      <td className="px-4 py-2 font-bold text-brand">₹{Number(item.amount || 0).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-end gap-1 text-sm">
              <div className="flex gap-8 text-slate-500 dark:text-slate-400"><span>Subtotal</span><span className="font-bold text-slate-850 dark:text-white">₹{Number(viewQ.subtotal || 0).toLocaleString()}</span></div>
              <div className="flex gap-8 text-slate-500 dark:text-slate-400"><span>Tax ({viewQ.tax_percent}%)</span><span className="font-bold text-amber-500 dark:text-amber-400">₹{Number(viewQ.tax_amount || 0).toLocaleString()}</span></div>
              {viewQ.discount > 0 && <div className="flex gap-8 text-slate-500 dark:text-slate-400"><span>Discount</span><span className="font-bold text-rose-500 dark:text-rose-450">-₹{Number(viewQ.discount || 0).toLocaleString()}</span></div>}
              <div className="flex gap-8 text-base font-black text-slate-850 dark:text-white border-t border-slate-205 dark:border-slate-700 pt-2 mt-1"><span>Total</span><span className="text-brand">₹{Number(viewQ.total || 0).toLocaleString()}</span></div>
            </div>

            {viewQ.notes && (
              <div className="bg-slate-55 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-bold">Notes</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{viewQ.notes}</p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
