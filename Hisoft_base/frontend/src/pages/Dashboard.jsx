import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

import { 
  Settings as SettingsIcon, LogOut, Briefcase, Users, MessageSquare, Plus, Bell, Search, 
  PanelLeftClose, PanelRightClose, Settings2, Box, Menu, HelpCircle, LayoutDashboard, 
  CheckSquare, Clock, BookOpen, ShieldCheck, Mail, FolderKanban, Package, Layers, 
  Activity, Sparkles, FileText, Server, Key, Calculator, GraduationCap,
  ChevronDown, ChevronRight, RefreshCw, CheckCircle2, ExternalLink, Upload,
  ShieldAlert, Lock, Shield
} from 'lucide-react';
import OverviewTab from '../components/dashboard/OverviewTab.jsx';
import KanbanBoard from '../components/dashboard/KanbanBoard.jsx';
import TimeLog from '../components/dashboard/TimeLog.jsx';
import ChatPanel from '../components/dashboard/ChatPanel.jsx';
import UserManagement from '../components/dashboard/UserManagement.jsx';
import ProjectDetailView from '../components/dashboard/ProjectDetailView.jsx';
import Settings from '../components/dashboard/Settings.jsx';
import ProjectManagement from '../components/dashboard/ProjectManagement.jsx';
import InventoryManagement from '../components/dashboard/InventoryManagement.jsx';
import Notebook from '../components/dashboard/Notebook.jsx';
import Integrations from '../components/dashboard/Integrations.jsx';
import RolePermissions from '../components/dashboard/RolePermissions.jsx';
import LeadsManagement from '../components/dashboard/LeadsManagement.jsx';
import InternshipApplications from '../components/dashboard/InternshipApplications.jsx';
import TrainingManagement from '../components/dashboard/TrainingManagement.jsx';
import QuotationGenerator from '../components/dashboard/QuotationGenerator.jsx';
import EcosystemHealth from '../components/dashboard/EcosystemHealth.jsx';
import LicenseManager from '../components/dashboard/LicenseManager.jsx';
import RoiCalculator from '../components/dashboard/RoiCalculator.jsx';
import useAuthStore from '../store/authStore.js';
import md5 from 'md5';

import '../styles/fluent-dashboard.css';

// ── Standard Enterprise Roles & Permissions Definition ──
export const ENTERPRISE_ROLES = {
  admin: {
    id: 'admin',
    name: 'Super Admin',
    badge: '👑 Super Admin',
    shortBadge: '👑 Admin',
    desc: 'Full system clearance, revenue telemetry, user governance & ecosystem SSO',
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#ddd6fe',
    allowedCount: 'All 18 Modules',
    tag: 'Full Access'
  },
  manager: {
    id: 'manager',
    name: 'Project Manager',
    badge: '💼 Project Manager',
    shortBadge: '💼 Manager',
    desc: 'Sprint operations, proposals/quotations, leads pipeline & team delivery',
    color: '#0284c7',
    bg: '#eff6ff',
    border: '#bae6fd',
    allowedCount: '12 Modules',
    tag: 'Operational'
  },
  employee: {
    id: 'employee',
    name: 'Staff / Developer',
    badge: '💻 Staff / Developer',
    shortBadge: '💻 Staff',
    desc: 'Assigned sprint work items, personal timesheets, notes & team chat',
    color: '#059669',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    allowedCount: '7 Modules',
    tag: 'Execution'
  },
  student: {
    id: 'student',
    name: 'Student / Intern',
    badge: '🎓 Student / Intern',
    shortBadge: '🎓 Student',
    desc: 'Internship portal, course syllabus, practical assignments & mentor chat',
    color: '#d97706',
    bg: '#fffbeb',
    border: '#fde68a',
    allowedCount: '6 Modules',
    tag: 'Learning'
  },
  client: {
    id: 'client',
    name: 'Client / User',
    badge: '👤 Client / Customer',
    shortBadge: '👤 Client',
    desc: 'Client portal, active deliverables, quotes/proposals & support inquiries',
    color: '#db2777',
    bg: '#fdf2f8',
    border: '#fbcfe8',
    allowedCount: '5 Modules',
    tag: 'External'
  }
};

export const normalizeRole = (role) => {
  if (!role) return 'admin';
  const r = String(role).toLowerCase().trim();
  if (r.includes('admin') || r.includes('super')) return 'admin';
  if (r.includes('manag') || r.includes('lead')) return 'manager';
  if (r.includes('emp') || r.includes('staff') || r.includes('dev') || r.includes('member')) return 'employee';
  if (r.includes('stud') || r.includes('intern')) return 'student';
  if (r.includes('client') || r.includes('cust') || r.includes('user')) return 'client';
  return 'employee';
};

