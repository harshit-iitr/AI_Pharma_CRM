import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { HelpCircle, Plus, Search, Pencil, Trash2, X, ChevronDown, ChevronRight } from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const CATEGORIES = ["General", "Technical", "Billing", "Service", "Installation", "Other"];

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function FaqForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({
    question: "", answer: "", category: "General", is_active: true, ...initial,
  });
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await onSave(form, initial?.id); } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Question *</label>
        <input required value={form.question} onChange={e => set("question", e.target.value)}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
          placeholder="Frequently asked question..." />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Answer *</label>
        <textarea required value={form.answer} onChange={e => set("answer", e.target.value)} rows={5}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors resize-none"
          placeholder="Detailed answer..." />
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Category</label>
          <select value={form.category} onChange={e => set("category", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-3 cursor-pointer mt-6">
            <div onClick={() => set("is_active", !form.is_active)}
              className={`relative w-11 h-6 rounded-full transition-colors ${form.is_active ? "bg-brand" : "bg-slate-350 dark:bg-slate-700"}`}>
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${form.is_active ? "translate-x-5" : ""}`} />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-405 uppercase tracking-wider">Active</span>
          </label>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update FAQ" : "Create FAQ"}
        </button>
      </div>
    </form>
  );
}

export default function Faqs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [expandedId, setExpandedId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    api.get("/faqs").then(r => setFaqs(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async (form, id) => {
    try {
      if (id) {
        const res = await api.post(`/faqs/${id}`, form);
        setFaqs(prev => prev.map(f => f.id === id ? res.data : f));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/faqs", form);
        setFaqs(prev => [res.data, ...prev]);
        toast("FAQ created!", "success");
      }
      setShowForm(false); setEditItem(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete?")) return;
    try { await api.delete(`/faqs/${id}`); setFaqs(prev => prev.filter(f => f.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const filtered = faqs.filter(f => {
    const matchSearch = !search || f.question?.toLowerCase().includes(search.toLowerCase()) || f.answer?.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filterCat === "All" || f.category === filterCat);
  });

  const cats = ["All", ...CATEGORIES];
  const catCounts = cats.reduce((acc, c) => ({ ...acc, [c]: c === "All" ? faqs.length : faqs.filter(f => f.category === c).length }), {});

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <HelpCircle className="text-brand" size={26} /> FAQs
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage frequently asked questions</p>
          </div>
          {canCreate(userRole) && (
          <button onClick={() => { setEditItem(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
            <Plus size={16} /> New FAQ
          </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search questions..."
              className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand shadow-sm" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {cats.map(c => (
              <button key={c} onClick={() => setFilterCat(c)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${filterCat === c ? "bg-brand text-white" : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"}`}>
                {c} {catCounts[c] > 0 && <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-black ${filterCat === c ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>{catCounts[c]}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <HelpCircle size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 font-bold">No FAQs found</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(f => (
              <div key={f.id}
                className={`bg-white dark:bg-[#0f1629] border rounded-2xl overflow-hidden transition-all shadow-sm ${expandedId === f.id ? "border-brand/40" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600"}`}>
                {/* Question row */}
                <div className="flex items-center gap-4 p-4 cursor-pointer" onClick={() => setExpandedId(expandedId === f.id ? null : f.id)}>
                  <div className="w-8 h-8 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                    <HelpCircle size={15} className="text-brand" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 dark:text-white leading-snug">{f.question}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-brand font-bold">{f.category}</span>
                      {!f.is_active && <span className="text-[9px] text-slate-400 dark:text-slate-500">• Inactive</span>}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {canEdit(userRole) && (
                    <button onClick={e => { e.stopPropagation(); setEditItem(f); setShowForm(true); }}
                      className="p-1.5 text-slate-400 hover:text-brand hover:bg-brand/5 rounded transition-colors cursor-pointer" title="Edit">
                      <Pencil size={14} />
                    </button>
                    )}
                    {canDelete(userRole) && (
                    <button onClick={e => { e.stopPropagation(); handleDelete(f.id); }}
                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded transition-colors cursor-pointer" title="Delete">
                      <Trash2 size={14} />
                    </button>
                    )}
                  </div>
                  {expandedId === f.id ? <ChevronDown size={16} className="text-brand" /> : <ChevronRight size={16} className="text-slate-400 dark:text-slate-550" />}
                </div>

                {/* Answer */}
                {expandedId === f.id && (
                  <div className="px-4 pb-4 border-t border-slate-100 dark:border-slate-800/60">
                    <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed mt-3">{f.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <Modal title={editItem ? "Edit FAQ" : "New FAQ"} onClose={() => { setShowForm(false); setEditItem(null); }}>
          <FaqForm initial={editItem} onSave={handleSave} onClose={() => { setShowForm(false); setEditItem(null); }} />
        </Modal>
      )}
    </div>
  );
}
