import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Layers,
  Server,
  Database,
  Smartphone,
  Terminal,
  Cloud,
  ArrowRight,
  ShieldCheck,
  Activity,
  Clock,
  Rocket,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  Cpu,
  Search,
  Code2,
  Flame,
  Box,
  Globe,
  Zap,
  Palette,
  Workflow,
  HardDrive,
  GitBranch,
  Layers2,
  Radio,
  SlidersHorizontal,
  LayoutGrid,
  BarChart3,
  X,
  Star,
  Check,
  ChevronRight,
  Shield
} from 'lucide-react';
import technologies from '../data/technologies.js';
import SEO from '../components/common/SEO.jsx';

// ── TECH METADATA (Vibrant Brand Accents, Roles, Strengths & Pairings) ──
const techMetadata = {
  // Frontend
  'React.js': {
    brandColor: '#06b6d4',
    brandBg: '#ecfeff',
    badge: 'Enterprise Core',
    icon: Code2,
    ecosystem: 'Meta Open Source',
    strength: 'Virtual DOM reconciliation, state ecosystems (Zustand, Redux) & modular enterprise components.',
    pairing: ['PHP / Laravel', 'Tailwind CSS', 'MySQL', 'Docker']
  },
  'Next.js': {
    brandColor: '#0f172a',
    brandBg: '#f1f5f9',
    badge: 'SSR / Edge',
    icon: Globe,
    ecosystem: 'Vercel Ecosystem',
    strength: 'Hybrid server/static rendering, sub-second TTFB, automatic image optimization & SEO supremacy.',
    pairing: ['Node.js', 'PostgreSQL', 'TypeScript', 'AWS']
  },
  'Tailwind CSS': {
    brandColor: '#0284c7',
    brandBg: '#f0f9ff',
    badge: 'Utility Styling',
    icon: Palette,
    ecosystem: 'Tailwind Labs',
    strength: 'Zero-runtime CSS overhead, consistent design tokens, highly responsive fluid typography.',
    pairing: ['React.js', 'Next.js', 'TypeScript']
  },
  'TypeScript': {
    brandColor: '#2563eb',
    brandBg: '#eff6ff',
    badge: 'Type System',
    icon: Code2,
    ecosystem: 'Microsoft',
    strength: 'Strict compile-time type validation, enterprise refactoring safety & self-documenting codebases.',
    pairing: ['React.js', 'Next.js', 'Express.js', 'Node.js']
  },
  'Material UI': {
    brandColor: '#0284c7',
    brandBg: '#f0f9ff',
    badge: 'Design System',
    icon: Layers,
    ecosystem: 'MUI Open Source',
    strength: 'Accessible WCAG-compliant design tokens, extensive enterprise data-grids and form elements.',
    pairing: ['React.js', 'TypeScript', 'PHP / Laravel']
  },
  'Bootstrap': {
    brandColor: '#7c3aed',
    brandBg: '#f5f3ff',
    badge: 'Responsive Grid',
    icon: Box,
    ecosystem: 'Open Source',
    strength: 'Battle-tested 12-column responsive layout engine, rapid prototyping & reliable browser parity.',
    pairing: ['PHP / Laravel', 'MySQL']
  },

  // Backend
  'PHP / Laravel': {
    brandColor: '#f43f5e',
    brandBg: '#fff1f2',
    badge: 'Primary Backend',
    icon: Flame,
    ecosystem: 'Laravel Foundation',
    strength: 'Eloquent ORM, robust authorization gates, automated background jobs, enterprise ERP foundation.',
    pairing: ['React.js', 'MySQL', 'Redis', 'Docker']
  },
  'Node.js': {
    brandColor: '#10b981',
    brandBg: '#ecfdf5',
    badge: 'Async Engine',
    icon: Cpu,
    ecosystem: 'OpenJS Foundation',
    strength: 'Event-driven non-blocking I/O, exceptional throughput for real-time WebSockets & microservices.',
    pairing: ['Next.js', 'PostgreSQL', 'Redis', 'AWS']
  },
  'Express.js': {
    brandColor: '#475569',
    brandBg: '#f8fafc',
    badge: 'Micro-Routing',
    icon: Zap,
    ecosystem: 'OpenJS Foundation',
    strength: 'Minimalist routing, high-performance middleware pipelines & low-overhead API gateways.',
    pairing: ['Node.js', 'MongoDB', 'React Native']
  },
  'Java': {
    brandColor: '#ea580c',
    brandBg: '#fff7ed',
    badge: 'Enterprise Logic',
    icon: Server,
    ecosystem: 'Oracle / OpenJDK',
    strength: 'Multi-threaded JVM stability, memory safety & high-throughput financial calculation engines.',
    pairing: ['Spring Boot', 'SQL Server', 'Kubernetes']
  },
  'Spring Boot': {
    brandColor: '#16a34a',
    brandBg: '#f0fdf4',
    badge: 'Microservices',
    icon: ShieldCheck,
    ecosystem: 'VMware Tanzu',
    strength: 'Production-ready metrics, actuator endpoints, declarative transactions & enterprise security.',
    pairing: ['Java', 'SQL Server', 'Azure', 'Docker']
  },
  'Python': {
    brandColor: '#2563eb',
    brandBg: '#eff6ff',
    badge: 'AI & Automation',
    icon: Terminal,
    ecosystem: 'Python Software Foundation',
    strength: 'NumPy/Pandas data processing, LLM orchestration, automated scripting & high-speed ETL workflows.',
    pairing: ['FastAPI', 'MongoDB', 'Docker', 'Google Cloud']
  },

  // Database
  'MySQL': {
    brandColor: '#0284c7',
    brandBg: '#f0f9ff',
    badge: 'Relational Core',
    icon: Database,
    ecosystem: 'Oracle',
    strength: 'Proven relational integrity, read replicas, mature InnoDB clustering & zero data loss guarantees.',
    pairing: ['PHP / Laravel', 'Redis', 'Docker']
  },
  'SQL Server': {
    brandColor: '#dc2626',
    brandBg: '#fef2f2',
    badge: 'High Throughput',
    icon: HardDrive,
    ecosystem: 'Microsoft',
    strength: 'Enterprise columnstore indexes, in-memory OLTP & strict HIPAA/finance compliance standards.',
    pairing: ['Java', 'Spring Boot', 'Azure']
  },
  'PostgreSQL': {
    brandColor: '#3b82f6',
    brandBg: '#eff6ff',
    badge: 'ACID Transactions',
    icon: Database,
    ecosystem: 'PostgreSQL Global Group',
    strength: 'Native JSONB querying, geospatial PostGIS support & complex analytical window functions.',
    pairing: ['Next.js', 'Node.js', 'AWS', 'Redis']
  },
  'MongoDB': {
    brandColor: '#059669',
    brandBg: '#ecfdf5',
    badge: 'NoSQL Document',
    icon: Box,
    ecosystem: 'MongoDB Inc.',
    strength: 'Dynamic JSON document schemas, sharded horizontal scalability & rapid agile schema evolution.',
    pairing: ['Node.js', 'Express.js', 'Python']
  },
  'Redis': {
    brandColor: '#ef4444',
    brandBg: '#fef2f2',
    badge: 'In-Memory Cache',
    icon: Zap,
    ecosystem: 'Redis Ltd.',
    strength: 'Sub-millisecond latency, distributed session state, rate limiting & Pub/Sub event queues.',
    pairing: ['PHP / Laravel', 'Node.js', 'MySQL', 'PostgreSQL']
  },
  'Firebase': {
    brandColor: '#f59e0b',
    brandBg: '#fffbeb',
    badge: 'Realtime Sync',
    icon: Flame,
    ecosystem: 'Google',
    strength: 'Realtime WebSocket push listeners, instant client-side sync & serverless edge authentication.',
    pairing: ['Flutter', 'React Native', 'Google Cloud']
  },

  // Mobile
  'Flutter': {
    brandColor: '#0284c7',
    brandBg: '#f0f9ff',
    badge: 'Cross-Platform',
    icon: Smartphone,
    ecosystem: 'Google',
    strength: 'Single Dart codebase compiling directly to native ARM machine code at 60/120fps.',
    pairing: ['Firebase', 'PHP / Laravel', 'REST APIs']
  },
  'Android (Java)': {
    brandColor: '#10b981',
    brandBg: '#ecfdf5',
    badge: 'Native Android',
    icon: Cpu,
    ecosystem: 'Google / AOSP',
    strength: 'Direct hardware peripheral access, background service workers & rugged scanner integrations.',
    pairing: ['REST APIs', 'SQL Server', 'Spring Boot']
  },
  'iOS (Swift)': {
    brandColor: '#ea580c',
    brandBg: '#fff7ed',
    badge: 'Native iOS',
    icon: Smartphone,
    ecosystem: 'Apple Inc.',
    strength: 'SwiftUI declarative reactivity, Apple Metal GPU acceleration & biometric Keychain security.',
    pairing: ['REST APIs', 'AWS', 'Node.js']
  },
  'React Native': {
    brandColor: '#06b6d4',
    brandBg: '#ecfeff',
    badge: 'Universal Mobile',
    icon: Code2,
    ecosystem: 'Meta Open Source',
    strength: 'Shared web-mobile component logic, instant over-the-air updates & JavaScript ecosystem reuse.',
    pairing: ['React.js', 'TypeScript', 'Node.js']
  },

  // Cloud
  'AWS': {
    brandColor: '#f59e0b',
    brandBg: '#fffbeb',
    badge: 'Cloud Backbone',
    icon: Cloud,
    ecosystem: 'Amazon Web Services',
    strength: 'Multi-AZ elasticity, managed RDS, S3 object durability & CloudFront worldwide edge CDN.',
    pairing: ['Docker', 'Kubernetes', 'PostgreSQL', 'PHP / Laravel']
  },
  'Microsoft Azure': {
    brandColor: '#2563eb',
    brandBg: '#eff6ff',
    badge: 'Enterprise Hybrid',
    icon: Cloud,
    ecosystem: 'Microsoft',
    strength: 'Active Directory SSO integration, enterprise hybrid connectivity & compliant government clouds.',
    pairing: ['SQL Server', 'Spring Boot', 'Java']
  },
  'Google Cloud': {
    brandColor: '#0ea5e9',
    brandBg: '#f0f9ff',
    badge: 'Compute & AI',
    icon: Globe,
    ecosystem: 'Google Cloud Platform',
    strength: 'Google Kubernetes Engine (GKE), BigQuery analytics & Vertex AI model integrations.',
    pairing: ['Python', 'Flutter', 'Firebase']
  },
  'Docker': {
    brandColor: '#0284c7',
    brandBg: '#f0f9ff',
    badge: 'Container Runtime',
    icon: Box,
    ecosystem: 'Docker Inc.',
    strength: 'Reproducible immutable application images, identical dev-to-production execution parity.',
    pairing: ['Kubernetes', 'Nginx', 'AWS', 'PHP / Laravel']
  },
  'Kubernetes': {
    brandColor: '#4f46e5',
    brandBg: '#eef2ff',
    badge: 'Orchestration',
    icon: Radio,
    ecosystem: 'CNCF',
    strength: 'Self-healing auto-restart, automated horizontal pod scaling & zero-downtime rolling deploys.',
    pairing: ['Docker', 'AWS', 'Spring Boot', 'Nginx']
  },
  'Nginx': {
    brandColor: '#059669',
    brandBg: '#ecfdf5',
    badge: 'Reverse Proxy',
    icon: Server,
    ecosystem: 'F5 Inc.',
    strength: 'SSL termination, HTTP/2 multiplexing, load balancing & DDoS mitigation reverse caching.',
    pairing: ['Docker', 'PHP / Laravel', 'Node.js']
  },

  // DevOps
  'Git & GitHub': {
    brandColor: '#f43f5e',
    brandBg: '#fff1f2',
    badge: 'Version Control',
    icon: GitBranch,
    ecosystem: 'Microsoft GitHub',
    strength: 'Branch protection policies, pull request reviews & automated security vulnerability scanning.',
    pairing: ['CI/CD Pipelines', 'Docker']
  },
  'CI/CD Pipelines': {
    brandColor: '#8b5cf6',
    brandBg: '#f5f3ff',
    badge: 'Automation Matrix',
    icon: Workflow,
    ecosystem: 'GitHub Actions / GitLab',
    strength: 'Automated test suites, linter gates, instant staging deploys & zero-touch release automation.',
    pairing: ['Docker', 'Kubernetes', 'AWS']
  },
  'REST APIs': {
    brandColor: '#0d9488',
    brandBg: '#f0fdfa',
    badge: 'Contract Standard',
    icon: Globe,
    ecosystem: 'OpenAPI / Swagger',
    strength: 'Predictable HTTP verbs, JSON hypermedia responses & universal cross-platform interoperability.',
    pairing: ['PHP / Laravel', 'Express.js', 'Flutter', 'React.js']
  },
  'GraphQL': {
    brandColor: '#ec4899',
    brandBg: '#fdf2f8',
    badge: 'Data Layer',
    icon: Layers2,
    ecosystem: 'GraphQL Foundation',
    strength: 'Client-driven precise queries, zero over-fetching & unified single-endpoint schemas.',
    pairing: ['Next.js', 'TypeScript', 'Node.js']
  }
};