export default function Dashboard({ 
  projects, 
  activeProject, 
  setActiveProject, 
  appSubView, 
  setAppSubView,
  userRole,
  setUserRole,
  loadProjects
}) {
  const navigate = useNavigate();
  const authUser = useAuthStore(state => state.user);
  const [localUser, setLocalUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const [customAvatarInput, setCustomAvatarInput] = useState('');
  const fileInputRef = useRef(null);

  // Reactive state for user avatar so changes reflect immediately
  const [userAvatar, setUserAvatar] = useState(() => {
    return localStorage.getItem('user_avatar') || '';
  });

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file (PNG, JPG, JPEG)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      localStorage.setItem('user_avatar', base64);
      setUserAvatar(base64);
      toast.success('Email profile photo updated successfully!');
      setIsEditingAvatar(false);
    };
    reader.readAsDataURL(file);
  };

  // Fetch current user if token exists but user not loaded yet
  useEffect(() => {
    if (!authUser && (localStorage.getItem('auth_token') || localStorage.getItem('access_token'))) {
      useAuthStore.getState().fetchUser().catch(() => {});
    }
  }, [authUser]);

  const user = authUser || localUser || {
    name: localStorage.getItem('user_name') || 'Admin User',
    email: localStorage.getItem('user_email') || 'admin@hisoft.com',
    avatar: localStorage.getItem('user_avatar') || ''
  };

  const userEmail = (user?.email || localStorage.getItem('user_email') || 'aaradhana1712@gmail.com').trim();
  const userName = (user?.name || localStorage.getItem('user_name') || userEmail.split('@')[0]).trim();
  const storedAvatar = userAvatar || localStorage.getItem('user_avatar') || user?.avatar || '';

  // Get the first letter of the email in CAPITAL (e.g. "A" for aaradhana1712@gmail.com)
  const emailFirstLetter = (userEmail ? userEmail.replace(/[^a-zA-Z0-9]/g, '')[0] || userEmail[0] : 'U').toUpperCase();

  // Custom photo is only displayed if user explicitly provided a photo URL
  const hasCustomPhoto = Boolean(storedAvatar && (storedAvatar.startsWith('http') || storedAvatar.startsWith('data:')));

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showOmnibar, setShowOmnibar] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [projectSearch, setProjectSearch] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [waffleOpen, setWaffleOpen] = useState(false);
  const [quickCreateOpen, setQuickCreateOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);

  // ── Active Role State (defaults to prop, localStorage or admin) ──
  const [activeRole, setActiveRole] = useState(() => {
    return normalizeRole(userRole || localStorage.getItem('user_role') || 'admin');
  });
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  useEffect(() => {
    if (userRole) {
      setActiveRole(normalizeRole(userRole));
    }
  }, [userRole]);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'PDF Report Exported', desc: 'Financial telemetry compiled successfully.', time: 'Just now', unread: true },
    { id: 2, title: 'New Work Item Assigned', desc: 'Rahul assigned you to Update Server.', time: '2 hrs ago', unread: true },
    { id: 3, title: 'Garment ERP Cluster Healthy', desc: 'All microservices running at 99.98% SLA.', time: '1 day ago', unread: false }
  ]);

  // HiSoft-style Cloud Suite apps for 9-dots waffle launcher
  const HISOFT_SUITE_APPS = [
    { name: 'CRM & Deals', desc: 'Leads & Sales Pipeline', icon: '👥', color: '#0284c7', path: '/utilities' },
    { name: 'Books & Billing', desc: 'GST, Ledger & Payments', icon: '💵', color: '#10b981', path: '/utilities' },
    { name: 'Inventory Pro', desc: 'Warehouses & Barcodes', icon: '📦', color: '#f59e0b', path: '/utilities' },
    { name: 'Sprint Projects', desc: 'Tasks & Team Workflow', icon: '📂', color: '#8b5cf6', path: '/utilities' },
    { name: 'HRMS & Payroll', desc: 'Staff, Salary & Leaves', icon: '👔', color: '#ec4899', path: '/utilities' },
    { name: 'Fleet Logistics', desc: 'Vehicles, GPS & Cargo', icon: '🚚', color: '#06b6d4', path: '/utilities' },
    { name: 'Garment ERP', desc: 'Fabric & Apparel Mfg', icon: '👕', color: '#6366f1', path: '/products/his-simple-erp-garment' },
    { name: 'Pharma ERP', desc: 'Batch, Expiry & Medical', icon: '💊', color: '#14b8a6', path: '/products/his-simple-erp-pharma' },
    { name: 'Multi-Store POS', desc: 'Counter POS & Stores', icon: '🏪', color: '#f97316', path: '/products/his-retail' },
  ];

  // Sleek Enterprise Sidebar Items with Lucide Icons and Granular Roles
  const allMenuItems = [
    { id: 'overview', icon: <LayoutDashboard size={18} />, label: 'Overview', roles: ['admin', 'manager', 'employee', 'student', 'client'] },
    { id: 'tasks', icon: <CheckSquare size={18} />, label: 'Work Items', roles: ['admin', 'manager', 'employee'] },
    { id: 'timelogs', icon: <Clock size={18} />, label: 'Time Entries', roles: ['admin', 'manager', 'employee'] },
    { id: 'notebook', icon: <BookOpen size={18} />, label: 'My Notebook', roles: ['admin', 'manager', 'employee', 'student', 'client'] },
    { id: 'chat', icon: <MessageSquare size={18} />, label: 'Collaboration', roles: ['admin', 'manager', 'employee', 'student', 'client'] },
    { id: 'quotations', icon: <FileText size={18} />, label: 'Proposals & Quotations', roles: ['admin', 'manager', 'client'] },
    { id: 'roi', icon: <Calculator size={18} />, label: 'ROI Calculator', roles: ['admin', 'manager'] },
    { id: 'licenses', icon: <Key size={18} />, label: 'License Keys & AMC', roles: ['admin'] },
    { id: 'ecosystem', icon: <Server size={18} />, label: 'Ecosystem & SSO', roles: ['admin'] },
    { id: 'internships', icon: <GraduationCap size={18} />, label: 'Internship Portal', roles: ['admin', 'manager', 'student'] },
    { id: 'training', icon: <BookOpen size={18} />, label: 'Training & Syllabus', roles: ['admin', 'manager', 'student'] },
    { id: 'leads', icon: <Mail size={18} />, label: 'Inquiries & Leads', roles: ['admin', 'manager'] },
    { id: 'users', icon: <Users size={18} />, label: 'Staff / Users', roles: ['admin'] },
    { id: 'roles', icon: <ShieldCheck size={18} />, label: 'Roles & Permissions', roles: ['admin'] },
    { id: 'projects', icon: <FolderKanban size={18} />, label: 'Project Mgmt', roles: ['admin', 'manager', 'employee'] },
    { id: 'inventory', icon: <Package size={18} />, label: 'Inventory Control', roles: ['admin', 'manager'] },
    { id: 'integrations', icon: <Layers size={18} />, label: 'App Marketplace', roles: ['admin'] },
    { id: 'settings', icon: <SettingsIcon size={18} />, label: 'Account & Settings', roles: ['admin', 'manager', 'employee', 'student', 'client'] },
  ];

  const currentRoleKey = normalizeRole(activeRole || userRole);
  const menuItems = allMenuItems.filter(item => item.roles.includes(currentRoleKey));

  const handleRoleChange = (newRoleKey) => {
    setActiveRole(newRoleKey);
    localStorage.setItem('user_role', newRoleKey);
    if (typeof setUserRole === 'function') {
      setUserRole(newRoleKey);
    }
    setRoleDropdownOpen(false);
    const rMeta = ENTERPRISE_ROLES[newRoleKey];
    toast.success(`Role switched to ${rMeta?.name} (${rMeta?.tag})`, {
      icon: '🛡️',
      duration: 3500
    });

    const currentItem = allMenuItems.find(i => i.id === appSubView);
    if (currentItem && !currentItem.roles.includes(newRoleKey)) {
      setAppSubView('overview');
    }
  };

  // HiSoft-style Grouped Navigation Sections dynamically filtered
  const groupedMenu = [
    {
      title: 'Core Operations',
      items: menuItems.filter(m => ['overview', 'tasks', 'timelogs', 'chat', 'notebook'].includes(m.id))
    },
    {
      title: 'Finance & Commerce',
      items: menuItems.filter(m => ['quotations', 'roi', 'licenses', 'inventory'].includes(m.id))
    },
    {
      title: 'Governance & Ecosystem',
      items: menuItems.filter(m => ['users', 'roles', 'projects', 'ecosystem', 'internships', 'training', 'leads', 'integrations', 'settings'].includes(m.id))
    }
  ].filter(group => group.items.length > 0);

  return (
    <div className="ms-erp-layout">
      {/* Top Navbar */}
      <header className="ms-erp-header">
        <div className="ms-erp-header-left">
          <button className="ms-erp-icon-btn" onClick={() => setSidebarOpen(!sidebarOpen)} title="Toggle Navigation Sidebar">
            <Menu size={20} />
          </button>
          <div className="ms-erp-brand" onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <img 
              src="/logo.png" 
              alt="Hyper InfoSoft" 
              style={{ 
                height: '32px', 
                width: '32px', 
                objectFit: 'contain',
                borderRadius: '6px',
                filter: 'drop-shadow(0 2px 5px rgba(2, 132, 199, 0.25))'
              }} 
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.08rem', letterSpacing: '-0.02em' }}>
                Hyper InfoSoft
              </span>
              <span style={{
                background: '#eff6ff',
                color: '#0284c7',
                border: '1px solid #bae6fd',
                padding: '2px 7px',
                borderRadius: '4px',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.04em'
              }}>
                PRO v4.2
              </span>
            </div>
          </div>
        </div>
        <div className="ms-erp-header-right">
          <div className="ms-erp-search" onClick={() => setShowOmnibar(true)} style={{ cursor: 'pointer' }}>
            <Search size={16} />
            <span style={{ marginLeft: '8px', fontSize: '0.9rem', color: 'var(--text-light)', flex: 1 }}>Search anything...</span>
            <span style={{ fontSize: '0.7rem', background: 'var(--border-color)', padding: '2px 6px', borderRadius: '4px', color: 'var(--text-muted)' }}>Ctrl+K</span>
          </div>

          {/* HiSoft-Style Quick Create (+) Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setQuickCreateOpen(!quickCreateOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.3)',
                transition: 'all 0.15s ease'
              }}
              title="Quick Create (HiSoft One style)"
            >
              <Plus size={15} />
              <span>Create</span>
            </button>

            {quickCreateOpen && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 100 }} onClick={() => setQuickCreateOpen(false)} />
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                  padding: '8px',
                  minWidth: '220px',
                  zIndex: 101
                }}>
                  <div style={{ padding: '6px 10px', fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Quick Create
                  </div>
                  {[
                    { label: 'New Work Item / Task', icon: <CheckSquare size={15} color="#0284c7" />, action: () => { setAppSubView('tasks'); setQuickCreateOpen(false); } },
                    { label: 'New Client Workspace', icon: <FolderKanban size={15} color="#16a34a" />, action: () => { setAppSubView('projects'); setQuickCreateOpen(false); } },
                    { label: 'Add Staff Member', icon: <Users size={15} color="#8b5cf6" />, action: () => { setAppSubView('users'); setQuickCreateOpen(false); } },
                    { label: 'Create Proposal / Quote', icon: <FileText size={15} color="#ea580c" />, action: () => { setAppSubView('quotations'); setQuickCreateOpen(false); } },
                    { label: 'Log Time Entry', icon: <Clock size={15} color="#0284c7" />, action: () => { setAppSubView('timelogs'); setQuickCreateOpen(false); } },
                  ].map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={opt.action}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'transparent',
                        color: '#1e293b',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background 0.15s ease'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── Enterprise Role Simulator / Switcher ── */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: ENTERPRISE_ROLES[currentRoleKey]?.bg || '#f5f3ff',
                color: ENTERPRISE_ROLES[currentRoleKey]?.color || '#7c3aed',
                border: `1px solid ${ENTERPRISE_ROLES[currentRoleKey]?.border || '#ddd6fe'}`,
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                transition: 'all 0.15s ease'
              }}
              title="Click to simulate and test different user permission levels"
            >
              <ShieldCheck size={16} />
              <span>{ENTERPRISE_ROLES[currentRoleKey]?.shortBadge || '👑 Role'}</span>
              <span style={{
                background: 'rgba(0,0,0,0.06)',
                fontSize: '0.68rem',
                padding: '1px 6px',
                borderRadius: '10px',
                fontWeight: 600
              }}>
                {ENTERPRISE_ROLES[currentRoleKey]?.allowedCount || 'Full'}
              </span>
              <ChevronDown size={13} />
            </button>

            {roleDropdownOpen && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 120 }} onClick={() => setRoleDropdownOpen(false)} />
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '320px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.14), 0 0 0 1px rgba(0,0,0,0.04)',
                  padding: '12px',
                  zIndex: 125
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px', marginBottom: '8px' }}>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>Role-Based Access (RBAC)</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Switch persona to test permissions live</div>
                    </div>
                    <span style={{ fontSize: '0.68rem', background: '#eff6ff', color: '#0284c7', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                      Live Simulator
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {Object.values(ENTERPRISE_ROLES).map(r => {
                      const isCurrent = currentRoleKey === r.id;
                      return (
                        <div
                          key={r.id}
                          onClick={() => handleRoleChange(r.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            padding: '10px',
                            borderRadius: '10px',
                            background: isCurrent ? r.bg : '#ffffff',
                            border: `1px solid ${isCurrent ? r.border : '#f1f5f9'}`,
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={e => { if (!isCurrent) e.currentTarget.style.background = '#f8fafc'; }}
                          onMouseLeave={e => { if (!isCurrent) e.currentTarget.style.background = '#ffffff'; }}
                        >
                          <div style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '8px',
                            background: isCurrent ? '#ffffff' : r.bg,
                            color: r.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '1rem',
                            flexShrink: 0
                          }}>
                            {r.badge.split(' ')[0]}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>
                                {r.name}
                              </span>
                              {isCurrent && (
                                <span style={{ fontSize: '0.66rem', background: r.color, color: '#ffffff', padding: '1px 6px', borderRadius: '8px', fontWeight: 700 }}>
                                  Active
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px', lineHeight: 1.3 }}>
                              {r.desc}
                            </div>
                            <div style={{ display: 'flex', gap: '6px', marginTop: '4px', fontSize: '0.66rem', color: r.color, fontWeight: 700 }}>
                              <span>✓ {r.allowedCount}</span>
                              <span>•</span>
                              <span>{r.tag}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '8px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Spatie Laravel RBAC synced</span>
                    <button
                      onClick={() => { setRoleDropdownOpen(false); setAppSubView('roles'); }}
                      style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Manage Matrix →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 9-Dot Cloud Suite Launcher (Google / HiSoft Enterprise style) */}
          <button 
            className="ms-erp-icon-btn" 
            onClick={() => setWaffleOpen(!waffleOpen)}
            title="HiSoft Cloud Suite"
            style={{ 
              color: waffleOpen ? '#0284c7' : '#334155',
              background: waffleOpen ? '#eff6ff' : 'transparent',
              borderRadius: '8px'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <rect x="2" y="2" width="4" height="4" rx="1.2" />
              <rect x="8" y="2" width="4" height="4" rx="1.2" />
              <rect x="14" y="2" width="4" height="4" rx="1.2" />
              <rect x="2" y="8" width="4" height="4" rx="1.2" />
              <rect x="8" y="8" width="4" height="4" rx="1.2" />
              <rect x="14" y="8" width="4" height="4" rx="1.2" />
              <rect x="2" y="14" width="4" height="4" rx="1.2" />
              <rect x="8" y="14" width="4" height="4" rx="1.2" />
              <rect x="14" y="14" width="4" height="4" rx="1.2" />
            </svg>
          </button>
          
          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button className="ms-erp-icon-btn" onClick={() => setShowNotifications(!showNotifications)} title="Notifications">
              <Bell size={20} />
              {notifications.some(n => n.unread) && (
                <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }}></span>
              )}
            </button>
            {showNotifications && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 90 }} onClick={() => setShowNotifications(false)} />
                <div className="ms-erp-noti-dropdown" style={{ zIndex: 91 }}>
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>Notifications</span>
                    <span 
                      style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}
                      onClick={() => {
                        setNotifications(notifications.map(n => ({ ...n, unread: false })));
                        toast.success('All marked as read');
                      }}
                    >
                      Mark all read
                    </span>
                  </div>
                  {notifications.map(n => (
                    <div key={n.id} className="ms-erp-noti-item" style={{ background: n.unread ? '#f8fafc' : 'transparent', padding: '12px 16px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.86rem', fontWeight: n.unread ? 700 : 500, color: '#0f172a' }}>{n.title}</span>
                        {n.unread && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2563eb' }}></span>}
                      </div>
                      <span style={{ fontSize: '0.78rem', color: '#64748b', display: 'block', marginTop: '2px' }}>{n.desc}</span>
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px', display: 'block' }}>{n.time}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <button className="ms-erp-icon-btn" onClick={() => { setAppSubView('settings'); }} title="Settings">
            <SettingsIcon size={20} />
          </button>
          <button className="ms-erp-icon-btn" onClick={() => setShowShortcutsModal(true)} title="Keyboard Shortcuts (?)">
            <HelpCircle size={20} />
          </button>
          <button 
            className="ms-erp-icon-btn" 
            onClick={async () => {
              await useAuthStore.getState().logout();
              navigate('/login');
            }} 
            title="Logout"
          >
            <LogOut size={20} color="#ef4444" />
          </button>
          
          {/* User Avatar with Profile Dropdown Trigger */}
          <div style={{ position: 'relative' }}>
            <div 
              className="ms-erp-user-avatar" 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{ 
                padding: 0, 
                overflow: 'hidden', 
                cursor: 'pointer',
                boxShadow: showProfileMenu ? '0 0 0 3px #93c5fd' : '0 0 0 2px #fff, 0 0 0 4px var(--primary)',
                transition: 'all 0.15s ease'
              }} 
              title={`${userName} (${userEmail}) - Click for profile & Google photo`}
            >
              {hasCustomPhoto ? (
                <img 
                  src={storedAvatar} 
                  alt={userName}
                  onError={() => {
                    localStorage.removeItem('user_avatar');
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              ) : (
                <span style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase' }}>
                  {emailFirstLetter}
                </span>
              )}
            </div>

            {/* Google / HiSoft Style User Profile Card Dropdown */}
            {showProfileMenu && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 90 }} onClick={() => setShowProfileMenu(false)} />
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 10px)',
                  right: 0,
                  width: '320px',
                  background: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.05)',
                  zIndex: 95,
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px'
                }}>
                  {/* User Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ 
                      position: 'relative', 
                      width: '54px', 
                      height: '54px', 
                      borderRadius: '50%', 
                      overflow: 'hidden', 
                      background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '1.45rem',
                      fontWeight: 800,
                      flexShrink: 0,
                      boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
                      userSelect: 'none'
                    }}>
                      {hasCustomPhoto ? (
                        <img 
                          src={storedAvatar} 
                          alt={userName} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        />
                      ) : (
                        <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase' }}>
                          {emailFirstLetter}
                        </span>
                      )}
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0f172a', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {userName}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {userEmail}
                      </div>
                      <span style={{ display: 'inline-block', marginTop: '4px', fontSize: '0.68rem', background: '#eff6ff', color: '#0284c7', fontWeight: 700, padding: '2px 8px', borderRadius: '10px' }}>
                        Initial: {emailFirstLetter}
                      </span>
                    </div>
                  </div>

                  {/* Email Photo Upload or Custom URL */}
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileUpload} 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                    />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155' }}>Profile Picture</span>
                      <span 
                        onClick={() => setIsEditingAvatar(!isEditingAvatar)} 
                        style={{ fontSize: '0.72rem', color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}
                      >
                        {isEditingAvatar ? 'Close' : 'Paste URL'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '6px', marginBottom: isEditingAvatar ? '8px' : '0' }}>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '7px 10px',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          boxShadow: '0 2px 6px rgba(37, 99, 235, 0.25)'
                        }}
                      >
                        <Upload size={13} /> Upload Photo from PC
                      </button>

                      {hasCustomPhoto && (
                        <button
                          onClick={() => {
                            localStorage.removeItem('user_avatar');
                            setUserAvatar('');
                            toast.success(`Reset to letter initial (${emailFirstLetter})`);
                          }}
                          style={{
                            background: '#fee2e2',
                            color: '#dc2626',
                            border: '1px solid #fecaca',
                            borderRadius: '6px',
                            padding: '7px 10px',
                            fontSize: '0.74rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                          title="Remove photo and use letter initial"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    {isEditingAvatar && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                        <input 
                          type="text" 
                          placeholder="Paste image URL (e.g. https://...)..."
                          value={customAvatarInput}
                          onChange={e => setCustomAvatarInput(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '6px 8px',
                            fontSize: '0.76rem',
                            border: '1px solid #cbd5e1',
                            borderRadius: '6px',
                            outline: 'none'
                          }}
                        />
                        <button
                          onClick={() => {
                            if (customAvatarInput.trim()) {
                              const cleanUrl = customAvatarInput.trim();
                              localStorage.setItem('user_avatar', cleanUrl);
                              setUserAvatar(cleanUrl);
                              toast.success('Profile photo updated!');
                              setIsEditingAvatar(false);
                              setCustomAvatarInput('');
                            }
                          }}
                          style={{
                            width: '100%',
                            background: '#2563eb',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '6px',
                            fontSize: '0.74rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          Save Photo URL
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Menu Links */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        setAppSubView('settings');
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#334155',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <SettingsIcon size={16} color="#64748b" /> Account Settings
                    </button>

                    <button
                      onClick={async () => {
                        await useAuthStore.getState().logout();
                        localStorage.removeItem('user');
                        localStorage.removeItem('user_email');
                        localStorage.removeItem('user_avatar');
                        navigate('/login');
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#ef4444',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LogOut size={16} color="#ef4444" /> Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── HiSoft One Style App Suite Waffle Modal / Drawer ── */}
      {waffleOpen && (
        <>
          <div 
            style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(3px)' }} 
            onClick={() => setWaffleOpen(false)} 
          />
          <div style={{
            position: 'fixed',
            top: '64px',
            right: '16px',
            width: '380px',
            maxWidth: 'calc(100vw - 32px)',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.05)',
            zIndex: 9999,
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img src="/logo.png" alt="Logo" style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
                <span style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a' }}>HiSoft Cloud Suite</span>
              </div>
              <span style={{ fontSize: '0.72rem', background: '#eff6ff', color: '#0284c7', padding: '2px 8px', borderRadius: '12px', fontWeight: 700 }}>
                HiSoft Edition
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {HISOFT_SUITE_APPS.map((app, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setWaffleOpen(false);
                    if (app.path.startsWith('/')) navigate(app.path);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '12px 6px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1px solid #f1f5f9',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    textAlign: 'center'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#eff6ff';
                    e.currentTarget.style.borderColor = '#bae6fd';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = '#f8fafc';
                    e.currentTarget.style.borderColor = '#f1f5f9';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{app.icon}</span>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>{app.name}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.74rem', color: '#64748b' }}>Connected to HiSoft Cloud SSO</span>
              <button 
                onClick={() => { setWaffleOpen(false); navigate('/utilities'); }}
                style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
              >
                All 20+ Apps →
              </button>
            </div>
          </div>
        </>
      )}

      <div className="ms-erp-body">
        {/* Left Sidebar */}
        <aside className={`ms-erp-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <nav className="ms-erp-nav" style={{ padding: '0 8px' }}>
            {groupedMenu.map((group, gIdx) => (
              <div key={gIdx} style={{ marginBottom: '16px' }}>
                {sidebarOpen && (
                  <div style={{
                    padding: '8px 12px 4px',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}>
                    {group.title}
                  </div>
                )}
                {group.items.map(item => (
                  <button 
                    key={item.id} 
                    className={`ms-erp-nav-item ${appSubView === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setAppSubView(item.id);
                      if (window.innerWidth <= 768) setSidebarOpen(false);
                    }}
                    title={!sidebarOpen ? item.label : undefined}
                  >
                    <span className="ms-erp-nav-icon">{item.icon}</span>
                    {sidebarOpen && <span className="ms-erp-nav-label" style={{ fontWeight: appSubView === item.id ? 700 : 500 }}>{item.label}</span>}
                  </button>
                ))}
              </div>
            ))}
          </nav>

          {/* Project List in Sidebar (Admin vs Normal logic) */}
          {sidebarOpen && (
            <div className="ms-erp-nav-group">
              <div className="ms-erp-nav-group-title">RECENT PROJECTS</div>
              <div className="ms-erp-nav-sub">
                {projects.map(p => (
                  <button 
                    key={p.id}
                    className={`ms-erp-nav-item-sub ${activeProject === p.name ? 'active' : ''}`}
                    onClick={() => {
                      if (p.project_url) {
                        let url = p.project_url;
                        if (!url.startsWith('http')) {
                          url = (url.includes('localhost') || url.includes('127.0.0.1')) ? `http://${url}` : `https://${url}`;
                        }
                        const token = localStorage.getItem('access_token');
                        if (token) {
                          const selectedProject = localStorage.getItem('selected_project') || 'HIS';
                          const isProjectAllowed = selectedProject === 'HIS' || p.name.toUpperCase().includes(selectedProject.toUpperCase());
                          
                          if (isProjectAllowed) {
                            const separator = url.includes('?') ? '&' : '?';
                            url = `${url}${separator}his_token=${token}`;
                          }
                        }
                        window.open(url, '_blank');
                      } else {
                        setActiveProject(p.name);
                        setAppSubView('overview');
                      }
                      if (window.innerWidth <= 768) setSidebarOpen(false);
                    }}
                    style={{ textAlign: 'left' }}
                  >
                    <span className="ms-erp-nav-indicator" style={{ background: activeProject === p.name ? '#818cf8' : 'transparent' }}></span>
                    <span className="ms-erp-nav-label" style={{ fontSize: '0.8rem', paddingLeft: '8px' }}>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Branded Sidebar Footer */}
          {sidebarOpen && (
            <div style={{
              marginTop: 'auto',
              padding: '12px 14px',
              margin: '16px 12px 8px 12px',
              background: 'rgba(255, 255, 255, 0.04)',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <img 
                src="/logo.png" 
                alt="Hyper InfoSoft" 
                style={{ width: '26px', height: '26px', objectFit: 'contain' }} 
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Hyper InfoSoft
                </div>
                <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 500 }}>
                  Enterprise Suite v4.2
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Main Workspace */}
        <main className="ms-erp-workspace" style={{ padding: 0, position: 'relative' }}>
          {/* ── Modern Enterprise Command Bar ── */}
          <div className="ms-erp-command-bar" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 28px',
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            position: 'sticky',
            top: 0,
            zIndex: 20
          }}>
            {/* Left: Unified Single-Row Enterprise Breadcrumbs & Title */}
            <div className="ms-erp-cb-left" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <div 
                style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#64748b', fontSize: '0.86rem', fontWeight: 600, transition: 'color 0.15s' }} 
                onClick={() => setAppSubView('overview')}
                onMouseEnter={e => e.currentTarget.style.color = '#2563eb'}
                onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
              >
                  <img src="/logo.png" alt="Logo" style={{ width: '15px', height: '15px', objectFit: 'contain' }} />
                  Workspaces
                </div>
                <ChevronRight size={13} color="#94a3b8" />
                
                {/* Searchable Project Switcher Pill */}
                <div style={{ position: 'relative' }}>
                  <button 
                    onClick={() => {
                      setProjectDropdownOpen(!projectDropdownOpen);
                      setProjectSearch('');
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: '#f1f5f9',
                      border: '1px solid #e2e8f0',
                      borderRadius: '6px',
                      padding: '3px 9px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#0f172a',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = '#cbd5e1'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = '#e2e8f0'}
                  >
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981' }}></span>
                    <span>{activeProject || 'Select Project'}</span>
                    <ChevronDown size={12} color="#64748b" />
                  </button>

                  {/* Searchable Project Dropdown Menu */}
                  {projectDropdownOpen && (
                    <>
                      <div 
                        style={{ position: 'fixed', inset: 0, zIndex: 40 }} 
                        onClick={() => setProjectDropdownOpen(false)} 
                      />
                      <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        marginTop: '6px',
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        boxShadow: '0 12px 28px -4px rgba(0,0,0,0.12), 0 8px 10px -6px rgba(0,0,0,0.05)',
                        padding: '6px',
                        minWidth: '260px',
                        zIndex: 50
                      }}>
                        {/* Search Input inside dropdown */}
                        <div style={{ padding: '4px 6px 6px 6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#f8fafc', padding: '5px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                            <Search size={13} color="#94a3b8" />
                            <input 
                              type="text" 
                              value={projectSearch}
                              onChange={e => setProjectSearch(e.target.value)}
                              placeholder="Search workspace..."
                              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '0.8rem', width: '100%', color: '#0f172a' }}
                              autoFocus
                            />
                          </div>
                        </div>

                        <div style={{ padding: '4px 8px', fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Available Workspaces
                        </div>

                        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                          {projects && projects.length > 0 ? (
                            projects
                              .filter(p => p.name.toLowerCase().includes(projectSearch.toLowerCase()))
                              .map(p => (
                                <button
                                  key={p.id || p.name}
                                  onClick={() => {
                                    setActiveProject(p.name);
                                    setProjectDropdownOpen(false);
                                    toast.success(`Switched to ${p.name}`);
                                  }}
                                  style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '7px 8px',
                                    borderRadius: '6px',
                                    border: 'none',
                                    background: activeProject === p.name ? '#eff6ff' : 'transparent',
                                    color: activeProject === p.name ? '#1d4ed8' : '#334155',
                                    fontWeight: activeProject === p.name ? 600 : 500,
                                    fontSize: '0.82rem',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    transition: 'background 0.15s ease'
                                  }}
                                  onMouseEnter={e => { if (activeProject !== p.name) e.currentTarget.style.background = '#f8fafc'; }}
                                  onMouseLeave={e => { if (activeProject !== p.name) e.currentTarget.style.background = 'transparent'; }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Briefcase size={14} color={activeProject === p.name ? '#2563eb' : '#64748b'} />
                                    <span>{p.name}</span>
                                  </div>
                                  {activeProject === p.name ? (
                                    <CheckCircle2 size={13} color="#2563eb" />
                                  ) : (
                                    <span style={{ fontSize: '0.68rem', color: '#16a34a', background: '#dcfce7', padding: '1px 5px', borderRadius: '3px' }}>Live</span>
                                  )}
                                </button>
                              ))
                          ) : (
                            <div style={{ padding: '10px', fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>No matching workspace</div>
                          )}
                        </div>

                        {/* Dropdown Footer: Manage Workspaces */}
                        <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '4px', marginTop: '4px' }}>
                          <button
                            onClick={() => {
                              setProjectDropdownOpen(false);
                              setAppSubView('projects');
                            }}
                            style={{
                              width: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px',
                              padding: '6px 8px',
                              borderRadius: '6px',
                              border: 'none',
                              background: '#f8fafc',
                              color: '#2563eb',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = '#eff6ff'}
                            onMouseLeave={e => e.currentTarget.style.background = '#f8fafc'}
                          >
                            <Plus size={13} /> Manage Workspaces
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <ChevronRight size={13} color="#cbd5e1" />

                {/* Unified Tab Page Title */}
                <h1 className="ms-erp-page-title" style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>{menuItems.find(m => m.id === appSubView)?.label || 'Overview'}</span>
                </h1>

                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: '#f0fdf4',
                  color: '#15803d',
                  border: '1px solid #bbf7d0',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '0.72rem',
                  fontWeight: 600
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></span>
                  Live Production
                </span>

                {projects?.find(p => p.name === activeProject)?.project_url && (
                  <button
                    onClick={() => {
                      const pObj = projects?.find(p => p.name === activeProject);
                      let url = pObj.project_url;
                      if (!url.startsWith('http')) {
                        url = (url.includes('localhost') || url.includes('127.0.0.1')) ? `http://${url}` : `https://${url}`;
                      }
                      window.open(url, '_blank');
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: '#2563eb',
                      borderRadius: '6px',
                      padding: '3px 8px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                    title="Launch live portal in new tab"
                  >
                    Launch Portal <ExternalLink size={11} />
                  </button>
                )}
              </div>

            {/* Right: Telemetry Badge, Time Period Pills & Smart Actions */}
            <div className="ms-erp-cb-right" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              
              {/* HiSoft-style Time Period Selector Pills */}
              <div style={{
                display: 'inline-flex',
                background: '#f1f5f9',
                padding: '3px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0'
              }}>
                {['Today', 'This Week', 'This Month', 'Quarter'].map(period => (
                  <button
                    key={period}
                    onClick={() => {
                      setSelectedPeriod(period);
                      toast.success(`Telemetry filtered: ${period}`);
                    }}
                    style={{
                      border: 'none',
                      background: selectedPeriod === period ? '#ffffff' : 'transparent',
                      color: selectedPeriod === period ? '#0284c7' : '#64748b',
                      fontWeight: selectedPeriod === period ? 700 : 500,
                      fontSize: '0.74rem',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      boxShadow: selectedPeriod === period ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {period}
                  </button>
                ))}
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                color: '#475569',
                fontWeight: 500
              }}>
                <span style={{ position: 'relative', display: 'flex', height: '8px', width: '8px' }}>
                  <span style={{ position: 'absolute', display: 'inline-flex', height: '100%', width: '100%', borderRadius: '50%', background: '#22c55e', opacity: 0.75, animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite' }}></span>
                  <span style={{ position: 'relative', display: 'inline-flex', borderRadius: '50%', height: '8px', width: '8px', background: '#16a34a' }}></span>
                </span>
                <span>Telemetry Active • 99.98%</span>
              </div>

              {/* Quick Sync Button */}
              <button
                onClick={() => {
                  setIsSyncing(true);
                  if (typeof loadProjects === 'function') {
                    loadProjects();
                  }
                  setTimeout(() => {
                    setIsSyncing(false);
                    toast.success('Workspace telemetry synced!');
                  }, 600);
                }}
                disabled={isSyncing}
                title="Refresh workspace telemetry"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  color: '#334155',
                  padding: '7px 12px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: isSyncing ? 'not-allowed' : 'pointer',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => { if(!isSyncing) e.currentTarget.style.background = '#f8fafc'; }}
                onMouseLeave={e => { if(!isSyncing) e.currentTarget.style.background = '#ffffff'; }}
              >
                <RefreshCw size={14} className={isSyncing ? 'spin-animation' : ''} />
                <span>{isSyncing ? 'Syncing...' : 'Sync'}</span>
              </button>

              {/* Dynamic Context Action Button */}
              {appSubView === 'tasks' && (
                <button
                  onClick={() => setAppSubView('tasks')}
                  className="ms-btn-fluent ms-btn-fluent-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem' }}
                >
                  <Plus size={14} /> New Task
                </button>
              )}
              {appSubView === 'projects' && (
                <button
                  onClick={() => setAppSubView('projects')}
                  className="ms-btn-fluent ms-btn-fluent-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', fontSize: '0.82rem' }}
                >
                  <Plus size={14} /> New Workspace
                </button>
              )}
            </div>
          </div>

          {/* ── Enterprise Role Status & Clearance Awareness Banner ── */}
          <div style={{
            background: ENTERPRISE_ROLES[currentRoleKey]?.bg || '#f8fafc',
            borderBottom: `1px solid ${ENTERPRISE_ROLES[currentRoleKey]?.border || '#e2e8f0'}`,
            padding: '8px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            flexWrap: 'wrap',
            gap: '8px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: ENTERPRISE_ROLES[currentRoleKey]?.color || '#334155' }}>
              <ShieldCheck size={14} />
              <span>
                <strong>Persona Active: {ENTERPRISE_ROLES[currentRoleKey]?.badge}</strong> — {ENTERPRISE_ROLES[currentRoleKey]?.desc}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: '#64748b', fontSize: '0.74rem' }}>
                Visible Modules: <strong style={{ color: '#0f172a' }}>{menuItems.length} of {allMenuItems.length}</strong>
              </span>
              {currentRoleKey !== 'admin' && (
                <button
                  onClick={() => handleRoleChange('admin')}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '5px',
                    padding: '2px 9px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: '#7c3aed',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}
                  title="Switch to Admin for 100% full platform permissions"
                >
                  ⚡ Elevate to Admin
                </button>
              )}
            </div>
          </div>

          <div className="ms-erp-content" style={{ padding: appSubView === 'notebook' ? 0 : '16px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${appSubView}-${activeProject}-${currentRoleKey}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                style={{ width: '100%', height: '100%' }}
              >
                {(() => {
                  const currentItem = allMenuItems.find(i => i.id === appSubView);
                  const isAllowed = !currentItem || currentItem.roles.includes(currentRoleKey);

                  if (!isAllowed) {
                    return (
                      <div style={{
                        minHeight: '440px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '40px 24px',
                        background: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #fee2e2',
                        boxShadow: '0 8px 30px rgba(239, 68, 68, 0.06)',
                        margin: '24px auto',
                        maxWidth: '680px'
                      }}>
                        <div style={{
                          width: '68px',
                          height: '68px',
                          borderRadius: '50%',
                          background: '#fef2f2',
                          border: '1px solid #fecaca',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#ef4444',
                          marginBottom: '18px'
                        }}>
                          <ShieldAlert size={36} />
                        </div>
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          background: '#fef2f2',
                          color: '#b91c1c',
                          padding: '3px 10px',
                          borderRadius: '20px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          marginBottom: '12px'
                        }}>
                          <Lock size={12} /> RESTRICTED ACCESS • 403 PERMISSION REQUIRED
                        </div>
                        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
                          Role Clearance Required for {currentItem?.label || 'This Module'}
                        </h2>
                        <p style={{ maxWidth: '520px', color: '#64748b', fontSize: '0.88rem', lineHeight: 1.5, margin: '0 0 24px 0' }}>
                          Your current persona is <strong>{ENTERPRISE_ROLES[currentRoleKey]?.badge}</strong>. 
                          This module is only accessible to <strong>{currentItem?.roles?.map(r => ENTERPRISE_ROLES[r]?.name || r).join(', ')}</strong> according to enterprise governance rules.
                        </p>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                          <button
                            onClick={() => setAppSubView('overview')}
                            style={{
                              background: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              padding: '9px 18px',
                              borderRadius: '8px',
                              fontSize: '0.84rem',
                              fontWeight: 600,
                              color: '#334155',
                              cursor: 'pointer',
                              transition: 'all 0.15s ease'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                            onMouseLeave={e => e.currentTarget.style.background = '#f8fafc'}
                          >
                            ← Back to Overview
                          </button>
                          <button
                            onClick={() => handleRoleChange('admin')}
                            style={{
                              background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
                              border: 'none',
                              padding: '9px 20px',
                              borderRadius: '8px',
                              fontSize: '0.84rem',
                              fontWeight: 700,
                              color: '#ffffff',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)'
                            }}
                          >
                            Elevate to Super Admin 👑
                          </button>
                        </div>
                      </div>
                    );
                  }

                  switch (appSubView) {
                    case 'overview':
                      return <OverviewTab activeProject={activeProject} projects={projects} userRole={currentRoleKey} activeRole={currentRoleKey} selectedPeriod={selectedPeriod} setSelectedPeriod={setSelectedPeriod} />;
                    case 'tasks':
                      return <KanbanBoard activeProject={activeProject} />;
                    case 'timelogs':
                      return <TimeLog activeProject={activeProject} />;
                    case 'chat':
                      return <ChatPanel activeProject={activeProject} />;
                    case 'users':
                      return <UserManagement />;
                    case 'roles':
                      return <RolePermissions />;
                    case 'internships':
                      return <InternshipApplications />;
                    case 'training':
                      return <TrainingManagement />;
                    case 'leads':
                      return <LeadsManagement />;
                    case 'settings':
                      return <Settings />;
                    case 'projects':
                      return <ProjectManagement projects={projects} loadProjects={loadProjects || (() => {})} />;
                    case 'inventory':
                      return <InventoryManagement />;
                    case 'quotations':
                      return <QuotationGenerator />;
                    case 'roi':
                      return <RoiCalculator />;
                    case 'licenses':
                      return <LicenseManager />;
                    case 'ecosystem':
                      return <EcosystemHealth />;
                    case 'integrations':
                      return <Integrations />;
                    case 'notebook':
                      return <div style={{ height: 'calc(100vh - 120px)' }}><Notebook /></div>;
                    default:
                      return <OverviewTab activeProject={activeProject} projects={projects} selectedPeriod={selectedPeriod} setSelectedPeriod={setSelectedPeriod} />;
                  }
                })()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Omnibar Overlay */}
      {showOmnibar && (
        <div className="ms-erp-omnibar-overlay" onClick={() => setShowOmnibar(false)}>
          <div className="ms-erp-omnibar" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', padding: '0 24px' }}>
              <Search size={20} color="var(--primary)" />
              <input 
                type="text" 
                autoFocus
                className="ms-erp-omnibar-input"
                style={{ border: 'none' }}
                placeholder="Search projects, tasks, or users..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', background: '#f1f5f9', padding: '4px 8px', borderRadius: '4px' }}>ESC</span>
            </div>
            
            <div className="ms-erp-omnibar-results" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <div style={{ padding: '8px 16px', fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {searchQuery ? `Search Results (${
                  menuItems.filter(m => m.label.toLowerCase().includes(searchQuery.toLowerCase()) || m.id.toLowerCase().includes(searchQuery.toLowerCase())).length
                })` : 'Jump to Module'}
              </div>
              
              {menuItems
                .filter(m => !searchQuery || m.label.toLowerCase().includes(searchQuery.toLowerCase()) || m.id.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(m => (
                  <div 
                    key={m.id} 
                    className="ms-erp-omnibar-item" 
                    onClick={() => { setShowOmnibar(false); setAppSubView(m.id); setSearchQuery(''); }}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', borderRadius: '8px', transition: 'background 0.15s ease' }}
                  >
                    <div style={{ background: '#f1f5f9', padding: '8px', borderRadius: '8px', color: '#2563eb', display: 'flex' }}>
                      {m.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0f172a' }}>{m.label}</div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Open {m.label} Module</div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#2563eb', background: '#eff6ff', border: '1px solid #bfdbfe', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                      Jump ↵
                    </span>
                  </div>
                ))}

              {menuItems.filter(m => !searchQuery || m.label.toLowerCase().includes(searchQuery.toLowerCase()) || m.id.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
                  No module found matching "{searchQuery}". Try "tasks", "quote", "inventory", or "users".
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Modal */}
      {showShortcutsModal && (
        <div 
          style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 120, padding: '20px' }}
          onClick={() => setShowShortcutsModal(false)}
        >
          <div 
            style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', width: '100%', maxWidth: '480px', overflow: 'hidden' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ padding: '18px 22px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={18} color="#2563eb" />
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Keyboard Shortcuts</h3>
              </div>
              <button 
                onClick={() => setShowShortcutsModal(false)}
                style={{ border: 'none', background: '#f1f5f9', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
              >
                ESC
              </button>
            </div>

            <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { key: 'Ctrl + K', action: 'Global Spotlight & Module Search' },
                { key: 'Alt + 1', action: 'Jump to Executive Overview' },
                { key: 'Alt + 2', action: 'Jump to Sprint Tasks & Kanban' },
                { key: 'Alt + 3', action: 'Jump to Proposals & Quotations' },
                { key: 'Alt + 4', action: 'Jump to Enterprise Inventory' },
                { key: 'Esc', action: 'Close any Modal / Omnibar / Drawer' }
              ].map((s, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: idx < 5 ? '1px solid #f8fafc' : 'none' }}>
                  <span style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 500 }}>{s.action}</span>
                  <span style={{ background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '3px 8px', fontSize: '0.74rem', fontWeight: 700, color: '#0f172a', fontFamily: 'monospace' }}>
                    {s.key}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ background: '#f8fafc', padding: '12px 22px', borderTop: '1px solid #f1f5f9', textAlign: 'right' }}>
              <button 
                onClick={() => setShowShortcutsModal(false)}
                className="ms-btn-fluent ms-btn-fluent-primary"
                style={{ padding: '6px 16px', fontSize: '0.82rem' }}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
