import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Compass,
  Mic,
  Moon,
  Sun,
  Download,
  ChevronDown,
  Heart,
  MessageSquare,
  Bell,
  Plus,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  UserCheck,
  LayoutGrid,
  FileEdit,
  ArrowRight,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { logoutUser } from '../store/slices/authSlice';
import api from '../api/axios';
import { canAccessAdminPanel } from '../utils/permissions';
import NotificationDropdown from './NotificationDropdown';
import VoiceSearchModal from './VoiceSearchModal';
import InstallAppModal from './InstallAppModal';
import DirectVerifyModal from './DirectVerifyModal';
import QuickPostModal from './QuickPostModal';

export default function Navbar() {
  const { user, permissions, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [toolsDropdown, setToolsDropdown] = useState(false);
  const [staysDropdown, setStaysDropdown] = useState(false);
  const [quickPostOpen, setQuickPostOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setDeferredPrompt(null);
          return;
        }
      } catch (err) {
        console.warn('Install error:', err);
      }
    }
    setInstallModalOpen(true);
  };

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    const loadUnread = () => {
      api.get('/notifications')
        .then(res => setUnreadCount(res.data.unread_count || 0))
        .catch(() => { });
    };
    loadUnread();
    const timer = setInterval(loadUnread, 15000);
    return () => clearInterval(timer);
  }, [isAuthenticated]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setProfileDropdown(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Buy & Sell', path: '/buy-sell' },
    { name: 'Train Swap', path: '/trains' },
  ];

  const stayLinks = [
    { name: 'Flats & Houses', path: '/flats', desc: 'Zero brokerage 1BHK/2BHK/3BHK' },
    { name: 'Room Sharing', path: '/rooms', desc: 'Private & shared rooms' },
    { name: 'PG Accommodations', path: '/pgs', desc: 'Move-in ready PGs with meals' },
    { name: 'Student Hostels', path: '/hostels', desc: 'Boys, girls & unisex stays' },
    { name: 'Office & Shops', path: '/offices', desc: 'Workspaces & coworking' },
    { name: 'Find Flatmates', path: '/flatmates', desc: 'Match compatible roommates' },
  ];

  const mobileDrawerLinks = [
    ...navLinks,
    { name: 'Flats & Houses', path: '/flats' },
    { name: 'Rooms & PGs', path: '/rooms' },
    { name: 'Browse All Ads', path: '/explore' },
  ];

  const smartTools = [
    { name: '📋 Live PNR & Train Status', path: '/pnr-status', desc: 'Check booking confirmation & platform ETA' },
    { name: '📍 Coach Position Locator', path: '/coach-position', desc: 'Locate coach number on railway platform' },
    { name: '💰 Rent & Bill Split Khata', path: '/calculator', desc: 'Split monthly rent, Wi-Fi & electricity' },
    { name: '📜 Rental Agreement', path: '/agreement', desc: 'Quick digital rent deed generator' },
    { name: '🛡️ Scam & Fraud Shield', path: '/scam-shield', desc: 'Verify landlord phone & UPI before paying' },
    { name: '📱 View All 30+ Apps & Tools', path: '/all-apps', desc: 'Open complete directory & CMS Studio' },
  ];

  const isItemActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path === '/trains' && (location.pathname === '/trains' || location.pathname.startsWith('/train-exchange'))) return true;
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#eef5ff]/95 via-white/95 to-[#fdf2f8]/95 dark:from-slate-900/95 dark:via-slate-900/95 dark:to-slate-900/95 backdrop-blur-md">

      {/* CLEAN SINGLE-ROW HEADER */}
      <div className="px-4 sm:px-8 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">

          {/* Left: Brand Identity */}
          <Link to="/" className="flex items-center space-x-2.5 group shrink min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#0284c7] flex items-center justify-center text-white shrink-0 shadow-xs">
              <Compass className="w-4 h-4" />
            </div>
            <div className="font-bold text-base text-slate-900 dark:text-white tracking-tight truncate">
              Unified Sharing
            </div>
          </Link>

          {/* Center Centered Pill Navigation */}
          <nav className="hidden lg:flex items-center space-x-0.5 bg-white/95 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700 rounded-full px-2 py-1 shadow-xs">
            {navLinks.map((link) => {
              const active = isItemActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition ${active
                    ? 'bg-sky-100/90 text-[#0369a1] font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 font-medium hover:bg-slate-50'
                    }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}

            {/* Rooms & Flats Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setStaysDropdown(!staysDropdown);
                  setToolsDropdown(false);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center space-x-1 cursor-pointer transition ${staysDropdown || stayLinks.some((s) => location.pathname === s.path)
                  ? 'text-[#0369a1] bg-sky-100/80 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-slate-50'
                  }`}
              >
                <span>Rooms &amp; Flats</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${staysDropdown ? 'rotate-180' : ''}`} />
              </button>

              {staysDropdown && (
                <div
                  className="absolute top-full left-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-sky-100 p-2 z-50 animate-in fade-in slide-in-from-top-1"
                  onMouseLeave={() => setStaysDropdown(false)}
                >
                  {stayLinks.map((stay) => (
                    <Link
                      key={stay.path}
                      to={stay.path}
                      onClick={() => setStaysDropdown(false)}
                      className="block px-3 py-2 rounded-xl hover:bg-sky-50 transition"
                    >
                      <div className="text-xs font-bold text-slate-800">{stay.name}</div>
                      <div className="text-[10px] text-slate-400">{stay.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* More Tools Dropdown Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setToolsDropdown(!toolsDropdown);
                  setStaysDropdown(false);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center space-x-1 cursor-pointer transition ${toolsDropdown || location.pathname === '/all-apps'
                  ? 'text-[#0369a1] bg-sky-100/80 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-slate-50'
                  }`}
              >
                <span>More Tools</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${toolsDropdown ? 'rotate-180' : ''}`} />
              </button>

              {toolsDropdown && (
                <div
                  className="absolute top-full right-0 mt-3 w-72 max-h-96 overflow-y-auto bg-white rounded-2xl shadow-xl border border-sky-100 p-2 z-50 animate-in fade-in slide-in-from-top-1"
                  onMouseLeave={() => setToolsDropdown(false)}
                >
                  <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    Quick Actions
                  </div>
                  <div className="grid grid-cols-2 gap-1 px-1 pb-2 mb-1 border-b border-slate-100">
                    <button
                      type="button"
                      onClick={() => { setToolsDropdown(false); setVerifyModalOpen(true); }}
                      className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 hover:bg-amber-100 text-[11px] font-bold cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>Verify Pass</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setToolsDropdown(false); setVoiceModalOpen(true); }}
                      className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 text-[11px] font-bold cursor-pointer"
                    >
                      <Mic className="w-3.5 h-3.5 shrink-0" />
                      <span>Voice Search</span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                    >
                      {isDark ? <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" /> : <Moon className="w-3.5 h-3.5 shrink-0" />}
                      <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setToolsDropdown(false); handleInstallClick(); }}
                      className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>Install App</span>
                    </button>
                  </div>
                  <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    Smart Platform Tools
                  </div>
                  {smartTools.map((tool) => (
                    <Link
                      key={tool.path}
                      to={tool.path}
                      onClick={() => setToolsDropdown(false)}
                      className="block px-3 py-1.5 rounded-xl hover:bg-sky-50 transition"
                    >
                      <div className="text-xs font-bold text-slate-800">{tool.name}</div>
                      <div className="text-[10px] text-slate-400">{tool.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center space-x-2">

            {/* Authenticated-only Inbox & Alerts (keeps navbar uncluttered for guests) */}
            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard/wishlist"
                  className="hidden sm:flex w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-sky-300 text-slate-600 hover:text-[#0284c7] items-center justify-center transition shadow-2xs"
                  title="Saved Wishlist"
                >
                  <Heart className="w-3.5 h-3.5" />
                </Link>

                <Link
                  to="/dashboard/messages"
                  className="hidden sm:flex w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-sky-300 text-slate-600 hover:text-[#0284c7] items-center justify-center transition shadow-2xs relative"
                  title="Messages & Chat"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
                </Link>

                <div className="relative">
                  <button
                    onClick={() => {
                      setNotifDropdownOpen(!notifDropdownOpen);
                      setProfileDropdown(false);
                    }}
                    className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-sky-300 text-slate-600 hover:text-[#0284c7] flex items-center justify-center transition shadow-2xs relative cursor-pointer"
                    title="Notifications"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
                  </button>
                  <NotificationDropdown
                    isOpen={notifDropdownOpen}
                    onClose={() => setNotifDropdownOpen(false)}
                    onCountChange={(cnt) => setUnreadCount(cnt)}
                  />
                </div>
              </>
            )}

            {/* Quick Post Ad Button (1-click wizard for OLX, Train, Flats) */}
            <button
              type="button"
              onClick={() => setQuickPostOpen(true)}
              className="hidden sm:flex items-center space-x-1 px-4 py-1.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xs transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Post Free</span>
            </button>

            {/* User Profile Pill */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdown(!profileDropdown)}
                  className="flex items-center space-x-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-sky-300 shadow-2xs transition cursor-pointer"
                  title={user?.name || 'User Profile'}
                >
                  <span className="w-6 h-6 rounded-full bg-[#0284c7] text-white font-extrabold text-[11px] flex items-center justify-center">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                  <span className="hidden md:inline text-xs font-bold text-slate-800 max-w-[80px] truncate">
                    {user?.name?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {profileDropdown && (
                  <div
                    className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-sky-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                    onMouseLeave={() => setProfileDropdown(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-100 bg-sky-50/50">
                      <p className="text-xs font-bold text-slate-900 truncate">{user?.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                      <span className="inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-[#0284c7] uppercase">
                        {user?.role?.replace('_', ' ') || 'Member'}
                      </span>
                    </div>

                    <Link
                      to="/dashboard"
                      onClick={() => setProfileDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5" />
                      <span>My Dashboard</span>
                    </Link>

                    <Link
                      to="/dashboard/cms"
                      onClick={() => setProfileDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 transition"
                    >
                      <FileEdit className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Manage Ads (CMS)</span>
                    </Link>

                    <Link
                      to="/all-apps"
                      onClick={() => setProfileDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>All Apps &amp; Tools</span>
                    </Link>

                    <Link
                      to="/dashboard/profile"
                      onClick={() => setProfileDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Profile &amp; Lifestyle</span>
                    </Link>

                    {canAccessAdminPanel(user, permissions) && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileDropdown(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-50 transition"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                        <span>Admin Control Center</span>
                      </Link>
                    )}

                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          dispatch(logoutUser());
                          setProfileDropdown(false);
                          navigate('/login');
                        }}
                        className="w-full flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-50 transition cursor-pointer"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>Switch User / Account</span>
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-1.5 shrink-0">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white hover:border-sky-300 text-slate-700 hover:text-[#0284c7] font-bold text-xs inline-flex items-center space-x-1.5 shadow-2xs transition"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-2xs transition"
                >
                  <UserPlus className="w-3.5 h-3.5 text-amber-300" />
                  <span>Register</span>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-1.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-b border-sky-100 px-4 py-4 space-y-2.5 shadow-lg animate-in slide-in-from-top-2">
          {mobileDrawerLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-xs font-semibold ${isItemActive(link.path)
                ? 'bg-[#02669a] text-white font-bold'
                : 'text-slate-700 hover:bg-sky-50'
                }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Install Mobile App Button in Mobile Drawer */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              handleInstallClick();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-sky-50 to-blue-50 text-[#0284c7] border border-sky-200 transition cursor-pointer"
          >
            <span className="flex items-center space-x-2">
              <Download className="w-4 h-4 text-[#0284c7]" />
              <span>Install HiSoft Mobile App</span>
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#0284c7] text-white text-[9px] font-extrabold uppercase">
              PWA
            </span>
          </button>

          {/* Voice Search Mobile Shortcut */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setVoiceModalOpen(true);
            }}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <Mic className="w-4 h-4 text-sky-600" />
            <span>Voice Search &amp; Route Finder</span>
          </button>

          <Link
            to="/all-apps"
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white text-center"
          >
            All Apps (CMS, Train, Buy &amp; Sell &amp; Utilities)
          </Link>

          <Link
            to="/dashboard/cms"
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 text-center"
          >
            Open App CMS Studio
          </Link>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setQuickPostOpen(true);
            }}
            className="w-full block sm:hidden px-3 py-2 rounded-xl text-xs font-bold bg-[#0284c7] text-white text-center cursor-pointer"
          >
            + Post Free Ad / Offer
          </button>

          {!isAuthenticated && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white text-slate-800 text-center"
              >
                Normal User Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white text-center"
              >
                Register Free
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Voice Search Modal */}
      <VoiceSearchModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
      />

      {/* PWA Install App Modal */}
      <InstallAppModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onInstalled={() => setDeferredPrompt(null)}
      />

      {/* Direct Pass & PNR Verifier Modal */}
      <DirectVerifyModal
        isOpen={verifyModalOpen}
        onClose={() => setVerifyModalOpen(false)}
      />

      {/* Simple 1-Click Quick Post Ad Wizard */}
      <QuickPostModal
        isOpen={quickPostOpen}
        onClose={() => setQuickPostOpen(false)}
      />

    </header>
  );
}
