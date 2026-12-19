import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import { Headphones, MessageSquare, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import api from "../api/axios";
import { canEdit, canDelete } from "../utils/permissions";

function SupportMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "{}"));

  // Accent color and dark mode setup
  useEffect(() => {
    const savedAccentColor = localStorage.getItem('accentColor') || '#0d9488';
    document.documentElement.style.setProperty('--accent-primary', savedAccentColor);
    const r = parseInt(savedAccentColor.slice(1, 3), 16);
    const g = parseInt(savedAccentColor.slice(3, 5), 16);
    const b = parseInt(savedAccentColor.slice(5, 7), 16);
    const darkerR = Math.max(0, r - 30);
    const darkerG = Math.max(0, g - 30);
    const darkerB = Math.max(0, b - 30);
    const darkerColor = `#${darkerR.toString(16).padStart(2, '0')}${darkerG.toString(16).padStart(2, '0')}${darkerB.toString(16).padStart(2, '0')}`;
    document.documentElement.style.setProperty('--accent-primary-darker', darkerColor);
    document.documentElement.style.setProperty('--accent-primary-rgb', `${r}, ${g}, ${b}`);

    const handleStorageChange = () => {
      const newAccent = localStorage.getItem('accentColor') || '#0d9488';
      document.documentElement.style.setProperty('--accent-primary', newAccent);
      const rNew = parseInt(newAccent.slice(1, 3), 16);
      const gNew = parseInt(newAccent.slice(3, 5), 16);
      const bNew = parseInt(newAccent.slice(5, 7), 16);
      const darkerRNew = Math.max(0, rNew - 30);
      const darkerGNew = Math.max(0, gNew - 30);
      const darkerBNew = Math.max(0, bNew - 30);
      const darkerColorNew = `#${darkerRNew.toString(16).padStart(2, '0')}${darkerGNew.toString(16).padStart(2, '0')}${darkerBNew.toString(16).padStart(2, '0')}`;
      document.documentElement.style.setProperty('--accent-primary-darker', darkerColorNew);
      document.documentElement.style.setProperty('--accent-primary-rgb', `${rNew}, ${gNew}, ${bNew}`);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const fetchMessages = useCallback(() => {
    setLoading(true);
    api.get("/support-messages")
      .then((res) => {
        setMessages(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching support messages:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const updateStatus = (id, status) => {
    api.put(`/support-messages/${id}`, { status })
      .then(() => {
        fetchMessages();
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Status updated successfully!', type: 'success' } }));
      })
      .catch(err => {
        console.error("Error updating status:", err);
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Failed to update status!', type: 'error' } }));
      });
  };

  const deleteMessage = (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      api.delete(`/support-messages/${id}`)
        .then(() => {
          fetchMessages();
          window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Message deleted!', type: 'success' } }));
        })
        .catch(err => {
          console.error("Error deleting message:", err);
          window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Failed to delete!', type: 'error' } }));
        });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "resolved":
        return (
          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            <CheckCircle2 size={14} />
            Resolved
          </span>
        );
      case "in_progress":
        return (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            <AlertCircle size={14} />
            In Progress
          </span>
        );
      case "pending":
      default:
        return (
          <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            <Clock size={14} />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative overflow-hidden transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-y-auto hide-scrollbar relative z-10">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
              <Headphones className="text-slate-400 dark:text-slate-500" size={24} strokeWidth={2} />
              Support Messages
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">View and manage all support requests.</p>
          </div>
        </header>

        {/* Messages List */}
        <div className="space-y-4">
          {loading ? (
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl p-10 text-center text-slate-400 dark:text-slate-500 font-medium shadow-sm border border-slate-100 dark:border-slate-800">
              Loading support messages...
            </div>
          ) : messages.length > 0 ? (
            messages.map((msg) => (
              <div key={msg.id} className="bg-white dark:bg-slate-900/60 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 font-black">
                        {msg.user?.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-slate-800 dark:text-white">{msg.subject}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          From: {msg.user?.name || "Unknown"} • {new Date(msg.created_at).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  </div>
                  <div className="flex flex-col gap-3 items-start sm:items-end">
                    {getStatusBadge(msg.status)}
                    {(canEdit(user.role) || canDelete(user.role)) && (
                      <div className="flex gap-2">
                        {canEdit(user.role) && (
                        <select 
                          value={msg.status}
                          onChange={(e) => updateStatus(msg.id, e.target.value)}
                          className="bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none dark:text-white"
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                        </select>
                        )}
                        {canDelete(user.role) && (
                        <button 
                          onClick={() => deleteMessage(msg.id)}
                          className="bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-xl px-3 py-1.5 text-xs font-bold hover:bg-rose-200 dark:hover:bg-rose-900/50 transition-all cursor-pointer"
                        >
                          Delete
                        </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl p-10 text-center text-slate-400 dark:text-slate-500 font-medium shadow-sm border border-slate-100 dark:border-slate-800">
              No support messages found.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default SupportMessages;
