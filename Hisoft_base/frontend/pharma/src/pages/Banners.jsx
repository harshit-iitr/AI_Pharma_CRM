import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  Image as ImageIcon, Plus, Search, Pencil, Trash2, X,
  CheckCircle, XCircle, ExternalLink
} from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const TYPE_OPTS = ["home", "promo", "event", "product", "other"];

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function BannerForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({
    title: "", subtitle: "", button_text: "", button_url: "",
    type: "home", is_active: true, image_path: "", ...initial,
  });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v === true ? "1" : v === false ? "0" : v));
      if (file) fd.append("image", file);
      await onSave(fd, initial?.id);
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Title *</label>
        <input required value={form.title} onChange={e => set("title", e.target.value)}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
          placeholder="Banner title..." />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Subtitle</label>
        <input value={form.subtitle} onChange={e => set("subtitle", e.target.value)}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
          placeholder="Optional subtitle..." />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Button Text</label>
          <input value={form.button_text} onChange={e => set("button_text", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="Get Started" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Button URL</label>
          <input value={form.button_url} onChange={e => set("button_url", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="https://..." />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Type</label>
          <select value={form.type} onChange={e => set("type", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
            {TYPE_OPTS.map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
          </select>
        </div>
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-3 cursor-pointer">
            <div onClick={() => set("is_active", !form.is_active)}
              className={`relative w-11 h-6 rounded-full transition-colors ${form.is_active ? "bg-brand" : "bg-slate-350 dark:bg-slate-700"}`}>
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${form.is_active ? "translate-x-5" : ""}`} />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider">Active</span>
          </label>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Image</label>
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 focus:outline-none file:mr-3 file:bg-brand file:text-white file:border-0 file:rounded-lg file:px-3 file:py-1 file:text-xs file:font-bold cursor-pointer" />
        {form.image_path && !file && (
          <p className="text-xs text-slate-550 dark:text-slate-500 mt-1.5">Current: {form.image_path.split("/").pop()}</p>
        )}
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update Banner" : "Create Banner"}
        </button>
      </div>
    </form>
  );
}

export default function Banners() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editBanner, setEditBanner] = useState(null);
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    api.get("/banners").then(r => setBanners(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async (fd, id) => {
    try {
      if (id) {
        const res = await api.post(`/banners/${id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
        setBanners(prev => prev.map(b => b.id === id ? res.data : b));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/banners", fd, { headers: { "Content-Type": "multipart/form-data" } });
        setBanners(prev => [res.data, ...prev]);
        toast("Created!", "success");
      }
      setShowForm(false); setEditBanner(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this banner?")) return;
    try {
      await api.delete(`/banners/${id}`);
      setBanners(prev => prev.filter(b => b.id !== id));
      toast("Deleted!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const toggleActive = async (banner) => {
    try {
      const fd = new FormData();
      fd.append("is_active", banner.is_active ? "0" : "1");
      fd.append("title", banner.title);
      const res = await api.post(`/banners/${banner.id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
      setBanners(prev => prev.map(b => b.id === banner.id ? res.data : b));
    } catch { }
  };

  const filtered = banners.filter(b => {
    const matchSearch = !search || b.title?.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "All" || b.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <ImageIcon className="text-brand" size={26} /> Banners
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage website banners and hero sections</p>
          </div>
          {canCreate(userRole) && (
          <button onClick={() => { setEditBanner(null); setShowForm(true); }}
            className="bg-brand hover:opacity-90 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-brand/25 active:scale-95 transition-all cursor-pointer">
            <Plus size={16} /> New Banner
          </button>
        )}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search banners..."
              className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand transition-colors shadow-sm" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["All", ...TYPE_OPTS].map(t => (
              <button key={t} onClick={() => setFilterType(t)}
                className={`px-3 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer shadow-sm ${filterType === t ? "bg-brand text-white" : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total", value: banners.length, color: "text-slate-800 dark:text-white" },
            { label: "Active", value: banners.filter(b => b.is_active).length, color: "text-emerald-500 dark:text-emerald-400" },
            { label: "Inactive", value: banners.filter(b => !b.is_active).length, color: "text-rose-500 dark:text-rose-400" },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-[9px] text-slate-500 dark:text-slate-455 uppercase tracking-wider mb-1">{s.label}</p>
              <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <ImageIcon size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 font-bold">No banners found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(b => (
              <div key={b.id} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-slate-300 dark:hover:border-slate-655 transition-all group shadow-sm">
                {/* Image Preview */}
                <div className="relative h-44 bg-slate-100 dark:bg-slate-900/80 overflow-hidden">
                  {b.image_path ? (
                    <img src={b.image_path.startsWith("http") ? b.image_path : backendUrl + b.image_path}
                      alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <ImageIcon size={32} className="text-slate-350 dark:text-slate-700" />
                    </div>
                  )}
                  {/* Active toggle overlay */}
                  {canEdit(userRole) ? (
                  <button onClick={() => toggleActive(b)}
                    className={`absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${b.is_active ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 hover:bg-emerald-100 dark:hover:bg-emerald-500/20" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"}`}>
                    {b.is_active ? <CheckCircle size={14} /> : <XCircle size={14} />}
                    {b.is_active ? "Active" : "Inactive"}
                  </button>
                ) : (
                  <span className={`absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${b.is_active ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-450" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>
                    {b.is_active ? <CheckCircle size={14} /> : <XCircle size={14} />}
                    {b.is_active ? "Active" : "Inactive"}
                  </span>
                )}
                  {/* Type badge */}
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/50 backdrop-blur-sm text-white text-[9px] font-black uppercase tracking-widest rounded-full capitalize border border-white/10">
                    {b.type}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-black text-slate-800 dark:text-white text-sm truncate">{b.title}</h3>
                  {b.subtitle && <p className="text-xs text-slate-500 mt-0.5 truncate">{b.subtitle}</p>}

                  {b.button_text && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="text-[10px] text-brand font-black">{b.button_text}</span>
                    </div>
                  )}

                  <div className="flex gap-2 mt-3">
                    {canEdit(userRole) && (
                    <button onClick={() => { setEditBanner(b); setShowForm(true); }}
                      className="p-2 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-lg transition-colors cursor-pointer" title="Edit">
                      <Pencil size={18} />
                    </button>
                  )}
                  {canDelete(userRole) && (
                    <button onClick={() => handleDelete(b.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer" title="Delete">
                      <Trash2 size={18} />
                    </button>
                  )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <Modal title={editBanner ? "Edit Banner" : "New Banner"} onClose={() => { setShowForm(false); setEditBanner(null); }}>
          <BannerForm initial={editBanner} onSave={handleSave} onClose={() => { setShowForm(false); setEditBanner(null); }} />
        </Modal>
      )}
    </div>
  );
}
