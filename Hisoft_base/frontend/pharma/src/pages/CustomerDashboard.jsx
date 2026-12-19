import { appUrl } from "../utils/nav";
import { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  TicketCheck, 
  Clock, 
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FolderOpen
} from "lucide-react";
import api from "../api/axios";

function CustomerDashboard() {
  const [stats, setStats] = useState({
    activeProjects: 0,
    openTickets: 0,
    recentProjects: [],
    recentTickets: [],
    unreadMessages: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/reports/customer-dashboard");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load customer dashboard data", err);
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
            Welcome back, {user.name}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-bold mt-1">
            Here is an overview of your active services and tickets.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button 
            onClick={() => window.location.href = appUrl('/support-messages')}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm border border-slate-200 dark:border-slate-700"
          >
            <MessageCircle size={14} /> Send Message
          </button>
          <button 
            onClick={() => window.location.href = appUrl('/my-orders')}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-teal-500/10 active:scale-95 transition-all"
          >
            <ShoppingBag size={14} strokeWidth={3} /> View My Services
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
                <ShoppingBag size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active Services</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.activeProjects}</h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <TicketCheck size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Open Tickets</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.openTickets}</h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <ShieldCheck size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Account Status</p>
                <h3 className="text-sm font-black text-slate-800 dark:text-white tracking-tight mt-1.5 flex items-center gap-1">
                  Verified <CheckCircle2 size={14} className="text-teal-500" />
                </h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <MessageCircle size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Unread Messages</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">{stats.unreadMessages}</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Recent Services/Projects */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Your Recent Services</h2>
                <button onClick={() => window.location.href = appUrl('/my-orders')} className="text-teal-600 dark:text-teal-400 hover:text-teal-700 font-extrabold text-xs transition-all flex items-center gap-1">
                  View All <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-1">
                {stats.recentProjects.length > 0 ? (
                  stats.recentProjects.map(project => (
                    <div key={project.id} className="p-3 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-teal-300 dark:hover:border-teal-800/60 transition-all">
                      <div>
                        <p className="text-xs font-black text-slate-800 dark:text-white">{project.service_name || project.description}</p>
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">Date: {new Date(project.created_at).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wide ${
                        project.status?.toLowerCase() === 'completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' : 
                        project.status?.toLowerCase() === 'pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' : 
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'
                      }`}>
                        {project.status || 'Active'}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center opacity-70">
                    <FolderOpen size={32} className="text-slate-400" strokeWidth={1.5} />
                    <p className="text-xs font-bold text-slate-500">No active services found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Tickets */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Recent Support Tickets</h2>
                {/* We can route this to /support-messages since we don't have a /tickets page for customers yet */}
                <button onClick={() => window.location.href = appUrl('/support-messages')} className="text-teal-600 dark:text-teal-400 hover:text-teal-700 font-extrabold text-xs transition-all flex items-center gap-1">
                  View Support <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-1">
                {stats.recentTickets.length > 0 ? (
                  stats.recentTickets.map(ticket => (
                    <div key={ticket.id} className="p-3 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-teal-300 dark:hover:border-teal-800/60 transition-all">
                      <div>
                        <p className="text-xs font-black text-slate-800 dark:text-white truncate max-w-[200px]">{ticket.subject}</p>
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                          <Clock size={10} /> {new Date(ticket.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wide ${
                        ticket.status?.toLowerCase() === 'closed' || ticket.status?.toLowerCase() === 'resolved' ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400' : 
                        ticket.status?.toLowerCase() === 'open' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400' : 
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'
                      }`}>
                        {ticket.status || 'Open'}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 space-y-3 text-center opacity-70">
                    <TicketCheck size={32} className="text-slate-400" strokeWidth={1.5} />
                    <p className="text-xs font-bold text-slate-500">No support tickets found</p>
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

export default CustomerDashboard;
