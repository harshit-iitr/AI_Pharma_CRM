import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  FileText, Plus, Search, Pencil, Trash2, X,
  Tag, Calendar, Folder, Bold, Italic, Underline, Link
} from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className={`bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full ${wide ? "max-w-3xl" : "max-w-lg"} max-h-[90vh] overflow-y-auto shadow-2xl`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function FormattingToolbar({ onInsert }) {
  const buttons = [
    { label: "B", title: "Bold", style: "font-bold", action: () => onInsert("<strong>", "</strong>") },
    { label: "I", title: "Italic", style: "italic", action: () => onInsert("<em>", "</em>") },
    { label: "U", title: "Underline", style: "underline", action: () => onInsert("<u>", "</u>") },
    null,
    { label: "H1", title: "Heading 1", action: () => onInsert("<h1>", "</h1>") },
    { label: "H2", title: "Heading 2", action: () => onInsert("<h2>", "</h2>") },
    { label: "P", title: "Paragraph", action: () => onInsert("<p>", "</p>") },
    null,
    { label: "List", title: "Bullet List", action: () => onInsert("<ul>\n  <li>", "</li>\n</ul>") },
    {
      label: "Link", title: "Insert Link", style: "text-teal-400",
      action: () => {
        const url = prompt("Enter URL:", "https://");
        if (url) onInsert(`<a href="${url}" target="_blank">`, "</a>");
      }
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-0.5 p-2 bg-slate-100 dark:bg-slate-900/80 border border-b-0 border-slate-200 dark:border-slate-700 rounded-t-xl">
      {buttons.map((b, i) => b === null ? (
        <div key={i} className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />
      ) : (
        <button key={i} type="button" onClick={b.action} title={b.title}
          className={`px-2.5 py-1 text-xs rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white transition-colors cursor-pointer ${b.style || ""}`}>
          {b.label}
        </button>
      ))}
    </div>
  );
}

function BlogForm({ initial, categories, onSave, onClose }) {
  const [form, setForm] = useState({
    title: "", category_id: "", summary: "", content: "", seo_title: "",
    seo_description: "", status: "draft", publish_date: "", ...initial,
  });
  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(initial?.banner_image || "");
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const insertFormatting = (tagOpen, tagClose = "") => {
    const textarea = document.getElementById("blog-content-area");
    if (!textarea) return;
    const start = textarea.selectionStart, end = textarea.selectionEnd;
    const text = textarea.value;
    const replacement = tagOpen + text.substring(start, end) + tagClose;
    const newContent = text.substring(0, start) + replacement + text.substring(end);
    set("content", newContent);
    setTimeout(() => { textarea.focus(); textarea.setSelectionRange(start + tagOpen.length, start + tagOpen.length + (end - start)); }, 0);
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setBannerFile(f);
    setBannerPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v !== null && v !== undefined && fd.append(k, v));
      if (bannerFile) fd.append("banner_image", bannerFile);
      await onSave(fd, initial?.id);
    } finally { setSaving(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Title *</label>
          <input required value={form.title} onChange={e => set("title", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="Blog post title..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Category</label>
          <select value={form.category_id} onChange={e => set("category_id", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
            <option value="">Uncategorized</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Status</label>
          <select value={form.status} onChange={e => set("status", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors cursor-pointer">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Summary</label>
          <input value={form.summary} onChange={e => set("summary", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="Short description for listing..." />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Content</label>
        <FormattingToolbar onInsert={insertFormatting} />
        <textarea id="blog-content-area" value={form.content} onChange={e => set("content", e.target.value)} rows={10}
          className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 border-t-0 rounded-b-xl px-4 py-3 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors resize-y font-mono leading-relaxed"
          placeholder="Write content here (HTML supported via toolbar)..." />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Banner Image</label>
          {bannerPreview && (
            <div className="mb-2 relative h-24 rounded-xl overflow-hidden border border-slate-250 dark:border-slate-700">
              <img src={bannerPreview} className="w-full h-full object-cover" alt="Preview" />
              <button type="button" onClick={() => { setBannerFile(null); setBannerPreview(""); }}
                className="absolute top-2 right-2 bg-rose-500 text-white rounded-full p-1"><X size={10} /></button>
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleFileChange}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 file:mr-3 file:bg-brand file:text-white file:border-0 file:rounded-lg file:px-3 file:py-1 file:text-xs file:font-bold cursor-pointer" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Publish Date</label>
          <input type="datetime-local" value={form.publish_date} onChange={e => set("publish_date", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">SEO Title</label>
          <input value={form.seo_title} onChange={e => set("seo_title", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="SEO Meta Title..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5 uppercase tracking-wider">SEO Description</label>
          <input value={form.seo_description} onChange={e => set("seo_description", e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors"
            placeholder="SEO meta description..." />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-750 dark:text-white rounded-xl text-sm font-bold transition-colors">Cancel</button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer">
          {saving ? "Saving..." : initial?.id ? "Update Post" : "Publish Post"}
        </button>
      </div>
    </form>
  );
}

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editBlog, setEditBlog] = useState(null);
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    Promise.all([api.get("/blogs"), api.get("/blog-categories")])
      .then(([bRes, cRes]) => { setBlogs(bRes.data || []); setCategories(cRes.data || []); })
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async (fd, id) => {
    try {
      if (id) {
        const res = await api.post(`/blogs/${id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
        setBlogs(prev => prev.map(b => b.id === id ? res.data : b));
        toast("Blog updated!", "success");
      } else {
        const res = await api.post("/blogs", fd, { headers: { "Content-Type": "multipart/form-data" } });
        setBlogs(prev => [res.data, ...prev]);
        toast("Blog created!", "success");
      }
      setShowForm(false); setEditBlog(null);
    } catch { toast("Failed!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete blog post?")) return;
    try { await api.delete(`/blogs/${id}`); setBlogs(prev => prev.filter(b => b.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/blog-categories", { name: newCatName });
      setCategories(prev => [...prev, res.data]);
      setNewCatName("");
      toast("Category added!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const handleDeleteCategory = async (id) => {
    if (!confirm("Delete category?")) return;
    try { await api.delete(`/blog-categories/${id}`); setCategories(prev => prev.filter(c => c.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const filtered = blogs.filter(b => {
    const matchSearch = !search || b.title?.toLowerCase().includes(search.toLowerCase()) || b.summary?.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "All" || String(b.category_id) === String(filterCat);
    const matchStatus = filterStatus === "All" || b.status === filterStatus;
    return matchSearch && matchCat && matchStatus;
  });

  const getImage = (b) => b.banner_image?.startsWith("http") ? b.banner_image : b.banner_image ? backendUrl + b.banner_image : null;

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#060813] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto pb-24 lg:pb-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-3">
              <FileText className="text-brand" size={26} /> Blog Posts
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage blog posts and categories</p>
          </div>
          <div className="flex items-center gap-3">
            {canCreate(userRole) && (
            <button onClick={() => setShowCatModal(true)}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer">
              <Folder size={16} /> Categories
            </button>
            )}
            {canCreate(userRole) && (
            <button onClick={() => { setEditBlog(null); setShowForm(true); }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
              <Plus size={16} /> New Article
            </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total Posts", value: blogs.length, color: "text-slate-800 dark:text-white" },
            { label: "Published", value: blogs.filter(b => b.status === "published").length, color: "text-emerald-600 dark:text-emerald-400" },
            { label: "Drafts", value: blogs.filter(b => b.status === "draft").length, color: "text-amber-600 dark:text-amber-400" },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-[#0b0f19]/60 border border-slate-200 dark:border-slate-900/60 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">{s.label}</p>
              <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search blog posts..."
              className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-450 focus:outline-none focus:border-brand transition-colors shadow-sm" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["All", "published", "draft"].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer shadow-sm ${filterStatus === s ? "bg-brand text-white" : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"}`}>
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {[{ id: "All", name: "All Categories" }, ...categories].map(c => (
              <button key={c.id} onClick={() => setFilterCat(String(c.id))}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm ${filterCat === String(c.id) ? "bg-violet-500 text-white" : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"}`}>
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <FileText size={40} className="text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 font-bold">No blog posts found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(b => (
              <div key={b.id} className="bg-white dark:bg-[#0b0f19]/60 border border-slate-200 dark:border-slate-900/60 rounded-2xl overflow-hidden hover:border-slate-350 dark:hover:border-slate-700 transition-all group flex flex-col shadow-sm">
                {/* Banner */}
                <div className="h-48 bg-slate-100 dark:bg-slate-900/80 relative overflow-hidden">
                  {getImage(b) ? (
                    <img src={getImage(b)} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <FileText size={32} className="text-slate-400 dark:text-slate-700" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Status badge */}
                  <span className={`absolute top-3 right-3 text-[10px] font-black px-2.5 py-1 rounded-full backdrop-blur-sm border ${b.status === "published" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-amber-500/20 text-amber-400 border-amber-500/30"}`}>
                    {b.status}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Tag size={10} className="text-brand" />
                    <span className="text-[10px] font-black text-brand uppercase tracking-wider">{b.category?.name || "Uncategorized"}</span>
                  </div>
                  <h3 className="font-black text-slate-800 dark:text-white text-sm leading-snug mb-2 line-clamp-2 flex-1">{b.title}</h3>
                  {b.summary && (
                    <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed line-clamp-2 mb-3">{b.summary}</p>
                  )}
                  <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3 mt-auto">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-550">
                      <Calendar size={10} />
                      {b.publish_date ? new Date(b.publish_date).toLocaleDateString() : "Draft"}
                    </div>
                    <div className="flex gap-2">
                    {canEdit(userRole) && (
                    <button onClick={() => { setEditBlog(b); setShowForm(true); }} className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg transition-colors cursor-pointer" title="Edit">
                      <Pencil size={14} />
                    </button>
                    )}
                    {canDelete(userRole) && (
                    <button onClick={() => handleDelete(b.id)} className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-lg transition-colors cursor-pointer" title="Delete">
                      <Trash2 size={14} />
                    </button>
                    )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Blog Form Modal */}
      {showForm && (
        <Modal title={editBlog ? "Edit Blog Post" : "New Blog Post"} onClose={() => { setShowForm(false); setEditBlog(null); }} wide>
          <BlogForm initial={editBlog} categories={categories} onSave={handleSave} onClose={() => { setShowForm(false); setEditBlog(null); }} />
        </Modal>
      )}

      {/* Categories Modal */}
      {showCatModal && (
        <Modal title="Blog Categories" onClose={() => setShowCatModal(false)}>
          <form onSubmit={handleAddCategory} className="flex gap-2 mb-5">
            <input required value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="New category name..."
              className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand transition-colors" />
            <button type="submit" className="px-4 py-2.5 bg-brand hover:opacity-90 text-white rounded-xl text-sm font-black transition-colors flex items-center gap-1.5 cursor-pointer">
              <Plus size={14} /> Add
            </button>
          </form>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {categories.length === 0 ? (
              <p className="text-center text-xs text-slate-500 py-6">No categories yet</p>
            ) : categories.map(c => (
              <div key={c.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
                <span className="text-sm font-bold text-slate-750 dark:text-white flex items-center gap-2"><Folder size={14} className="text-brand" /> {c.name}</span>
                {canDelete(userRole) && (
                <button onClick={() => handleDeleteCategory(c.id)} className="text-slate-450 hover:text-rose-500 transition-colors p-1 cursor-pointer"><Trash2 size={13} /></button>
                )}
              </div>
            ))}
          </div>
          <button onClick={() => setShowCatModal(false)}
            className="mt-5 w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">
            Done
          </button>
        </Modal>
      )}
    </div>
  );
}
