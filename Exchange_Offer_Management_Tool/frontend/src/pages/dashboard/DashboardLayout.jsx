import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  LayoutDashboard, 
  Home, 
  Train, 
  Building2, 
  Users, 
  Inbox, 
  Send, 
  Sparkles, 
  MessageSquare, 
  Heart, 
  Bell, 
  User, 
  ShieldCheck, 
  Settings, 
  LifeBuoy, 
  LogOut, 
  Compass,
  Menu,
  X,
  LayoutGrid,
  FileEdit,
  ShoppingBag,
} from 'lucide-react';
import { logoutUser } from '../../store/slices/authSlice';

export default function DashboardLayout() {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
  };

  const stayNavItems = [
    { name: 'My listings', path: '/dashboard/my-listings', icon: Home },
    { name: 'Received requests', path: '/dashboard/requests', icon: Inbox },
    { name: 'Sent requests', path: '/dashboard/sent-requests', icon: Send },
    { name: 'Smart matches', path: '/dashboard/matches', icon: Sparkles, badge: '3', badgeColor: 'bg-amber-400 text-white' },
  ];

  const inboxNavItems = [
    { name: 'Messages', path: '/dashboard/messages', icon: MessageSquare, badge: '1', badgeColor: 'bg-amber-400 text-white' },
    { name: 'Saved wishlist', path: '/dashboard/wishlist', icon: Heart },
    { name: 'Notifications', path: '/dashboard/notifications', icon: Bell },
  ];

  const accountNavItems = [
    { name: 'Profile and lifestyle', path: '/dashboard/profile', icon: User },
    { name: 'ID verification', path: '/dashboard/verification', icon: ShieldCheck },
    { name: 'Account settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col md:flex-row">
      
      {/* Mobile Sidebar Trigger Header */}
      <div className="md:hidden bg-white border-b border-sky-100 p-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold">
            <Compass className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-sm text-slate-800">Unified Sharing</span>
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-600 hover:text-blue-600"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`w-full md:w-64 bg-white border-r border-sky-100 flex flex-col shrink-0 md:min-h-screen ${
        sidebarOpen ? 'block' : 'hidden md:flex'
      }`}>
        
        {/* User Card */}
        <div className="p-4 sm:p-5 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#0284c7] text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="overflow-hidden">
            <h3 className="font-bold text-sm text-slate-800 truncate">
              {user?.name || 'Aaradhana Mewade'}
            </h3>
            <p className="text-xs text-slate-400 font-medium">Active member</p>
          </div>
        </div>

        {/* Links */}
        <nav className="px-3 py-2 space-y-1 flex-1 overflow-y-auto">
          {/* Overview Primary Button */}
          <Link
            to="/dashboard"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              location.pathname === '/dashboard'
                ? 'bg-[#0284c7] text-white shadow-xs'
                : 'text-slate-600 hover:text-sky-600 hover:bg-sky-50/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview</span>
          </Link>

          {/* Apps & Modules Group (CMS, Train, Buy & Sell, All Apps) */}
          <div className="pt-3 pb-1">
            <div className="text-[10px] font-bold text-slate-400 px-3.5 pb-1 uppercase tracking-wider">APPS &amp; MODULES</div>

            <Link
              to="/dashboard/all-apps"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs mb-1 transition-all ${
                location.pathname === '/dashboard/all-apps'
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'text-slate-700 hover:text-[#0284c7] hover:bg-sky-50 font-semibold'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <LayoutGrid className={`w-4 h-4 ${location.pathname === '/dashboard/all-apps' ? 'text-amber-300' : 'text-[#0284c7]'}`} />
                <span>All Apps Hub</span>
              </div>
              <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                30+
              </span>
            </Link>

            <Link
              to="/dashboard/cms"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs mb-1 transition-all ${
                location.pathname === '/dashboard/cms'
                  ? 'bg-indigo-600 text-white font-bold shadow-xs'
                  : 'text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 font-semibold'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <FileEdit className={`w-4 h-4 ${location.pathname === '/dashboard/cms' ? 'text-white' : 'text-indigo-600'}`} />
                <span>CMS Studio</span>
              </div>
              <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                CMS
              </span>
            </Link>

            <Link
              to="/buy-sell"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs mb-1 text-slate-700 hover:text-amber-800 hover:bg-amber-50 font-semibold transition-all"
            >
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="w-4 h-4 text-amber-600" />
                <span>Buy &amp; Sell (OLX)</span>
              </div>
            </Link>

            <Link
              to="/train-exchange"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all ${
                location.pathname.startsWith('/train')
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-blue-50/80 text-blue-700 hover:bg-blue-100 font-bold border border-blue-200/60'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Train className="w-4 h-4 text-blue-600" />
                <span>Train Seat Exchange</span>
              </div>
              <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-emerald-500 text-white">
                LIVE
              </span>
            </Link>
          </div>

          {/* Stays Group */}
          <div className="pt-3 pb-1">
            <div className="text-[10px] font-bold text-slate-400 px-3.5 pb-1 uppercase tracking-wider">STAYS</div>
            {stayNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? 'bg-[#e0f2fe] text-[#0284c7] font-semibold'
                      : 'text-slate-600 hover:text-[#0284c7] hover:bg-slate-50 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#0284c7]' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-amber-400 text-white min-w-[18px] text-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Inbox Group */}
          <div className="pt-2 pb-1">
            <div className="text-[10px] font-bold text-slate-400 px-3.5 pb-1 uppercase tracking-wider">INBOX</div>
            {inboxNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? 'bg-[#e0f2fe] text-[#0284c7] font-semibold'
                      : 'text-slate-600 hover:text-[#0284c7] hover:bg-slate-50 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#0284c7]' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-amber-400 text-white min-w-[18px] text-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Account Group */}
          <div className="pt-2 pb-1">
            <div className="text-[10px] font-bold text-slate-400 px-3.5 pb-1 uppercase tracking-wider">ACCOUNT</div>
            {accountNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? 'bg-[#e0f2fe] text-[#0284c7] font-semibold'
                      : 'text-slate-600 hover:text-[#0284c7] hover:bg-slate-50 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#0284c7]' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="border-t border-slate-100 my-2 pt-2">
            <Link
              to="/explore"
              className="flex items-center space-x-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-[#0284c7] hover:bg-slate-50"
            >
              <Compass className="w-4 h-4 text-slate-400" />
              <span>Explore Marketplace</span>
            </Link>

            {['admin', 'super_admin'].includes(user?.role) && (
              <Link
                to="/admin"
                className="flex items-center space-x-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-amber-700 hover:bg-amber-50"
              >
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span>Admin Console</span>
              </Link>
            )}
          </div>
        </nav>

        {/* Logout Bottom */}
        <div className="p-4 border-t border-sky-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header Navigation Strip */}
        <header className="bg-white/90 backdrop-blur-md border-b border-sky-100 px-4 sm:px-8 py-3 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-500">Dashboard</span>
            <span className="text-slate-300">/</span>
            <span className="text-xs font-extrabold text-slate-800 capitalize">
              {location.pathname === '/dashboard' ? 'Overview' : location.pathname.split('/').pop().replace('-', ' ')}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              to="/dashboard/all-apps"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-amber-300" />
              <span>All Apps</span>
            </Link>

            <Link
              to="/dashboard/cms"
              className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-bold transition border border-indigo-200"
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>CMS</span>
            </Link>

            <Link
              to="/train-exchange"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition border border-blue-200"
            >
              <Train className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Train Exchange</span>
              <span className="sm:hidden">Train</span>
            </Link>

            <Link
              to="/explore"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-50 text-slate-700 hover:bg-slate-100 text-xs font-semibold transition border border-slate-200"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Website Home</span>
            </Link>

            {['admin', 'super_admin'].includes(user?.role) && (
              <Link
                to="/admin"
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-black text-xs hover:bg-amber-400 transition shadow-2xs"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Console</span>
              </Link>
            )}
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 flex-1">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