// ── 4 PRODUCTION BLUEPRINT PRESETS ──
const blueprintPresets = [
  {
    id: 'his-erp',
    label: 'Enterprise ERP & Hospital HIS',
    icon: ShieldCheck,
    tag: 'Core Enterprise',
    color: '#059669',
    desc: 'Maximum ACID integrity, audited user access, high-speed reporting and hospital billing.',
    techs: ['React.js', 'PHP / Laravel', 'MySQL', 'Redis', 'Docker', 'AWS', 'REST APIs']
  },
  {
    id: 'fintech-saas',
    label: 'High-Concurrency Fintech SaaS',
    icon: Zap,
    tag: 'High Throughput',
    color: '#6366f1',
    desc: 'Event-driven microservices, real-time balances, sub-10ms cache and horizontal scaling.',
    techs: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS']
  },
  {
    id: 'mobile-omni',
    label: 'Omnichannel Mobile & POS',
    icon: Smartphone,
    tag: 'Cross-Platform Edge',
    color: '#0284c7',
    desc: 'Offline-capable mobile apps with instant cloud sync and warehouse barcode integrations.',
    techs: ['Flutter', 'React Native', 'Express.js', 'Firebase', 'REST APIs', 'Google Cloud']
  },
  {
    id: 'ai-pipeline',
    label: 'Intelligent AI & Automation',
    icon: Cpu,
    tag: 'ML & Orchestration',
    color: '#e11d48',
    desc: 'Automated document processing, ML model pipelines, dynamic NoSQL document stores.',
    techs: ['Python', 'React.js', 'MongoDB', 'Docker', 'CI/CD Pipelines', 'Microsoft Azure']
  }
];

