import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import ImagePaginationShowcase from '../components/common/ImagePaginationShowcase.jsx';
import { usePageContent } from '../lib/usePageContent.js';
import {
  Award, ShieldCheck, Zap, Users, Globe, Building2,
  TrendingUp, CheckCircle2, Target, Eye, Sparkles,
  Clock, ArrowRight, Layers, Cpu, Server, Lock,
  HeartHandshake, ChevronRight, Phone, MessageSquare,
  Calendar, Laptop, Database, Cloud, FileText, Check,
  X, MapPin, BadgeCheck, Factory, Truck, Briefcase, Activity, RefreshCw,
  Quote, Star, UserCheck, ChevronDown, Download, ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AboutPage() {
  const navigate = useNavigate();
  const { getSection } = usePageContent('about');

  const heroData = getSection('hero', {});
  const metricsData = getSection('metrics', {});
  const advantagesData = getSection('advantages', {});
  const complianceData = getSection('compliance', {});

  // Interactive Timeline State
  const [selectedYear, setSelectedYear] = useState('2026');

  // Interactive Tech Stack Category Tab
  const [techTab, setTechTab] = useState('all');

  // Interactive Live Enterprise Console Widget State
  const [heroWidgetTab, setHeroWidgetTab] = useState('mfg');
  const [liveOutput, setLiveOutput] = useState(2840);
  const [liveLatency, setLiveLatency] = useState(12);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncedMsg, setSyncedMsg] = useState('');

  // ── HiSoft CMS Simulation State ──
  const [cmsLeadCount, setCmsLeadCount] = useState(142);
  const [lastLeadName, setLastLeadName] = useState('Dr. Priya Mehta (Apollo Clinic, Indore)');
  const [isSimulatingLead, setIsSimulatingLead] = useState(false);
  const [leadSimMsg, setLeadSimMsg] = useState('');

  const triggerSimulateLead = () => {
    setIsSimulatingLead(true);
    setLiveLatency(7);
    const demoLeads = [
      'Dr. Priya Mehta (Apollo Clinic, Indore)',
      'Aakash Singhal (TexFab Garments, Jabalpur)',
      'Sunil Verma (CarePharma Wholesale, Bhopal)',
      'Meera Nair (Global Tours & Fleet)',
      'Vikram Seth (Prime Retail POS, Gwalior)'
    ];
    const picked = demoLeads[Math.floor(Math.random() * demoLeads.length)];
    setLastLeadName(picked);
    setCmsLeadCount(prev => prev + 1);
    setLeadSimMsg(`✓ Lead Synced to CMS Backend: ${picked}`);
    toast.success(`⚡ Live CMS Event: Inbound lead captured for ${picked}!`);

    setTimeout(() => {
      setIsSimulatingLead(false);
    }, 600);
    setTimeout(() => {
      setLeadSimMsg('');
    }, 3500);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOutput(prev => prev >= 2990 ? 2810 : prev + Math.floor(Math.random() * 2) + 1);
      setLiveLatency(10 + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const triggerLiveSync = () => {
    setIsSyncing(true);
    setSyncedMsg('Syncing...');
    setTimeout(() => {
      setIsSyncing(false);
      setSyncedMsg('Synced (9ms)');
      setTimeout(() => setSyncedMsg(''), 2200);
    }, 500);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.45, ease: 'easeOut' }
  };

  const defaultMetrics = [
    { value: '14+', label: 'Years in Tech', sub: 'Est. 2010', icon: Calendar, color: '#0284c7' },
    { value: '500+', label: 'Enterprises Powered', sub: 'Across 12+ States', icon: Building2, color: '#2563eb' },
    { value: '₹500Cr+', label: 'Annual Transactions', sub: 'Processed Securely', icon: TrendingUp, color: '#10b981' },
    { value: '99.98%', label: 'System Availability', sub: 'Zero-Downtime Architecture', icon: Zap, color: '#f59e0b' },
    { value: '< 4h', label: 'Guaranteed SLA', sub: 'Direct Senior Architects', icon: Clock, color: '#8b5cf6' }
  ];

  const metrics = (metricsData?.items && Array.isArray(metricsData.items) && metricsData.items.length > 0)
    ? metricsData.items.map((m, i) => ({
        ...defaultMetrics[i % defaultMetrics.length],
        ...m
      }))
    : defaultMetrics;

  const timelineMilestones = [
    {
      year: '2010',
      tag: 'FOUNDATION',
      title: 'Humble Beginnings & Vision',
      desc: 'Founded in Jabalpur, Madhya Pradesh by passionate software engineers aiming to digitize manual factory ledgers, inventory books, and raw material tracking for central Indian manufacturers.',
      stat: 'First 10 Factories Automated'
    },
    {
      year: '2015',
      tag: 'ENTERPRISE ERP',
      title: 'HiSoft ERP Suite Launch',
      desc: 'Launched our flagship unified ERP engine covering Finance, Inventory, HRMS, and Production Planning. Adopted by leading fabrication, steel, and chemical plants.',
      stat: '50+ Industrial Plants'
    },
    {
      year: '2019',
      tag: 'GOVT SYNC',
      title: 'Real-Time GST 2.0 & E-Way Engine',
      desc: 'Pioneered zero-delay direct integration with Indian GST & E-Way Bill government portals, eliminating duplicate data entry and manual reconciliation.',
      stat: '₹100Cr+ Automated Invoicing'
    },
    {
      year: '2023',
      tag: 'AI & CLOUD',
      title: 'AI Predictive Demand Engine',
      desc: 'Integrated machine-learning demand forecasting, intelligent procurement triggers, and mobile native apps for shop-floor supervisors and executive directors.',
      stat: '300+ Enterprise Deployments'
    },
    {
      year: '2026',
      tag: 'GLOBAL SCALE',
      title: 'HiSoft Next-Gen Multi-Tenant Platform',
      desc: 'A full-stack modular ecosystem built with React 19, distributed microservices, and ISO 9001:2015 certification, empowering 500+ enterprises with sub-second responsiveness.',
      stat: '500+ Active Enterprises'
    }
  ];

  const activeTimeline = timelineMilestones.find(t => t.year === selectedYear) || timelineMilestones[4];

  const coreValues = [
    {
      icon: Zap,
      color: '#0284c7',
      title: 'Zero Bloat Engineering',
      desc: 'We reject bloated, fragile legacy code. Every line of our software is built for high execution speed, clean architecture, and instant database response.'
    },
    {
      icon: ShieldCheck,
      color: '#10b981',
      title: 'Built for Indian Realities',
      desc: 'From GST 2.0 e-invoicing and E-Way bills to karigar piece rates, complex multi-branch godowns, and Indian banking integrations, our software speaks your operational language.'
    },
    {
      icon: Lock,
      color: '#8b5cf6',
      title: 'Fortress Security Standard',
      desc: 'ISO 9001:2015 certified workflows, AES-256 cloud encryption, role-based access control (RBAC), and automated daily redundant snapshot backups.'
    },
    {
      icon: HeartHandshake,
      color: '#f59e0b',
      title: 'Direct Engineer Support',
      desc: 'No endless AI chatbot loops or clueless call centers. You get direct on-call access to real solution architects and dedicated on-site deployment engineers.'
    }
  ];

  const techStackList = [
    { name: 'React 19 & Vite', category: 'frontend', role: 'Lightning-fast client UI with sub-second page transitions', icon: Laptop, color: '#38bdf8' },
    { name: 'Laravel API Engine', category: 'backend', role: 'High-throughput enterprise RESTful API & robust middleware', icon: Server, color: '#ef4444' },
    { name: 'PostgreSQL 16', category: 'database', role: 'ACID-compliant transactional integrity for financial ledgers', icon: Database, color: '#3b82f6' },
    { name: 'Redis In-Memory Cache', category: 'database', role: 'Sub-millisecond data caching for real-time dashboards & queues', icon: Zap, color: '#dc2626' },
    { name: 'Docker & Microservices', category: 'cloud', role: 'Containerized deployment pods with zero-downtime rolling updates', icon: Layers, color: '#0284c7' },
    { name: 'AWS & Encrypted Vault', category: 'cloud', role: 'AES-256 automated snapshot storage & disaster recovery clusters', icon: Cloud, color: '#f59e0b' }
  ];

  const filteredTech = techTab === 'all' 
    ? techStackList 
    : techStackList.filter(t => t.category === techTab);

  const complianceStandards = [
    {
      badge: 'ISO CERTIFIED',
      title: 'ISO 9001:2015',
      subtitle: 'International Quality Management Standard',
      desc: 'Rigorous engineering methodologies, comprehensive documentation, and audit-ready product life cycles.'
    },
    {
      badge: 'GOVT RECOGNIZED',
      title: 'GST 2.0 & E-Invoice',
      subtitle: 'Direct Govt. Tax Portal Synchronization',
      desc: 'Instant IRN generation, automated QR codes, and 100% compliant e-way billing without third-party plugins.'
    },
    {
      badge: 'GOVT. OF INDIA',
      title: 'MSME Registered',
      subtitle: 'Certified Enterprise Software Developer',
      desc: 'Officially registered under the Ministry of Micro, Small and Medium Enterprises, Govt. of India.'
    },
    {
      badge: 'ENCRYPTION VAULT',
      title: '256-Bit SSL/TLS & RBAC',
      subtitle: 'Bank-Grade Cryptographic Security',
      desc: 'End-to-end encrypted sessions, salted credential vaults, and fine-grained role-based permissions.'
    }
  ];

  const comparisonPoints = [
    {
      feature: 'Indian Tax & Operational Engine',
      hisoft: '100% native GST 2.0, automated E-Way bills, e-invoicing & karigar piece-rate tracking built-in.',
      competitor: 'Requires expensive third-party plugins, fragile connectors & frequent sync failures.'
    },
    {
      feature: 'Performance & Execution Speed',
      hisoft: 'Sub-second page responses and instant ledger generation powered by React 19 & Redis.',
      competitor: 'Heavy legacy architecture taking 10-30 seconds to fetch standard balance sheets.'
    },
    {
      feature: 'Direct On-Site & Architect SLA',
      hisoft: 'Guaranteed < 4 hour response time with direct senior engineer access & on-premise visits.',
      competitor: 'Impersonal outsourced helpdesk queues and days of waiting for basic tickets.'
    },
    {
      feature: 'Implementation Timeframe',
      hisoft: 'Live deployment & staff onboarding in 2 to 4 weeks with zero factory downtime.',
      competitor: 'Protracted 6 to 18 months rollouts causing major operational disruption.'
    },
    {
      feature: 'Total Cost of Ownership (TCO)',
      hisoft: 'Transparent, zero-bloat modular pricing with perpetual enterprise ownership options.',
      competitor: 'Exorbitant recurring per-seat fees, costly version upgrades & mandatory consulting hours.'
    }
  ];

  // Industry Sectors We Power
  const [activeIndustry, setActiveIndustry] = useState('mfg');
  const industrySectors = [
    {
      id: 'mfg',
      name: 'Manufacturing & Steel',
      icon: Factory,
      tag: 'HEAVY ENGINEERING',
      headline: 'Engineered for Heat Cycles, Scrap Loss & Shopfloor Karigars',
      desc: 'Seamlessly tracks heat batches, melting loss percentage, billet-to-bar yield, and daily piece-rate wages with biometric attendance linking.',
      stats: [
        { label: 'Yield Accuracy', val: '99.4%' },
        { label: 'Scrap Reduction', val: '14%' },
        { label: 'Monthly Reconciled', val: '₹120Cr+' }
      ],
      features: ['Heat & Batch Ledger', 'Automatic Billets Cutting Slip', 'Weightbridge IoT Integration', 'Karigar Piece-Rate Pay']
    },
    {
      id: 'fmcg',
      name: 'FMCG & Cold Storage',
      icon: Truck,
      tag: 'SUPPLY CHAIN',
      headline: 'Multi-Chamber Godown Tracking with Strict Batch Expiry',
      desc: 'First-In-First-Out (FIFO) automated dispatch queues, moisture loss adjustments, and live temperature/humidity telemetric logs.',
      stats: [
        { label: 'Stock Visibility', val: 'Real-time' },
        { label: 'Zero-Expiry Spoilage', val: '99.8%' },
        { label: 'Dispatch Speed', val: '< 15 mins' }
      ],
      features: ['Chamber-Wise Stacking', 'Auto Expiry Alert & Quarantine', 'Farmer / Trader Rent Invoicing', 'E-Way Bill Auto-Attach']
    },
    {
      id: 'textile',
      name: 'Textiles & Fabrication',
      icon: Layers,
      tag: 'CUSTOM PRODUCTION',
      headline: 'Yarn to Finished Fabric Lifecycle with Job-Work Tracking',
      desc: 'Complete control over grey fabric issue, dyeing house shrinkage loss, finishing passes, and piece-by-piece barcode tracking.',
      stats: [
        { label: 'Job-Work Sync', val: '100%' },
        { label: 'Wastage Cut', val: '9.2%' },
        { label: 'Live Looms Monitored', val: '1,400+' }
      ],
      features: ['Dyeing House Ledger', 'Taka & Meterage Barcoding', 'Challan to Tax Invoice Merge', 'Sub-Contractor Reconciliation']
    },
    {
      id: 'chem',
      name: 'Pharma & Chemicals',
      icon: ShieldCheck,
      tag: 'REGULATORY COMPLIANCE',
      headline: 'GMP & FDA Audit-Ready Batch Traceability from Raw to Pack',
      desc: 'Dual-signoff quality control (QC) certificates of analysis (COA), quarantine lockouts, and backward recall tracking in under 60 seconds.',
      stats: [
        { label: 'Audit Readiness', val: '100%' },
        { label: 'Recall Latency', val: '< 60 sec' },
        { label: 'Active Formulations', val: '2,800+' }
      ],
      features: ['COA Auto-Generation', 'Quarantine Vault Lockout', 'Electronic Batch Records (eBR)', 'Schedule H Compliance']
    }
  ];

  // Leadership & Senior Architects
  const leadershipTeam = [
    {
      name: 'Rakesh Verma',
      role: 'Founder & Chief Enterprise Architect',
      exp: '18+ Yrs in Industrial ERP',
      bio: 'Pioneered custom ERP architectures for 200+ factories across central India. Deep authority in GST algorithms, database query optimization, and shopfloor automation.',
      tags: ['ERP Architecture', 'GST 2.0 Engine', 'Database Tuning']
    },
    {
      name: 'Amitabh Sharma',
      role: 'VP — Engineering & Cloud Infrastructure',
      exp: '14+ Yrs in Distributed Systems',
      bio: 'Heads high-throughput PostgreSQL microservices, Redis caching vaults, and zero-downtime containerized deployments for high-volume transactions.',
      tags: ['React 19 & Vite', 'PostgreSQL Clusters', 'Docker & Vault']
    },
    {
      name: 'Priyanka Patel',
      role: 'Director of Enterprise Client Solutions',
      exp: '12+ Yrs in Industrial Onboarding',
      bio: 'Oversees on-site plant deployments, staff digital training, and guaranteed < 4 hour SLA resolution desks across 12+ Indian states.',
      tags: ['On-Premises Rollout', 'Plant User Training', '4-Hour SLA Desk']
    }
  ];

  // Verified Client Testimonials
  const testimonials = [
    {
      quote: 'Before HiSoft, our month-end ledger reconciliation across 4 fabrication units took 7 whole days. With their real-time engine, it now finishes in under 2 hours with zero mismatch.',
      name: 'Suresh Agrawal',
      designation: 'Managing Director',
      company: 'Central Alloys & Fabrication Ltd, MP',
      rating: 5,
      sector: 'Steel & Fabrication'
    },
    {
      quote: 'The direct GST 2.0 integration is a lifesaver. We generate 450+ e-invoices and e-way bills daily without a single portal error or penalty in the past 4 years.',
      name: 'Rajesh Kulkarni',
      designation: 'Chief Financial Officer',
      company: 'Apex Supply Logistics, Maharashtra',
      rating: 5,
      sector: 'Logistics & Warehousing'
    },
    {
      quote: 'Unlike big foreign ERPs that force complex American processes on Indian factories, HiSoft feels like it was custom-coded sitting right on our manufacturing shopfloor.',
      name: 'Harish Mehta',
      designation: 'Executive Director',
      company: 'Mehta Textile Mills, Gujarat',
      rating: 5,
      sector: 'Textiles & Processing'
    }
  ];

  // Interactive Frequently Asked Questions
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    {
      q: 'How long does a full HiSoft ERP deployment typically take?',
      a: 'Most medium-to-large enterprises are fully live within 2 to 4 weeks. Our senior deployment architects handle data migration from your legacy Tally, Excel sheets, or older software with zero operational downtime.'
    },
    {
      q: 'Does HiSoft support offline shopfloor operations when internet drops?',
      a: 'Yes. Our hybrid sync architecture allows factory floor barcode scanners, weightbridge terminals, and production logging to operate locally offline, then automatically reconciles with the central cloud vault the moment internet restores.'
    },
    {
      q: 'What kind of support is provided after go-live?',
      a: 'Every client gets a dedicated on-call senior solution engineer with a guaranteed < 4 hour SLA, plus optional on-site engineer visits whenever factory operations require physical auditing or training.'
    },
    {
      q: 'Can HiSoft integrate with our existing IoT hardware and weighbridges?',
      a: 'Absolutely. We provide direct RS-232 serial, TCP/IP, and Modbus protocol connectors that interface directly with weighbridges, electronic digital scales, automated CNC machines, and RFID gate barriers.'
    }
  ];

  return (
    <PageTransition>
      <main style={{ background: '#f8fafc', minHeight: '100vh', overflow: 'hidden' }}>
        <SEO
          title="About Hyper InfoSoft | Software That India's Industry Runs On"
          description="14 years of ERP engines, factory production systems, and digital utilities built for Indian industry and global scale."
          keywords="About Hyper InfoSoft, Custom ERP India, Manufacturing Software, Industrial Software India"
          canonical="/about"
        />

        {/* ── Soft Ambient Top Gradient Lighting ── */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '520px',
            background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(2, 132, 199, 0.16) 0%, rgba(240, 249, 255, 0.5) 50%, rgba(248, 250, 252, 0) 100%)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        {/* ── Main Container (1400px Max-width) ── */}
        <div className="his-about-container" style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
          
          {/* ======================================================== */}
          {/* 1. HERO SECTION (2-Column State-of-the-Art Layout)       */}
          {/* ======================================================== */}
          <section className="his-about-hero-section" style={{ paddingTop: '64px', paddingBottom: '48px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '48px', alignItems: 'center' }} className="his-about-hero-grid">
              
              {/* Left Column: Headlines & Call to Actions */}
              <motion.div {...fadeInUp}>
                {/* Category Pill Tag */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(224, 242, 254, 0.8)', border: '1px solid #bae6fd', padding: '5px 14px', borderRadius: '24px', marginBottom: '16px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0284c7', display: 'inline-block', boxShadow: '0 0 8px #0284c7' }} />
                  <span style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {heroData.sub_heading || 'ABOUT HYPERINFOSOFT • EST. 2010'}
                  </span>
                </div>

                {/* Main Heading */}
                <h1
                  className="his-about-hero-title"
                  style={{
                    fontSize: 'clamp(2.3rem, 3.8vw, 56px)',
                    fontWeight: 900,
                    color: '#0b192c',
                    lineHeight: 1.15,
                    letterSpacing: '-0.025em',
                    margin: '0 0 20px'
                  }}
                >
                  {heroData.heading || (
                    <>
                      Architecting software that <span style={{ color: '#0284c7' }}>India's industry</span> runs on.
                    </>
                  )}
                </h1>

                {/* Subtitle */}
                <p
                  className="his-about-hero-sub"
                  style={{
                    fontSize: '1.05rem',
                    color: '#475569',
                    lineHeight: 1.65,
                    margin: '0 0 26px',
                    maxWidth: '680px',
                    fontWeight: 450
                  }}
                >
                  {heroData.para || '14+ years of unbroken enterprise engineering. We build high-throughput ERP engines, factory production systems, and digital business utilities engineered for scale, zero bloat, and total financial visibility.'}
                </p>

                {/* Key Trust Checkmarks */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 24px', marginBottom: '32px' }}>
                  {[
                    '500+ Active Enterprises',
                    'GST 2.0 & ISO 9001:2015',
                    'Zero-Bloat Modular Engines',
                    'Guaranteed < 4h SLA'
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.88rem', color: '#1e293b', fontWeight: 600 }}>
                      <CheckCircle2 size={16} color="#0284c7" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="his-about-hero-actions" style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => navigate('/products')}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '12px 28px',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 4px 16px rgba(2, 132, 199, 0.35)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(2, 132, 199, 0.45)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(2, 132, 199, 0.35)';
                    }}
                  >
                    Explore Enterprise Suites <ArrowRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    style={{
                      background: '#ffffff',
                      color: '#0b192c',
                      border: '1.5px solid #cbd5e1',
                      borderRadius: '9999px',
                      padding: '12px 26px',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#0284c7';
                      e.currentTarget.style.color = '#0284c7';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.color = '#0b192c';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Schedule Solution Demo
                  </button>
                </div>
              </motion.div>

              {/* Right Column: Visual Architecture Showcase with Floating Glass Badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                style={{ position: 'relative' }}
                className="his-about-hero-visual"
              >
                {/* Decorative Background Aura */}
                <div style={{
                  position: 'absolute',
                  inset: '-15px',
                  background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.2) 0%, rgba(56, 189, 248, 0.15) 100%)',
                  borderRadius: '28px',
                  filter: 'blur(16px)',
                  zIndex: 0
                }} />

                {/* Main Showcase Frame */}
                <div style={{
                  position: 'relative',
                  background: '#ffffff',
                  borderRadius: '24px',
                  padding: '12px',
                  boxShadow: '0 20px 50px -10px rgba(11, 25, 44, 0.15)',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  overflow: 'hidden',
                  zIndex: 1
                }}>
                  {/* Interactive Live Enterprise Engine Widget (Light Sky Blue High-Performance Console) */}
                  <div style={{
                    borderRadius: '18px',
                    background: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 50%, #f8fafc 100%)',
                    color: '#0b192c',
                    padding: '22px',
                    minHeight: '390px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    border: '1.5px solid #bae6fd',
                    boxShadow: '0 20px 45px -10px rgba(2, 132, 199, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {/* Background Soft Sky Blue Ambient Lighting */}
                    <div style={{
                      position: 'absolute',
                      top: '-70px',
                      right: '-70px',
                      width: '220px',
                      height: '220px',
                      background: 'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, transparent 70%)',
                      pointerEvents: 'none'
                    }} />
                    <div style={{
                      position: 'absolute',
                      bottom: '-60px',
                      left: '-60px',
                      width: '180px',
                      height: '180px',
                      background: 'radial-gradient(circle, rgba(2, 132, 199, 0.2) 0%, transparent 70%)',
                      pointerEvents: 'none'
                    }} />

                    {/* Widget Top Console Header */}
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #bae6fd', paddingBottom: '12px', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
                          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
                          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                          <span style={{ fontSize: '0.74rem', color: '#0369a1', fontWeight: 800, letterSpacing: '0.08em', marginLeft: '6px' }}>
                            HISOFT ENGINE OS • V2.4
                          </span>
                        </div>

                        {/* Interactive Sync Button & Live Indicator */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            type="button"
                            onClick={triggerLiveSync}
                            title="Click to simulate live server sync"
                            style={{
                              background: '#ffffff',
                              border: '1.5px solid #38bdf8',
                              borderRadius: '8px',
                              padding: '3px 9px',
                              color: '#0284c7',
                              fontSize: '0.7rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              boxShadow: '0 2px 6px rgba(2, 132, 199, 0.1)',
                              transition: 'all 0.15s ease'
                            }}
                          >
                            <RefreshCw size={11} style={{ transition: 'transform 0.5s ease', transform: isSyncing ? 'rotate(360deg)' : 'none' }} />
                            <span>{syncedMsg || 'SYNC'}</span>
                          </button>

                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #86efac', padding: '3px 9px', borderRadius: '12px', fontSize: '0.7rem', color: '#047857', fontWeight: 800 }}>
                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
                            ACTIVE
                          </div>
                        </div>
                      </div>

                      {/* Interactive Console Tabs */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', background: '#ffffff', padding: '4px', borderRadius: '12px', border: '1px solid #bae6fd', marginBottom: '16px', boxShadow: '0 2px 8px rgba(2, 132, 199, 0.05)' }}>
                        {[
                          { id: 'mfg', label: 'Factory ERP', icon: Factory },
                          { id: 'gst', label: 'GST Invoicing', icon: FileText },
                          { id: 'inventory', label: 'Godowns', icon: Truck },
                          { id: 'finance', label: 'Finance', icon: TrendingUp },
                          { id: 'cms', label: 'HiSoft CMS', icon: Sparkles }
                        ].map((t) => {
                          const IconC = t.icon;
                          const isActive = heroWidgetTab === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setHeroWidgetTab(t.id)}
                              style={{
                                background: isActive ? 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)' : 'transparent',
                                border: 'none',
                                borderRadius: '8px',
                                padding: '7px 4px',
                                color: isActive ? '#ffffff' : '#475569',
                                fontSize: '0.74rem',
                                fontWeight: isActive ? 800 : 700,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '5px',
                                transition: 'all 0.15s ease',
                                boxShadow: isActive ? '0 3px 12px rgba(2, 132, 199, 0.35)' : 'none'
                              }}
                            >
                              <IconC size={12} />
                              <span>{t.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Dynamic Tab Body with Live Ticking Values */}
                      <AnimatePresence mode="wait">
                        {heroWidgetTab === 'mfg' && (
                          <motion.div
                            key="mfg"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>Active Production: Heat #4820 Fabrication</span>
                              <span style={{ fontSize: '0.82rem', color: '#0284c7', fontWeight: 900 }}>
                                {liveOutput.toLocaleString('en-IN')} / 3,000 Pcs ({((liveOutput / 3000) * 100).toFixed(1)}%)
                              </span>
                            </div>

                            {/* Animated Glowing Progress Bar */}
                            <div style={{ height: '7px', background: '#bae6fd', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                              <div style={{ width: `${((liveOutput / 3000) * 100).toFixed(1)}%`, height: '100%', background: 'linear-gradient(90deg, #0284c7 0%, #38bdf8 100%)', borderRadius: '10px', transition: 'width 0.4s ease' }} />
                            </div>

                            {/* Active Machine Nodes */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                              {[
                                'Cutting CNC-01',
                                'Welding Robot-04',
                                'Stamping Press-02',
                                'Auto QC Scanner'
                              ].map((m, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '6px', padding: '3px 8px', fontSize: '0.68rem', color: '#0f172a', fontWeight: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}>
                                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 5px #10b981' }} />
                                  <span>{m}</span>
                                </div>
                              ))}
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '4px' }}>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>OEE Score</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#047857' }}>98.4%</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Shopfloor</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0284c7' }}>18/18 Online</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Scrap Rate</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#d97706' }}>0.08% Min</div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {heroWidgetTab === 'gst' && (
                          <motion.div
                            key="gst"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>Direct Govt. NIC Portal Sync</span>
                              <span style={{ fontSize: '0.72rem', color: '#047857', fontWeight: 800, background: '#dcfce7', border: '1px solid #86efac', padding: '2px 8px', borderRadius: '4px' }}>VERIFIED IRN</span>
                            </div>

                            <div style={{ background: '#ffffff', border: '1.5px solid #bae6fd', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px', fontSize: '0.82rem', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                              <div style={{ fontWeight: 800, color: '#0b192c', marginBottom: '3px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Invoice #INV-2026-8942</span>
                                <span style={{ color: '#0284c7', fontWeight: 900 }}>₹14,82,900</span>
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Auto E-Way Bill Attached • QR Signed • Instant Ledger Sync</div>
                            </div>

                            {/* Tax breakdown pills */}
                            <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                              <span style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '6px', padding: '2px 8px', fontSize: '0.68rem', color: '#0369a1', fontWeight: 700 }}>CGST 9% (₹1.33L)</span>
                              <span style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '6px', padding: '2px 8px', fontSize: '0.68rem', color: '#0369a1', fontWeight: 700 }}>SGST 9% (₹1.33L)</span>
                              <span style={{ background: '#ffffff', border: '1.5px solid #38bdf8', borderRadius: '6px', padding: '2px 8px', fontSize: '0.68rem', color: '#0284c7', fontWeight: 800 }}>IGST 18% (₹2.66L)</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '4px' }}>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Sync Delay</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#047857' }}>0.0 sec</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Tax Engine</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0284c7' }}>GST 2.0</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Audit Ready</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#047857' }}>100%</div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {heroWidgetTab === 'inventory' && (
                          <motion.div
                            key="inventory"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>Multi-Branch Warehouse Tracking</span>
                              <span style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: 900, background: '#e0f2fe', padding: '2px 8px', borderRadius: '4px' }}>LIVE GPS</span>
                            </div>

                            <div style={{ background: '#ffffff', border: '1.5px solid #bae6fd', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px', fontSize: '0.82rem', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0f172a', fontWeight: 600, marginBottom: '4px' }}>
                                <span>Jabalpur Central Godown</span>
                                <strong style={{ color: '#047857' }}>96% Available</strong>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b', fontSize: '0.74rem' }}>
                                <span>Indore Regional Depot</span>
                                <strong style={{ color: '#0284c7' }}>91% Available</strong>
                              </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '8px', padding: '5px 10px', marginBottom: '10px', fontSize: '0.72rem', color: '#0369a1', fontWeight: 700 }}>
                              <Truck size={13} color="#0284c7" />
                              <span>Route #4: Central Hub to Bhopal Depot (ETA 2h 40m)</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '4px' }}>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>In-Transit</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0284c7' }}>4 Trucks</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Auto-PO</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#047857' }}>Active</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Scan Tech</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#d97706' }}>QR/RFID</div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {heroWidgetTab === 'finance' && (
                          <motion.div
                            key="finance"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>Zero-Latency Financial Engine</span>
                              <span style={{ fontSize: '0.72rem', color: '#047857', fontWeight: 800, background: '#dcfce7', border: '1px solid #86efac', padding: '2px 8px', borderRadius: '4px' }}>AUDIT COMPLIANT</span>
                            </div>

                            <div style={{ background: '#ffffff', border: '1.5px solid #bae6fd', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px', fontSize: '0.82rem', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0f172a', fontWeight: 600, marginBottom: '2px' }}>
                                <span>Today's Transaction Volume</span>
                                <strong style={{ color: '#0284c7', fontWeight: 900 }}>₹4.82 Crore</strong>
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Corporate API: HDFC, SBI & ICICI Direct Gateway Connected</div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '5px 10px', marginBottom: '10px', fontSize: '0.72rem', color: '#047857', fontWeight: 700 }}>
                              <CheckCircle2 size={13} color="#047857" />
                              <span>Automated 3-Way Reconciliation: 0 Discrepancies</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '4px' }}>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>P&L Speed</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#047857' }}>Instant</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Security</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0284c7' }}>AES-256</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Direct SLA</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#d97706' }}>&lt; 4 Hours</div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {heroWidgetTab === 'cms' && (
                          <motion.div
                            key="cms"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>
                                Agentic CMS & Live CRM Funnel
                              </span>
                              <span style={{ fontSize: '0.72rem', color: '#b45309', fontWeight: 800, background: '#fef3c7', border: '1px solid #fde68a', padding: '2px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Sparkles size={10} /> HISOFT SAAS MODE
                              </span>
                            </div>

                            {/* Active Inbound Lead Card */}
                            <div style={{ background: '#ffffff', border: '1.5px solid #fde68a', borderRadius: '10px', padding: '10px 12px', marginBottom: '10px', fontSize: '0.82rem', boxShadow: '0 2px 6px rgba(245, 158, 11, 0.08)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0f172a', fontWeight: 700, marginBottom: '2px' }}>
                                <span>Recent Lead: {lastLeadName}</span>
                                <strong style={{ color: '#16a34a' }}>Converted</strong>
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                                Source: Website Contact Form • Port 8001/5175 Synced • WhatsApp Dispatched
                              </div>
                            </div>

                            {/* Live Simulation Message Banner */}
                            {leadSimMsg && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#ecfdf5', border: '1px solid #86efac', borderRadius: '8px', padding: '5px 10px', marginBottom: '10px', fontSize: '0.72rem', color: '#15803d', fontWeight: 750 }}>
                                <CheckCircle2 size={13} color="#16a34a" />
                                <span>{leadSimMsg}</span>
                              </div>
                            )}

                            {/* Metrics Ticker */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '10px' }}>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Today's Leads</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0284c7' }}>{cmsLeadCount} Leads</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>Conversion Rate</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#047857' }}>28.4%</div>
                              </div>
                              <div style={{ background: '#ffffff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '9px 8px', textAlign: 'center', boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)' }}>
                                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>CMS Pages</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#d97706' }}>4 Dynamic DB</div>
                              </div>
                            </div>

                            {/* Interactive Action Row */}
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button
                                type="button"
                                onClick={triggerSimulateLead}
                                disabled={isSimulatingLead}
                                style={{
                                  flex: 1,
                                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                                  color: '#ffffff',
                                  border: 'none',
                                  padding: '7px 10px',
                                  borderRadius: '8px',
                                  fontSize: '0.76rem',
                                  fontWeight: 800,
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '5px',
                                  boxShadow: '0 2px 8px rgba(2, 132, 199, 0.3)'
                                }}
                              >
                                <Zap size={12} />
                                <span>{isSimulatingLead ? 'Simulating Lead...' : '⚡ Simulate Live Lead Sync'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => window.open('http://localhost:5175', '_blank')}
                                style={{
                                  background: '#fffbeb',
                                  color: '#b45309',
                                  border: '1.5px solid #fde68a',
                                  padding: '7px 12px',
                                  borderRadius: '8px',
                                  fontSize: '0.76rem',
                                  fontWeight: 800,
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <span>Launch CMS (5175)</span>
                                <ExternalLink size={12} />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Widget Bottom Status Bar with Live Latency Ping */}
                    <div style={{
                      borderTop: '1px solid #bae6fd',
                      paddingTop: '12px',
                      marginTop: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.74rem',
                      color: '#475569'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Database size={13} color="#0284c7" />
                        <span style={{ fontWeight: 600 }}>PostgreSQL 16 & Redis In-Memory Sync</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 6px #10b981' }} />
                        <span style={{ color: '#047857', fontWeight: 800 }}>Latency: {liveLatency}ms</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 1 (Top Left) */}
                <div style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '-20px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '10px 16px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  zIndex: 3
                }}>
                  <div style={{ width: 34, height: 34, borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7' }}>
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Active Deployments</div>
                    <strong style={{ fontSize: '0.98rem', color: '#0b192c', fontWeight: 800 }}>500+ Enterprises</strong>
                  </div>
                </div>

                {/* Floating Badge 2 (Bottom Right) */}
                <div style={{
                  position: 'absolute',
                  bottom: '-16px',
                  right: '-16px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '10px 16px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  zIndex: 3
                }}>
                  <div style={{ width: 34, height: 34, borderRadius: '10px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>System Uptime</div>
                    <strong style={{ fontSize: '0.98rem', color: '#047857', fontWeight: 800 }}>99.98% High SLA</strong>
                  </div>
                </div>
              </motion.div>

            </div>
          </section>

          {/* ======================================================== */}
          {/* 2. STATS COUNTER CARDS (5 Rich Visual Metric Cards)      */}
          {/* ======================================================== */}
          <motion.div {...fadeInUp} style={{ margin: '0 0 54px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '16px'
              }}
              className="his-about-stats-grid"
            >
              {metrics.map((m, idx) => {
                const IconComponent = m.icon || TrendingUp;
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '18px',
                      padding: '24px 20px',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      transition: 'all 0.22s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 12px 28px rgba(2, 132, 199, 0.1)';
                      e.currentTarget.style.borderColor = '#bae6fd';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.03)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: `${m.color || '#0284c7'}15`,
                      color: m.color || '#0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px'
                    }}>
                      <IconComponent size={22} strokeWidth={2} />
                    </div>
                    <div
                      style={{
                        fontSize: 'clamp(1.7rem, 2.2vw, 2.2rem)',
                        fontWeight: 900,
                        color: '#0b192c',
                        lineHeight: 1.15,
                        marginBottom: '4px',
                        letterSpacing: '-0.025em'
                      }}
                    >
                      {m.value}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#0284c7', fontWeight: 700, marginBottom: '2px' }}>
                      {m.label}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 500 }}>
                      {m.sub || 'Enterprise Metric'}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ======================================================== */}
          {/* 3. OUR STORY & MILESTONE TIMELINE (2010 - 2026)          */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '36px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  OUR EVOLUTION STORY
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  14 Years of Relentless Engineering Innovation
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  Click each milestone to trace how Hyper InfoSoft grew from a local factory automation pioneer into an enterprise technology cornerstone.
                </p>
              </div>

              {/* Year Selectors Stepper */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                marginBottom: '32px'
              }}>
                {timelineMilestones.map((item) => {
                  const isSelected = selectedYear === item.year;
                  return (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => setSelectedYear(item.year)}
                      style={{
                        padding: '10px 22px',
                        borderRadius: '9999px',
                        border: isSelected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                        background: isSelected ? '#0284c7' : '#ffffff',
                        color: isSelected ? '#ffffff' : '#475569',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        cursor: 'pointer',
                        boxShadow: isSelected ? '0 4px 14px rgba(2, 132, 199, 0.3)' : '0 2px 6px rgba(0,0,0,0.03)',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>{item.year}</span>
                      <span style={{ fontSize: '0.7rem', opacity: isSelected ? 0.9 : 0.6, fontWeight: 700 }}>
                        {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Display Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTimeline.year}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e0f2fe',
                    borderRadius: '24px',
                    padding: '36px 42px',
                    boxShadow: '0 12px 36px rgba(2, 132, 199, 0.08)',
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    gap: '32px',
                    alignItems: 'center'
                  }}
                  className="his-about-milestone-card"
                >
                  <div>
                    <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0284c7', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.06em', padding: '4px 12px', borderRadius: '6px', marginBottom: '12px' }}>
                      YEAR {activeTimeline.year} MILESTONE
                    </div>
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b192c', margin: '0 0 12px', letterSpacing: '-0.02em' }}>
                      {activeTimeline.title}
                    </h3>
                    <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: 1.7, margin: 0 }}>
                      {activeTimeline.desc}
                    </p>
                  </div>

                  <div style={{
                    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                    borderRadius: '16px',
                    padding: '24px',
                    border: '1px solid #bae6fd',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '0.8rem', color: '#0369a1', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>
                      Milestone Achievement
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0284c7', letterSpacing: '-0.01em' }}>
                      {activeTimeline.stat}
                    </div>
                    <div style={{ marginTop: '10px', fontSize: '0.82rem', color: '#64748b' }}>
                      Pioneering Industrial Transformation
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 4. OUR PURPOSE: MISSION, VISION & 4 CORE VALUES          */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '36px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  OUR GUIDING PRINCIPLES
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  Driven by Mission. Built on Unbreakable Values.
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  We engineer enterprise technology that honors the operational challenges of Indian business while meeting international standards.
                </p>
              </div>

              {/* Mission & Vision Dual Showcase */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '24px',
                  marginBottom: '28px'
                }}
                className="his-about-purpose-grid"
              >
                {/* Mission Card */}
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '20px',
                    padding: '32px 36px',
                    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.03)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#0284c7' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '10px', background: '#eff6ff', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Target size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0b192c', margin: 0 }}>
                      Our Mission
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.7, margin: 0 }}>
                    Empower every enterprise with unbreakable software engines that completely eradicate manual paperwork, eliminate duplicate data entries, and provide live financial and inventory visibility in a single click.
                  </p>
                </div>

                {/* Vision Card */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%)',
                    border: '1px solid #bae6fd',
                    borderRadius: '20px',
                    padding: '32px 36px',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#2563eb' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '10px', background: '#ffffff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Eye size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0b192c', margin: 0 }}>
                      Our Vision
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.95rem', color: '#0369a1', lineHeight: 1.7, margin: 0 }}>
                    Make enterprise industrial automation as natural, responsive, and intuitive as everyday consumer mobile apps, allowing business leaders and teams to dedicate their energy to scale and expansion.
                  </p>
                </div>
              </div>

              {/* 4 Core Values Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '20px'
                }}
                className="his-about-adv-grid"
              >
                {coreValues.map((val, idx) => {
                  const IconComp = val.icon;
                  return (
                    <div
                      key={idx}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '18px',
                        padding: '24px 22px',
                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        transition: 'all 0.22s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-3px)';
                        e.currentTarget.style.borderColor = '#bae6fd';
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(2, 132, 199, 0.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = '#e2e8f0';
                        e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.02)';
                      }}
                    >
                      <div style={{ width: 38, height: 38, borderRadius: '10px', background: `${val.color}15`, color: val.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconComp size={19} strokeWidth={2.2} />
                      </div>
                      <div style={{ color: '#0b192c', fontSize: '1.05rem', fontWeight: 800, lineHeight: 1.3 }}>
                        {val.title}
                      </div>
                      <div style={{ color: '#475569', fontSize: '0.86rem', lineHeight: 1.6 }}>
                        {val.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </section>
        </div>

        {/* ======================================================== */}
        {/* 4.5 IMAGE PAGINATION SHOWCASE (INTERACTIVE DEMO)         */}
        {/* ======================================================== */}
        <ImagePaginationShowcase 
          title="Modular Enterprise Architecture & Product Suites"
          subtitle="Interactive Technology Showcase"
        />

        {/* ── Main Container Continues (1400px) ── */}
        <div className="his-about-container" style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
          
          {/* ======================================================== */}
          {/* 5. RESILIENT ENGINEERING CORE & INTERACTIVE TECH STACK   */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '48px 0' }}>
            <motion.div {...fadeInUp}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
                <div>
                  <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                    ENGINEERING CORE
                  </p>
                  <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: 0 }}>
                    Resilient, Modern Technology Infrastructure
                  </h2>
                </div>

                {/* Category Filter Tabs */}
                <div style={{ display: 'flex', background: '#e2e8f0', borderRadius: '12px', padding: '4px', gap: '4px' }}>
                  {[
                    { id: 'all', label: 'All Technologies' },
                    { id: 'frontend', label: 'Frontend' },
                    { id: 'backend', label: 'Backend' },
                    { id: 'database', label: 'Database' },
                    { id: 'cloud', label: 'Cloud & Vault' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTechTab(tab.id)}
                      style={{
                        padding: '6px 14px',
                        border: 'none',
                        borderRadius: '8px',
                        background: techTab === tab.id ? '#ffffff' : 'transparent',
                        color: techTab === tab.id ? '#0284c7' : '#475569',
                        fontWeight: techTab === tab.id ? 700 : 600,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        boxShadow: techTab === tab.id ? '0 2px 4px rgba(0,0,0,0.06)' : 'none',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Technology Cards Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '20px'
                }}
                className="his-about-tech-grid"
              >
                {filteredTech.map((tech, idx) => {
                  const IconComp = tech.icon;
                  return (
                    <div
                      key={idx}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '16px',
                        padding: '22px 24px',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '14px',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#bae6fd';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#e2e8f0';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ width: 40, height: 40, borderRadius: '10px', background: `${tech.color}15`, color: tech.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <IconComp size={20} />
                      </div>
                      <div>
                        <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b192c', marginBottom: '4px' }}>
                          {tech.name}
                        </div>
                        <div style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5 }}>
                          {tech.role}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6. ENTERPRISE COMPLIANCE & VERIFIED STANDARDS            */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '44px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  ENTERPRISE CERTIFICATIONS
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  Built for Mission-Critical Indian & Global Operations
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  Hyper InfoSoft adheres to certified quality frameworks and rigorous regulatory guidelines.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '20px'
                }}
                className="his-about-standards-grid"
              >
                {complianceStandards.map((std, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '18px',
                      padding: '24px 22px',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      transition: 'all 0.22s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.borderColor = '#bae6fd';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(2, 132, 199, 0.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.02)';
                    }}
                  >
                    <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0284c7', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px', width: 'fit-content' }}>
                      {std.badge}
                    </div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0b192c' }}>
                      {std.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#0284c7', fontWeight: 700 }}>
                      {std.subtitle}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5, marginTop: '4px' }}>
                      {std.desc}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6.5 WHY ENTERPRISES CHOOSE HISOFT VS GENERIC ERPS        */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '40px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  THE ARCHITECTURAL DIFFERENCE
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  Why Indian Industry Chooses HiSoft vs Generic ERPs
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  We engineer around the exact operational realities of Indian manufacturing, distribution, and statutory tax compliance.
                </p>
              </div>

              {/* Comparison Container */}
              <div
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '24px',
                  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
                  overflow: 'hidden'
                }}
              >
                {/* Comparison Header Row (Desktop) */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1.25fr',
                    background: '#f8fafc',
                    padding: '18px 28px',
                    borderBottom: '1.5px solid #e2e8f0',
                    fontWeight: 800,
                    fontSize: '0.86rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}
                  className="his-about-compare-header"
                >
                  <div style={{ color: '#475569' }}>Capability / Standard</div>
                  <div style={{ color: '#94a3b8' }}>Legacy / Generic ERPs</div>
                  <div style={{ color: '#0284c7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Sparkles size={16} /> HiSoft Enterprise Engine
                  </div>
                </div>

                {/* Comparison Rows */}
                {comparisonPoints.map((pt, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1.25fr',
                      padding: '20px 28px',
                      borderBottom: idx !== comparisonPoints.length - 1 ? '1px solid #f1f5f9' : 'none',
                      alignItems: 'center',
                      background: idx % 2 === 1 ? '#fafcff' : '#ffffff',
                      transition: 'background 0.15s ease'
                    }}
                    className="his-about-compare-row"
                  >
                    {/* Capability Title */}
                    <div style={{ fontWeight: 800, color: '#0b192c', fontSize: '0.94rem', paddingRight: '16px' }}>
                      {pt.feature}
                    </div>

                    {/* Competitor / Generic ERP */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#64748b', fontSize: '0.86rem', lineHeight: 1.5, paddingRight: '20px' }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fee2e2', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <X size={12} strokeWidth={3} />
                      </div>
                      <span>{pt.competitor}</span>
                    </div>

                    {/* HiSoft Advantage */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#0f172a', fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.5, background: 'rgba(240, 249, 255, 0.7)', padding: '10px 14px', borderRadius: '12px', border: '1px solid #e0f2fe' }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span style={{ color: '#0369a1' }}>{pt.hisoft}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6.8 HEADQUARTERS & NATIONWIDE FOOTPRINT                  */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '20px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.1fr 0.9fr',
                  gap: '24px'
                }}
                className="his-about-hq-grid"
              >
                {/* Headquarters Hub Card */}
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '24px',
                    padding: '36px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#eff6ff', color: '#0284c7', padding: '4px 12px', borderRadius: '9999px', fontSize: '0.74rem', fontWeight: 800, marginBottom: '16px' }}>
                    <MapPin size={14} /> CENTRAL INDIA HEADQUARTERS
                  </div>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b192c', margin: '0 0 10px' }}>
                    Hyper InfoSoft Technology Hub
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, margin: '0 0 20px' }}>
                    Operating from Jabalpur, Madhya Pradesh since 2010. Our full-stack engineering labs, dedicated client war-rooms, and rapid deployment teams are based right here in the heart of India.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: '#1e293b' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <strong style={{ color: '#0284c7', minWidth: '85px' }}>Location:</strong>
                      <span>Jabalpur, Madhya Pradesh, India (PIN 482001)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <strong style={{ color: '#0284c7', minWidth: '85px' }}>Direct Desk:</strong>
                      <a href="tel:+919424072730" style={{ color: '#0284c7', fontWeight: 700, textDecoration: 'none' }}>+91 94240-72730</a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <strong style={{ color: '#0284c7', minWidth: '85px' }}>Email:</strong>
                      <span style={{ color: '#475569' }}>info@hyperinfosoft.com / support@hyperinfosoft.com</span>
                    </div>
                  </div>
                </div>

                {/* Nationwide Deployment Coverage Card */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #0b192c 0%, #1e293b 100%)',
                    borderRadius: '24px',
                    padding: '36px',
                    color: '#ffffff',
                    boxShadow: '0 12px 36px rgba(11, 25, 44, 0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '9999px', fontSize: '0.74rem', fontWeight: 800, marginBottom: '16px', color: '#38bdf8' }}>
                      <Globe size={14} /> PAN-INDIA FOOTPRINT
                    </div>
                    <h3 style={{ fontSize: '1.45rem', fontWeight: 900, margin: '0 0 10px', color: '#ffffff' }}>
                      Active Across 12+ States
                    </h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 20px' }}>
                      From industrial corridors in Madhya Pradesh, Maharashtra, and Chhattisgarh to enterprise units in Gujarat, Rajasthan, and Uttar Pradesh.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '20px' }}>
                    <div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#38bdf8' }}>500+</div>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Live Plants</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#34d399' }}>12+</div>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>States Covered</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#fbbf24' }}>&lt; 4h</div>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Direct SLA</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6.9 INDUSTRIAL SECTORS WE POWER (INTERACTIVE MATRIX)     */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '36px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  INDUSTRIAL SPECIALIZATION
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  Purpose-Built Engines for Indian Industry Verticals
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  Generic foreign software fails to understand karigar piece-rates or heat loss. HiSoft is deeply adapted to your operational sector.
                </p>
              </div>

              {/* Sector Selection Tabs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }} className="his-about-adv-grid">
                {industrySectors.map((sector) => {
                  const IconC = sector.icon;
                  const isActive = activeIndustry === sector.id;
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      onClick={() => setActiveIndustry(sector.id)}
                      style={{
                        background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.6)',
                        border: isActive ? '2px solid #0284c7' : '1px solid #e2e8f0',
                        borderRadius: '16px',
                        padding: '16px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        boxShadow: isActive ? '0 8px 24px rgba(2, 132, 199, 0.12)' : '0 2px 6px rgba(0,0,0,0.02)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ width: 38, height: 38, borderRadius: '10px', background: isActive ? '#0284c7' : '#eff6ff', color: isActive ? '#ffffff' : '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <IconC size={18} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.7rem', color: isActive ? '#0284c7' : '#94a3b8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          {sector.tag}
                        </div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0b192c', marginTop: '2px' }}>
                          {sector.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Sector Detailed Showcase Box */}
              {(() => {
                const cur = industrySectors.find(s => s.id === activeIndustry) || industrySectors[0];
                return (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={cur.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #bae6fd',
                        borderRadius: '24px',
                        padding: '36px 42px',
                        boxShadow: '0 12px 36px rgba(2, 132, 199, 0.08)',
                        display: 'grid',
                        gridTemplateColumns: '1.25fr 0.75fr',
                        gap: '36px',
                        alignItems: 'center'
                      }}
                      className="his-about-milestone-card"
                    >
                      <div>
                        <div style={{ display: 'inline-block', background: '#e0f2fe', color: '#0369a1', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', padding: '4px 12px', borderRadius: '6px', marginBottom: '12px' }}>
                          SECTOR ADVANTAGE • {cur.name.toUpperCase()}
                        </div>
                        <h3 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b192c', margin: '0 0 10px', letterSpacing: '-0.01em' }}>
                          {cur.headline}
                        </h3>
                        <p style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.65, margin: '0 0 20px' }}>
                          {cur.desc}
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                          {cur.features.map((feat, fi) => (
                            <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: '#0f172a', fontWeight: 600 }}>
                              <CheckCircle2 size={16} color="#0284c7" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stat Column */}
                      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', borderRadius: '18px', padding: '24px', border: '1px solid #bae6fd' }}>
                        <div style={{ fontSize: '0.78rem', color: '#0369a1', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px' }}>
                          Verified Field Impact
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                          {cur.stats.map((st, si) => (
                            <div key={si} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: si !== cur.stats.length - 1 ? '1px solid rgba(186, 230, 253, 0.6)' : 'none', paddingBottom: si !== cur.stats.length - 1 ? '10px' : '0' }}>
                              <span style={{ fontSize: '0.86rem', color: '#475569', fontWeight: 600 }}>{st.label}</span>
                              <strong style={{ fontSize: '1.25rem', color: '#0284c7', fontWeight: 900 }}>{st.val}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                );
              })()}
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6.10 LEADERSHIP & CHIEF ARCHITECTS                       */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '36px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  THE LEADERSHIP
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  Led by Practicing Software Engineers, Not Sales Consultants
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  Meet the enterprise system architects who design, deploy, and guarantee software performance across 500+ industrial plants.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="his-about-tech-grid">
                {leadershipTeam.map((leader, li) => (
                  <div
                    key={li}
                    style={{
                      background: '#ffffff',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: '20px',
                      padding: '30px 26px',
                      boxShadow: '0 4px 18px rgba(0, 0, 0, 0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'all 0.22s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.borderColor = '#bae6fd';
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(2, 132, 199, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 0, 0, 0.03)';
                    }}
                  >
                    <div>
                      {/* Avatar Initials Badge */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                        <div style={{
                          width: 48,
                          height: 48,
                          borderRadius: '14px',
                          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.15rem',
                          fontWeight: 900,
                          boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
                        }}>
                          {leader.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div style={{ fontSize: '1.12rem', fontWeight: 900, color: '#0b192c' }}>
                            {leader.name}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 700 }}>
                            {leader.role}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0369a1', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px', marginBottom: '12px' }}>
                        {leader.exp}
                      </div>

                      <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: '0 0 16px' }}>
                        {leader.bio}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                      {leader.tags.map((t, ti) => (
                        <span key={ti} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '3px 8px', fontSize: '0.72rem', color: '#334155', fontWeight: 600 }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6.11 VERIFIED CLIENT TESTIMONIALS & INDUSTRIAL REVIEWS   */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '36px 0 54px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  TRUSTED ACROSS INDIA
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  What Factory Directors Say About HiSoft
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  Real enterprise leaders who transformed manual factory logs into real-time sub-second digital intelligence.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="his-about-tech-grid">
                {testimonials.map((t, ti) => (
                  <div
                    key={ti}
                    style={{
                      background: '#ffffff',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: '20px',
                      padding: '30px 26px',
                      boxShadow: '0 4px 18px rgba(0, 0, 0, 0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative'
                    }}
                  >
                    <div>
                      {/* Top Rating & Sector Badge */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', gap: '3px' }}>
                          {[...Array(t.rating)].map((_, si) => (
                            <Star key={si} size={15} fill="#f59e0b" color="#f59e0b" />
                          ))}
                        </div>
                        <span style={{ background: '#f0f9ff', color: '#0284c7', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
                          {t.sector}
                        </span>
                      </div>

                      {/* Quote text */}
                      <p style={{ fontSize: '0.92rem', color: '#1e293b', lineHeight: 1.65, fontStyle: 'italic', margin: '0 0 20px', position: 'relative' }}>
                        "{t.quote}"
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                      <strong style={{ display: 'block', fontSize: '0.98rem', color: '#0b192c', fontWeight: 800 }}>
                        {t.name}
                      </strong>
                      <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: 700 }}>
                        {t.designation}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '2px' }}>
                        {t.company}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 6.12 FREQUENTLY ASKED ENTERPRISE QUESTIONS (FAQ)         */}
          {/* ======================================================== */}
          <section className="his-about-section" style={{ padding: '36px 0 64px' }}>
            <motion.div {...fadeInUp}>
              <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
                <p style={{ color: '#0284c7', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                  CLEAR ANSWERS
                </p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 2.4vw, 2.2rem)', fontWeight: 900, color: '#0b192c', lineHeight: 1.25, letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                  Frequently Asked Questions
                </h2>
                <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                  Everything business owners and IT leaders ask before choosing Hyper InfoSoft.
                </p>
              </div>

              <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {faqs.map((faq, fi) => {
                  const isOpen = openFaq === fi;
                  return (
                    <div
                      key={fi}
                      style={{
                        background: '#ffffff',
                        border: isOpen ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        transition: 'all 0.2s ease',
                        boxShadow: isOpen ? '0 4px 16px rgba(2, 132, 199, 0.08)' : '0 2px 6px rgba(0,0,0,0.02)'
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : fi)}
                        style={{
                          width: '100%',
                          padding: '18px 22px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                          gap: '12px'
                        }}
                      >
                        <span style={{ fontSize: '0.98rem', fontWeight: 800, color: isOpen ? '#0284c7' : '#0b192c' }}>
                          {faq.q}
                        </span>
                        <ChevronDown
                          size={18}
                          color={isOpen ? '#0284c7' : '#94a3b8'}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s ease',
                            flexShrink: 0
                          }}
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div style={{ padding: '0 22px 18px', fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          {/* ======================================================== */}
          {/* 7. HIGH-CONVERTING BOTTOM CTA SECTION                    */}
          {/* ======================================================== */}
          <section className="his-about-section his-about-cta-section" style={{ padding: '36px 0 64px' }}>
            <motion.div
              {...fadeInUp}
              style={{
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                borderRadius: '28px',
                padding: '48px 54px',
                boxShadow: '0 20px 50px -10px rgba(2, 132, 199, 0.45)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '32px',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="his-about-cta-card"
            >
              {/* Background Glow Pattern */}
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              {/* Left Column Text */}
              <div style={{ maxWidth: '620px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.15)', padding: '4px 12px', borderRadius: '20px', marginBottom: '14px', color: '#ffffff', fontSize: '0.78rem', fontWeight: 700 }}>
                  <Sparkles size={14} /> Ready For Next-Gen Digital Scale?
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(1.7rem, 2.6vw, 2.3rem)',
                    fontWeight: 900,
                    color: '#ffffff',
                    lineHeight: 1.2,
                    margin: '0 0 12px',
                    letterSpacing: '-0.02em'
                  }}
                >
                  Ready to build software around your business?
                </h2>
                <p
                  style={{
                    fontSize: '0.96rem',
                    color: 'rgba(255, 255, 255, 0.92)',
                    lineHeight: 1.65,
                    margin: 0
                  }}
                >
                  Connect with our senior enterprise solution architects to discuss custom ERP suites, automated tax engines, and industrial factory digital transformations.
                </p>
              </div>

              {/* Right Column Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  minWidth: '260px',
                  position: 'relative',
                  zIndex: 1
                }}
              >
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  style={{
                    background: '#ffffff',
                    color: '#0b192c',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '13px 28px',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.12)',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.18)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.12)';
                  }}
                >
                  Talk to a Senior Architect <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.12)',
                    color: '#ffffff',
                    border: '1.5px solid rgba(255, 255, 255, 0.6)',
                    borderRadius: '9999px',
                    padding: '12px 24px',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.22)';
                    e.currentTarget.style.borderColor = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                  }}
                >
                  Explore All Modules
                </button>

                <div
                  style={{
                    textAlign: 'center',
                    fontSize: '0.82rem',
                    color: 'rgba(255, 255, 255, 0.95)',
                    marginTop: '4px'
                  }}
                >
                  Direct Helpline:{' '}
                  <a
                    href="tel:+919424072730"
                    style={{ color: '#ffffff', textDecoration: 'underline', fontWeight: 800 }}
                  >
                    +91 94240-72730
                  </a>
                </div>
              </div>
            </motion.div>
          </section>

        </div>
      </main>
    </PageTransition>
  );
}
