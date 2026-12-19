import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, Building2, ShoppingBag, CreditCard,
  LogOut, Menu, X, Moon, Sun, ShieldCheck, Headphones, CheckCircle2,
  MessageSquare, Mail, MessageCircle, HelpCircle, FileText, Image,
  Layers, PhoneCall, CheckSquare, Calendar, FolderKanban, BarChart3,
  TicketCheck, Bell, Activity, Briefcase, ClipboardList, Shield,
  ChevronDown, ChevronRight, Pill, Target, Stethoscope, Sparkles, Bot,
} from "lucide-react";
import api from "../api/axios";

function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => localStorage.getItem("sidebar-collapsed") === "true");
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const [expandedSections, setExpandedSections] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sidebar-expanded") || "{}"); } catch { return {}; }
  });
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [companyName, setCompanyName] = useState(() => localStorage.getItem("companyName") || "Hyper Info Soft");
  const [unreadNotif, setUnreadNotif] = useState(0);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "{}"));

  useEffect(() => {
    const handleExternalToggle = () => setIsCollapsed((prev) => !prev);
    window.addEventListener("sidebar-toggle-external", handleExternalToggle);
    return () => window.removeEventListener("sidebar-toggle-external", handleExternalToggle);
  }, []);

  useEffect(() => {
    const handleBrandingChange = () => {
      setCompanyName(localStorage.getItem("companyName") || "Hyper Info Soft");
      setUser(JSON.parse(localStorage.getItem("user") || "{}"));
    };
    window.addEventListener("storage", handleBrandingChange);
    return () => window.removeEventListener("storage", handleBrandingChange);
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", isCollapsed);
    window.dispatchEvent(new CustomEvent("sidebar-state-change", { detail: { collapsed: isCollapsed } }));
  }, [isCollapsed]);

  useEffect(() => {
    localStorage.setItem("sidebar-expanded", JSON.stringify(expandedSections));
  }, [expandedSections]);

  // Load notification count (with failure backoff - stops polling if table doesn't exist)
  useEffect(() => {
    let failCount = 0;
    let interval = null;

    const loadNotif = async () => {
      try {
        const res = await api.get("/notifications");
        setUnreadNotif(res.data.unread || 0);
        failCount = 0; // reset on success
      } catch (err) {
        failCount++;
        // Stop polling after 3 consecutive failures (table missing / server error)
        if (failCount >= 3 && interval) {
          clearInterval(interval);
          interval = null;
        }
      }
    };

    loadNotif();
    interval = setInterval(loadNotif, 60000);
    return () => { if (interval) clearInterval(interval); };
  }, []);

  const toggleSection = (key) => setExpandedSections(p => ({ ...p, [key]: !p[key] }));

  const isActive = (path) => location.pathname === path;
  const isGroupActive = (items) => items.some(i => location.pathname === i.path);

  const menuGroups = [
    {
      label: "Main",
      items: [
        { path: "/", name: "Dashboard", icon: LayoutDashboard, roles: ["admin", "user", "customer", "guest"] },
        { path: "/request-access", name: "Request Access", icon: ShieldCheck, roles: ["guest"] },
      ]
    },
    {
      label: "Pharma Force",
      key: "pharma",
      items: [
        { path: "/pharma/agent", name: "Pharma AI Agent", icon: Sparkles, isAi: true, roles: ["admin", "mr", "asm", "rm", "director", "ceo", "manager", "user"] },
        { path: "/pharma-dashboard", name: "Pharma Dashboard", icon: LayoutDashboard, roles: ["admin", "mr", "asm", "rm", "director", "ceo", "manager", "user"] },
        { path: "/pharma/dcr", name: "Daily Calls (DCR)", icon: ClipboardList, roles: ["admin", "mr", "asm", "rm", "director", "ceo", "manager", "user"] },
        { path: "/pharma/tour-plans", name: "Tour Planning", icon: Calendar, roles: ["admin", "mr", "asm", "rm", "director", "ceo", "manager", "user"] },
        { path: "/pharma/targets", name: "TVA & Targets", icon: Target, roles: ["admin", "mr", "asm", "rm", "director", "ceo", "manager", "user"] },
        { path: "/pharma/masters", name: "Field Masters", icon: Pill, roles: ["admin", "mr", "asm", "rm", "director", "ceo", "manager"] },
      ]
    },
    {
      label: "CRM",
      key: "crm",
      items: [
        { path: "/leads", name: "Leads", icon: Layers, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/customers", name: "Customers", icon: Users, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/followups", name: "Follow-ups", icon: PhoneCall, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/tasks", name: "Tasks", icon: CheckSquare, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/calendar", name: "Calendar", icon: Calendar, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/warranty-amc", name: "Warranty & AMC", icon: ShieldCheck, roles: ["admin", "user", "manager", "viewer", "editor"] },
      ]
    },
    {
      label: "Projects",
      key: "projects",
      items: [
        { path: "/projects", name: "All Projects", icon: FolderKanban, roles: ["admin", "user", "manager", "viewer", "editor"] },
      ]
    },
    {
      label: "Sales",
      key: "sales",
      items: [
        { path: "/orders", name: "Orders", icon: ShoppingBag, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/my-orders", name: "Service Tracker", icon: ShoppingBag, roles: ["customer", "admin", "user", "manager", "viewer", "editor"] },
        { path: "/quotations", name: "Quotations", icon: ClipboardList, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/payments", name: "Payments", icon: CreditCard, roles: ["admin", "user", "manager", "viewer", "editor"] },
      ]
    },
    {
      label: "Support",
      key: "support",
      items: [
        { path: "/support-messages", name: "Messages", icon: MessageCircle, roles: ["admin", "user", "customer", "manager", "viewer", "editor"] },
        { path: "/tickets", name: "Tickets", icon: TicketCheck, roles: ["admin", "user", "manager", "viewer", "editor"] },
      ]
    },
    {
      label: "Reports",
      key: "reports",
      items: [
        { path: "/reports", name: "All Reports", icon: BarChart3, roles: ["admin", "user", "manager", "viewer", "editor"] },
      ]
    },
    {
      label: "Users & Org",
      key: "users",
      items: [
        { path: "/users", name: "Users", icon: ShieldCheck, roles: ["admin"] },
        { path: "/companies", name: "Companies", icon: Building2, roles: ["admin", "manager", "editor", "viewer"] },
        { path: "/departments", name: "Departments", icon: Briefcase, roles: ["admin"] },
      ]
    },
    {
      label: "Notifications",
      key: "notif",
      items: [
        { path: "/notifications", name: "Notifications", icon: Bell, badge: unreadNotif, roles: ["admin", "user", "manager", "viewer", "editor"] },
        { path: "/activity-logs", name: "Activity Logs", icon: Activity, roles: ["admin"] },
      ]
    },
  ];

  const cmsMenu = [
    { path: "/blogs", name: "Blog & Categories", icon: FileText, roles: ["admin", "manager", "editor", "viewer"] },
    { path: "/banners", name: "Banners", icon: Image, roles: ["admin", "manager", "editor", "viewer"] },
    { path: "/testimonials", name: "Testimonials", icon: MessageSquare, roles: ["admin", "manager", "editor", "viewer"] },
    { path: "/faqs", name: "FAQs", icon: HelpCircle, roles: ["admin", "manager", "editor", "viewer"] },
    { path: "/gallery", name: "Gallery", icon: Image, roles: ["admin", "manager", "editor", "viewer"] },
  ];

  const filterByRole = (items) => items.filter(item => !item.roles || item.roles.includes(user.role || "user"));

  const toggleDarkMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) { document.documentElement.classList.add("dark"); localStorage.setItem("theme", "dark"); }
    else { document.documentElement.classList.remove("dark"); localStorage.setItem("theme", "light"); }
  };

  const handleLogout = async () => {
    try { await api.post("/logout"); } catch { }
    finally { localStorage.clear(); window.location.href = "/"; }
  };

  const sidebarWidth = isCollapsed ? "w-[60px]" : "w-[200px]";

  const NavItem = ({ item }) => {
    const active = isActive(item.path);
    const Icon = item.icon;
    return (
      <Link to={item.path} onClick={() => setIsOpen(false)}
        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-semibold transition-all duration-150 group relative 
          ${active 
            ? "bg-gradient-brand text-white shadow-sm scale-[1.01]" 
            : "text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900/40 hover:text-slate-900 dark:hover:text-white"} 
          ${isCollapsed ? "justify-center" : ""}`}
      >
        <Icon size={14} className={`shrink-0 ${active ? "text-white" : "text-slate-500 dark:text-slate-450 group-hover:text-slate-900 dark:group-hover:text-white"}`} />
        {!isCollapsed && (
          <span className="text-[10.5px] tracking-wide flex-1 font-medium">{item.name}</span>
        )}
        {!isCollapsed && item.badge > 0 && (
          <span className="text-[8px] font-black px-1.5 py-0.5 bg-rose-500 text-white rounded-full leading-none">{item.badge}</span>
        )}
        {!isCollapsed && item.isAi && (
          <span className="text-[8px] font-black px-1.5 py-0.2 rounded bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 font-mono tracking-wider shadow-sm animate-pulse">
            AI
          </span>
        )}
        {isCollapsed && (
          <div className="absolute left-full ml-3 px-2 py-1 bg-slate-950 text-white text-[9px] rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap z-[100] shadow-md border border-slate-800">
            {item.name}{item.badge > 0 ? ` (${item.badge})` : ""}
          </div>
        )}
      </Link>
    );
  };

  const GroupSection = ({ group }) => {
    const visibleItems = filterByRole(group.items);
    if (visibleItems.length === 0) return null;
    const isExpanded = !group.key || expandedSections[group.key] !== false; // default open
    const groupActive = isGroupActive(visibleItems);

    return (
      <div className="space-y-0.5">
        {group.key ? (
          <button onClick={() => group.key && toggleSection(group.key)}
            className={`w-full flex items-center ${isCollapsed ? "justify-center" : "justify-between"} px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-wider transition-colors ${groupActive ? "text-teal-600 dark:text-teal-400" : "text-slate-400 dark:text-slate-550 hover:text-slate-600 dark:hover:text-slate-400"}`}>
            {!isCollapsed && <span>{group.label}</span>}
            {isCollapsed && <span className="text-slate-300 dark:text-slate-800 font-bold">•••</span>}
            {!isCollapsed && group.key && (isExpanded ? <ChevronDown size={9} /> : <ChevronRight size={9} />)}
          </button>
        ) : (
          !isCollapsed && <div className="px-2.5 mb-0.5 text-[8.5px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-wider">{group.label}</div>
        )}

        {(isExpanded || !group.key) && visibleItems.map(item => (
          <NavItem key={item.path} item={item} />
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Mobile & Tabs Bottom Navigation Bar (Visible only on <lg screens) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0b1021]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800/80 px-4 py-2 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.05)] select-none">
        {/* Dashboard Link */}
        <Link to="/" onClick={() => setIsOpen(false)}
          className={`flex flex-col items-center justify-center gap-1 ${isActive('/') ? 'text-teal-500 font-extrabold' : 'text-slate-500 dark:text-slate-400'}`}>
          <LayoutDashboard size={18} className={isActive('/') ? 'text-teal-500' : ''} />
          <span className="text-[9.5px] font-medium">Home</span>
        </Link>

        {/* Leads Link */}
        <Link to="/leads" onClick={() => setIsOpen(false)}
          className={`flex flex-col items-center justify-center gap-1 ${isActive('/leads') ? 'text-teal-500 font-extrabold' : 'text-slate-500 dark:text-slate-400'}`}>
          <Layers size={18} className={isActive('/leads') ? 'text-teal-500' : ''} />
          <span className="text-[9.5px] font-medium">Leads</span>
        </Link>

        {/* Projects Link */}
        <Link to="/projects" onClick={() => setIsOpen(false)}
          className={`flex flex-col items-center justify-center gap-1 ${isActive('/projects') ? 'text-teal-500 font-extrabold' : 'text-slate-500 dark:text-slate-400'}`}>
          <FolderKanban size={18} className={isActive('/projects') ? 'text-teal-500' : ''} />
          <span className="text-[9.5px] font-medium">Projects</span>
        </Link>

        {/* Notifications Link */}
        <Link to="/notifications" onClick={() => setIsOpen(false)}
          className={`flex flex-col items-center justify-center gap-1 relative ${isActive('/notifications') ? 'text-teal-500 font-extrabold' : 'text-slate-500 dark:text-slate-400'}`}>
          <Bell size={18} className={isActive('/notifications') ? 'text-teal-500' : ''} />
          {unreadNotif > 0 && (
            <span className="absolute -top-1 -right-1 text-[8px] font-bold px-1.5 py-0.5 bg-rose-500 text-white rounded-full leading-none min-w-[14px] text-center">
              {unreadNotif}
            </span>
          )}
          <span className="text-[9.5px] font-medium">Alerts</span>
        </Link>

        {/* More / Menu Trigger */}
        <button onClick={() => setIsOpen(!isOpen)}
          className={`flex flex-col items-center justify-center gap-1 ${isOpen ? 'text-teal-500 font-extrabold' : 'text-slate-500 dark:text-slate-400'}`}>
          <Menu size={18} className={isOpen ? 'text-teal-500' : ''} />
          <span className="text-[9.5px] font-medium">More</span>
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 bg-white dark:bg-[#0b1021] p-2.5 h-screen flex flex-col text-slate-600 dark:text-slate-400 transition-all duration-300 ease-in-out border-r border-slate-200 dark:border-slate-900/60 ${sidebarWidth} ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        
        {/* Header Branding */}
        <div className={`flex items-center gap-2 mb-2 px-1.5 mt-1 transition-all duration-300 ${isCollapsed ? "justify-center" : ""}`}>
          <div className="bg-gradient-brand p-1.5 rounded-lg shrink-0 shadow-md">
            <ShieldCheck className="text-white w-4 h-4" strokeWidth={2.5} />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <h2 className="text-[11px] font-black text-slate-800 dark:text-white tracking-tight leading-none whitespace-nowrap">Hyper Info Soft</h2>
              <p className="text-[7.5px] text-teal-600 dark:text-teal-400 font-extrabold uppercase tracking-wider mt-0.5">CRM + CMS</p>
            </div>
          )}
        </div>

        {/* Company card (Inline layout to save space) */}
        {!isCollapsed ? (
          <div className="mb-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-950/30 rounded-lg border border-slate-200 dark:border-slate-900/40 flex items-center gap-2.5 backdrop-blur-sm">
            <Building2 size={11} className="text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="text-[9.5px] font-bold text-slate-700 dark:text-slate-300 truncate">{companyName}</span>
          </div>
        ) : (<div className="mb-1.5 h-[10px]" />)}

        {/* User card (Inline layout to save space) */}
        <div className="mb-2 px-2 py-1 flex items-center gap-2.5">
          <div className="relative shrink-0">
            {user.avatar ? (
              <img 
                src={user.avatar.startsWith('http') || user.avatar.startsWith('data:') ? user.avatar : `http://localhost:8001${user.avatar}`} 
                alt="Avatar" 
                className="w-[26px] h-[26px] rounded-full object-cover border border-slate-200 dark:border-slate-800" 
              />
            ) : (
              <div className="w-6.5 h-6.5 rounded-full bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-extrabold text-[10px]">
                {user.name?.charAt(0).toUpperCase() || "A"}
              </div>
            )}
            <span className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-emerald-500 border border-white dark:border-[#0b1021] rounded-full" />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <p className="text-[9.5px] font-bold text-slate-800 dark:text-white truncate leading-none">{user.name || "Admin"}</p>
              <p className="text-[7px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">{user.role === "admin" ? "Super Admin" : user.role || "User"}</p>
            </div>
          )}
        </div>

        {/* Nav Links */}
        <div className="flex-1 space-y-3 overflow-y-auto hide-scrollbar -mx-1 px-1">
          {menuGroups.map((group) => (
            <GroupSection key={group.label} group={group} />
          ))}

          {/* CMS Section (admin only) */}
          {user.role === "admin" && (
            <div className="space-y-0.5">
              <button onClick={() => toggleSection("cms")}
                className={`w-full flex items-center ${isCollapsed ? "justify-center" : "justify-between"} px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-550 hover:text-slate-600 dark:hover:text-slate-400 transition-colors`}>
                {!isCollapsed && <span>CMS</span>}
                {isCollapsed && <span className="text-slate-300 dark:text-slate-800 font-bold">•••</span>}
                {!isCollapsed && (expandedSections.cms !== false ? <ChevronDown size={9} /> : <ChevronRight size={9} />)}
              </button>
              {expandedSections.cms !== false && cmsMenu.map(item => {
                const active = isActive(item.path);
                const Icon = item.icon;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-semibold transition-all group relative 
                      ${active 
                        ? "bg-gradient-brand text-white shadow-sm scale-[1.01]" 
                        : "text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900/40 hover:text-slate-900 dark:hover:text-white"} 
                      ${isCollapsed ? "justify-center" : ""}`}
                  >
                    <Icon size={14} className={`shrink-0 ${active ? "text-white" : "text-slate-500 dark:text-slate-455 group-hover:text-slate-900 dark:group-hover:text-white"}`} />
                    {!isCollapsed && <span className="text-[10.5px] tracking-wide font-medium">{item.name}</span>}
                    {isCollapsed && (
                      <div className="absolute left-full ml-3 px-2 py-1 bg-slate-950 text-white text-[9px] rounded-md opacity-0 group-hover:opacity-100 pointer-events-none z-[100] whitespace-nowrap shadow-md border border-slate-850">
                        {item.name}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Options (Clean row items to save vertical space) */}
        <div className="space-y-0.5 mt-2 pt-2 border-t border-slate-200 dark:border-slate-900/50">
          <button onClick={toggleDarkMode}
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg font-semibold transition-all text-slate-550 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-white w-full text-left group ${isCollapsed ? "justify-center" : ""}`}>
            {isDark ? <Sun size={14} className="shrink-0 text-amber-500" /> : <Moon size={14} className="shrink-0 text-slate-400 dark:text-slate-450" />}
            {!isCollapsed && <span className="text-[10.5px]">Theme</span>}
          </button>

          <button onClick={() => setShowSupportModal(true)}
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg font-semibold transition-all text-slate-550 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-white w-full text-left group ${isCollapsed ? "justify-center" : ""}`}>
            <Headphones size={14} className="shrink-0 text-slate-450" />
            {!isCollapsed && <span className="text-[10.5px]">Contact Support</span>}
          </button>
          
          <button onClick={handleLogout}
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg font-semibold transition-all text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/10 hover:text-rose-600 w-full text-left group ${isCollapsed ? "justify-center" : ""}`}>
            <LogOut size={14} className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
            {!isCollapsed && <span className="text-[10.5px]">Logout</span>}
          </button>
        </div>
      </div>

      <div className={`hidden lg:block transition-all duration-300 shrink-0 ${isCollapsed ? "w-[60px]" : "w-[200px]"}`} />

      {/* Support Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 w-full max-w-sm shadow-xl border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-md font-black text-slate-850 dark:text-white flex items-center gap-2"><Headphones size={16} /> Contact Support</h2>
              <button onClick={() => setShowSupportModal(false)} className="text-slate-400 hover:text-slate-700 dark:hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                await api.post("/support-messages", { subject: supportSubject, message: supportMessage });
                setShowSupportModal(false); setSupportSubject(""); setSupportMessage("");
                window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: "Support request sent!", type: "success" } }));
              } catch { window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: "Failed to send!", type: "error" } })); }
            }} className="space-y-3">
              <div>
                <label className="block text-[9px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Subject</label>
                <input type="text" value={supportSubject} onChange={e => setSupportSubject(e.target.value)} required
                  className="w-full p-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white" />
              </div>
              <div>
                <label className="block text-[9px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Message</label>
                <textarea value={supportMessage} onChange={e => setSupportMessage(e.target.value)} rows={3} required
                  className="w-full p-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white resize-none" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-teal-500 to-emerald-500 hover:opacity-95 transition-opacity shadow-md shadow-teal-500/10 text-xs">
                Send Request
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
