import { appUrl } from "../utils/nav";
import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import CustomerDashboard from "./CustomerDashboard";
import UserDashboard from "./UserDashboard";
import PharmaDashboard from "./PharmaDashboard";
import { 
  Zap, 
  Users, 
  TrendingUp, 
  DollarSign,
  Calendar,
  ArrowRight,
  Briefcase,
  CreditCard,
  Bell,
  Menu as MenuIcon,
  FolderOpen,
  Plus,
  CheckCircle2,
  PhoneCall,
  ShieldAlert,
  FileText,
  AlertTriangle,
  Clock,
  LifeBuoy,
  UserPlus,
  Sparkles
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import api from "../api/axios";

const PIE_COLORS = ['#3b82f6', '#0d9488', '#eab308', '#8b5cf6', '#10b981'];

// Suppress known recharts warning in StrictMode
const originalWarn = console.warn;
console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('The width(-1) and height(-1)')) return;
  originalWarn(...args);
};

// Sparkline helper component
function Sparkline({ data, color }) {
  return (
    <div className="h-[35px] w-full mt-3 opacity-90">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`sparkGrad-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.15}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="val" 
            stroke={color} 
            strokeWidth={1.8} 
            fillOpacity={1} 
            fill={`url(#sparkGrad-${color})`} 
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const DEMO_REVENUE = [
  { name: 'May 12', revenue: 200 },
  { name: 'May 19', revenue: 800 },
  { name: 'May 26', revenue: 1800 },
  { name: 'Jun 02', revenue: 3540 },
  { name: 'Jun 09', revenue: 1200 }
];

function HomePage() {
  const [statsData, setStatsData] = useState({
    customers: 0,
    totalCapacity: 0,
    orders: 0,
    revenue: 0,
    prevRevenue: 0,
    recentProjects: [],
    monthlyRevenue: DEMO_REVENUE,
    weeklyRevenue: DEMO_REVENUE,
    pipelineData: [],
    rawPipelineCounts: { "New Lead": 0, Contacted: 0, "Proposal Sent": 0, Negotiation: 0, "Closed Won": 0 },
    expiringWarranties: [],
    expiringAmcs: [],
    todayFollowups: [],
    urgentTickets: [],
    quotationsSummary: { total_count: 0, draft: 0, sent: 0, accepted: 0, total_value: 0 }
  });

  const [chartView, setChartView] = useState('monthly');
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [showNotifDrawer, setShowNotifDrawer] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [topbarUser, setTopbarUser] = useState(() => JSON.parse(localStorage.getItem("user") || "{}"));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const handleStorageChange = () => {
      setTopbarUser(JSON.parse(localStorage.getItem("user") || "{}"));
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        const [dashRes, customersRes, ordersRes, projectsRes, leadsRes] = await Promise.all([
          api.get("/reports/dashboard").catch(() => ({ data: null })),
          api.get("/customers").catch(() => ({ data: [] })),
          api.get("/orders").catch(() => ({ data: [] })),
          api.get("/projects").catch(() => ({ data: [] })),
          api.get("/leads").catch(() => ({ data: [] })),
        ]);

        const dash = dashRes.data || {};
        const customersData = Array.isArray(customersRes.data) ? customersRes.data : [];
        const ordersData = Array.isArray(ordersRes.data) ? ordersRes.data : [];
        const projectsData = Array.isArray(projectsRes.data) ? projectsRes.data : [];
        const leadsData = Array.isArray(leadsRes.data) ? leadsRes.data : [];

        // 1. Total Capacity from Customers
        const totalCap = customersData.reduce((sum, c) => {
          const cap = parseFloat(c.capacity?.replace(/[^0-9.]/g, '') || 0);
          return sum + cap;
        }, 0);

        // 2. Pipeline distribution from real Leads or Dashboard Summary
        const pipelineCounts = dash.pipeline_distribution || {
          "New Lead": 0, Contacted: 0, "Proposal Sent": 0, Negotiation: 0, "Closed Won": 0
        };

        if (!dash.pipeline_distribution && leadsData.length > 0) {
          leadsData.forEach(l => {
            const st = (l.status || "").toLowerCase();
            if (st === 'new') pipelineCounts["New Lead"]++;
            else if (st === 'contacted') pipelineCounts["Contacted"]++;
            else if (st === 'interested' || st === 'qualified') pipelineCounts["Proposal Sent"]++;
            else if (st === 'won' || st === 'converted') pipelineCounts["Closed Won"]++;
            else pipelineCounts["New Lead"]++;
          });
        }

        const pipelineData = Object.keys(pipelineCounts)
          .map(key => ({ name: key, value: pipelineCounts[key] }));

        // 3. Orders / Revenue Calculations
        const totalRevenue = ordersData.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0);
        const now = new Date();
        const thirtyDaysAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now - 60 * 24 * 60 * 60 * 1000);
        const prevRevenue = ordersData
          .filter(o => { const d = new Date(o.order_date || o.created_at); return d >= sixtyDaysAgo && d < thirtyDaysAgo; })
          .reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0);

        // Weekly / Monthly trends
        const weeklyObj = {};
        const monthlyObj = {};
        ordersData.forEach(order => {
          const d = new Date(order.order_date || order.created_at);
          if (isNaN(d.getTime())) return;
          const amt = parseFloat(order.total_amount || 0);
          const ws = new Date(d); ws.setDate(d.getDate() - d.getDay());
          const wLabel = ws.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
          weeklyObj[wLabel] = (weeklyObj[wLabel] || 0) + amt;
          const mLabel = d.toLocaleString('default', { month: 'short', year: '2-digit' });
          monthlyObj[mLabel] = (monthlyObj[mLabel] || 0) + amt;
        });

        const sortedWeekly = Object.entries(weeklyObj).sort((a,b) => new Date(a[0]) - new Date(b[0]));
        const sortedMonthly = Object.entries(monthlyObj).sort((a,b) => new Date(a[0]) - new Date(b[0]));

        const weeklyRevenue = sortedWeekly.length > 0 ? sortedWeekly.map(([name, revenue]) => ({ name, revenue })) : DEMO_REVENUE;
        const monthlyRevenue = sortedMonthly.length > 0 ? sortedMonthly.map(([name, revenue]) => ({ name, revenue })) : DEMO_REVENUE;

        // Recent Projects (prefer real projects table, fallback to orders)
        const recentProjects = projectsData.length > 0 ? projectsData.slice(0, 5) : ordersData.slice(0, 5);

        setStatsData({
          customers: dash.customers?.total ?? customersData.length,
          totalCapacity: totalCap,
          orders: dash.projects?.total ?? (projectsData.length || ordersData.length),
          revenue: totalRevenue,
          prevRevenue,
          recentProjects,
          monthlyRevenue,
          weeklyRevenue,
          pipelineData,
          rawPipelineCounts: pipelineCounts,
          expiringWarranties: dash.expiring_warranties || [],
          expiringAmcs: dash.expiring_amcs || [],
          todayFollowups: dash.followups?.list || [],
          urgentTickets: dash.tickets?.urgent_list || [],
          quotationsSummary: dash.quotations_summary || { total_count: 0, draft: 0, sent: 0, accepted: 0, total_value: 0 }
        });
      } catch (err) {
        console.error("Dashboard Fetch Error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data?.notifications || []);
      setUnreadCount(res.data?.unread || 0);
    } catch (err) {
      console.error("Failed to load notifications:", err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.put("/notifications/mark-all-read");
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkSingleRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const notifInterval = setInterval(() => {
      fetchNotifications();
    }, 30000);
    return () => clearInterval(notifInterval);
  }, []);

  // Metrics configurations with matching sparkline trends
  const stats = [
    { 
      label: "TOTAL CAPACITY", 
      value: statsData.totalCapacity > 0 ? statsData.totalCapacity.toFixed(1) + " kW" : "0.0 kW",
      icon: Zap, 
      color: "#0d9488",
      bg: "bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400",
      sparkData: [{val: 6}, {val: 9}, {val: 7}, {val: 11}, {val: 8}, {val: 14}, {val: 12}]
    },
    { 
      label: "ACTIVE CUSTOMERS", 
      value: statsData.customers.toString(), 
      icon: Users, 
      color: "#3b82f6",
      bg: "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400",
      sparkData: [{val: 3}, {val: 5}, {val: 4}, {val: 7}, {val: 6}, {val: 9}, {val: 8}]
    },
    { 
      label: "PROJECTS INFO", 
      value: statsData.orders.toString(), 
      icon: Briefcase, 
      color: "#f59e0b",
      bg: "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400",
      sparkData: [{val: 2}, {val: 4}, {val: 3}, {val: 6}, {val: 5}, {val: 8}, {val: 7}]
    },
    { 
      label: "TOTAL REVENUE", 
      value: statsData.revenue > 0 ? "₹" + (statsData.revenue / 100000).toFixed(1) + "L" : "₹0",
      icon: DollarSign, 
      color: "#10b981",
      bg: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400",
      sparkData: [{val: 120}, {val: 270}, {val: 190}, {val: 370}, {val: 290}, {val: 470}, {val: 420}]
    },
  ];

  const totalPipelineCount = statsData.pipelineData.reduce((sum, item) => sum + item.value, 0);
  const revenueGrowth = statsData.prevRevenue > 0
    ? (((statsData.revenue - statsData.prevRevenue) / statsData.prevRevenue) * 100).toFixed(1)
    : null;
  const chartData = chartView === 'weekly' ? statsData.weeklyRevenue : statsData.monthlyRevenue;

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative w-full overflow-hidden transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 w-full overflow-y-auto relative z-10 flex flex-col">
        {topbarUser.role === 'customer' ? (
          <>
            <div className="w-full bg-white dark:bg-[#0b0f19]/80 border-b border-slate-100 dark:border-slate-900/60 px-6 py-4 flex justify-between items-center z-20">
              <button
                onClick={() => window.dispatchEvent(new Event('sidebar-toggle-external'))}
                className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl transition-all lg:hidden"
              >
                <MenuIcon size={20} />
              </button>
              <div className="flex-1" />
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-800 text-white font-extrabold flex items-center justify-center text-xs shadow-sm">
                  {topbarUser.name?.charAt(0).toUpperCase() || "C"}
                </div>
              </div>
            </div>
            <CustomerDashboard />
          </>
        ) : ['mr', 'asm', 'rm', 'director', 'ceo'].includes(topbarUser.role) ? (
          <PharmaDashboard />
        ) : ['user', 'manager', 'viewer', 'editor'].includes(topbarUser.role) ? (
          <>
            <div className="w-full bg-white dark:bg-[#0b0f19]/80 border-b border-slate-100 dark:border-slate-900/60 px-6 py-4 flex justify-between items-center z-20">
              <button
                onClick={() => window.dispatchEvent(new Event('sidebar-toggle-external'))}
                className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl transition-all lg:hidden"
              >
                <MenuIcon size={20} />
              </button>
              <div className="flex-1" />
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-800 text-white font-extrabold flex items-center justify-center text-xs shadow-sm">
                  {topbarUser.name?.charAt(0).toUpperCase() || "U"}
                </div>
              </div>
            </div>
            <UserDashboard />
          </>
        ) : (
          <>
        {/* Non-blocking subtle loading pill */}
        {isLoading && (
          <div className="fixed top-4 right-4 z-30 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-full shadow-md flex items-center gap-2 pointer-events-none">
            <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Syncing...</span>
          </div>
        )}
        {/* Top-bar with hamburger and right-side profile */}
        <div className="w-full bg-white dark:bg-[#0b0f19]/80 border-b border-slate-100 dark:border-slate-900/60 px-6 py-4 flex justify-between items-center z-20 transition-colors duration-300">
          {/* Hamburger — toggles sidebar via custom event */}
          <button
            onClick={() => window.dispatchEvent(new Event('sidebar-toggle-external'))}
            className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl transition-all"
          >
            <MenuIcon size={20} />
          </button>

          <div className="flex items-center gap-5">
            {/* Bell Notification Button */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifDrawer(!showNotifDrawer);
                  fetchNotifications();
                }}
                className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-650 dark:hover:text-slate-350 rounded-xl transition-all relative"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                )}
              </button>

              {showNotifDrawer && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#0b0f19] border border-slate-150 dark:border-slate-850 rounded-2xl shadow-xl z-50 p-4 space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-2">
                    <span className="text-xs font-black text-slate-850 dark:text-white">Notifications ({unreadCount})</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={handleMarkAllRead}
                        className="text-[10px] font-black text-teal-600 dark:text-teal-400 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                    {notifications.length > 0 ? (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => handleMarkSingleRead(n.id)}
                          className={`p-2.5 rounded-xl border text-[11px] cursor-pointer transition-all ${
                            n.is_read 
                              ? 'bg-slate-50/50 dark:bg-slate-900/10 border-slate-100 dark:border-slate-900 text-slate-450 dark:text-slate-500' 
                              : 'bg-teal-500/5 dark:bg-teal-500/5 border-teal-500/10 dark:border-teal-500/10 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <p className="font-extrabold">{n.title}</p>
                          <p className="mt-0.5 leading-normal">{n.message}</p>
                          <span className="text-[8px] text-slate-400 block mt-1">
                            {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-xs text-slate-400 py-4 font-semibold">No notifications yet</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-800 text-white font-extrabold flex items-center justify-center text-xs shadow-sm">
                {topbarUser.name?.charAt(0).toUpperCase() || "A"}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-black text-slate-800 dark:text-slate-200">{topbarUser.name || "Admin"}</p>
                <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{topbarUser.role === 'admin' ? 'Super Admin' : (topbarUser.role || 'User')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-6 md:p-8 flex-1 w-full max-w-7xl mx-auto space-y-8">
          
          {/* Header Row */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Operational Overview</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-bold mt-1">Welcome back! Here's what's happening across your projects today.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button 
                onClick={() => window.location.href = appUrl('/leads')}
                className="px-3 py-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-blue-100 transition-all shadow-sm"
              >
                <UserPlus size={13} /> New Lead
              </button>
              <button 
                onClick={() => window.location.href = appUrl('/followups')}
                className="px-3 py-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-amber-100 transition-all shadow-sm"
              >
                <PhoneCall size={13} /> Log Follow-up
              </button>
              <button 
                onClick={() => window.location.href = appUrl('/quotations')}
                className="px-3 py-2 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-purple-100 transition-all shadow-sm"
              >
                <FileText size={13} /> New Quote
              </button>
              <button 
                onClick={() => window.location.href = appUrl('/orders')}
                className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-teal-500/10 active:scale-95 transition-all"
              >
                <Plus size={14} strokeWidth={3} /> New Project
              </button>
            </div>
          </header>

          {/* Pharma Agent CRM Launchpad */}
          <div className="bg-gradient-to-r from-teal-900/30 via-slate-900/80 to-emerald-900/30 border border-teal-500/30 p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-teal-500/5">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl text-white shadow-lg shadow-teal-500/20">
                <Sparkles size={22} className="animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Pharma-Agent CRM Hub</h2>
                  <span className="px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-400 text-[10px] font-mono font-bold">
                    LLM Enabled
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
                  AI field copilot with natural language prompt execution, voice-to-DCR parsing, doctor detailing pitches, and an 18+ pharma prompts help library.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
              <button
                onClick={() => window.location.href = appUrl('/pharma/prompts')}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 transition"
              >
                Prompts Library
              </button>
              <button
                onClick={() => window.location.href = appUrl('/pharma/agent')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white text-xs font-bold shadow-md shadow-teal-500/20 transition active:scale-95 flex items-center gap-2"
              >
                <span>Open AI Agent</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-full ${stat.bg} flex items-center justify-center`}>
                        <Icon size={18} strokeWidth={2.5} />
                      </div>
                      <div>
                        <p className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{stat.label}</p>
                        <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tight mt-0.5">{stat.value}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Sparkline line chart inside card */}
                  <Sparkline data={stat.sparkData} color={stat.color} />

                  <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 text-center mt-2.5 uppercase tracking-wide">vs last 30 days</p>
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Revenue Analytics Card */}
            <div className="lg:col-span-2 bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Revenue Analytics</h2>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={chartView}
                    onChange={e => setChartView(e.target.value)}
                    className="bg-[#f8fafc] dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
              </div>

              {/* Area Chart */}
              <div className="h-[240px] w-full flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 15, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenueArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3}/>
                        <stop offset="40%" stopColor="#14b8a6" stopOpacity={0.15}/>
                        <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.02}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1e293b" : "#e2e8f0"} opacity={0.4} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}} dy={10} />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}} 
                      tickFormatter={(value) => `₹${value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}`}
                      domain={[0, 'auto']}
                      allowDecimals={false}
                    />
                    <RechartsTooltip 
                      cursor={{stroke: '#14b8a6', strokeWidth: 1, strokeDasharray: '4 4'}} 
                      contentStyle={{
                        borderRadius: '12px', 
                        border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0', 
                        boxShadow: '0 10px 30px -5px rgba(0,0,0,0.1)', 
                        background: isDark ? '#0f172a' : '#ffffff', 
                        padding: '8px 14px', 
                        color: isDark ? '#f8fafc' : '#1e293b', 
                        fontWeight: 'bold',
                        fontSize: '12px'
                      }}
                      formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                      labelStyle={{ fontWeight: 600, fontSize: '10px', color: '#94a3b8', marginBottom: '2px' }}
                    />
                    <Area 
                      type="natural" 
                      dataKey="revenue" 
                      stroke="#0d9488" 
                      strokeWidth={2.5} 
                      fillOpacity={1} 
                      fill="url(#colorRevenueArea)" 
                      activeDot={{ r: 5, strokeWidth: 2, stroke: '#ffffff', fill: '#0d9488' }} 
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Bottom stats matching mockup */}
              <div className="border-t border-slate-100 dark:border-slate-900/60 pt-4 mt-4 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Revenue</p>
                  <p className="text-lg font-black text-slate-800 dark:text-white mt-1">₹{(statsData.revenue / 100000).toFixed(1)}L</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Average Revenue</p>
                  <p className="text-lg font-black text-slate-800 dark:text-white mt-1">₹{(statsData.revenue / Math.max(1, statsData.orders)).toFixed(0)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Revenue Growth</p>
                  {revenueGrowth !== null ? (
                    <p className={`text-lg font-black mt-1 ${parseFloat(revenueGrowth) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}>
                      {parseFloat(revenueGrowth) >= 0 ? '↑' : '↓'} {Math.abs(revenueGrowth)}%
                    </p>
                  ) : (
                    <p className="text-lg font-black text-slate-400 dark:text-slate-500 mt-1">—</p>
                  )}
                  <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5">vs last 30 days</p>
                </div>
              </div>
            </div>

            {/* CRM Pipeline Distribution Card */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-5 rounded-2xl shadow-sm flex flex-col justify-between min-h-[340px]">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">CRM Pipeline Distribution</h2>
                </div>
              </div>

              {/* Flex container to place chart on Left and list on Right */}
              <div className="flex flex-col sm:flex-row items-center gap-4 flex-1 w-full justify-center">
                {/* Donut Chart with center label */}
                <div className="h-[135px] w-[135px] relative flex items-center justify-center shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={
                          statsData.pipelineData.length > 0 && statsData.pipelineData.some(d => d.value > 0)
                            ? statsData.pipelineData
                            : [
                                { name: "New Lead", value: 1 },
                                { name: "Contacted", value: 1 },
                                { name: "Proposal Sent", value: 1 },
                                { name: "Negotiation", value: 1 },
                                { name: "Closed Won", value: 1 }
                              ]
                        }
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={60}
                        paddingAngle={3}
                        stroke="none"
                        dataKey="value"
                      >
                        {(
                          statsData.pipelineData.length > 0 && statsData.pipelineData.some(d => d.value > 0)
                            ? statsData.pipelineData
                            : [
                                { name: "New Lead", value: 1 },
                                { name: "Contacted", value: 1 },
                                { name: "Proposal Sent", value: 1 },
                                { name: "Negotiation", value: 1 },
                                { name: "Closed Won", value: 1 }
                              ]
                        ).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Center text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
                    <span className="text-xl font-black text-slate-800 dark:text-white leading-none">
                      {totalPipelineCount}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1">
                      Total
                    </span>
                  </div>
                </div>

                {/* Pipeline List matching mockup */}
                <div className="space-y-2 flex-1 w-full overflow-y-auto hide-scrollbar">
                  {Object.keys(statsData.rawPipelineCounts).map((status, index) => {
                    const count = statsData.rawPipelineCounts[status];
                    const percent = totalPipelineCount > 0 ? Math.round((count / totalPipelineCount) * 100) : 0;
                    return (
                      <div key={status} className="flex justify-between items-center text-[11px] whitespace-nowrap gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }} />
                          <span className="font-bold text-slate-650 dark:text-slate-300 truncate">{status}</span>
                        </div>
                        <span className="font-black text-slate-850 dark:text-white shrink-0">
                          {count} <span className="text-slate-400 font-bold ml-1">({percent}%)</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button 
                onClick={() => window.location.href = appUrl('/orders')}
                className="w-full border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/60 rounded-xl py-2.5 text-[11px] font-extrabold text-teal-500 dark:text-teal-400 tracking-wide mt-4 flex items-center justify-center gap-1.5 transition-all"
              >
                View All Projects <ArrowRight size={12} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Bottom Table & Feed Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Recent Projects Table */}
            <div className="lg:col-span-2 bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Recent Projects</h2>
                </div>
                <button 
                  onClick={() => window.location.href = appUrl('/orders')}
                  className="text-teal-600 dark:text-teal-400 hover:text-teal-700 font-extrabold text-xs transition-all"
                >
                  View All
                </button>
              </div>

              <div className="overflow-x-auto hide-scrollbar flex-1">
                {statsData.recentProjects && statsData.recentProjects.length > 0 ? (
                  <table className="w-full text-left border-collapse min-w-[400px]">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-900/60 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                        <th className="pb-3.5">Project / Customer</th>
                        <th className="pb-3.5">Company</th>
                        <th className="pb-3.5">Status</th>
                        <th className="pb-3.5">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600 dark:text-slate-300">
                      {statsData.recentProjects.map((order) => {
                        const progressMap = { completed: 100, 'in-progress': 65, active: 65, pending: 30 };
                        const progress = progressMap[order.status?.toLowerCase()] ?? 50;
                        const projectName = order.description || order.service_name || order.customer?.name || "Unnamed Project";
                        return (
                          <tr key={order.id} className="border-b border-slate-50 dark:border-slate-900/30 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                            <td className="py-3.5 font-bold text-slate-800 dark:text-white text-xs max-w-[160px] truncate">{projectName}</td>
                            <td className="py-3.5 text-xs text-slate-500 dark:text-slate-400">{order.customer?.company?.name || order.company?.name || "—"}</td>
                            <td className="py-3.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                order.status === 'completed' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400' : 
                                order.status === 'pending'   ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-500' :
                                'bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                              }`}>
                                {(order.status || 'unknown').toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3.5">
                              <div className="flex items-center gap-2">
                                <div className="w-20 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full transition-all ${
                                      order.status === 'completed' ? 'bg-emerald-500' : 
                                      order.status === 'pending'   ? 'bg-amber-500' : 'bg-blue-500'
                                    }`} 
                                    style={{ width: `${progress}%` }}
                                  />
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">{progress}%</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  /* Empty state exactly matching mockup */
                  <div className="flex flex-col items-center justify-center py-10 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-900/60 flex items-center justify-center text-slate-400 dark:text-slate-500">
                      <FolderOpen size={28} strokeWidth={1.5} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-black text-slate-800 dark:text-white">No projects found</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Activity Feed Card */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Activity Feed</h2>
                </div>
                <button 
                  onClick={() => window.location.href = appUrl('/orders')}
                  className="text-teal-600 dark:text-teal-400 hover:text-teal-700 font-extrabold text-xs transition-all"
                >
                  View All
                </button>
              </div>

              {/* Feed List matching mockup */}
              <div className="space-y-5 flex-1">
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={14} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-800 dark:text-white">System Update</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Dashboard data refreshed successfully</p>
                    <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-1">2 min ago</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40 flex items-center justify-center shrink-0">
                    <Users size={14} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-800 dark:text-white">Welcome Back</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">You have successfully logged in</p>
                    <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-1">1 hr ago</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900/40 flex items-center justify-center shrink-0">
                    <FolderOpen size={14} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-800 dark:text-white">New Project Created</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Project "Website Redesign" has been created</p>
                    <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-1">3 hr ago</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Operational Alerts & Actionable Items Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Today's Action Items / Scheduled Follow-ups */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40">
                    <PhoneCall size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Today's Scheduled Follow-ups</h2>
                    <p className="text-[10px] font-bold text-slate-400">Calls & meetings due for action</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.location.href = appUrl('/followups')}
                  className="text-amber-600 dark:text-amber-400 hover:text-amber-700 font-extrabold text-xs flex items-center gap-1 transition-all"
                >
                  View All <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-1">
                {statsData.todayFollowups && statsData.todayFollowups.length > 0 ? (
                  statsData.todayFollowups.map(item => (
                    <div key={item.id} className="p-3 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-amber-300 dark:hover:border-amber-800/60 transition-all">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center text-xs font-black shrink-0">
                          {item.type?.charAt(0).toUpperCase() || 'F'}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-800 dark:text-white truncate">
                            {item.lead?.name || item.customer?.name || "Client Contact"}
                          </p>
                          <p className="text-[10px] text-slate-500 truncate">{item.remarks || "Followup scheduled"}</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                        {new Date(item.followup_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-slate-400 text-xs font-semibold">
                    No pending follow-ups due today 🎉
                  </div>
                )}
              </div>
            </div>

            {/* Expiring Warranties & AMC Contracts Alert Card */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40">
                    <ShieldAlert size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Expiring Contracts (Next 30 Days)</h2>
                    <p className="text-[10px] font-bold text-slate-400">AMC & Warranty renewals requiring attention</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.location.href = appUrl('/warranty-amc')}
                  className="text-rose-600 dark:text-rose-400 hover:text-rose-700 font-extrabold text-xs flex items-center gap-1 transition-all"
                >
                  Manage <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-1">
                {[...(statsData.expiringWarranties || []), ...(statsData.expiringAmcs || [])].length > 0 ? (
                  [...(statsData.expiringWarranties || []), ...(statsData.expiringAmcs || [])].map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-rose-300 dark:hover:border-rose-800/60 transition-all">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 uppercase">
                            {item.amc_type ? 'AMC' : 'Warranty'}
                          </span>
                          <p className="text-xs font-black text-slate-800 dark:text-white truncate">{item.product_name || "System Contract"}</p>
                        </div>
                        <p className="text-[10px] text-slate-500 truncate mt-0.5">Customer: {item.customer?.name || "Client"}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10px] font-extrabold text-rose-500 block">
                          Expires: {new Date(item.end_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-slate-400 text-xs font-semibold">
                    No Warranty or AMC contracts expiring in next 30 days
                  </div>
                )}
              </div>
            </div>

            {/* Financial Quotations Overview */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800/40">
                    <FileText size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Quotations Overview</h2>
                    <p className="text-[10px] font-bold text-slate-400">Proposals and quotation status summary</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.location.href = appUrl('/quotations')}
                  className="text-purple-600 dark:text-purple-400 hover:text-purple-700 font-extrabold text-xs flex items-center gap-1 transition-all"
                >
                  View Quotes <ArrowRight size={12} />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-800">
                  <p className="text-[9px] font-extrabold text-slate-400 uppercase">Total</p>
                  <p className="text-lg font-black text-slate-800 dark:text-white mt-1">{statsData.quotationsSummary?.total_count || 0}</p>
                </div>
                <div className="p-3 bg-amber-50/50 dark:bg-amber-950/20 rounded-xl border border-amber-200/50 dark:border-amber-900/30">
                  <p className="text-[9px] font-extrabold text-amber-600 dark:text-amber-400 uppercase">Draft</p>
                  <p className="text-lg font-black text-amber-600 dark:text-amber-400 mt-1">{statsData.quotationsSummary?.draft || 0}</p>
                </div>
                <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-200/50 dark:border-blue-900/30">
                  <p className="text-[9px] font-extrabold text-blue-600 dark:text-blue-400 uppercase">Sent</p>
                  <p className="text-lg font-black text-blue-600 dark:text-blue-400 mt-1">{statsData.quotationsSummary?.sent || 0}</p>
                </div>
                <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200/50 dark:border-emerald-900/30">
                  <p className="text-[9px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase">Accepted</p>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">{statsData.quotationsSummary?.accepted || 0}</p>
                </div>
              </div>
            </div>

            {/* Urgent Support Tickets */}
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/40">
                    <LifeBuoy size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-800 dark:text-white tracking-tight">Urgent Support Tickets</h2>
                    <p className="text-[10px] font-bold text-slate-400">High priority customer tickets needing response</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.location.href = appUrl('/tickets')}
                  className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-extrabold text-xs flex items-center gap-1 transition-all"
                >
                  All Tickets <ArrowRight size={12} />
                </button>
              </div>

              <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[140px] pr-1">
                {statsData.urgentTickets && statsData.urgentTickets.length > 0 ? (
                  statsData.urgentTickets.map(ticket => (
                    <div key={ticket.id} className="p-2.5 bg-slate-50/70 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                            {ticket.ticket_number || 'TICKET'}
                          </span>
                          <p className="text-xs font-black text-slate-800 dark:text-white truncate">{ticket.title}</p>
                        </div>
                        <p className="text-[9.5px] text-slate-500 truncate mt-0.5">Customer: {ticket.customer?.name || "Client"}</p>
                      </div>
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                        {ticket.priority || 'High'}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="py-4 text-center text-slate-400 text-xs font-semibold">
                    No urgent support tickets open
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
        </>
        )}
      </main>
    </div>
  );
}

export default HomePage;