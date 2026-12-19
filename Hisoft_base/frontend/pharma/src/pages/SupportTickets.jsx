import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { TicketCheck, Plus, Search, Pencil, Trash2, X, Eye } from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const PRIORITY_COLORS = {
  Low:      "bg-slate-500/10 text-slate-600 border-slate-500/20 dark:bg-slate-500/20 dark:text-slate-400 dark:border-slate-500/30",
  Medium:   "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30",
  High:     "bg-orange-500/10 text-orange-600 border-orange-500/20 dark:bg-orange-500/20 dark:text-orange-400 dark:border-orange-500/30",
  Critical: "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30",
};
const STATUS_COLORS = {
  Open:          "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/30",
  "In Progress": "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30",
  Resolved:      "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30",
  Closed:        "bg-slate-500/10 text-slate-600 border-slate-500/20 dark:bg-slate-500/20 dark:text-slate-400 dark:border-slate-500/30",
};

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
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

function TicketForm({ initial, customers, users, onSave, onClose }) {
  const [form, setForm] = useState({
    customer_id: "", title: "", description: "", priority: "Medium",
    status: "Open", category: "General", assigned_to: "", ...initial,
  });
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await onSave(form); } finally { setSaving(false); }
  };

  const inputCls = "w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Title *</label>
          <input required value={form.title} onChange={e => set("title", e.target.value)}
            className={inputCls} placeholder="Ticket subject..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Customer</label>
          <select value={form.customer_id} onChange={e => set("customer_id", e.target.value)}
            className={inputCls + " cursor-pointer"}>
            <option value="">Select Customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Assigned To</label>
          <select value={form.assigned_to} onChange={e => set("assigned_to", e.target.value)}
            className={inputCls + " cursor-pointer"}>
            <option value="">Unassigned</option>
            {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
        {[
          { label: "Priority", key: "priority", opts: ["Low", "Medium", "High", "Critical"] },
          { label: "Status",   key: "status",   opts: ["Open", "In Progress", "Resolved", "Closed"] },
          { label: "Category", key: "category", opts: ["Technical", "Billing", "General", "Service", "Installation"] },
        ].map(({ label, key, opts }) => (
          <div key={key}>
            <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">{label}</label>
            <select value={form[key]} onChange={e => set(key, e.target.value)}
              className={inputCls + " cursor-pointer"}>
              {opts.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Description *</label>
          <textarea required value={form.description} onChange={e => set("description", e.target.value)} rows={4}
            className={inputCls + " resize-none"}
            placeholder="Describe the issue in detail..." />
        </div>
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={onClose}
          className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-655 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">
          Cancel
        </button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update Ticket" : "Create Ticket"}
        </button>
      </div>
    </form>
  );
}

export default function SupportTickets() {
  const [tickets,  setTickets]  = useState([]);
  const [customers, setCustomers] = useState([]);
  const [users,    setUsers]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [filterStatus,   setFilterStatus]   = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [showForm,    setShowForm]    = useState(false);
  const [editTicket,  setEditTicket]  = useState(null);
  const [viewTicket,  setViewTicket]  = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    Promise.all([api.get("/tickets"), api.get("/customers"), api.get("/users")])
      .then(([tRes, cRes, uRes]) => {
        setTickets(tRes.data); 
        setCustomers(cRes.data); 
        
        const uniqueUsers = (uRes.data || []).filter((u, index, self) => 
          self.findIndex(t => t.name === u.name) === index
        );
        setUsers(uniqueUsers); 
        
        setLoading(false);
      }).catch(() => setLoading(false));
  }, []);

  const handleSave = async (form) => {
    try {
      if (editTicket) {
        const res = await api.put(`/tickets/${editTicket.id}`, form);
        setTickets(prev => prev.map(t => t.id === editTicket.id ? res.data : t));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/tickets", form);
        setTickets(prev => [res.data, ...prev]);
        toast("Ticket created!", "success");
      }
      setShowForm(false); setEditTicket(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete ticket?")) return;
    try {
      await api.delete(`/tickets/${id}`);
      setTickets(prev => prev.filter(t => t.id !== id));
      toast("Deleted!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const filtered = tickets.filter(t => {
    const matchSearch = !search || t.ticket_number.includes(search) || t.title.toLowerCase().includes(search.toLowerCase()) || t.customer?.name?.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filterStatus === "All" || t.status === filterStatus) && (filterPriority === "All" || t.priority === filterPriority);
  });

  const statusCounts = {
    All: tickets.length,
    ...Object.fromEntries(["Open","In Progress","Resolved","Closed"].map(s => [s, tickets.filter(t => t.status === s).length]))
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto pb-24 lg:pb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <TicketCheck className="text-brand" size={26} /> Support Tickets
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage customer support tickets and complaints</p>
          </div>
          {canCreate(userRole) && (
            <button onClick={() => { setEditTicket(null); setShowForm(true); }}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
              <Plus size={16} /> New Ticket
            </button>
          )}
        </div>

        {/* Status Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap items-center">
          {Object.entries(statusCounts).map(([s, count]) => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                filterStatus === s
                  ? "bg-brand text-white"
                  : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"
              }`}>
              {s}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${
                filterStatus === s ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}>{count}</span>
            </button>
          ))}
          <div className="ml-auto relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
              className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-8 pr-4 py-2 text-sm text-slate-850 dark:text-white placeholder-slate-450 focus:outline-none focus:border-brand w-52 transition-colors shadow-sm" />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-transparent">
                  {["Ticket #", "Title", "Customer", "Priority", "Status", "Assigned", "Created", "Actions"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-black text-slate-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {loading ? (
                  <tr><td colSpan={8} className="text-center py-10 text-slate-500">Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={8} className="text-center py-10 text-slate-500">No tickets found</td></tr>
                ) : filtered.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3 text-xs font-black text-brand">{t.ticket_number}</td>
                    <td className="px-4 py-3 text-sm text-slate-800 dark:text-white font-medium max-w-[160px] truncate">{t.title}</td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">{t.customer?.name || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${PRIORITY_COLORS[t.priority] || ""}`}>{t.priority}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${STATUS_COLORS[t.status] || ""}`}>{t.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{t.assigned_user?.name || "—"}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{new Date(t.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => setViewTicket(t)} className="p-1.5 bg-brand/10 hover:bg-brand/20 text-brand rounded-lg cursor-pointer"><Eye size={13} /></button>
                        {canEdit(userRole) && (
                          <button onClick={() => { setEditTicket(t); setShowForm(true); }} className="p-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg cursor-pointer"><Pencil size={13} /></button>
                        )}
                        {canDelete(userRole) && (
                          <button onClick={() => handleDelete(t.id)} className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 rounded-lg cursor-pointer"><Trash2 size={13} /></button>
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

      {/* New / Edit Ticket Modal */}
      {showForm && (
        <Modal title={editTicket ? "Edit Ticket" : "New Support Ticket"} onClose={() => { setShowForm(false); setEditTicket(null); }}>
          <TicketForm initial={editTicket} customers={customers} users={users} onSave={handleSave} onClose={() => { setShowForm(false); setEditTicket(null); }} />
        </Modal>
      )}

      {/* View Ticket Modal */}
      {viewTicket && (
        <Modal title={`Ticket — ${viewTicket.ticket_number}`} onClose={() => setViewTicket(null)}>
          <div className="space-y-4">
            {/* Badges */}
            <div className="flex gap-2 flex-wrap">
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${PRIORITY_COLORS[viewTicket.priority]}`}>{viewTicket.priority}</span>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${STATUS_COLORS[viewTicket.status]}`}>{viewTicket.status}</span>
              <span className="text-[10px] font-black px-2.5 py-1 rounded-full border border-violet-500/30 text-violet-600 dark:text-violet-400 bg-violet-500/10">{viewTicket.category}</span>
            </div>

            {/* Title */}
            <h3 className="text-base font-black text-slate-850 dark:text-white">{viewTicket.title}</h3>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                <p className="text-[9px] text-slate-500 uppercase tracking-wider">Customer</p>
                <p className="text-sm font-bold text-slate-850 dark:text-white mt-0.5">{viewTicket.customer?.name || "—"}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                <p className="text-[9px] text-slate-500 uppercase tracking-wider">Assigned To</p>
                <p className="text-sm font-bold text-slate-850 dark:text-white mt-0.5">{viewTicket.assigned_user?.name || "Unassigned"}</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-bold">Description</p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{viewTicket.description}</p>
            </div>

            {viewTicket.resolved_at && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">✓ Resolved at: {new Date(viewTicket.resolved_at).toLocaleString()}</p>
            )}

            {/* Close button */}
            <button onClick={() => setViewTicket(null)}
              className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
