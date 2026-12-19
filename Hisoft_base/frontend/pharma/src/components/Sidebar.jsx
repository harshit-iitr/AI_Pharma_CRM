import { appUrl } from "../utils/nav";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bot,
  LayoutDashboard,
  Users,
  ClipboardList,
  Calendar,
  Target,
  Pill,
  BookOpen,
  BarChart3,
  ShieldCheck,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Search,
  Building2,
  Briefcase,
  Layers,
  ShoppingBag,
  CreditCard,
  FileText,
  Image,
  MessageSquare,
  HelpCircle,
} from "lucide-react";
import api from "../api/axios";
import CommandPalette from "./CommandPalette";

function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(
    () => localStorage.getItem("sidebar-collapsed") === "true"
  );
  const [showLegacyMore, setShowLegacyMore] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  useEffect(() => {
    const onOpenCmd = () => setCmdOpen(true);
    window.addEventListener("open-cmd-palette", onOpenCmd);
    return () => window.removeEventListener("open-cmd-palette", onOpenCmd);
  }, []);

  useEffect(() => {
    const handleExternalToggle = () => setIsCollapsed((prev) => !prev);
    window.addEventListener("sidebar-toggle-external", handleExternalToggle);
    return () =>
      window.removeEventListener("sidebar-toggle-external", handleExternalToggle);
  }, []);

  useEffect(() => {
    const handleStorage = () => {
      setUser(JSON.parse(localStorage.getItem("user") || "{}"));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", isCollapsed);
    window.dispatchEvent(
      new CustomEvent("sidebar-state-change", { detail: { collapsed: isCollapsed } })
    );
  }, [isCollapsed]);

  const role = user?.role || "user";
  const isAdmin = role === "admin";
  const isActive = (path) => location.pathname === path;

  const groups = [
    {
      label: "Command Center",
      items: [
        { path: "/dashboard", name: "AI Agent", icon: Bot },
        { path: "/pharma-dashboard", name: "Overview", icon: LayoutDashboard },
      ],
    },
    {
      label: "Field & CRM",
      items: [
        { path: "/pharma/people", name: "Doctors & Chemists", icon: Users },
        { path: "/pharma/dcr", name: "Daily Calls (DCR)", icon: ClipboardList },
        { path: "/pharma/tour-plans", name: "Tour & Follow-ups", icon: Calendar },
        { path: "/pharma/targets", name: "Targets (TVA)", icon: Target },
      ],
    },
    {
      label: "Catalog & Knowledge",
      items: [
        { path: "/pharma/masters", name: "Products & Masters", icon: Pill },
        { path: "/pharma/agent", name: "Knowledge Base", icon: BookOpen },
      ],
    },
    {
      label: "Workspace",
      items: [
        { path: "/reports", name: "Reports", icon: BarChart3 },
        ...(isAdmin
          ? [
              { path: "/users", name: "Team & Users", icon: ShieldCheck },
              { path: "/settings", name: "Settings", icon: Settings },
            ]
          : []),
      ],
    },
  ];

  const legacyItems = [
    { path: "/companies", name: "Companies", icon: Building2 },
    { path: "/departments", name: "Departments", icon: Briefcase },
    { path: "/leads", name: "Leads", icon: Layers },
    { path: "/orders", name: "Orders", icon: ShoppingBag },
    { path: "/quotations", name: "Quotations", icon: ClipboardList },
    { path: "/payments", name: "Payments", icon: CreditCard },
    { path: "/blogs", name: "Blogs", icon: FileText },
    { path: "/banners", name: "Banners", icon: Image },
    { path: "/testimonials", name: "Testimonials", icon: MessageSquare },
    { path: "/faqs", name: "FAQs", icon: HelpCircle },
    { path: "/gallery", name: "Gallery", icon: Image },
  ];

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch {
      // ignore logout error
    } finally {
      localStorage.clear();
      window.location.href = appUrl("/");
    }
  };

  const sidebarWidth = isCollapsed ? "w-[64px]" : "w-[228px]";

  const renderLink = (item) => {
    const active = isActive(item.path) || (item.path === "/dashboard" && location.pathname === "/");
    const Icon = item.icon;
    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={() => setIsOpen(false)}
        className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
          active
            ? "bg-[#181B22] text-[#F4F4F5] border border-[rgba(255,255,255,0.07)]"
            : "text-[#A1A1AA] hover:bg-[#111318] hover:text-[#F4F4F5] border border-transparent"
        } ${isCollapsed ? "justify-center" : ""}`}
        title={isCollapsed ? item.name : undefined}
      >
        <Icon
          size={15}
          className={`shrink-0 ${active ? "text-[#10B981]" : "text-[#A1A1AA]"}`}
        />
        {!isCollapsed && <span className="truncate">{item.name}</span>}
      </Link>
    );
  };

  return (
    <>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      {/* Mobile Menu Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 rounded-md border border-[rgba(255,255,255,0.07)] bg-[#111318] p-2 text-[#F4F4F5]"
        aria-label="Toggle Navigation"
      >
        {isOpen ? <X size={16} /> : <Menu size={16} />}
      </button>

      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/60"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 z-40 flex flex-col border-r border-[rgba(255,255,255,0.07)] bg-[#090A0D] transition-all duration-200 ${sidebarWidth} ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.07)] px-3.5 py-3">
          {!isCollapsed && (
            <Link to="/dashboard" className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span className="text-xs font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                HiSoft Pharma
              </span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="hidden lg:inline-flex rounded p-1 text-[#A1A1AA] hover:bg-[#181B22] hover:text-[#F4F4F5]"
            aria-label="Collapse Sidebar"
          >
            {isCollapsed ? <ChevronRight size={14} /> : <Menu size={14} />}
          </button>
        </div>

        {/* Cmd+K Quick Jump */}
        <div className="px-2.5 pt-3">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className={`flex w-full items-center justify-between rounded-md border border-[rgba(255,255,255,0.07)] bg-[#111318] px-2.5 py-1.5 text-xs text-[#A1A1AA] hover:border-[rgba(255,255,255,0.14)] hover:text-[#F4F4F5] transition-colors ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <span className="flex items-center gap-2">
              <Search size={13} />
              {!isCollapsed && <span>Quick jump</span>}
            </span>
            {!isCollapsed && (
              <kbd className="font-mono text-[10px] text-[#A1A1AA]">⌘K</kbd>
            )}
          </button>
        </div>

        {/* 4 Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-5">
          {groups.map((group) => (
            <div key={group.label}>
              {!isCollapsed && (
                <div className="px-2.5 mb-1.5 text-[10px] font-medium uppercase tracking-wider text-[#A1A1AA]/70">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">{group.items.map(renderLink)}</div>
            </div>
          ))}

          {/* Admin-only Legacy ERP/CMS Drawer */}
          {isAdmin && !isCollapsed && (
            <div className="pt-2 border-t border-[rgba(255,255,255,0.07)]">
              <button
                type="button"
                onClick={() => setShowLegacyMore((prev) => !prev)}
                className="flex w-full items-center justify-between px-2.5 py-1.5 text-[11px] font-medium text-[#A1A1AA] hover:text-[#F4F4F5]"
              >
                <span>More (Legacy ERP/CMS)</span>
                {showLegacyMore ? (
                  <ChevronDown size={13} />
                ) : (
                  <ChevronRight size={13} />
                )}
              </button>
              {showLegacyMore && (
                <div className="mt-1 space-y-0.5">{legacyItems.map(renderLink)}</div>
              )}
            </div>
          )}
        </nav>

        {/* User Footer */}
        <div className="border-t border-[rgba(255,255,255,0.07)] p-2.5">
          {!isCollapsed && (
            <div className="mb-2 px-2">
              <div className="truncate text-xs font-medium text-[#F4F4F5]">
                {user?.name || "Admin"}
              </div>
              <div className="truncate font-mono text-[10px] text-[#A1A1AA]">
                {role}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-[#A1A1AA] hover:bg-[#181B22] hover:text-[#F4F4F5] transition-colors ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={14} />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
