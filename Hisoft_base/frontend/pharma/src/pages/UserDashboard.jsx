import { appUrl } from "../utils/nav";
import { useState, useEffect } from "react";
import { 
  CheckSquare, 
  Users, 
  Clock, 
  LifeBuoy,
  ArrowRight,
  Briefcase,
  AlertCircle
} from "lucide-react";
import api from "../api/axios";

function UserDashboard() {
  const [stats, setStats] = useState({
    activeTasks: [],
    activeLeads: [],
    todayFollowups: [],
    activeTickets: [],
    counts: {
      tasks: 0,
      leads: 0,
      followups: 0,
      tickets: 0
    }
  });
  const [isLoading, setIsLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/reports/user-dashboard");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load user dashboard data", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="p-6 md:p-8 flex-1 w-full max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Hi, {user.name}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-bold mt-1">
            Here is your personal workspace overview.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button 
            onClick={() => window.location.href = appUrl('/tasks')}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-teal-500/10 active:scale-95 transition-all"
          >
            <CheckSquare size={14} strokeWidth={3} /> My Tasks
          </button>
        </div>
      </header>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <CheckSquare size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active Tasks</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.counts.tasks}</h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Users size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">My Leads</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.counts.leads}</h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <Clock size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Pending Follow-ups</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.counts.followups}</h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <LifeBuoy size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Assigned Tickets</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.counts.tickets}</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            
            {/* Active Tasks */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Your Priority Tasks</h2>
                <button onClick={() => window.location.href = appUrl('/tasks')} className="text-teal-600 dark:text-teal-400 hover:text-teal-700 font-extrabold text-xs transition-all flex items-center gap-1">
                  View All <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-1">
                {stats.activeTasks.length > 0 ? (
                  stats.activeTasks.map(task => (
                    <div key={task.id} className="p-3 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-teal-300 dark:hover:border-teal-800/60 transition-all">
                      <div>
                        <p className="text-xs font-black text-slate-800 dark:text-white">{task.title}</p>
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">Due: {new Date(task.due_date).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wide ${
                        task.priority?.toLowerCase() === 'high' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400' : 
                        task.priority?.toLowerCase() === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' : 
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'
                      }`}>
                        {task.priority || 'Normal'}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center opacity-70">
                    <CheckSquare size={32} className="text-slate-400" strokeWidth={1.5} />
                    <p className="text-xs font-bold text-slate-500">No active tasks</p>
                  </div>
                )}
              </div>
            </div>

            {/* Pending Follow-ups */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Pending Follow-ups</h2>
                <button onClick={() => window.location.href = appUrl('/followups')} className="text-teal-600 dark:text-teal-400 hover:text-teal-700 font-extrabold text-xs transition-all flex items-center gap-1">
                  View Schedule <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-1">
                {stats.todayFollowups.length > 0 ? (
                  stats.todayFollowups.map(f => (
                    <div key={f.id} className="p-3 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-teal-300 dark:hover:border-teal-800/60 transition-all">
                      <div>
                        <p className="text-xs font-black text-slate-800 dark:text-white truncate max-w-[200px]">{f.notes || "Follow-up scheduled"}</p>
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                          <Clock size={10} /> {new Date(f.followup_date).toLocaleString()}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wide bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">
                        {f.status || 'Pending'}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center opacity-70">
                    <AlertCircle size={32} className="text-slate-400" strokeWidth={1.5} />
                    <p className="text-xs font-bold text-slate-500">No pending follow-ups</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  );
}

export default UserDashboard;
