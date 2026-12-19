import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { Shield, CheckCheck, Trash2, Bell, X } from "lucide-react";

const TYPE_COLORS = {
  lead:     "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
  followup: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
  task:     "bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400",
  project:  "bg-brand/10 text-brand dark:bg-brand/20",
  ticket:   "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400",
  system:   "bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400",
};

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  const load = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data.notifications || []);
      setUnread(res.data.unread || 0);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
      setUnread(prev => Math.max(0, prev - 1));
    } catch { }
  };

  const markAllRead = async () => {
    try {
      await api.put("/notifications/mark-all-read");
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      setUnread(0);
      toast("All marked as read", "success");
    } catch { }
  };

  const deleteNotification = async (id) => {
    try {
      await api.delete(`/notifications/${id}`);
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch { }
  };

  const filtered = notifications.filter(n => {
    if (filter === "unread") return !n.is_read;
    if (filter === "read") return n.is_read;
    return true;
  });

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary,#f8fafc)] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-3">
              <Bell className="text-brand" size={26} /> Notifications
              {unread > 0 && (
                <span className="text-sm px-2.5 py-0.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 dark:border-rose-500/30 rounded-full font-black">
                  {unread} unread
                </span>
              )}
            </h1>
            <p className="text-slate-500 text-sm mt-1">All system and activity notifications</p>
          </div>
          {unread > 0 && (
            <button onClick={markAllRead}
              className="flex items-center gap-2 px-4 py-2.5 bg-brand/10 hover:bg-brand/20 text-brand rounded-xl text-sm font-bold transition-colors border border-brand/20 cursor-pointer">
              <CheckCheck size={15} /> Mark All Read
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {[
            { id: "all",    label: `All (${notifications.length})` },
            { id: "unread", label: `Unread (${unread})` },
            { id: "read",   label: `Read (${notifications.length - unread})` },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm ${
                filter === f.id
                  ? "bg-brand text-white"
                  : "bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"
              }`}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {loading ? (
            <div className="text-center py-20 text-slate-500">Loading notifications...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Bell size={40} className="text-slate-300 dark:text-slate-700 mx-auto mb-3" />
              <p className="text-slate-500 font-bold">No notifications</p>
            </div>
          ) : filtered.map(n => (
            <div key={n.id}
              onClick={() => !n.is_read && markRead(n.id)}
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${
                n.is_read
                  ? "bg-slate-50 dark:bg-[#0f1629] border-slate-200 dark:border-slate-800 opacity-70"
                  : "bg-white dark:bg-[#0f1629] border-brand/20 hover:border-brand/40 shadow-sm"
              }`}>
              {/* Type badge */}
              <div className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black mt-0.5 ${TYPE_COLORS[n.type] || TYPE_COLORS.system}`}>
                {(n.type || "S").charAt(0).toUpperCase()}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className={`text-sm font-black ${n.is_read ? "text-slate-500 dark:text-slate-400" : "text-slate-850 dark:text-white"}`}>{n.title}</p>
                  {!n.is_read && <span className="w-2 h-2 rounded-full bg-brand shrink-0" />}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{n.message}</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-600 mt-1.5">{new Date(n.created_at).toLocaleString()}</p>
              </div>

              <button onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}
                className="shrink-0 text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-1 cursor-pointer">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
