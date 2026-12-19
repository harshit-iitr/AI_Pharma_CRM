import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { Image as ImageIcon, Plus, Search, Trash2, X, Folder, Film, Eye } from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-850 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function LightboxModal({ item, onClose }) {
  const src = item.file_path?.startsWith("http") ? item.file_path : backendUrl + item.file_path;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative max-w-4xl max-h-[90vh]" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-10 right-0 text-white/70 hover:text-white"><X size={20} /></button>
        {item.type === "video" ? (
          <video src={src} controls className="max-h-[85vh] rounded-2xl" />
        ) : (
          <img src={src} alt={item.title} className="max-h-[85vh] rounded-2xl object-contain" />
        )}
        <p className="text-center text-white/70 text-sm mt-2">{item.title}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedAlbum, setSelectedAlbum] = useState("All");
  const [activeTab, setActiveTab] = useState("items");
  const [lightbox, setLightbox] = useState(null);
  const [showItemModal, setShowItemModal] = useState(false);
  const [showAlbumModal, setShowAlbumModal] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  // Item form
  const [itemTitle, setItemTitle] = useState("");
  const [itemAlbumId, setItemAlbumId] = useState("");
  const [itemType, setItemType] = useState("image");
  const [mediaFile, setMediaFile] = useState(null);
  const [itemSaving, setItemSaving] = useState(false);

  // Album form
  const [albumName, setAlbumName] = useState("");
  const [albumDesc, setAlbumDesc] = useState("");
  const [albumSaving, setAlbumSaving] = useState(false);

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  useEffect(() => {
    Promise.all([api.get("/gallery-items"), api.get("/gallery-albums")])
      .then(([iRes, aRes]) => { setItems(iRes.data || []); setAlbums(aRes.data || []); })
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleAddItem = async (e) => {
    e.preventDefault(); setItemSaving(true);
    try {
      const fd = new FormData();
      fd.append("title", itemTitle);
      fd.append("album_id", itemAlbumId);
      fd.append("type", itemType);
      if (mediaFile) fd.append("file", mediaFile);
      const res = await api.post("/gallery-items", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setItems(prev => [res.data, ...prev]);
      setShowItemModal(false); setItemTitle(""); setItemAlbumId(""); setItemType("image"); setMediaFile(null);
      toast("Item added!", "success");
    } catch { toast("Failed!", "error"); } finally { setItemSaving(false); }
  };

  const handleAddAlbum = async (e) => {
    e.preventDefault(); setAlbumSaving(true);
    try {
      const res = await api.post("/gallery-albums", { name: albumName, description: albumDesc });
      setAlbums(prev => [...prev, res.data]);
      setShowAlbumModal(false); setAlbumName(""); setAlbumDesc("");
      toast("Album created!", "success");
    } catch { toast("Failed!", "error"); } finally { setAlbumSaving(false); }
  };

  const handleDeleteItem = async (id) => {
    if (!confirm("Delete item?")) return;
    try { await api.delete(`/gallery-items/${id}`); setItems(prev => prev.filter(i => i.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const handleDeleteAlbum = async (id) => {
    if (!confirm("Delete album and all its items?")) return;
    try { await api.delete(`/gallery-albums/${id}`); setAlbums(prev => prev.filter(a => a.id !== id)); toast("Deleted!", "success"); }
    catch { toast("Failed!", "error"); }
  };

  const filteredItems = items.filter(i => {
    const matchSearch = !search || i.title?.toLowerCase().includes(search.toLowerCase());
    const matchAlbum = selectedAlbum === "All" || String(i.album_id) === String(selectedAlbum);
    return matchSearch && matchAlbum;
  });

  const getAlbumName = (id) => albums.find(a => a.id === id)?.name || "Uncategorized";
  const getThumbnail = (item) => {
    const src = item.file_path?.startsWith("http") ? item.file_path : backendUrl + item.file_path;
    return src;
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <ImageIcon className="text-brand" size={26} /> Gallery
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage photos, videos and albums</p>
          </div>
          <div className="flex gap-2">
            {canCreate(userRole) && (
            <button onClick={() => setShowAlbumModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold transition-colors cursor-pointer border border-slate-200 dark:border-transparent">
              <Folder size={15} /> New Album
            </button>
            )}
            {canCreate(userRole) && (
            <button onClick={() => setShowItemModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black shadow-lg hover:opacity-90 cursor-pointer">
              <Plus size={16} /> Add Media
            </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 w-fit shadow-sm">
          {[{ id: "items", label: "Media", icon: ImageIcon }, { id: "albums", label: "Albums", icon: Folder }].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === t.id ? "bg-brand text-white" : "text-slate-650 dark:text-slate-450 hover:text-slate-800 dark:hover:text-white"}`}>
              <t.icon size={13} /> {t.label}
            </button>
          ))}
        </div>

        {activeTab === "items" && (
          <>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search media..."
                  className="w-full bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-850 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand shadow-sm" />
              </div>
              <div className="flex gap-2 flex-wrap">
                {["All", ...albums.map(a => ({ id: a.id, label: a.name }))].map(a => {
                  const id = typeof a === "string" ? "All" : String(a.id);
                  const label = typeof a === "string" ? "All" : a.label;
                  return (
                    <button key={id} onClick={() => setSelectedAlbum(id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm ${selectedAlbum === id ? "bg-brand text-white" : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"}`}>
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: "Total Items", value: items.length, color: "text-slate-800 dark:text-white" },
                { label: "Images", value: items.filter(i => i.type === "image").length, color: "text-brand" },
                { label: "Videos", value: items.filter(i => i.type === "video").length, color: "text-violet-500 dark:text-violet-400" },
              ].map(s => (
                <div key={s.label} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-center shadow-sm">
                  <p className="text-[9px] text-slate-500 dark:text-slate-455 uppercase tracking-wider mb-1">{s.label}</p>
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>

            {loading ? (
              <div className="text-center py-20 text-slate-500">Loading...</div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-20">
                <ImageIcon size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-slate-500 font-bold">No media found</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {filteredItems.map(item => (
                  <div key={item.id} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden group hover:border-brand/50 transition-all shadow-sm">
                    {/* Thumbnail */}
                    <div className="relative h-36 bg-slate-100 dark:bg-slate-900/80 cursor-pointer" onClick={() => setLightbox(item)}>
                      {item.type === "video" ? (
                        <div className="flex items-center justify-center h-full">
                          <Film size={28} className="text-violet-500 dark:text-violet-400" />
                        </div>
                      ) : item.file_path ? (
                        <img src={getThumbnail(item)} alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <ImageIcon size={28} className="text-slate-350 dark:text-slate-750" />
                        </div>
                      )}
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Eye size={18} className="text-white" />
                      </div>
                      {/* Type badge */}
                      <span className="absolute top-2 left-2 text-[9px] font-black px-1.5 py-0.5 rounded-full backdrop-blur-sm border border-white/10 bg-black/50 text-white uppercase">
                        {item.type}
                      </span>
                      {canDelete(userRole) && (
                        <button onClick={(e) => { e.stopPropagation(); handleDeleteItem(item.id); }}
                          className="absolute top-2 right-2 p-1.5 bg-white/10 hover:bg-rose-500 text-white backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-all cursor-pointer" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                    {/* Info */}
                    <div className="p-2.5">
                      <p className="text-xs font-bold text-slate-800 dark:text-white truncate">{item.title || "Untitled"}</p>
                      <p className="text-[10px] text-slate-500 truncate">{getAlbumName(item.album_id)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "albums" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {albums.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <Folder size={40} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-slate-500 font-bold">No albums yet</p>
              </div>
            ) : albums.map(a => {
              const albumItems = items.filter(i => i.album_id === a.id);
              const firstImage = albumItems.find(i => i.type === "image" && i.file_path);
              return (
                <div key={a.id} className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-slate-300 dark:hover:border-slate-600 transition-all group shadow-sm">
                  <div className="relative h-40 bg-slate-100 dark:bg-slate-900/80 overflow-hidden">
                    {firstImage ? (
                      <img src={getThumbnail(firstImage)} alt={a.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Folder size={32} className="text-slate-350 dark:text-slate-700" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-black text-sm">{a.name}</p>
                      <p className="text-slate-300 text-[10px]">{albumItems.length} items</p>
                    </div>
                  </div>
                  <div className="p-3">
                    {a.description && <p className="text-xs text-slate-500 mb-3">{a.description}</p>}
                    <button onClick={() => handleDeleteAlbum(a.id)}
                       className="w-full py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                      <Trash2 size={12} /> Delete Album
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Lightbox */}
      {lightbox && <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />}

      {/* Add Media Modal */}
      {showItemModal && (
        <Modal title="Add Media" onClose={() => setShowItemModal(false)}>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 mb-1.5 uppercase tracking-wider">Title</label>
              <input value={itemTitle} onChange={e => setItemTitle(e.target.value)}
                className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand"
                placeholder="Media title..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Album</label>
                <select value={itemAlbumId} onChange={e => setItemAlbumId(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand cursor-pointer">
                  <option value="">No Album</option>
                  {albums.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Type</label>
                <select value={itemType} onChange={e => setItemType(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand cursor-pointer">
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">File</label>
              <input type="file" accept={itemType === "image" ? "image/*" : "video/*"} onChange={e => setMediaFile(e.target.files[0])}
                className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 focus:outline-none file:mr-3 file:bg-brand file:text-white file:border-0 file:rounded-lg file:px-3 file:py-1 file:text-xs file:font-bold cursor-pointer" />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowItemModal(false)} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold cursor-pointer">Cancel</button>
              <button type="submit" disabled={itemSaving}
                className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
                {itemSaving ? "Uploading..." : "Upload Media"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Add Album Modal */}
      {showAlbumModal && (
        <Modal title="New Album" onClose={() => setShowAlbumModal(false)}>
          <form onSubmit={handleAddAlbum} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Album Name *</label>
              <input required value={albumName} onChange={e => setAlbumName(e.target.value)}
                className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand"
                placeholder="Album name..." />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-455 mb-1.5 uppercase tracking-wider">Description</label>
              <textarea value={albumDesc} onChange={e => setAlbumDesc(e.target.value)} rows={3}
                className="w-full bg-white dark:bg-slate-900/60 border border-slate-250 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-850 dark:text-white focus:outline-none focus:border-brand resize-none"
                placeholder="Optional description..." />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowAlbumModal(false)} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-650 dark:text-white rounded-xl text-sm font-bold cursor-pointer">Cancel</button>
              <button type="submit" disabled={albumSaving}
                className="flex-1 py-2.5 bg-gradient-brand text-white rounded-xl text-sm font-black hover:opacity-90 disabled:opacity-50 cursor-pointer">
                {albumSaving ? "Creating..." : "Create Album"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
