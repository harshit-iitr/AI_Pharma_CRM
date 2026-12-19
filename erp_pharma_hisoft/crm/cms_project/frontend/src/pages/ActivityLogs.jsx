import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { Activity, Shield, Search, Filter } from "lucide-react";

const ACTION_COLORS = {
  created: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  updated: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  deleted: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  login: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
  logout: "bg-slate-500/10 text-slate-650 dark:text-slate-400 border-slate-500/20",
};

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loginLogs, setLoginLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("activity");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    const loadActivities = api.get("/activity-logs")
      .then(res => setLogs(res.data))
      .catch(err => console.error("Activity logs load failed:", err));

    const loadLogins = api.get("/login-logs")
      .then(res => setLoginLogs(res.data))
      .catch(err => console.error("Login logs load failed:", err));

    Promise.all([loadActivities, loadLogins])
      .finally(() => setLoading(false));
  }, []);

  const filteredLogs = logs.filter(l =>
    !search || l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.model_type?.toLowerCase().includes(search.toLowerCase()) ||
    l.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredLoginLogs = loginLogs.filter(l =>
    !search || l.name?.toLowerCase().includes(search.toLowerCase()) ||
    l.ip_address?.includes(search)
  );

  return (
    <div className="flex bg-[var(--bg-primary,#f8fafc)] dark:bg-[var(--bg-primary,#060d1f)] min-h-screen relative overflow-hidden transition-colors duration-300 font-sans text-slate-700 dark:text-slate-300">
      <Sidebar />
      
      <main className="flex-1 p-3.5 lg:p-4.5 overflow-y-auto max-w-[1400px] mx-auto w-full space-y-4">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h1 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2.5">
              <Activity className="text-teal-600 dark:text-teal-500" size={18} /> Activity Logs
            </h1>
            <p className="text-slate-500 dark:text-slate-450 text-[10px] mt-0.5 font-medium font-medium">Audit trail of all user actions and system changes</p>
          </div>
        </div>

        {/* Tabs + Search row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1.5 bg-white dark:bg-[#0c1325]/90 border border-slate-200 dark:border-slate-800/80 rounded-xl p-1 shadow-sm">
            {[{ id: "activity", label: "System Actions", icon: Activity }, { id: "logins", label: "Login Sessions", icon: Shield }].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10.5px] font-bold transition-all ${activeTab === t.id ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"}`}>
                <t.icon size={12} /> {t.label}
              </button>
            ))}
          </div>
          
          <div className="relative w-full sm:w-56">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-450" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search logs..."
              className="w-full bg-white dark:bg-[#0c1325] border border-slate-200 dark:border-slate-800 rounded-xl pl-8 pr-3.5 py-1.5 text-[10.5px] text-slate-850 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-teal-500 shadow-sm" />
          </div>
        </div>

        {/* Activity Logs */}
        {activeTab === "activity" && (
          <div className="bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-[#0d1627]/40 text-[9px] text-slate-500 dark:text-slate-450 uppercase tracking-wider font-extrabold border-b border-slate-200 dark:border-slate-800/85">
                    <th className="px-4 py-2">User</th>
                    <th className="px-4 py-2">Action</th>
                    <th className="px-4 py-2">Module</th>
                    <th className="px-4 py-2">Description</th>
                    <th className="px-4 py-2">IP</th>
                    <th className="px-4 py-2">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                  {loading ? (
                    <tr><td colSpan={6} className="text-center py-8 text-slate-400 dark:text-slate-500 text-[10px]">Loading audit records...</td></tr>
                  ) : filteredLogs.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-8 text-slate-400 dark:text-slate-500 text-[10px]">No logs found in selected search range</td></tr>
                  ) : filteredLogs.map((l, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-4 py-2 text-slate-800 dark:text-white font-bold">{l.user?.name || "System"}</td>
                      <td className="px-4 py-2">
                        <span className={`text-[8.5px] font-black px-2 py-0.5 rounded border uppercase leading-none ${ACTION_COLORS[l.action?.toLowerCase()] || ACTION_COLORS.updated}`}>{l.action}</span>
                      </td>
                      <td className="px-4 py-2 text-[10px] text-slate-600 dark:text-slate-400">{l.model_type || "—"}</td>
                      <td className="px-4 py-2 text-[10px] text-slate-600 dark:text-slate-400 max-w-[200px] truncate" title={l.description}>{l.description || "—"}</td>
                      <td className="px-4 py-2 text-[10px] text-slate-500 font-mono">{l.ip_address || "—"}</td>
                      <td className="px-4 py-2 text-[10px] text-slate-500">{l.created_at ? new Date(l.created_at).toLocaleString() : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Login Logs */}
        {activeTab === "logins" && (
          <div className="bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-[#0d1627]/40 text-[9px] text-slate-500 dark:text-slate-450 uppercase tracking-wider font-extrabold border-b border-slate-200 dark:border-slate-800/85">
                    <th className="px-4 py-2">User</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2">IP Address</th>
                    <th className="px-4 py-2">Device/Browser</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                  {loading ? (
                    <tr><td colSpan={6} className="text-center py-8 text-slate-400 dark:text-slate-500 text-[10px]">Loading login logs...</td></tr>
                  ) : filteredLoginLogs.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-8 text-slate-400 dark:text-slate-500 text-[10px]">No login records found</td></tr>
                  ) : filteredLoginLogs.map((l, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-4 py-2 text-slate-800 dark:text-white font-bold">{l.name || "—"}</td>
                      <td className="px-4 py-2 text-[10px] text-slate-600 dark:text-slate-400">{l.user_email || l.email}</td>
                      <td className="px-4 py-2 text-[10px] font-mono text-slate-600 dark:text-slate-400">{l.ip_address || "—"}</td>
                      <td className="px-4 py-2 text-[10px] text-slate-500 max-w-[160px] truncate" title={l.browser || l.device}>{l.browser || l.device || "—"}</td>
                      <td className="px-4 py-2">
                        <span className={`text-[8.5px] font-black px-2 py-0.5 rounded border uppercase leading-none ${l.status === "success" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"}`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-[10px] text-slate-500">{l.logged_at ? new Date(l.logged_at).toLocaleString() : new Date(l.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
