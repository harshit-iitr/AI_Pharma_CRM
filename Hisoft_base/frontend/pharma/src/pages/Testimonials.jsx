import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { Star, Plus, Search, Pencil, Trash2, X, User, MessageSquare } from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <button key={i} type="button"
          onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(0)}
          onClick={() => onChange && onChange(i)}
          className="transition-transform hover:scale-110 cursor-pointer">
          <Star size={20}
            fill={(hovered || value) >= i ? "#f59e0b" : "none"}
            className={(hovered || value) >= i ? "text-amber-500" : "text-slate-400 dark:text-slate-700"} />
        </button>
      ))}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-205 dark:border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function TestimonialForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({
    client_name: "", designation: "", review: "", rating: 5, is_active: true, image_path: "", ...initial,
  });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      fd.append("client_name", form.client_name);
      fd.append("designation", form.designation);
      fd.append("review", form.review);
      fd.append("rating", String(form.rating));
      fd.append("is_active", form.is_active ? "1" : "0");
      if (file) fd.append("image", file);
      else if (form.image_path) fd.append("image_path", form.image_path);
      await onSave(fd, initial?.id);
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Client Name *</label>
          <input required value={form.client_name} onChange={e => set("client_name", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-205 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Designation</label>
          <input value={form.designation} onChange={e => set("designation", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-205 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="CEO, Manager..." />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-2 uppercase tracking-wider">Rating</label>
        <StarRating value={form.rating} onChange={v => set("rating", v)} />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Review *</label>
        <textarea required value={form.review} onChange={e => set("review", e.target.value)} rows={4}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-205 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors resize-none"
          placeholder="Client's experience..." />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-xs font-bold text-slate-505 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Photo</label>
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])}
            className="text-xs text-slate-500 file:mr-3 file:bg-brand file:text-white file:border-0 file:rounded-lg file:px-3 file:py-1 file:text-xs file:font-bold cursor-pointer" />
        </div>
        <label className="flex items-center gap-3 cursor-pointer mt-4">
          <div onClick={() => set("is_active", !form.is_active)}
            className={`relative w-11 h-6 rounded-full transition-colors ${form.is_active ? "bg-brand" : "bg-slate-350 dark:bg-slate-700"}`}>
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${form.is_active ? "translate-x-5" : ""}`} />
          </div>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider">Active</span>
        </label>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-655 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">Cancel</button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    api.get("/testimonials").then(r => setTestimonials(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async (fd, id) => {
    try {
      if (id) {
        const res = await api.post(`/testimonials/${id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
        setTestimonials(prev => prev.map(t => t.id === id ? res.data : t));
        toast("Updated!", "success");
      } else {
        const res = await api.post("/testimonials", fd, { headers: { "Content-Type": "multipart/form-data" } });
        setTestimonials(prev => [res.data, ...prev]);
        toast("Created!", "success");
      }
      setShowForm(false); setEditItem(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete?")) return;
    try { await api.delete(`/testimonials/${id}`); setTestimonials(prev => prev.filter(t => t.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const filtered = testimonials.filter(t =>
    !search || t.client_name?.toLowerCase().includes(search.toLowerCase()) || t.review?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <MessageSquare className="text-brand" size={26} /> Testimonials
            </h1>
            <p className="text-slate-550 dark:text-slate-400 text-sm mt-1">Manage client reviews and testimonials</p>
          </div>
          {canCreate(userRole) && (
          <button onClick={() => { setEditItem(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 transition-opacity cursor-pointer">
            <Plus size={16} /> New Testimonial
          </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total", value: testimonials.length, color: "text-slate-800 dark:text-white" },
            { label: "Active", value: testimonials.filter(t => t.is_active).length, color: "text-emerald-600 dark:text-emerald-400" },
            { label: "Avg Rating", value: testimonials.length ? (testimonials.reduce((s, t) => s + (t.rating || 0), 0) / testimonials.length).toFixed(1) : "—", color: "text-amber-500 dark:text-amber-400" },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-[9px] text-slate-500 dark:text-slate-455 uppercase tracking-wider mb-1">{s.label}</p>
              <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search testimonials..."
            className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-450 focus:outline-none focus:border-brand max-w-sm shadow-sm" />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <MessageSquare size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 font-bold">No testimonials found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(t => (
              <div key={t.id} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-slate-300 dark:hover:border-slate-600 transition-all flex flex-col shadow-sm">
                {/* Status */}
                <div className="flex items-center justify-between mb-3">
                  <StarRating value={t.rating} />
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${t.is_active ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30" : "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-750/50 dark:text-slate-500 dark:border-slate-700"}`}>
                    {t.is_active ? "Active" : "Inactive"}
                  </span>
                </div>

                {/* Review */}
                <p className="text-xs text-slate-650 dark:text-slate-400 italic leading-relaxed flex-1 mb-4 line-clamp-4">
                  "{t.review}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-800 pt-3">
                  <div className="w-10 h-10 rounded-full bg-brand/10 border border-brand/20 overflow-hidden shrink-0 flex items-center justify-center">
                    {t.image_path ? (
                      <img src={t.image_path.startsWith("http") ? t.image_path : backendUrl + t.image_path}
                        alt={t.client_name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={16} className="text-brand" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-slate-800 dark:text-white truncate">{t.client_name}</p>
                    {t.designation && <p className="text-[10px] text-slate-500 truncate">{t.designation}</p>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {canEdit(userRole) && (
                    <button onClick={() => { setEditItem(t); setShowForm(true); }} className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg transition-colors cursor-pointer"><Pencil size={12} /></button>
                    )}
                    {canDelete(userRole) && (
                    <button onClick={() => handleDelete(t.id)} className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 rounded-lg transition-colors cursor-pointer"><Trash2 size={12} /></button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <Modal title={editItem ? "Edit Testimonial" : "New Testimonial"} onClose={() => { setShowForm(false); setEditItem(null); }}>
          <TestimonialForm initial={editItem} onSave={handleSave} onClose={() => { setShowForm(false); setEditItem(null); }} />
        </Modal>
      )}
    </div>
  );
}
