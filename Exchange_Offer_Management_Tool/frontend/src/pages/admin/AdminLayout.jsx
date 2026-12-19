import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { canAccessAdminPanel, hasPermission } from '../../utils/permissions';
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Home,
  AlertTriangle,
  FileCheck2,
  Activity,
  Settings,
  Terminal,
  ArrowLeft,
  Compass,
  Train,
  IndianRupee,
  Menu,
  X
} from 'lucide-react';

export default function AdminLayout() {
  const { user, permissions } = useSelector((state) => state.auth);
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Security gate: allow roles holding admin.dashboard.view (Admin, Super Admin, Moderator, Support Agent)
  if (!canAccessAdminPanel(user, permissions)) {
    return (
      <div className="min-h-screen bg-[#F5F8FC] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl border border-rose-200 card-shadow text-center max-w-md space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-800">Administrator Access Restricted</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            You must be signed in with an Administrator or Super Admin account to access the administrative console.
          </p>
          <Link
            to="/dashboard"
            className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs"
          >
            Return to User Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const adminNav = [
    { name: 'Admin Overview', path: '/admin', icon: LayoutDashboard, permission: 'admin.dashboard.view' },
    { name: 'Testing & QA Hub', path: '/admin/qa', icon: Terminal, badge: 'TEST DB', permission: 'admin.audit.view' },
    { name: 'User Management', path: '/admin/users', icon: Users, permission: 'admin.users.manage' },
    { name: 'Roles & Permissions', path: '/admin/roles', icon: ShieldCheck, badge: 'RBAC', permission: 'admin.roles.manage' },
    { name: 'Listing Moderation', path: '/admin/listings', icon: Home, permission: 'admin.listings.moderate' },
    { name: 'Train Seat Swaps', path: '/admin/train-swaps', icon: Train, permission: 'admin.listings.moderate' },
    { name: 'Train Pricing & TT Chart', path: '/admin/train-pricing', icon: IndianRupee, badge: 'PHASE 2', permission: 'admin.settings.manage' },
    { name: 'Reports & Triage', path: '/admin/reports', icon: AlertTriangle, permission: 'admin.reports.handle' },
    { name: 'ID Verifications', path: '/admin/verifications', icon: FileCheck2, permission: 'admin.verifications.manage' },
    { name: 'Audit & Security Logs', path: '/admin/audit-logs', icon: Activity, permission: 'admin.audit.view' },
    { name: 'Platform Settings', path: '/admin/settings', icon: Settings, permission: 'admin.settings.manage' },
  ].filter((item) => !item.permission || hasPermission(user, permissions, item.permission));

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col md:flex-row">

      {/* Mobile Bar */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
          <span className="font-extrabold text-sm">Admin Console</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside className={`w-full md:w-64 bg-slate-900 text-slate-200 flex flex-col shrink-0 md:min-h-screen ${sidebarOpen ? 'block' : 'hidden md:flex'
        }`}>

        {/* Brand */}
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center font-bold shadow-md shadow-amber-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-sm text-white tracking-tight block">
                ADMIN CONSOLE
              </span>
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                {user.role.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${isActive
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{item.name}</span>
                {item.badge && (
                  <span className={`ml-auto text-[9px] px-1.5 py-0.2 rounded font-black uppercase ${isActive ? 'bg-slate-950 text-amber-400' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Back to App */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/train-exchange"
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors shadow-md shadow-blue-500/20"
          >
            <Train className="w-4 h-4" />
            <span>Passenger Seat Exchange</span>
          </Link>
          <Link
            to="/dashboard"
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to User Dashboard</span>
          </Link>
        </div>

      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header Navigation Strip */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-500">Admin Control</span>
            <span className="text-slate-300">/</span>
            <span className="text-xs font-extrabold text-slate-800">
              {adminNav.find(n => n.path === location.pathname)?.name || 'Command Center'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              to="/admin/train-swaps"
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${location.pathname === '/admin/train-swaps'
                  ? 'bg-amber-500 text-slate-950 border-amber-600'
                  : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
            >
              <Train className="w-3.5 h-3.5" />
              <span>Train Seat Swaps Table</span>
            </Link>

            <Link
              to="/train-exchange"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Open Passenger App</span>
            </Link>

            <Link
              to="/dashboard"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>User Dashboard</span>
            </Link>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 flex-1">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
