import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, Legend 
} from 'recharts';
import toast from 'react-hot-toast';
import { 
  FolderKanban, CheckSquare, TrendingUp, Server, FileText, 
  ExternalLink, Plus, Search, Filter, ShieldCheck, Activity, 
  ArrowUpRight, Clock, Users, Database, Layers, Sparkles, RefreshCw
} from 'lucide-react';

const INITIAL_PROJECTS = [
  {
    id: 'PRJ-101',
    client: 'Surat Textiles Mills',
    product: 'Garment & Apparel ERP Suite',
    category: 'Manufacturing ERP',
    lead: 'Rahul Patel',
    progress: 88,
    status: 'Live Production',
    health: '99.9% Uptime',
    sla: 'Active SLA',
    url: '/products/his-simple-erp-garment'
  },
  {
    id: 'PRJ-102',
    client: 'MedLife Synchem Formulations',
    product: 'Pharma Batch & Expiry ERP',
    category: 'Pharma ERP',
    lead: 'Priya Sharma',
    progress: 92,
    status: 'QA & Staging',
    health: 'All Tests Passed',
    sla: 'SLA Deployment',
    url: '/products/his-simple-erp-pharma'
  },
  {
    id: 'PRJ-103',
    client: 'Express Cargo Logistics',
    product: 'Logistics Fleet & Freight ERP',
    category: 'Supply Chain',
    lead: 'Amit Jain',
    progress: 68,
    status: 'Active Sprint',
    health: 'GPS Syncing',
    sla: 'Sprint 14',
    url: '/products/his-transport'
  },
  {
    id: 'PRJ-104',
    client: 'Apex FMCG Distributors',
    product: 'Van Sales & Depot Management',
    category: 'Distribution ERP',
    lead: 'Vikram Joshi',
    progress: 100,
    status: 'Live Production',
    health: '100% Synced',
    sla: 'Annual AMC',
    url: '/products/his-fmcg-logistics'
  },
  {
    id: 'PRJ-105',
    client: 'CityMart Supermarkets',
    product: 'Retail Multi-Store Barcode POS',
    category: 'Retail POS',
    lead: 'Sanjay Kumar',
    progress: 45,
    status: 'In Development',
    health: 'Sprint Planning',
    sla: 'Sprint 06',
    url: '/products/his-retail'
  },
];