// ── CIRCULAR PROGRESS RING COMPONENT (Apple Style) ──
function CircularRing({ level, color, size = 44, strokeWidth = 3.5 }) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
        />
        {/* Fill Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <span
        style={{
          position: 'absolute',
          fontSize: '0.72rem',
          fontWeight: 800,
          color: '#0f172a',
          letterSpacing: '-0.02em'
        }}
      >
        {level}%
      </span>
    </div>
  );
}

export default function TechnologyPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeBlueprint, setActiveBlueprint] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('layers');
  const [selectedTech, setSelectedTech] = useState(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-20px' },
    transition: { duration: 0.35, ease: 'easeOut' }
  };

  const benchmarks = [
    { value: '500+', label: 'Deployments', icon: Rocket },
    { value: '99.98%', label: 'Uptime SLA', icon: Activity },
    { value: '< 4h', label: 'Response SLA', icon: Clock },
    { value: '7 Days', label: 'Rapid Launch', icon: ShieldCheck }
  ];

  // ── 6 Architecture Categories (Luminous Light Enterprise Palette) ──
  const categories = [
    {
      id: 'frontend',
      number: '01',
      title: 'Frontend & UI Presentation',
      categoryBadge: 'Client Experience Tier',
      principle: 'Type-safe reactive state, sub-second paints, accessible design tokens and modern micro-interactions.',
      icon: Layers,
      primaryColor: '#6366f1',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      accentBg: '#f5f3ff',
      borderColor: '#e0e7ff',
      badgeBg: '#ede9fe',
      badgeText: '#4f46e5',
      techList: technologies.frontend
    },
    {
      id: 'backend',
      number: '02',
      title: 'Backend & API Microservices',
      categoryBadge: 'Business Logic Core',
      principle: 'Stateless REST gateways, automated queuing, resilient worker engines and high-concurrency routing.',
      icon: Server,
      primaryColor: '#059669',
      gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      accentBg: '#ecfdf5',
      borderColor: '#d1fae5',
      badgeBg: '#d1fae5',
      badgeText: '#065f46',
      techList: technologies.backend
    },
    {
      id: 'database',
      number: '03',
      title: 'Databases & In-Memory Cache',
      categoryBadge: 'Persistence & Cache Tier',
      principle: 'Strict ACID compliance, partitioned read-replicas, real-time sync and sub-millisecond memory stores.',
      icon: Database,
      primaryColor: '#d97706',
      gradient: 'linear-gradient(135deg, #d97706 0%, #ea580c 100%)',
      accentBg: '#fffbeb',
      borderColor: '#fef3c7',
      badgeBg: '#fef3c7',
      badgeText: '#92400e',
      techList: technologies.database
    },
    {
      id: 'mobile',
      number: '04',
      title: 'Mobile Apps & Omnichannel',
      categoryBadge: 'Mobility & Edge Tier',
      principle: 'Offline-first synchronization, native 60fps hardware acceleration and native peripheral integrations.',
      icon: Smartphone,
      primaryColor: '#0284c7',
      gradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
      accentBg: '#f0f9ff',
      borderColor: '#e0f2fe',
      badgeBg: '#e0f2fe',
      badgeText: '#0369a1',
      techList: technologies.mobile
    },
    {
      id: 'cloud',
      number: '05',
      title: 'Cloud Infrastructure & Scale',
      categoryBadge: 'Elastic Foundation Tier',
      principle: 'Zero-downtime container clusters, automated failover, distributed load balancers and encrypted vaults.',
      icon: Cloud,
      primaryColor: '#2563eb',
      gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
      accentBg: '#eff6ff',
      borderColor: '#dbeafe',
      badgeBg: '#dbeafe',
      badgeText: '#1d4ed8',
      techList: technologies.cloud
    },
    {
      id: 'devops',
      number: '06',
      title: 'DevOps & Tooling Ecosystem',
      categoryBadge: 'Continuous Delivery Tier',
      principle: 'Automated test matrices, collaborative Git branching, vulnerability scanning and standard endpoints.',
      icon: Terminal,
      primaryColor: '#e11d48',
      gradient: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
      accentBg: '#fff1f2',
      borderColor: '#ffe4e6',
      badgeBg: '#ffe4e6',
      badgeText: '#be123c',
      techList: technologies.devops
    }
  ];

  // Flatten all 30 technologies for Matrix / Leaderboard view
  const allTechnologiesFlat = useMemo(() => {
    const list = [];
    categories.forEach((cat) => {
      cat.techList.forEach((t) => {
        list.push({
          ...t,
          categoryName: cat.title,
          categoryId: cat.id,
          categoryColor: cat.primaryColor
        });
      });
    });
    return list.sort((a, b) => b.level - a.level);
  }, []);

  // Filtered categories
  const filteredCategories = useMemo(() => {
    return categories
      .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => {
        const matchingTechs = cat.techList.filter((tech) => {
          if (activeBlueprint) {
            const bp = blueprintPresets.find((b) => b.id === activeBlueprint);
            if (bp && !bp.techs.includes(tech.name)) return false;
          }

          if (!searchQuery.trim()) return true;
          const q = searchQuery.toLowerCase();
          return (
            tech.name.toLowerCase().includes(q) ||
            tech.desc.toLowerCase().includes(q) ||
            (techMetadata[tech.name]?.badge || '').toLowerCase().includes(q)
          );
        });
        return { ...cat, filteredTechs: matchingTechs };
      })
      .filter((cat) => cat.filteredTechs.length > 0);
  }, [activeCategory, searchQuery, activeBlueprint]);

  const totalMatchingTechs = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.filteredTechs.length, 0);
  }, [filteredCategories]);

  return (
    <main
      style={{
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 480px, #f8fafc 100%)',
        minHeight: '100vh',
        paddingTop: '32px',
        paddingBottom: '64px',
        color: '#090d16',
        fontFamily: "'DM Sans', 'Inter', -apple-system, sans-serif"
      }}
    >
      <SEO
        title="Full-Stack Enterprise Architecture & Tech Stack | Hyper InfoSoft"
        description="Comprehensive 6-layer enterprise architecture: Modern Frontend, Scalable Microservices, High-Performance Databases, Mobile Ecosystem, CI/CD and Cloud Infrastructure."
        keywords="Full Stack Architecture, Enterprise Tech Stack, React, Laravel, PostgreSQL, Docker, AWS, Hyper InfoSoft"
        canonical="/technology"
      />

      {/* ── Apple-Style Ambient Lighting (Luminous, Clean) ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '1380px',
          height: '480px',
          background: 'radial-gradient(circle at 50% 0%, rgba(224, 242, 254, 0.45) 0%, rgba(243, 232, 255, 0.25) 50%, transparent 75%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div className="his-arch-container" style={{ position: 'relative', zIndex: 1, maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
        
        {/* ======================================================== */}
        {/* 1. HERO SECTION (APPLE / STRIPE STYLE)                   */}
        {/* ======================================================== */}
        <section style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto 36px', paddingTop: '16px' }}>
          <motion.div {...fadeInUp}>
            {/* Apple Pill Tag */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#ffffff',
                color: '#2563eb',
                border: '1px solid #dbeafe',
                padding: '6px 18px',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
                boxShadow: '0 2px 10px rgba(37, 99, 235, 0.06)',
                marginBottom: '16px'
              }}
            >
              <Cpu size={14} color="#2563eb" />
              <span>Full-Stack Architecture Specification</span>
            </div>

            {/* Main Headline */}
            <h1
              style={{
                fontFamily: "'Sora', 'Bricolage Grotesque', sans-serif",
                fontSize: 'clamp(2.3rem, 3.8vw, 3.5rem)',
                fontWeight: 800,
                color: '#090d16',
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                margin: '0 0 16px'
              }}
            >
              Enterprise Architecture.{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #2563eb 0%, #0d9488 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Layer by Layer.
              </span>
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: '1.06rem',
                color: '#475569',
                lineHeight: 1.6,
                margin: '0 auto 24px',
                maxWidth: '720px',
                fontWeight: 450
              }}
            >
              We engineer technology choices around your operational requirements—not temporary trends. A modular, highly available 6-layer technology stack designed for real-world enterprise throughput.
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: '26px'
              }}
            >
              <button
                type="button"
                onClick={() => navigate('/contact')}
                style={{
                  background: '#090d16',
                  color: '#ffffff',
                  border: 'none',
                  minHeight: '46px',
                  padding: '12px 28px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 16px rgba(9, 13, 22, 0.2)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(9, 13, 22, 0.28)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(9, 13, 22, 0.2)';
                }}
              >
                <span>Discuss Architecture Consultation</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => navigate('/services')}
                style={{
                  background: '#ffffff',
                  color: '#090d16',
                  border: '1px solid #cbd5e1',
                  minHeight: '46px',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#090d16';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#cbd5e1';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Explore Solutions &amp; Services</span>
              </button>
            </div>

            {/* 4 Benchmarks Strip */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '20px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '50px',
                padding: '9px 24px',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}
            >
              {benchmarks.map((b, idx) => {
                const IconComponent = b.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.84rem'
                    }}
                  >
                    <IconComponent size={15} color="#2563eb" />
                    <span style={{ fontWeight: 800, color: '#090d16' }}>{b.value}</span>
                    <span style={{ color: '#64748b', fontWeight: 500 }}>{b.label}</span>
                    {idx !== benchmarks.length - 1 && (
                      <span style={{ color: '#cbd5e1', margin: '0 2px' }}>•</span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* ======================================================== */}
        {/* 2. PRODUCTION ARCHITECTURE BLUEPRINTS                    */}
        {/* ======================================================== */}
        <section
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '20px 24px',
            marginBottom: '28px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} color="#d97706" />
              <span
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  color: '#090d16'
                }}
              >
                Production Architecture Blueprints
              </span>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                (Click any stack to filter components across all 6 layers)
              </span>
            </div>

            {activeBlueprint && (
              <button
                type="button"
                onClick={() => setActiveBlueprint(null)}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  padding: '4px 12px',
                  borderRadius: '8px',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>Reset to All Stack</span>
                ✕
              </button>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '12px'
            }}
          >
            {blueprintPresets.map((bp) => {
              const BpIcon = bp.icon;
              const isSelected = activeBlueprint === bp.id;

              return (
                <div
                  key={bp.id}
                  onClick={() => setActiveBlueprint(isSelected ? null : bp.id)}
                  style={{
                    background: isSelected ? `${bp.color}0a` : '#fcfdfd',
                    border: isSelected ? `2px solid ${bp.color}` : '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '14px 16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? `0 6px 18px ${bp.color}20` : '0 1px 3px rgba(0, 0, 0, 0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = bp.color;
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '6px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '9px',
                            background: `${bp.color}15`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <BpIcon size={16} color={bp.color} />
                        </div>
                        <span
                          style={{
                            fontSize: '0.86rem',
                            fontWeight: 800,
                            color: isSelected ? bp.color : '#090d16'
                          }}
                        >
                          {bp.label}
                        </span>
                      </div>

                      {isSelected && (
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: bp.color,
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px'
                          }}
                        >
                          <Check size={12} />
                        </div>
                      )}
                    </div>

                    <p
                      style={{
                        fontSize: '0.78rem',
                        color: '#64748b',
                        lineHeight: 1.45,
                        margin: '0 0 10px'
                      }}
                    >
                      {bp.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: bp.color
                    }}
                  >
                    <span>{bp.tag}</span>
                    <span>{bp.techs.length} Components</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. APPLE SEGMENTED CONTROL & LIVE SEARCH                 */}
        {/* ======================================================== */}
        <section
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '14px 20px',
            marginBottom: '32px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px'
          }}
        >
          {/* Category Tabs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              flexWrap: 'wrap'
            }}
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setActiveBlueprint(null);
              }}
              style={{
                background: activeCategory === 'all' && !activeBlueprint ? '#090d16' : '#f8fafc',
                color: activeCategory === 'all' && !activeBlueprint ? '#ffffff' : '#475569',
                border: activeCategory === 'all' && !activeBlueprint ? '1px solid #090d16' : '1px solid #e2e8f0',
                padding: '8px 16px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.18s ease'
              }}
            >
              <Layers size={14} />
              <span>All Stack (30)</span>
            </button>

            {categories.map((cat) => {
              const IconComp = cat.icon;
              const isSelected = activeCategory === cat.id && !activeBlueprint;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setActiveBlueprint(null);
                  }}
                  style={{
                    background: isSelected ? cat.gradient : '#f8fafc',
                    color: isSelected ? '#ffffff' : '#475569',
                    border: isSelected ? `1px solid ${cat.primaryColor}` : '1px solid #e2e8f0',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.18s ease',
                    boxShadow: isSelected ? `0 4px 12px ${cat.primaryColor}25` : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = cat.primaryColor;
                      e.currentTarget.style.color = cat.primaryColor;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.color = '#475569';
                    }
                  }}
                >
                  <IconComp size={14} color={isSelected ? '#ffffff' : cat.primaryColor} />
                  <span>{cat.title.split('&')[0].trim()}</span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      opacity: 0.85,
                      background: isSelected ? 'rgba(255,255,255,0.22)' : '#e2e8f0',
                      color: isSelected ? '#ffffff' : '#64748b',
                      padding: '1px 6px',
                      borderRadius: '6px',
                      marginLeft: '2px'
                    }}
                  >
                    {cat.techList.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: View Toggle + Search */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              flex: '1 1 auto',
              justifyContent: 'flex-end'
            }}
          >
            {/* View Mode Toggle */}
            <div
              style={{
                display: 'inline-flex',
                background: '#f1f5f9',
                borderRadius: '10px',
                padding: '3px',
                border: '1px solid #e2e8f0'
              }}
            >
              <button
                type="button"
                onClick={() => setViewMode('layers')}
                style={{
                  background: viewMode === 'layers' ? '#ffffff' : 'transparent',
                  color: viewMode === 'layers' ? '#090d16' : '#64748b',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: viewMode === 'layers' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                <LayoutGrid size={13} />
                <span>Architecture</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('matrix')}
                style={{
                  background: viewMode === 'matrix' ? '#ffffff' : 'transparent',
                  color: viewMode === 'matrix' ? '#090d16' : '#64748b',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: viewMode === 'matrix' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                <BarChart3 size={13} />
                <span>Proficiency Matrix</span>
              </button>
            </div>

            {/* Real-Time Search Bar */}
            <div
              style={{
                position: 'relative',
                minWidth: '220px',
                maxWidth: '280px'
              }}
            >
              <Search
                size={15}
                color="#94a3b8"
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}
              />
              <input
                type="text"
                placeholder="Search technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  height: '38px',
                  padding: '0 12px 0 34px',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.82rem',
                  outline: 'none',
                  background: '#f8fafc',
                  color: '#090d16',
                  transition: 'border-color 0.15s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb';
                  e.target.style.background = '#ffffff';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                  e.target.style.background = '#f8fafc';
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    fontSize: '0.8rem',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Active Feedback Bar ── */}
        {(activeBlueprint || searchQuery) && (
          <div
            style={{
              marginBottom: '20px',
              padding: '10px 18px',
              background: '#ffffff',
              border: '1px solid #bfdbfe',
              borderRadius: '12px',
              fontSize: '0.86rem',
              color: '#1e3a8a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Star size={16} color="#2563eb" />
              <span>
                Showing <strong>{totalMatchingTechs}</strong> technologies
                {activeBlueprint && <span> for <strong>{blueprintPresets.find((b) => b.id === activeBlueprint)?.label}</strong></span>}
                {searchQuery && <span> matching &quot;<strong>{searchQuery}</strong>&quot;</span>}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveBlueprint(null);
                setSearchQuery('');
                setActiveCategory('all');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#2563eb',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* ======================================================== */}
        {/* 4. VIEW MODE 1: ARCHITECTURE LAYERS                      */}
        {/* ======================================================== */}
        {viewMode === 'layers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {filteredCategories.map((cat, cIdx) => {
              const CatIcon = cat.icon;

              return (
                <React.Fragment key={cat.id}>
                  <motion.div
                    {...fadeInUp}
                    style={{
                      background: '#ffffff',
                      border: `1px solid ${cat.borderColor}`,
                      borderRadius: '24px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
                      transition: 'box-shadow 0.2s ease'
                    }}
                  >
                    {/* ── Layer Header Banner ── */}
                    <div
                      style={{
                        padding: '24px 30px 20px',
                        borderBottom: `1px solid ${cat.borderColor}`,
                        background: `linear-gradient(135deg, ${cat.accentBg} 0%, #ffffff 85%)`,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '16px'
                      }}
                    >
                      <div style={{ maxWidth: '780px' }}>
                        {/* Layer Badges */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            marginBottom: '10px'
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "'Sora', sans-serif",
                              fontSize: '0.74rem',
                              fontWeight: 800,
                              letterSpacing: '0.8px',
                              color: '#ffffff',
                              background: cat.gradient,
                              padding: '3px 10px',
                              borderRadius: '6px',
                              textTransform: 'uppercase'
                            }}
                          >
                            LAYER {cat.number}
                          </span>

                          <span
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              color: cat.badgeText,
                              background: cat.badgeBg,
                              padding: '3px 10px',
                              borderRadius: '6px',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px'
                            }}
                          >
                            {cat.categoryBadge}
                          </span>
                        </div>

                        {/* Title */}
                        <h2
                          style={{
                            fontFamily: "'Sora', 'Bricolage Grotesque', sans-serif",
                            fontSize: 'clamp(1.35rem, 2vw, 1.7rem)',
                            fontWeight: 800,
                            color: '#090d16',
                            lineHeight: 1.25,
                            margin: '0 0 6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                          }}
                        >
                          <CatIcon size={22} color={cat.primaryColor} />
                          <span>{cat.title}</span>
                        </h2>

                        {/* Architectural Principle */}
                        <p
                          style={{
                            fontSize: '0.88rem',
                            color: '#64748b',
                            lineHeight: 1.5,
                            margin: 0
                          }}
                        >
                          {cat.principle}
                        </p>
                      </div>

                      {/* Right Verified Modules Tag */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          background: '#ffffff',
                          border: `1px solid ${cat.borderColor}`,
                          padding: '7px 14px',
                          borderRadius: '12px',
                          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
                        }}
                      >
                        <CheckCircle2 size={15} color={cat.primaryColor} />
                        <span
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 800,
                            color: '#090d16'
                          }}
                        >
                          {cat.filteredTechs.length} Verified Modules
                        </span>
                      </div>
                    </div>

                    {/* ── Interactive Developer Cards Grid ── */}
                    <div
                      style={{
                        padding: '24px 28px 28px',
                        background: '#fcfdfd'
                      }}
                    >
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                          gap: '16px'
                        }}
                      >
                        {cat.filteredTechs.map((tech) => {
                          const meta = techMetadata[tech.name] || {
                            brandColor: cat.primaryColor,
                            brandBg: cat.accentBg,
                            badge: 'Production',
                            icon: Code2
                          };
                          const TechIcon = meta.icon;
                          const isBlueprintTech = activeBlueprint && blueprintPresets.find((b) => b.id === activeBlueprint)?.techs.includes(tech.name);

                          return (
                            <div
                              key={tech.name}
                              onClick={() => setSelectedTech({ ...tech, ...meta, categoryName: cat.title, categoryColor: cat.primaryColor })}
                              style={{
                                background: '#ffffff',
                                border: isBlueprintTech ? `2px solid ${cat.primaryColor}` : '1px solid #e2e8f0',
                                borderRadius: '18px',
                                padding: '18px 20px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxShadow: isBlueprintTech ? `0 6px 20px ${cat.primaryColor}20` : '0 2px 8px rgba(0, 0, 0, 0.02)',
                                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                                cursor: 'pointer',
                                position: 'relative'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.borderColor = meta.brandColor;
                                e.currentTarget.style.boxShadow = `0 12px 26px -4px ${meta.brandColor}24`;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.borderColor = isBlueprintTech ? cat.primaryColor : '#e2e8f0';
                                e.currentTarget.style.boxShadow = isBlueprintTech ? `0 6px 20px ${cat.primaryColor}20` : '0 2px 8px rgba(0, 0, 0, 0.02)';
                              }}
                            >
                              <div>
                                {/* Top Row: Branded Icon + Title + Circular Gauge */}
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px'
                                  }}
                                >
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '12px'
                                    }}
                                  >
                                    {/* 44x44 Branded Icon Box */}
                                    <div
                                      style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '13px',
                                        background: meta.brandBg,
                                        border: `1px solid ${meta.brandColor}35`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0
                                      }}
                                    >
                                      <TechIcon size={21} color={meta.brandColor} />
                                    </div>

                                    <div>
                                      <h3
                                        style={{
                                          fontFamily: "'Sora', sans-serif",
                                          fontSize: '1.02rem',
                                          fontWeight: 800,
                                          color: '#090d16',
                                          margin: '0 0 2px',
                                          lineHeight: 1.2
                                        }}
                                      >
                                        {tech.name}
                                      </h3>
                                      <span
                                        style={{
                                          fontSize: '0.72rem',
                                          fontWeight: 700,
                                          color: meta.brandColor,
                                          textTransform: 'uppercase',
                                          letterSpacing: '0.5px'
                                        }}
                                      >
                                        {meta.badge}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Apple-Style Circular Progress Ring */}
                                  <CircularRing level={tech.level} color={meta.brandColor} size={42} />
                                </div>

                                {/* Description */}
                                <p
                                  style={{
                                    fontSize: '0.82rem',
                                    color: '#475569',
                                    lineHeight: 1.45,
                                    margin: '0 0 16px',
                                    fontWeight: 450
                                  }}
                                >
                                  {tech.desc}
                                </p>
                              </div>

                              {/* Card Footer: Progress Bar + Click to Inspect */}
                              <div>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    color: '#94a3b8',
                                    marginBottom: '6px'
                                  }}
                                >
                                  <span>Production Readiness</span>
                                  <span style={{ color: meta.brandColor, fontWeight: 800 }}>Inspect Specs →</span>
                                </div>

                                <div
                                  style={{
                                    width: '100%',
                                    height: '6px',
                                    background: '#f1f5f9',
                                    borderRadius: '9999px',
                                    overflow: 'hidden'
                                  }}
                                >
                                  <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${tech.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, ease: 'easeOut' }}
                                    style={{
                                      height: '100%',
                                      background: `linear-gradient(90deg, ${meta.brandColor}, ${cat.primaryColor})`,
                                      borderRadius: '9999px'
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>

                  {/* ── Downward Data Flow Connector ── */}
                  {cIdx !== filteredCategories.length - 1 && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        margin: '-10px 0',
                        position: 'relative',
                        zIndex: 2
                      }}
                    >
                      <div
                        style={{
                          width: '2px',
                          height: '16px',
                          background: 'linear-gradient(180deg, #cbd5e1, #94a3b8)'
                        }}
                      />
                      <div
                        style={{
                          padding: '3px 12px',
                          borderRadius: '16px',
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          color: '#64748b',
                          letterSpacing: '0.6px',
                          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
                          textTransform: 'uppercase'
                        }}
                      >
                        ↓ Layer Data Flow
                      </div>
                      <div
                        style={{
                          width: '2px',
                          height: '16px',
                          background: 'linear-gradient(180deg, #94a3b8, #cbd5e1)'
                        }}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {/* ======================================================== */}
        {/* 5. VIEW MODE 2: PROFICIENCY MATRIX (LEADERBOARD)          */}
        {/* ======================================================== */}
        {viewMode === 'matrix' && (
          <motion.div
            {...fadeInUp}
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '24px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)'
            }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h2
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: '#090d16',
                  margin: '0 0 6px'
                }}
              >
                Comprehensive Production Proficiency Matrix
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#64748b', margin: 0 }}>
                All 30 technologies ranked by operational throughput, automated unit testing matrices, and live deployment volume.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '14px'
              }}
            >
              {allTechnologiesFlat.map((tech, idx) => {
                const meta = techMetadata[tech.name] || {
                  brandColor: '#2563eb',
                  brandBg: '#eff6ff',
                  badge: 'Core',
                  icon: Code2
                };
                const TechIcon = meta.icon;

                return (
                  <div
                    key={tech.name}
                    onClick={() => setSelectedTech({ ...tech, ...meta })}
                    style={{
                      background: '#fcfdfd',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px',
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#ffffff';
                      e.currentTarget.style.borderColor = meta.brandColor;
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = `0 6px 16px ${meta.brandColor}18`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#fcfdfd';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          color: '#94a3b8',
                          minWidth: '22px'
                        }}
                      >
                        #{idx + 1}
                      </span>

                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '10px',
                          background: meta.brandBg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <TechIcon size={18} color={meta.brandColor} />
                      </div>

                      <div style={{ minWidth: 0, flex: 1 }}>
                        <h4
                          style={{
                            fontSize: '0.92rem',
                            fontWeight: 800,
                            color: '#090d16',
                            margin: 0,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {tech.name}
                        </h4>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                          {tech.categoryName.split('&')[0].trim()}
                        </span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', minWidth: '70px', marginLeft: '12px' }}>
                      <div
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: 800,
                          color: meta.brandColor
                        }}
                      >
                        {tech.level}%
                      </div>
                      <div
                        style={{
                          width: '60px',
                          height: '4px',
                          background: '#e2e8f0',
                          borderRadius: '4px',
                          marginTop: '4px',
                          overflow: 'hidden',
                          marginLeft: 'auto'
                        }}
                      >
                        <div
                          style={{
                            width: `${tech.level}%`,
                            height: '100%',
                            background: meta.brandColor,
                            borderRadius: '4px'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* 6. APPLE-STYLE DETAIL INSPECTION MODAL                   */}
        {/* ======================================================== */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(9, 13, 22, 0.65)',
                backdropFilter: 'blur(8px)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
              }}
              onClick={() => setSelectedTech(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 14 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 14 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: '#ffffff',
                  borderRadius: '24px',
                  maxWidth: '560px',
                  width: '100%',
                  padding: '32px',
                  boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.35)',
                  border: `1px solid ${selectedTech.brandColor}33`,
                  position: 'relative'
                }}
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: '#f1f5f9',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#64748b'
                  }}
                >
                  <X size={18} />
                </button>

                {/* Modal Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '16px',
                      background: selectedTech.brandBg,
                      border: `1px solid ${selectedTech.brandColor}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {React.createElement(selectedTech.icon || Code2, {
                      size: 28,
                      color: selectedTech.brandColor
                    })}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3
                        style={{
                          fontFamily: "'Sora', sans-serif",
                          fontSize: '1.35rem',
                          fontWeight: 800,
                          color: '#090d16',
                          margin: 0
                        }}
                      >
                        {selectedTech.name}
                      </h3>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          color: selectedTech.brandColor,
                          background: selectedTech.brandBg,
                          padding: '3px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        {selectedTech.badge}
                      </span>
                    </div>

                    <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
                      {selectedTech.ecosystem || selectedTech.categoryName}
                    </span>
                  </div>
                </div>

                {/* Score & SLA Strip */}
                <div
                  style={{
                    background: '#f8fafc',
                    borderRadius: '14px',
                    padding: '14px 18px',
                    marginBottom: '20px',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                      Production Readiness
                    </span>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: selectedTech.brandColor }}>
                      {selectedTech.level}% Operational Mastery
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '4px 12px',
                      background: '#dcfce7',
                      color: '#166534',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: 800
                    }}
                  >
                    Active Production Tier
                  </div>
                </div>

                {/* Technical Overview */}
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '0.82rem', fontWeight: 800, color: '#090d16', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.5px' }}>
                    Production Role &amp; Purpose
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                    {selectedTech.desc}
                  </p>
                </div>

                {/* Architectural Strengths */}
                {selectedTech.strength && (
                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ fontSize: '0.82rem', fontWeight: 800, color: '#090d16', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.5px' }}>
                      Engineering Strengths at HyperInfoSoft
                    </h4>
                    <p style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.5, margin: 0 }}>
                      {selectedTech.strength}
                    </p>
                  </div>
                )}

                {/* Recommended Pairings */}
                {selectedTech.pairing && (
                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '0.82rem', fontWeight: 800, color: '#090d16', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.5px' }}>
                      Recommended Architecture Stack Pairings
                    </h4>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {selectedTech.pairing.map((p) => (
                        <span
                          key={p}
                          style={{
                            background: '#f1f5f9',
                            color: '#334155',
                            border: '1px solid #cbd5e1',
                            padding: '4px 10px',
                            borderRadius: '8px',
                            fontSize: '0.78rem',
                            fontWeight: 700
                          }}
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action CTA Button */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTech(null);
                      navigate('/contact');
                    }}
                    style={{
                      flex: 1,
                      background: selectedTech.brandColor,
                      color: '#ffffff',
                      border: 'none',
                      minHeight: '44px',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: `0 4px 14px ${selectedTech.brandColor}35`
                    }}
                  >
                    <span>Request Architecture with {selectedTech.name}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================================================== */}
        {/* 7. BOTTOM CTA BANNER (STRIPE / APPLE MODERN)             */}
        {/* ======================================================== */}
        <motion.div
          {...fadeInUp}
          style={{
            marginTop: '48px',
            background: 'linear-gradient(135deg, #090d16 0%, #1e293b 100%)',
            borderRadius: '24px',
            padding: '44px 48px',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '28px',
            boxShadow: '0 16px 40px -10px rgba(9, 13, 22, 0.35)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          {/* Left Text */}
          <div style={{ maxWidth: '580px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#38bdf8',
                fontSize: '0.74rem',
                fontWeight: 800,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '10px'
              }}
            >
              <Sparkles size={14} color="#38bdf8" />
              <span>Full-Stack Engineering Partner</span>
            </div>

            <h2
              style={{
                fontFamily: "'Sora', 'Bricolage Grotesque', sans-serif",
                fontSize: 'clamp(1.6rem, 2.4vw, 2.1rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.2,
                margin: '0 0 10px',
                letterSpacing: '-0.02em'
              }}
            >
              Ready to Architect Your Enterprise Solution?
            </h2>

            <p
              style={{
                fontSize: '0.94rem',
                color: '#cbd5e1',
                lineHeight: 1.6,
                margin: 0
              }}
            >
              Let&apos;s map your operational workflows to a high-speed, scalable technology stack that delivers measurable ROI.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              minWidth: '240px'
            }}
          >
            <button
              type="button"
              onClick={() => navigate('/contact')}
              style={{
                background: '#0284c7',
                color: '#ffffff',
                border: 'none',
                minHeight: '46px',
                padding: '12px 28px',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                width: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#0369a1';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#0284c7';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => navigate('/services')}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                minHeight: '46px',
                padding: '12px 24px',
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                width: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.borderColor = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <span>Explore All Capabilities</span>
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                marginTop: '4px',
                fontSize: '0.8rem',
                color: '#94a3b8'
              }}
            >
              <PhoneCall size={14} color="#38bdf8" />
              <span>Or call:</span>
              <a
                href="tel:+919424072730"
                style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: 700
                }}
              >
                +91 94240-72730
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