export default function OverviewTab({ 
  activeProject, 
  projects = [], 
  selectedPeriod = 'This Month', 
  setSelectedPeriod,
  userRole = 'admin',
  activeRole
}) {
  const currentRole = String(activeRole || userRole || localStorage.getItem('user_role') || 'admin').toLowerCase();
  const isStudent = currentRole.includes('stud') || currentRole.includes('intern');
  const isClient = currentRole.includes('client') || currentRole.includes('cust') || currentRole.includes('user');
  const isEmployee = currentRole.includes('emp') || currentRole.includes('staff') || currentRole.includes('dev');
  const [clientProjects, setClientProjects] = useState(INITIAL_PROJECTS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newProject, setNewProject] = useState({
    client: '',
    product: 'Garment & Apparel ERP Suite',
    category: 'Manufacturing ERP',
    lead: 'Rahul Patel'
  });

  // Dynamic Telemetry by Timeframe (HiSoft Analytics style)
  const PERIOD_METRICS = {
    'Today': {
      workspaces: '14',
      workspacesDelta: '3 Synced Today',
      workspacesPercent: 92,
      workspacesSubtitle: 'Garment, Pharma, Cargo active',
      deliverables: '9',
      deliverablesDelta: 'Target: 8 (Exceeded)',
      deliverablesPercent: 100,
      deliverablesSubtitle: '7 Done • 2 In Review',
      billings: '₹48,500',
      billingsDelta: 'Collected Today',
      billingsPercent: 96,
      billingsSubtitle: '3 Invoices Cleared',
      uptime: '100%',
      uptimeDelta: 'Zero Latency',
      uptimePercent: 100,
      uptimeSubtitle: 'Avg Latency: 16ms'
    },
    'This Week': {
      workspaces: '14',
      workspacesDelta: '+1 Onboarding',
      workspacesPercent: 90,
      workspacesSubtitle: 'Production clusters synced',
      deliverables: '24',
      deliverablesDelta: 'Sprint 14 in progress',
      deliverablesPercent: 78,
      deliverablesSubtitle: '18 Done • 6 In Review',
      billings: '₹4.85L',
      billingsDelta: '↑ 18.2% WoW',
      billingsPercent: 88,
      billingsSubtitle: 'Target: ₹5.5L',
      uptime: '99.99%',
      uptimeDelta: 'Optimal',
      uptimePercent: 99,
      uptimeSubtitle: 'Avg Latency: 19ms'
    },
    'This Month': {
      workspaces: '14',
      workspacesDelta: '+2 This Month',
      workspacesPercent: 92,
      workspacesSubtitle: 'Garment, Pharma, Cargo',
      deliverables: '52',
      deliverablesDelta: 'Ahead of SLA',
      deliverablesPercent: 84,
      deliverablesSubtitle: '38 Done • 14 In Review',
      billings: '₹18.4L',
      billingsDelta: '↑ 16.2% MoM',
      billingsPercent: 91,
      billingsSubtitle: 'Target: ₹20L',
      uptime: '99.98%',
      uptimeDelta: 'Optimal',
      uptimePercent: 99,
      uptimeSubtitle: 'Avg Response: 22ms'
    },
    'Quarter': {
      workspaces: '14',
      workspacesDelta: '32 All-time Deployments',
      workspacesPercent: 95,
      workspacesSubtitle: '100% Retained Clients',
      deliverables: '168',
      deliverablesDelta: 'Q3 Milestones Passed',
      deliverablesPercent: 94,
      deliverablesSubtitle: '142 Done • 26 In Review',
      billings: '₹56.2L',
      billingsDelta: '↑ 24.5% YoY',
      billingsPercent: 95,
      billingsSubtitle: 'Target: ₹55L (Exceeded)',
      uptime: '99.96%',
      uptimeDelta: 'Zero Outages',
      uptimePercent: 98,
      uptimeSubtitle: '99.96% SLA Met'
    }
  };

  const currentMetrics = PERIOD_METRICS[selectedPeriod] || PERIOD_METRICS['This Month'];

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [activeProject]);

  const handleExport = () => {
    setIsExporting(true);
    toast.success("Compiling Hyper Info Soft Executive Operations Report (PDF)...");
    setTimeout(() => {
      setIsExporting(false);
      toast.success("Executive Report downloaded successfully!");
    }, 2000);
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.client) return;
    const item = {
      id: `PRJ-${100 + clientProjects.length + 1}`,
      client: newProject.client,
      product: newProject.product,
      category: newProject.category,
      lead: newProject.lead,
      progress: 15,
      status: 'In Development',
      health: 'Setup Initialized',
      sla: 'Sprint 01',
      url: '/products'
    };
    setClientProjects([item, ...clientProjects]);
    setNewProject({ client: '', product: 'Garment & Apparel ERP Suite', category: 'Manufacturing ERP', lead: 'Rahul Patel' });
    setShowNewModal(false);
    toast.success("New Client Project Workspace created successfully!");
  };

  const filteredProjects = clientProjects.filter(p => {
    const matchesFilter = filter === 'All' || p.status === filter;
    const matchesSearch = p.client.toLowerCase().includes(search.toLowerCase()) || 
                          p.product.toLowerCase().includes(search.toLowerCase()) || 
                          p.lead.toLowerCase().includes(search.toLowerCase()) ||
                          p.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const revenueData = [
    { name: 'Mon', revenue: 64000, infraCost: 18000 },
    { name: 'Tue', revenue: 82000, infraCost: 21000 },
    { name: 'Wed', revenue: 95000, infraCost: 22000 },
    { name: 'Thu', revenue: 78000, infraCost: 19000 },
    { name: 'Fri', revenue: 112000, infraCost: 24000 },
    { name: 'Sat', revenue: 128000, infraCost: 25000 },
    { name: 'Sun', revenue: 71000, infraCost: 17000 }
  ];

  const sprintVelocity = [
    { name: 'Sprint 11', completed: 34, target: 30 },
    { name: 'Sprint 12', completed: 42, target: 40 },
    { name: 'Sprint 13', completed: 48, target: 45 },
    { name: 'Sprint 14', completed: 52, target: 50 }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Live Production':
        return { bg: '#dcfce7', color: '#15803d', border: '#bbf7d0', dot: '#16a34a' };
      case 'QA & Staging':
        return { bg: '#e0f2fe', color: '#0284c7', border: '#bae6fd', dot: '#0284c7' };
      case 'Active Sprint':
        return { bg: '#fef3c7', color: '#b45309', border: '#fde68a', dot: '#d97706' };
      case 'In Development':
        return { bg: '#f3e8ff', color: '#7e22ce', border: '#e9d5ff', dot: '#9333ea' };
      default:
        return { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0', dot: '#64748b' };
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '24px 32px' }}>
        <div style={{ width: '280px', height: '32px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '20px' }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{ height: '140px', background: '#f1f5f9', borderRadius: '16px' }}></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px 32px 40px' }}>
      
      {/* ── 1. TOP EXECUTIVE COMMAND HEADER ── */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '28px', 
        flexWrap: 'wrap', 
        gap: '16px',
        background: '#ffffff',
        padding: '20px 24px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ 
              background: '#eff6ff', 
              color: '#0067b8', 
              border: '1px solid #bfdbfe', 
              padding: '3px 10px', 
              borderRadius: '999px', 
              fontSize: '0.74rem', 
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              ● Real-Time Telemetry
            </span>
            <span style={{ color: '#64748b', fontSize: '0.82rem', fontWeight: 600 }}>
              Cloud ERP & Enterprise Software Deployments
            </span>
          </div>

          <div style={{ fontSize: '1.25rem', color: '#0f172a', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Infrastructure & Operations Telemetry
          </div>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>
            Real-time health, sprint deliverables, and SLA uptime across all client ERP deployments
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            style={{ 
              background: 'linear-gradient(135deg, #0067b8 0%, #2563eb 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              boxShadow: '0 4px 12px rgba(0, 103, 184, 0.25)'
            }}
          >
            <FileText size={16} />
            <span>{isExporting ? 'Generating Report...' : 'Export Executive PDF'}</span>
          </button>
        </div>
      </div>

      {/* ── 1.5 REAL-TIME ENTERPRISE CLOUD DIAGNOSTICS STRIP ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '10px 18px',
        marginBottom: '24px',
        fontSize: '0.8rem',
        color: '#475569',
        flexWrap: 'wrap',
        gap: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={16} color="#16a34a" />
          <span style={{ fontWeight: 600, color: '#0f172a' }}>Security Shield:</span>
          <span style={{ color: '#16a34a', fontWeight: 600 }}>Active (TLS 1.3 / Strict CSP)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Server size={16} color="#0284c7" />
          <span style={{ fontWeight: 600, color: '#0f172a' }}>Cloud Region:</span>
          <span>AWS Asia Pacific (Mumbai ap-south-1)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Database size={16} color="#8b5cf6" />
          <span style={{ fontWeight: 600, color: '#0f172a' }}>Database Pool:</span>
          <span>Connected • 0.8ms Query Latency</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} color="#f59e0b" />
          <span style={{ fontWeight: 600, color: '#0f172a' }}>Active Period:</span>
          <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '2px 9px', borderRadius: '4px', fontWeight: 700, fontSize: '0.76rem' }}>{selectedPeriod}</span>
        </div>
      </div>

      {/* ── 2. TOP 4 HIGH-IMPACT ENTERPRISE KPI CARDS (HISOFT / STRIPE STYLE) ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '28px'
      }}>
        {/* KPI 1: Active Deployments */}
        <div 
          onClick={() => {
            setFilter('All');
            toast.success("Filtered to All Client Deployments");
          }}
          style={{
            background: 'linear-gradient(145deg, #ffffff 0%, #f0f9ff 100%)',
            borderRadius: '16px',
            padding: '22px',
            border: filter === 'All' ? '2px solid #0284c7' : '1px solid #bae6fd',
            boxShadow: '0 4px 16px -2px rgba(14, 165, 233, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(14, 165, 233, 0.16)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px -2px rgba(14, 165, 233, 0.08)'; }}
          title="Click to view all workspaces"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
              Active Client Workspaces
            </span>
            <div style={{
              width: '38px', height: '38px', borderRadius: '10px', background: '#e0f2fe', color: '#0284c7',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <FolderKanban size={19} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>
                {currentMetrics.workspaces}
              </div>
              <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '6px' }}>
                {currentMetrics.workspacesDelta}
              </span>
            </div>
            {/* SVG Sparkline */}
            <svg width="60" height="26" viewBox="0 0 60 26" fill="none">
              <path d="M2 20 L14 16 L28 18 L42 8 L58 4" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ width: '100%', height: '5px', background: '#e0f2fe', borderRadius: '4px', overflow: 'hidden', marginTop: '12px' }}>
            <div style={{ width: `${currentMetrics.workspacesPercent}%`, height: '100%', background: '#0284c7', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{currentMetrics.workspacesPercent}% Production Health</span>
            <span>{currentMetrics.workspacesSubtitle}</span>
          </div>
        </div>

        {/* KPI 2: Sprint Work Items */}
        <div 
          onClick={() => {
            setFilter('Active Sprint');
            toast.success("Filtered to Active Sprint Deliverables");
          }}
          style={{
            background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
            borderRadius: '16px',
            padding: '22px',
            border: filter === 'Active Sprint' ? '2px solid #16a34a' : '1px solid #bbf7d0',
            boxShadow: '0 4px 16px -2px rgba(16, 185, 129, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(16, 185, 129, 0.16)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px -2px rgba(16, 185, 129, 0.08)'; }}
          title="Click to filter Active Sprint projects"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#15803d', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
              Sprint Deliverables
            </span>
            <div style={{
              width: '38px', height: '38px', borderRadius: '10px', background: '#dcfce7', color: '#16a34a',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <CheckSquare size={19} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>
                {currentMetrics.deliverables}
              </div>
              <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '6px' }}>
                {currentMetrics.deliverablesDelta}
              </span>
            </div>
            {/* SVG Sparkline */}
            <svg width="60" height="26" viewBox="0 0 60 26" fill="none">
              <path d="M2 22 L16 19 L30 14 L44 9 L58 3" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ width: '100%', height: '5px', background: '#dcfce7', borderRadius: '4px', overflow: 'hidden', marginTop: '12px' }}>
            <div style={{ width: `${currentMetrics.deliverablesPercent}%`, height: '100%', background: '#16a34a', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{currentMetrics.deliverablesSubtitle}</span>
            <span>Sprint 14</span>
          </div>
        </div>

        {/* KPI 3: Monthly Client Billings */}
        <div 
          onClick={() => {
            setFilter('Live Production');
            toast.success("Filtered to Live Production Billings");
          }}
          style={{
            background: 'linear-gradient(145deg, #ffffff 0%, #faf5ff 100%)',
            borderRadius: '16px',
            padding: '22px',
            border: filter === 'Live Production' ? '2px solid #9333ea' : '1px solid #e9d5ff',
            boxShadow: '0 4px 16px -2px rgba(168, 85, 247, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(168, 85, 247, 0.16)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px -2px rgba(168, 85, 247, 0.08)'; }}
          title="Click to filter Live Production accounts"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#7e22ce', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
              {isStudent ? 'Coursework & Lab Score' : isClient ? 'Account & Proposals' : isEmployee ? 'Sprint Time Logged' : `Enterprise Revenue (${selectedPeriod})`}
            </span>
            <div style={{
              width: '38px', height: '38px', borderRadius: '10px', background: '#f3e8ff', color: '#9333ea',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <TrendingUp size={19} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>
                {isStudent ? '88%' : isClient ? '₹48,500' : isEmployee ? '38.5 hrs' : currentMetrics.billings}
              </div>
              <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '6px' }}>
                {isStudent ? 'Grade: A+' : isClient ? 'SLA Cleared' : isEmployee ? '96% Target' : currentMetrics.billingsDelta}
              </span>
            </div>
            {/* SVG Sparkline */}
            <svg width="60" height="26" viewBox="0 0 60 26" fill="none">
              <path d="M2 22 L15 17 L28 19 L42 11 L58 4" stroke="#9333ea" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ width: '100%', height: '5px', background: '#f3e8ff', borderRadius: '4px', overflow: 'hidden', marginTop: '12px' }}>
            <div style={{ width: `${currentMetrics.billingsPercent}%`, height: '100%', background: '#9333ea', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{isStudent ? '12 of 14 Submissions' : isClient ? 'Active Service Retainer' : isEmployee ? '8 Tasks Completed' : `${currentMetrics.billingsPercent}% of Target`}</span>
            <span>{isStudent ? 'Syllabus v4.2' : isClient ? 'Next Invoice: 1st' : isEmployee ? 'Sprint 14' : currentMetrics.billingsSubtitle}</span>
          </div>
        </div>

        {/* KPI 4: Infrastructure SLA */}
        <div 
          onClick={() => {
            toast.success("Cloud Health: All 6 microservice clusters running at 99.98% SLA (0 errors)");
          }}
          style={{
            background: 'linear-gradient(145deg, #ffffff 0%, #fff7ed 100%)',
            borderRadius: '16px',
            padding: '22px',
            border: '1px solid #fed7aa',
            boxShadow: '0 4px 16px -2px rgba(249, 115, 22, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(249, 115, 22, 0.16)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px -2px rgba(249, 115, 22, 0.08)'; }}
          title="Click to check cluster latency"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#c2410c', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
              Cloud Systems Uptime
            </span>
            <div style={{
              width: '38px', height: '38px', borderRadius: '10px', background: '#ffedd5', color: '#ea580c',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Server size={19} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>
                {currentMetrics.uptime}
              </div>
              <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '6px' }}>
                {currentMetrics.uptimeDelta}
              </span>
            </div>
            {/* SVG Sparkline */}
            <svg width="60" height="26" viewBox="0 0 60 26" fill="none">
              <path d="M2 12 L14 12 L28 10 L42 12 L58 10" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ width: '100%', height: '5px', background: '#ffedd5', borderRadius: '4px', overflow: 'hidden', marginTop: '12px' }}>
            <div style={{ width: `${currentMetrics.uptimePercent}%`, height: '100%', background: '#ea580c', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{currentMetrics.uptimeSubtitle}</span>
            <span>6 Clusters Healthy</span>
          </div>
        </div>
      </div>

      {/* ── 3. LIVE CLIENT PROJECTS & ERP DEPLOYMENTS TABLE ── */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        padding: '24px',
        marginBottom: '28px',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.04)'
      }}>
        {/* Table Title and Actions */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '20px', 
          flexWrap: 'wrap', 
          gap: '12px' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '10px', background: '#eff6ff', color: '#0067b8',
              display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #bfdbfe'
            }}>
              <Layers size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Active Client Software Deployments
              </h3>
              <p style={{ margin: '2px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                Manage ongoing ERP development sprints, client release pipelines, and live production environments
              </p>
            </div>
          </div>

          <button 
            onClick={() => setShowNewModal(true)}
            style={{
              background: '#0067b8',
              color: '#ffffff',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 10px rgba(0, 103, 184, 0.25)',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#005a9e'}
            onMouseOut={(e) => e.currentTarget.style.background = '#0067b8'}
          >
            <Plus size={16} /> New Client Workspace
          </button>
        </div>

        {/* Search & Status Filters */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          padding: '12px 16px',
          background: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          marginBottom: '20px'
        }}>
          {/* Search Box */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            padding: '8px 14px',
            borderRadius: '8px',
            width: '340px',
            maxWidth: '100%'
          }}>
            <Search size={16} color="#64748b" />
            <input 
              type="text" 
              placeholder="Search Client, Product, or Lead Engineer..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                fontSize: '0.88rem',
                color: '#0f172a',
                background: 'transparent'
              }}
            />
          </div>

          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {['All', 'Live Production', 'QA & Staging', 'Active Sprint', 'In Development'].map(tab => {
              const isActive = filter === tab;
              const count = tab === 'All' 
                ? clientProjects.length 
                : clientProjects.filter(p => p.status === tab).length;

              return (
                <button 
                  key={tab}
                  onClick={() => setFilter(tab)}
                  style={{
                    background: isActive ? '#0067b8' : '#ffffff',
                    color: isActive ? '#ffffff' : '#475569',
                    border: isActive ? '1px solid #0067b8' : '1px solid #cbd5e1',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{tab}</span>
                  <span style={{
                    background: isActive ? 'rgba(255,255,255,0.25)' : '#f1f5f9',
                    color: isActive ? '#ffffff' : '#64748b',
                    fontSize: '0.72rem',
                    padding: '1px 6px',
                    borderRadius: '999px',
                    fontWeight: 800
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Deployments Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', background: '#f8fafc' }}>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Project ID
                </th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Enterprise Client
                </th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  HiSoft Product Suite
                </th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Lead Engineer
                </th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Completion
                </th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Status
                </th>
                <th style={{ padding: '12px 16px', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', textAlign: 'right' }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '36px', color: '#94a3b8', fontSize: '0.92rem' }}>
                    No client projects found matching filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProjects.map(p => {
                  const badge = getStatusBadge(p.status);

                  return (
                    <tr 
                      key={p.id} 
                      style={{ 
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'background 0.15s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = '#f8fafc'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      {/* Project ID */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <span style={{
                          fontFamily: 'monospace',
                          fontSize: '0.84rem',
                          fontWeight: 800,
                          color: '#0067b8',
                          background: '#eff6ff',
                          border: '1px solid #bfdbfe',
                          padding: '4px 10px',
                          borderRadius: '6px'
                        }}>
                          {p.id}
                        </span>
                      </td>

                      {/* Client */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '34px', height: '34px', borderRadius: '8px', background: '#f1f5f9',
                            color: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 800, fontSize: '0.85rem', border: '1px solid #e2e8f0', flexShrink: 0
                          }}>
                            {p.client.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>
                              {p.client}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.78rem' }}>
                              {p.category}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Product Suite */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '0.9rem' }}>
                          {p.product}
                        </div>
                        <span style={{
                          display: 'inline-block', marginTop: '2px', fontSize: '0.72rem',
                          fontWeight: 700, color: '#0284c7', background: '#eff6ff', padding: '2px 8px', borderRadius: '4px'
                        }}>
                          {p.sla}
                        </span>
                      </td>

                      {/* Lead Engineer */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155', fontSize: '0.88rem', fontWeight: 600 }}>
                          <Users size={14} color="#64748b" />
                          <span>{p.lead}</span>
                        </div>
                      </td>

                      {/* Completion Progress Bar */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle', minWidth: '130px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                          <span>{p.progress}%</span>
                          <span style={{ color: '#16a34a', fontSize: '0.72rem' }}>{p.health}</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ 
                            width: `${p.progress}%`, 
                            height: '100%', 
                            background: p.progress === 100 ? '#16a34a' : 'linear-gradient(90deg, #0067b8, #2563eb)',
                            borderRadius: '4px' 
                          }}></div>
                        </div>
                      </td>

                      {/* Status Badge */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          background: badge.bg, color: badge.color, border: `1px solid ${badge.border}`,
                          padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 800
                        }}>
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: badge.dot }} />
                          {p.status}
                        </span>
                      </td>

                      {/* Action Button */}
                      <td style={{ padding: '14px 16px', verticalAlign: 'middle', textAlign: 'right' }}>
                        <button
                          onClick={() => toast.success(`Opening workspace for ${p.client}...`)}
                          style={{
                            background: '#f8fafc',
                            border: '1px solid #cbd5e1',
                            borderRadius: '8px',
                            padding: '6px 14px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: '#0067b8',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseOver={(e) => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
                          onMouseOut={(e) => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                        >
                          <span>Manage</span>
                          <ArrowUpRight size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 4. CLOUD TELEMETRY & SYSTEM HEALTH MONITOR ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '28px'
      }}>
        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>Laravel REST API Gateway</span>
            <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>HEALTHY</span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Throughput: 1,840 req/min • Uptime: 99.99%</div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>SQL Server / Postgres Cluster</span>
            <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>CONNECTED</span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Active Pools: 48 • Replication Lag: 0ms</div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>Indian GST 2.0 & E-Way Portal</span>
            <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>LIVE SYNC</span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Auto IRN Generation • Status: 100% Pass</div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>Redis Cache & Event Stream</span>
            <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>OPTIMAL</span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Memory Used: 34% • Hit Ratio: 98.2%</div>
        </div>
      </div>

      {/* ── 5. CHARTS: REVENUE & VELOCITY ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
        {/* Bar Chart: Revenue vs Infra Cost */}
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '24px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px -2px rgba(0, 0, 0, 0.04)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>
                Enterprise Revenue vs Cloud Infrastructure Cost (₹)
              </h3>
              <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                Weekly software license billing and AWS/DigitalOcean server expenses
              </p>
            </div>
            <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '0.75rem', fontWeight: 700, padding: '4px 10px', borderRadius: '6px' }}>
              Weekly
            </span>
          </div>

          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <RechartsTooltip cursor={{fill: '#f8fafc'}} contentStyle={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
                <Legend />
                <Bar dataKey="revenue" fill="#0067b8" radius={[6, 6, 0, 0]} name="Software Revenue (₹)" />
                <Bar dataKey="infraCost" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Cloud Cost (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart: Sprint Velocity */}
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '24px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px -2px rgba(0, 0, 0, 0.04)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>
                Sprint Engineering Velocity
              </h3>
              <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                Delivered story points vs planned sprint commitments
              </p>
            </div>
            <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '0.75rem', fontWeight: 700, padding: '4px 10px', borderRadius: '6px' }}>
              Story Points
            </span>
          </div>

          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sprintVelocity} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
                <Line type="monotone" dataKey="completed" stroke="#16a34a" strokeWidth={3} dot={{ r: 5, fill: '#16a34a' }} activeDot={{ r: 8 }} name="Points Completed" />
                <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} name="Target Goal" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── 6. MODAL FOR NEW CLIENT WORKSPACE ── */}
      {showNewModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '20px'
        }} onClick={() => setShowNewModal(false)}>
          <div style={{
            background: '#ffffff', borderRadius: '20px', width: '480px', maxWidth: '100%',
            padding: '28px', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h4 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Create New Client Workspace
              </h4>
              <button 
                onClick={() => setShowNewModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', color: '#64748b', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddProject}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Enterprise Client / Company Name
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Reliance Retail Logistics"
                  value={newProject.client}
                  onChange={e => setNewProject({ ...newProject, client: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '8px',
                    border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  HiSoft Product Suite
                </label>
                <select 
                  value={newProject.product}
                  onChange={e => setNewProject({ ...newProject, product: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '8px',
                    border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box'
                  }}
                >
                  <option value="Garment & Apparel ERP Suite">Garment & Apparel ERP Suite</option>
                  <option value="Pharma Batch & Expiry ERP">Pharma Batch & Expiry ERP</option>
                  <option value="Logistics Fleet & Freight ERP">Logistics Fleet & Freight ERP</option>
                  <option value="Van Sales & Depot Management">Van Sales & Depot Management</option>
                  <option value="Retail Multi-Store Barcode POS">Retail Multi-Store Barcode POS</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Lead Solution Architect
                </label>
                <select 
                  value={newProject.lead}
                  onChange={e => setNewProject({ ...newProject, lead: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '8px',
                    border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box'
                  }}
                >
                  <option value="Rahul Patel">Rahul Patel (Head of Engineering)</option>
                  <option value="Priya Sharma">Priya Sharma (Product Manager)</option>
                  <option value="Amit Jain">Amit Jain (Client Success Lead)</option>
                  <option value="Sanjay Kumar">Sanjay Kumar (Founder & CEO)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  onClick={() => setShowNewModal(false)}
                  style={{
                    background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '10px 18px',
                    borderRadius: '8px', fontWeight: 600, cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{
                    background: '#0067b8', color: '#ffffff', border: 'none', padding: '10px 22px',
                    borderRadius: '8px', fontWeight: 700, cursor: 'pointer'
                  }}
                >
                  Initialize Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
