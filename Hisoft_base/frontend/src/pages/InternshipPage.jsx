import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Search,
  BookOpen,
  Calendar,
  Clock,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Users,
  Code2,
  Cpu,
  Layers,
  ChevronDown,
  ArrowRight,
  Send,
  FileCheck,
  Check,
  Building,
  Smartphone,
  Database,
  Terminal,
  Laptop,
  Star,
  ExternalLink,
  HelpCircle,
  PhoneCall,
  CheckCircle,
  FolderGit2,
  Compass,
  Zap,
  TrendingUp,
  Flame,
  Share2,
  MessageSquare,
  Mail,
  Phone,
  RefreshCw,
  Download,
  Play,
  Server,
  FileText,
  Scan,
  Calculator,
  QrCode,
  Target,
  Percent
} from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';

// ─── TRACKS DATA ───
const TRACKS_DATA = [
  {
    id: 'fullstack-erp',
    category: 'Web & Enterprise',
    title: 'Full-Stack Web & Enterprise ERP',
    badge: 'Most popular',
    badgeColor: '#0284c7',
    icon: Code2,
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    bgLight: '#f0f9ff',
    borderColor: '#bae6fd',
    duration: '4 - 12 wks',
    level: 'Beginner to Advanced',
    desc: 'Build industrial production-ready ERP modules, multi-tenant database models, billing microservices, and React 19 dashboards.',
    skills: ['React 19', 'Laravel 11', 'PostgreSQL'],
    highlights: [
      'Multi-branch inventory and stock dispatch ledger',
      'GST 2.0 automated invoice calculation & E-Way bills',
      'Real-time order pipeline with WebSockets'
    ],
    curriculum: [
      { week: 'Week 1', title: 'Modern React 19 Architecture & State Machines' },
      { week: 'Week 2', title: 'Backend REST API Design, Controllers & Sanctum Auth' },
      { week: 'Week 3', title: 'Relational Database Optimization & Complex SQL Joins' },
      { week: 'Week 4+', title: 'Industrial ERP Module Deployment on Cloud Server' }
    ]
  },
  {
    id: 'ai-ml-python',
    category: 'AI & Data Science',
    title: 'AI, Machine Learning & Python',
    badge: 'High demand',
    badgeColor: '#0284c7',
    icon: Cpu,
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    bgLight: '#f0f9ff',
    borderColor: '#bae6fd',
    duration: '4 - 12 wks',
    level: 'Intermediate',
    desc: 'Develop document OCR pipelines, LLM-powered enterprise copilot engines, and predictive demand forecasting models.',
    skills: ['Python 3.12', 'PyTorch', 'FastAPI'],
    highlights: [
      'Automated invoice & document OCR data extractor',
      'Predictive inventory demand & sales forecasting',
      'Enterprise internal knowledgebase vector Q&A bot'
    ],
    curriculum: [
      { week: 'Week 1', title: 'Advanced Python, NumPy, Pandas & Vectorized Math' },
      { week: 'Week 2', title: 'Supervised Learning & Computer Vision (OpenCV)' },
      { week: 'Week 3', title: 'LLM Embeddings, Retrieval Augmented Generation (RAG)' },
      { week: 'Week 4+', title: 'Containerized AI Microservice with FastAPI & Docker' }
    ]
  },
  {
    id: 'cloud-devops',
    category: 'Cloud & Infrastructure',
    title: 'Cloud Architecture & DevOps',
    badge: 'High salary',
    badgeColor: '#0284c7',
    icon: Layers,
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    bgLight: '#f0f9ff',
    borderColor: '#bae6fd',
    duration: '8 - 24 wks',
    level: 'Intermediate to Advanced',
    desc: 'Master containerization with Docker, automate continuous integration with GitHub Actions, and orchestrate high-availability AWS clusters.',
    skills: ['Docker', 'Kubernetes', 'AWS'],
    highlights: [
      'Zero-downtime Blue/Green automated deployment pipeline',
      'High-traffic load balancing with Nginx reverse proxy',
      'Cluster health metrics dashboard with Grafana'
    ],
    curriculum: [
      { week: 'Week 1', title: 'Linux System Administration & Docker Containerization' },
      { week: 'Week 2', title: 'Kubernetes Pods, Ingress & ConfigMaps' },
      { week: 'Week 3', title: 'Automated GitHub Actions CI/CD Testing Pipelines' },
      { week: 'Week 4+', title: 'Cloud Security, SSL Automation & Prometheus Monitoring' }
    ]
  },
  {
    id: 'mobile-app',
    category: 'Mobile Dev',
    title: 'Cross-Platform Mobile Engineering',
    badge: 'Practical',
    badgeColor: '#0284c7',
    icon: Smartphone,
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    bgLight: '#f0f9ff',
    borderColor: '#bae6fd',
    duration: '4 - 12 wks',
    level: 'Beginner to Intermediate',
    desc: 'Develop smooth Android and iOS mobile applications with offline-first SQLite database synchronization, QR scanning, and push notifications.',
    skills: ['React Native', 'Flutter', 'SQLite'],
    highlights: [
      'Field sales van billing & mobile barcode POS app',
      'Driver dispatch & proof-of-delivery GPS tracking',
      'Customer catalog with offline synchronization'
    ],
    curriculum: [
      { week: 'Week 1', title: 'Component Lifecycles & Native Responsive UI' },
      { week: 'Week 2', title: 'Offline-First Local Storage & Sync Engine' },
      { week: 'Week 3', title: 'Hardware Integration: Camera Scanner, GPS & Bluetooth' },
      { week: 'Week 4+', title: 'Release Candidate Packaging & Performance Optimization' }
    ]
  },
  {
    id: 'ui-ux',
    category: 'Design & Frontend',
    title: 'UI/UX Design Systems & Modern Frontend',
    badge: 'Creative tech',
    badgeColor: '#0284c7',
    icon: Laptop,
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    bgLight: '#f0f9ff',
    borderColor: '#bae6fd',
    duration: '4 - 8 wks',
    level: 'All Levels',
    desc: 'Craft enterprise design systems in Figma, interactive micro-animations with Framer Motion, and accessible component libraries.',
    skills: ['Framer Motion'],
    extraTags: ['Figma'],
    highlights: [
      'Design system with 120+ reusable interactive components',
      'Responsive enterprise SaaS analytics dashboard',
      'High-fidelity interactive prototype with motion physics'
    ],
    curriculum: [
      { week: 'Week 1', title: 'Design Foundations, Color Theory & Spacing in Figma' },
      { week: 'Week 2', title: 'Data Visualization & Complex Tables Architecture' },
      { week: 'Week 3', title: 'Micro-interactions & Smooth Motion with Framer Motion' },
      { week: 'Week 4+', title: 'Translating Figma Design Tokens into React Code' }
    ]
  },
  {
    id: 'db-systems',
    category: 'Backend & Data',
    title: 'Enterprise Database & Backend Scalability',
    badge: 'Core tech',
    badgeColor: '#0284c7',
    icon: Database,
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    bgLight: '#f0f9ff',
    borderColor: '#bae6fd',
    duration: '6 - 16 wks',
    level: 'Intermediate',
    desc: 'Architect heavy-duty financial ledgers, audit trails, database sharding, and high-concurrency transaction locks.',
    skills: ['PostgreSQL', 'Redis', 'ACID'],
    highlights: [
      'High-throughput accounting ledger with strict concurrency locks',
      'Automated nightly database backup & point-in-time recovery',
      'Sub-second query optimization for multi-million row datasets'
    ],
    curriculum: [
      { week: 'Week 1', title: 'Advanced Relational Schemas & B-Tree Indexing' },
      { week: 'Week 2', title: 'Concurrency Control, Row Locks & Isolation Levels' },
      { week: 'Week 3', title: 'In-Memory Cache Invalidation with Redis' },
      { week: 'Week 4+', title: 'Audit Logging Microservice & Database Replication' }
    ]
  }
];

// ─── SAMPLE VERIFIED CREDENTIALS FOR QUICK DEMO ───
const SAMPLE_CERTIFICATES = {
  'HIS-INT-2026-1088': {
    id: 'HIS-INT-2026-1088',
    studentName: 'Aarav Sharma',
    college: 'IIT Roorkee',
    degree: 'B.Tech - Computer Science',
    track: 'Full-Stack Web & Enterprise ERP Engineering',
    duration: '3 Months (Jan 2026 - Mar 2026)',
    issueDate: 'March 31, 2026',
    grade: 'Outstanding (Grade A+)',
    status: 'Verified & Authentic',
    skills: ['React 19', 'Laravel 11', 'PostgreSQL', 'Docker', 'REST APIs']
  },
  'HIS-INT-2026-2490': {
    id: 'HIS-INT-2026-2490',
    studentName: 'Pooja Verma',
    college: 'DTU Delhi',
    degree: 'B.Tech - Information Technology',
    track: 'AI, Machine Learning & Python Intelligence',
    duration: '2 Months (Feb 2026 - Mar 2026)',
    issueDate: 'March 25, 2026',
    grade: 'Distinction (Grade A)',
    status: 'Verified & Authentic',
    skills: ['Python 3.12', 'PyTorch', 'FastAPI', 'OpenCV', 'Vector DB']
  },
  'HIS-INT-2026-3712': {
    id: 'HIS-INT-2026-3712',
    studentName: 'Rohan Mehta',
    college: 'VIT Vellore',
    degree: 'B.Tech - Software Engineering',
    track: 'Cloud Architecture & DevOps Systems',
    duration: '6 Months (Oct 2025 - Mar 2026)',
    issueDate: 'March 15, 2026',
    grade: 'Outstanding (Grade A+)',
    status: 'Verified & Authentic',
    skills: ['Docker', 'Kubernetes', 'AWS Cloud', 'CI/CD Pipelines']
  }
};

export default function InternshipPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to hash on route change
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    }
  }, [location.hash]);

  // Selected Category Filter for Tracks matching Screenshot 3
  const [activeCategory, setActiveCategory] = useState('All');
  const filterPills = [
    { label: 'All', value: 'All' },
    { label: 'Web & Enterprise', value: 'Web & Enterprise' },
    { label: 'AI & Data', value: 'AI & Data Science' },
    { label: 'Cloud', value: 'Cloud & Infrastructure' },
    { label: 'Mobile', value: 'Mobile Dev' },
    { label: 'Design', value: 'Design & Frontend' }
  ];

  const filteredTracks = activeCategory === 'All' 
    ? TRACKS_DATA 
    : TRACKS_DATA.filter(t => {
        const found = filterPills.find(p => p.label === activeCategory);
        if (found) {
          return t.category === found.value || t.category.toLowerCase().includes(activeCategory.toLowerCase().slice(0, 4));
        }
        return t.category === activeCategory;
      });

  // Track Accordion / Detailed View
  const [expandedTrackId, setExpandedTrackId] = useState('fullstack-erp');

  // Certificate Verification Lookup State
  const [searchCertId, setSearchCertId] = useState('HIS-INT-2026-1088');
  const [verifiedCert, setVerifiedCert] = useState(SAMPLE_CERTIFICATES['HIS-INT-2026-1088']);
  const [isSearchingCert, setIsSearchingCert] = useState(false);
  const [certSearchError, setCertSearchError] = useState('');

  // Enrollment Form State
  const [enrollForm, setEnrollForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    degree: 'B.Tech / B.E. (CSE / IT)',
    track: 'Full-Stack Web & Enterprise ERP Engineering',
    duration: '8 Weeks (2 Months Recommended)',
    mode: '100% Online (Flexible Timing)',
    internshipType: 'free',
    portfolioUrl: '',
    statement: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enrollmentSuccess, setEnrollmentSuccess] = useState(null);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  // Hero Interactive Code Tab State
  const [codeTab, setCodeTab] = useState('erp');

  // Admin Quick Submissions View (Directly on this page)
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminSubmissions, setAdminSubmissions] = useState([]);
  const [adminFilter, setAdminFilter] = useState('');

  // Curriculum Brochure Modal State
  const [showBrochureModal, setShowBrochureModal] = useState(false);

  // Official Stamped Provisional Offer Letter Modal State
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerLetterCandidate, setOfferLetterCandidate] = useState(null);

  const handleOpenOfferLetter = (candidate = null) => {
    if (candidate) {
      setOfferLetterCandidate(candidate);
    } else if (enrollmentSuccess) {
      setOfferLetterCandidate({
        fullName: enrollmentSuccess.studentName,
        college: enrollmentSuccess.college || 'Engineering Institute of Technology',
        degree: enrollmentSuccess.degree || 'B.Tech / BCA / MCA - Computer Science',
        track: enrollmentSuccess.track,
        duration: enrollmentSuccess.duration,
        enrollmentId: enrollmentSuccess.enrollmentId,
        previewCertId: enrollmentSuccess.previewCertId,
        phone: enrollmentSuccess.phone || '',
        mode: enrollmentSuccess.mode || 'Online',
        internshipType: enrollmentSuccess.internshipType || 'Free',
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
      });
    } else {
      setOfferLetterCandidate({
        fullName: 'Vikramaditya Roy',
        college: 'Institute of Engineering & Technology (DAVV / RGPV / IIT)',
        degree: 'B.Tech - Computer Science & Engineering (Final Year)',
        track: 'Full-Stack Web & Enterprise ERP Engineering',
        duration: '8 Weeks (2 Months Recommended)',
        enrollmentId: 'HIS-ENR-2026-8942',
        previewCertId: 'HIS-INT-2026-8942',
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
      });
    }
    setShowOfferModal(true);
  };

  const [showUpiModal, setShowUpiModal] = useState(false);
  const [utrNumber, setUtrNumber] = useState('');
  const [isSubmittingUtr, setIsSubmittingUtr] = useState(false);
  const [utrSuccess, setUtrSuccess] = useState(false);

  const handleUtrSubmit = async (e) => {
    e.preventDefault();
    if (!utrNumber || utrNumber.trim().length < 6) {
      toast.error('Please enter a valid 12-digit UPI / UTR Transaction ID');
      return;
    }
    setIsSubmittingUtr(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const res = await fetch(`${baseUrl}/internship/payment-submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          enrollmentId: enrollmentSuccess?.enrollmentId,
          utr: utrNumber.trim(),
          amount: '₹2,999'
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setUtrSuccess(true);
        toast.success('Payment reference submitted successfully!');
      } else {
        toast.error(json.message || 'Could not verify payment reference');
      }
    } catch (err) {
      toast.error('Network error submitting payment reference');
    } finally {
      setIsSubmittingUtr(false);
    }
  };

  const handlePrintOfferLetter = () => {
    const el = document.getElementById('hisoft-offer-printable');
    if (!el) {
      toast.error('Could not locate offer letter content');
      return;
    }
    const printContents = el.innerHTML;
    const printWindow = window.open('', '_blank', 'width=950,height=800');
    if (!printWindow) {
      toast.error('Pop-up blocked. Please allow pop-ups to print offer letter.');
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>HiSoft_Internship_Provisional_Offer_Letter</title>
          <style>
            @page { size: A4; margin: 14mm 18mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 0; font-size: 10.5pt; line-height: 1.6; }
            * { box-sizing: border-box; }
            .header-bar { border-bottom: 2.5px solid #0284c7; padding-bottom: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
            .badge { background: #e0f2fe; color: #0369a1; padding: 3px 8px; border-radius: 4px; font-size: 8pt; font-weight: 700; border: 1px solid #bae6fd; }
            .ref-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px 14px; margin: 14px 0; font-size: 9.5pt; display: flex; justify-content: space-between; }
            .letter-body { text-align: justify; margin: 16px 0; }
            .terms-table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 9.5pt; }
            .terms-table td, .terms-table th { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
            .terms-table th { background: #f1f5f9; font-weight: 800; color: #0f172a; }
            .sign-section { margin-top: 28px; display: flex; justify-content: space-between; align-items: flex-end; page-break-inside: avoid; }
            .stamp-box { border: 2px dashed #0284c7; border-radius: 50%; width: 105px; height: 105px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #0284c7; font-size: 7pt; font-weight: 900; line-height: 1.2; text-transform: uppercase; transform: rotate(-6deg); }
            @media print {
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          \${printContents}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  // Capstone Interactive Showcase State
  const [activeCapstone, setActiveCapstone] = useState('erp');
  const [capstoneViewMode, setCapstoneViewMode] = useState('demo'); // 'demo' | 'arch'
  const [erpItems, setErpItems] = useState([
    { lot: 'LOT-4028', item: 'Cotton Yarn (Grade A)', qty: '1,200 kg', status: 'QC Passed', syncTime: 'Just now' },
    { lot: 'LOT-4029', item: 'Spun Polyester Thread #40', qty: '850 spools', status: 'In Production', syncTime: '3 mins ago' }
  ]);
  const [isScanningErp, setIsScanningErp] = useState(false);
  const [ocrProcessing, setOcrProcessing] = useState(false);
  const [ocrExtracted, setOcrExtracted] = useState(false);
  const [cloudScaled, setCloudScaled] = useState(false);
  const [liveLog, setLiveLog] = useState('Cluster heartbeat: 0.8ms • PostgreSQL WAL pool healthy • Redis pub/sub active');

  // ── 1. Live Cohort Countdown Timer State ──
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, mins: 28, secs: 45 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return { days: 3, hours: 14, mins: 0, secs: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // ── 2. Interactive Career ROI & Stipend Calculator State ──
  const [calcDegree, setCalcDegree] = useState('btech');
  const [calcTrack, setCalcTrack] = useState('fullstack-erp');
  const [calcDuration, setCalcDuration] = useState('12weeks');

  const getRoiData = () => {
    const trackMultipliers = {
      'fullstack-erp': { minCtc: 6.8, maxCtc: 13.5, stipend: '12,000 - 16,000', hiring: ['TCS Digital', 'Infosys Finacle', 'HiSoft PPO', 'Accenture', 'Cognizant'] },
      'ai-ml-python': { minCtc: 8.5, maxCtc: 16.0, stipend: '14,000 - 18,000', hiring: ['Microsoft India', 'Amazon AWS', 'Fractal Analytics', 'Wipro AI', 'HiSoft AI Lab'] },
      'cloud-devops': { minCtc: 7.8, maxCtc: 15.2, stipend: '12,500 - 17,000', hiring: ['AWS Cloud', 'Red Hat', 'HCL Cloud', 'Persistent', 'HiSoft Cloud Ops'] },
      'mobile-app': { minCtc: 6.5, maxCtc: 12.8, stipend: '10,000 - 15,000', hiring: ['Swiggy Fleet', 'Paytm Core', 'Tech Mahindra', 'Mindtree', 'HiSoft Mobile'] },
      'ui-ux': { minCtc: 6.0, maxCtc: 11.5, stipend: '10,000 - 14,000', hiring: ['HiSoft Systems', 'CleverTap', 'Freshworks', 'HiSoft Design Studio'] }
    };

    const durationBonus = {
      '4weeks': 0.85,
      '8weeks': 1.0,
      '12weeks': 1.18,
      '6months': 1.35
    };

    const degreeBonus = {
      'btech': 1.0,
      'mca': 1.05,
      'bca': 0.95,
      'diploma': 0.88,
      'grad': 1.1
    };

    const base = trackMultipliers[calcTrack] || trackMultipliers['fullstack-erp'];
    const durMult = durationBonus[calcDuration] || 1.0;
    const degMult = degreeBonus[calcDegree] || 1.0;

    const minCtc = (base.minCtc * durMult * degMult).toFixed(1);
    const maxCtc = (base.maxCtc * durMult * degMult).toFixed(1);

    return { minCtc, maxCtc, stipend: base.stipend, hiring: base.hiring };
  };

  // ── 3. 20-Second Track Recommendation Quiz State ──
  const [quizStep, setQuizStep] = useState(0); // 0: Idle, 1, 2, 3: Questions, 4: Result
  const [quizSelection, setQuizSelection] = useState({ interest: '', experience: '', goal: '' });
  const [recommendedTrack, setRecommendedTrack] = useState(null);

  const handleQuizAnswer = (key, value) => {
    const updated = { ...quizSelection, [key]: value };
    setQuizSelection(updated);

    if (key === 'interest') {
      setQuizStep(2);
    } else if (key === 'experience') {
      setQuizStep(3);
    } else if (key === 'goal') {
      // Calculate match
      let match = 'fullstack-erp';
      if (updated.interest === 'ai') match = 'ai-ml-python';
      else if (updated.interest === 'cloud') match = 'cloud-devops';
      else if (updated.interest === 'mobile') match = 'mobile-app';
      else if (updated.interest === 'design') match = 'ui-ux';
      else match = 'fullstack-erp';

      setRecommendedTrack(match);
      setQuizStep(4);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizSelection({ interest: '', experience: '', goal: '' });
    setRecommendedTrack(null);
  };

  // ── 4. Golden Stamped Certificate Modal State ──
  const [showCertModal, setShowCertModal] = useState(false);
  const [certModalData, setCertModalData] = useState(null);

  const loadAdminSubmissions = () => {
    const local = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
    setAdminSubmissions(local);
  };

  useEffect(() => {
    loadAdminSubmissions();
  }, []);

  const handlePrintCertificate = () => {
    const el = document.getElementById('hisoft-certificate-printable');
    if (!el) {
      toast.error('Could not locate certificate content');
      return;
    }
    const printContents = el.innerHTML;
    const printWindow = window.open('', '_blank', 'width=1000,height=720');
    if (!printWindow) {
      toast.error('Pop-up blocked. Please allow pop-ups to print certificate.');
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${certModalData ? certModalData.id + '_Certificate' : 'HiSoft_Official_Certificate'}</title>
          <style>
            @page { size: A4 landscape; margin: 10mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 0; background: #fffdf7; }
            * { box-sizing: border-box; }
            .cert-box {
              padding: 20mm 16mm;
              background: #fffdf7;
              border: 8px double #d97706;
              border-radius: 6px;
              height: 100%;
              min-height: 180mm;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              box-shadow: inset 0 0 40px rgba(217, 119, 6, 0.05);
            }
            @media print {
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          <div class="cert-box">
            ${printContents}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  const handlePrintBrochure = () => {
    const el = document.getElementById('hisoft-brochure-printable');
    if (!el) {
      toast.error('Could not locate brochure content');
      return;
    }
    const printContents = el.innerHTML;
    const printWindow = window.open('', '_blank', 'width=950,height=750');
    if (!printWindow) {
      toast.error('Pop-up blocked. Please allow pop-ups to print brochure.');
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>HiSoft_Tech_Academy_Curriculum_Brochure_2026</title>
          <style>
            @page { size: A4; margin: 12mm 15mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 0; font-size: 10.5pt; line-height: 1.5; }
            * { box-sizing: border-box; }
            .header-bar { border-bottom: 2.5px solid #0284c7; padding-bottom: 14px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
            .badge { background: #e0f2fe; color: #0369a1; padding: 3px 8px; border-radius: 4px; font-size: 8pt; font-weight: 700; border: 1px solid #bae6fd; display: inline-block; margin-right: 6px; }
            .track-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; page-break-inside: avoid; background: #fafafa; }
            .track-title { font-size: 12pt; font-weight: 800; color: #0f172a; margin: 0 0 4px; }
            .skills-text { font-size: 8.5pt; color: #0284c7; font-weight: 700; margin-bottom: 6px; }
            .curriculum-list { margin: 6px 0 0 16px; padding: 0; font-size: 9pt; color: #334155; }
            .curriculum-list li { margin-bottom: 3px; }
            .sign-grid { border: 1.5px dashed #94a3b8; border-radius: 8px; padding: 16px; margin-top: 24px; display: flex; justify-content: space-between; page-break-inside: avoid; background: #fff; }
            @media print {
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  // Capstone Simulation Handlers
  const handleSimulateBarcodeScan = () => {
    setIsScanningErp(true);
    setLiveLog('POST /api/v1/erp/dispatch-scan • Processing laser barcode buffer...');
    setTimeout(() => {
      const newLot = {
        lot: 'LOT-' + Math.floor(4030 + Math.random() * 50),
        item: 'Denim Indigo 12oz Fabric',
        qty: `${Math.floor(300 + Math.random() * 500)} meters`,
        status: 'Dispatched via E-Way Bill',
        syncTime: 'Just now'
      };
      setErpItems(prev => [newLot, ...prev.slice(0, 3)]);
      setIsScanningErp(false);
      setLiveLog(`[200 OK] Lot ${newLot.lot} synced • NIC E-Way Bill generated • Broadcast to 4 mill nodes in 11ms`);
      toast.success('Barcode Scanned! Inventory Updated & E-Way Bill Generated.');
    }, 600);
  };

  const handleSimulateOcr = () => {
    setOcrProcessing(true);
    setLiveLog('POST /api/v1/ai/vision-ocr • Loading PyTorch model tensors • ResNet-50 backbone...');
    setTimeout(() => {
      setOcrExtracted(true);
      setOcrProcessing(false);
      setLiveLog('[200 OK] OCR Tensor output: 14 Bounding boxes • JSON validated in 42ms • Confidence 99.8%');
      toast.success('Neural OCR: 100% Tax Line Items Extracted with 99.8% Confidence!');
    }, 800);
  };

  const handleToggleScale = () => {
    const nextState = !cloudScaled;
    setCloudScaled(nextState);
    if (nextState) {
      setLiveLog('[K8s HPA Triggered] Traffic spike detected (4,200 req/s) ──▶ Scaled from 3 to 7 Pods across AWS ap-south-1');
    } else {
      setLiveLog('[K8s HPA Triggered] Traffic normalized ──▶ Scaled down to 3 standby pods (Resource usage: 14% CPU)');
    }
    toast.success(nextState ? 'Auto-Scaled to 7 high-availability pods across 3 AWS AZs!' : 'Scaled down to 3 standby pods.');
  };

  // Verification Search Handler
  const handleVerifySearch = async (e) => {
    if (e) e.preventDefault();
    const query = searchCertId.trim().toUpperCase();
    if (!query) {
      setCertSearchError('Please enter a valid Certificate ID');
      return;
    }

    setIsSearchingCert(true);
    setCertSearchError('');

    if (SAMPLE_CERTIFICATES[query]) {
      setTimeout(() => {
        setVerifiedCert(SAMPLE_CERTIFICATES[query]);
        setIsSearchingCert(false);
        toast.success('Certificate Verified Successfully!');
      }, 300);
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'}/internship/verify/${encodeURIComponent(query)}`);
      const data = await res.json();
      if (res.ok && data.found) {
        setVerifiedCert(data.certificate);
        toast.success('Certificate Found & Authenticated!');
      } else {
        const localList = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
        const matched = localList.find(item => 
          (item.previewCertId && item.previewCertId.toUpperCase() === query) ||
          (item.enrollmentId && item.enrollmentId.toUpperCase() === query)
        );

        if (matched) {
          setVerifiedCert({
            id: matched.previewCertId || matched.enrollmentId,
            studentName: matched.fullName,
            college: matched.college,
            degree: matched.degree,
            track: matched.track,
            duration: matched.duration,
            issueDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            grade: 'Distinction (Grade A+)',
            status: 'Verified & Authentic (Registered Intern)',
            skills: ['Enterprise ERP', 'Production Workflows']
          });
          toast.success('Candidate Record Verified!');
        } else {
          setVerifiedCert(null);
          setCertSearchError(`No certificate record found for ID "${query}". Check the ID or try a demo ID above.`);
          toast.error('Record not found');
        }
      }
    } catch (err) {
      const localList = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
      const matched = localList.find(item => 
        (item.previewCertId && item.previewCertId.toUpperCase() === query) ||
        (item.enrollmentId && item.enrollmentId.toUpperCase() === query)
      );

      if (matched) {
        setVerifiedCert({
          id: matched.previewCertId || matched.enrollmentId,
          studentName: matched.fullName,
          college: matched.college,
          degree: matched.degree,
          track: matched.track,
          duration: matched.duration,
          issueDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          grade: 'Distinction (Grade A+)',
          status: 'Verified & Authentic (Enrolled Candidate)',
          skills: ['Enterprise ERP', 'Production Workflows']
        });
        toast.success('Candidate Verified!');
      } else {
        setVerifiedCert(null);
        setCertSearchError(`No certificate record found for ID "${query}".`);
      }
    } finally {
      setIsSearchingCert(false);
    }
  };

  // Enrollment Submit Handler
  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    if (!enrollForm.fullName || !enrollForm.email || !enrollForm.phone || !enrollForm.college) {
      toast.error('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    const mockEnrollId = 'HIS-ENR-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const mockCertId = 'HIS-INT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

    const submissionData = {
      ...enrollForm,
      enrollmentId: mockEnrollId,
      previewCertId: mockCertId,
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'}/internship/enroll`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(submissionData)
      });
      const data = await res.json();
      
      const confirmedEnrollId = data.enrollmentId || mockEnrollId;
      const confirmedCertId = data.previewCertId || mockCertId;

      const existing = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
      existing.unshift({ ...submissionData, enrollmentId: confirmedEnrollId, previewCertId: confirmedCertId });
      localStorage.setItem('his_enrollments', JSON.stringify(existing));

      setEnrollmentSuccess({
        enrollmentId: confirmedEnrollId,
        previewCertId: confirmedCertId,
        studentName: enrollForm.fullName,
        track: enrollForm.track,
        duration: enrollForm.duration,
        college: enrollForm.college,
        degree: enrollForm.degree,
        phone: enrollForm.phone,
        mode: enrollForm.mode,
        internshipType: enrollForm.internshipType,
      });

      toast.success('Internship application submitted successfully!');
    } catch (err) {
      const existing = JSON.parse(localStorage.getItem('his_enrollments') || '[]');
      existing.unshift(submissionData);
      localStorage.setItem('his_enrollments', JSON.stringify(existing));

      setEnrollmentSuccess({
        enrollmentId: mockEnrollId,
        previewCertId: mockCertId,
        studentName: enrollForm.fullName,
        track: enrollForm.track,
        duration: enrollForm.duration,
        college: enrollForm.college,
        degree: enrollForm.degree,
        phone: enrollForm.phone,
        mode: enrollForm.mode,
        internshipType: enrollForm.internshipType,
      });

      toast.success('Application saved and confirmed!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <main style={{ background: '#f8fafc', minHeight: '100vh', overflowX: 'hidden' }}>
        <SEO
          title="Industry Internship Program & Verified Certification | HiSoft Tech Academy"
          description="Build live enterprise software, learn from senior ERP architects, and earn an industry-recognized ISO-aligned verified certificate with AICTE compliant synopsis."
          keywords="HiSoft Internship, Enterprise ERP Internship, Software Developer Internship, Python AI Internship, Verified Tech Certificate, Industrial Training India"
          canonical="/internship"
          schema={{
            '@context': 'https://schema.org',
            '@type': 'Course',
            'name': 'HiSoft Enterprise Tech & Industrial Internship Program',
            'description': 'Live production software engineering internship covering Enterprise ERP Systems, Cloud DevOps, AI & Python, and Mobile Engineering with ISO 9001:2015 verified certification.',
            'provider': {
              '@type': 'Organization',
              'name': 'Hyper InfoSoft',
              'sameAs': 'https://hyperinfosoft.com'
            },
            'educationalCredentialAwarded': 'ISO 9001:2015 & MSME Aligned Certificate of Completion',
            'hasCourseInstance': {
              '@type': 'CourseInstance',
              'courseMode': 'blended',
              'duration': 'P8W',
              'inLanguage': 'en'
            }
          }}
        />

        {/* ── Soft Ambient Mesh & Dot Grid Backdrop ── */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '680px',
            background: 'radial-gradient(1100px circle at 50% -50px, rgba(14, 165, 233, 0.18) 0%, rgba(37, 99, 235, 0.08) 40%, rgba(248, 250, 252, 0) 80%), linear-gradient(180deg, #f0f9ff 0%, #f8fafc 100%)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(rgba(14, 165, 233, 0.15) 1.2px, transparent 1.2px)',
              backgroundSize: '24px 24px',
              maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
            }}
          />
        </div>

        <div style={{ maxWidth: '1420px', width: '100%', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>


          {/* ======================================================== */}
          {/* 1. HERO SECTION: MATCHING SCREENSHOT 1                   */}
          {/* ======================================================== */}
          <section style={{ paddingTop: '20px', paddingBottom: '48px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '48px',
              alignItems: 'center'
            }}>
              {/* Left Column: Headline, Highlights & CTA */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Pill Badge */}
                <div style={{
                  display: 'inline-block',
                  background: '#ffffff',
                  border: '1.5px solid #bae6fd',
                  borderRadius: '50px',
                  padding: '6px 18px',
                  color: '#0284c7',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  marginBottom: '24px'
                }}>
                  Cohort 2026 admissions open
                </div>

                {/* Main Headline */}
                <h1 style={{
                  fontSize: 'clamp(2.5rem, 5.2vw, 4.1rem)',
                  fontWeight: 900,
                  color: '#0f172a',
                  lineHeight: 1.1,
                  letterSpacing: '-0.035em',
                  marginBottom: '20px'
                }}>
                  Real industrial<br />
                  code. <span style={{ color: '#0284c7' }}>Verified<br />credentials.</span>
                </h1>

                {/* Subtitle */}
                <p style={{
                  fontSize: '1.02rem',
                  color: '#64748b',
                  lineHeight: 1.65,
                  marginBottom: '32px',
                  maxWidth: '520px'
                }}>
                  Build production-grade ERP modules, AI OCR engines and cloud microservices, with 1-on-1 code reviews from senior engineers. Finish with an ISO 9001:2015 and MSME aligned certificate.
                </p>

                {/* Primary CTA Buttons */}
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '28px' }}>
                  <a
                    href="#enroll"
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
                      color: '#ffffff',
                      padding: '13px 28px',
                      borderRadius: '50px',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      boxShadow: '0 6px 20px rgba(2, 132, 199, 0.35)',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    Apply for internship
                  </a>

                  <a
                    href="#tracks"
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#0284c7',
                      border: '1.5px solid #bae6fd',
                      padding: '13px 26px',
                      borderRadius: '50px',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#f0f9ff';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Explore 6 tracks
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowBrochureModal(true)}
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#0284c7',
                      border: '1.5px solid #bae6fd',
                      padding: '13px 26px',
                      borderRadius: '50px',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#f0f9ff';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Download brochure
                  </button>
                </div>

                {/* Rating Social Proof matching Screenshot 1 & 2 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#eab308', fontSize: '1rem', letterSpacing: '2px' }}>★★★★★</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a' }}>
                    4.9/5.0 <span style={{ color: '#64748b', fontWeight: 500 }}>from 1,500+ students across India</span>
                  </span>
                </div>
              </motion.div>

              {/* Right Column: Light Cyan IDE Card matching Screenshot 1 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                style={{ position: 'relative' }}
              >
                <div style={{
                  background: '#f0f9ff',
                  borderRadius: '24px',
                  border: '1.5px solid #bae6fd',
                  boxShadow: '0 20px 45px -10px rgba(2, 132, 199, 0.12)',
                  padding: '28px',
                  position: 'relative'
                }}>
                  {/* Top Bar: Traffic Dots & Live Tag */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px'
                  }}>
                    <div style={{ display: 'flex', gap: '7px' }}>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                    </div>

                    <div style={{
                      background: '#e0f2fe',
                      color: '#0284c7',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      fontFamily: 'monospace',
                      padding: '3px 10px',
                      borderRadius: '20px'
                    }}>
                      cohort 2026 live
                    </div>
                  </div>

                  {/* Code Content */}
                  <div style={{
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                    fontSize: '0.88rem',
                    lineHeight: 1.7,
                    color: '#0f172a'
                  }}>
                    <div>
                      <span style={{ color: '#e11d48', fontWeight: 700 }}>import </span>
                      <span style={{ color: '#0284c7', fontWeight: 700 }}>{'{ EnterpriseERP }'} </span>
                      <span style={{ color: '#e11d48', fontWeight: 700 }}>from </span>
                      <span style={{ color: '#059669' }}>'@hisoft/core'</span>
                      <span style={{ color: '#64748b' }}>;</span>
                    </div>
                    <div style={{ color: '#94a3b8', fontStyle: 'italic', marginTop: '4px' }}>
                      // Capstone: multi-branch accounting ledger
                    </div>
                    <div style={{ marginTop: '4px' }}>
                      <span style={{ color: '#e11d48', fontWeight: 700 }}>export async function </span>
                      <span style={{ color: '#0284c7', fontWeight: 700 }}>deploy</span>
                      <span style={{ color: '#64748b' }}>(</span>
                      <span style={{ color: '#0f172a' }}>internId</span>
                      <span style={{ color: '#64748b' }}>) {'{'}</span>
                    </div>
                    <div style={{ paddingLeft: '20px' }}>
                      <span style={{ color: '#e11d48', fontWeight: 700 }}>const </span>
                      <span style={{ color: '#0f172a' }}>batch </span>
                      <span style={{ color: '#e11d48' }}>= </span>
                      <span style={{ color: '#e11d48', fontWeight: 700 }}>await </span>
                      <span style={{ color: '#0284c7', fontWeight: 700 }}>EnterpriseERP</span>
                      <span style={{ color: '#64748b' }}>.</span>
                      <span style={{ color: '#0284c7' }}>syncBranch</span>
                      <span style={{ color: '#64748b' }}>({'{'}</span>
                    </div>
                    <div style={{ paddingLeft: '40px' }}>
                      <span style={{ color: '#e11d48' }}>cohort: </span>
                      <span style={{ color: '#059669' }}>'2026-Cohort-A'</span>
                      <span style={{ color: '#64748b' }}>,</span>
                    </div>
                    <div style={{ paddingLeft: '40px' }}>
                      <span style={{ color: '#e11d48' }}>mentorReview: </span>
                      <span style={{ color: '#059669' }}>'PASSED (Grade A+)'</span>
                      <span style={{ color: '#64748b' }}>,</span>
                    </div>
                    <div style={{ paddingLeft: '40px' }}>
                      <span style={{ color: '#e11d48' }}>compliance: </span>
                      <span style={{ color: '#059669' }}>'ISO_9001_VERIFIED'</span>
                    </div>
                    <div style={{ paddingLeft: '20px' }}>
                      <span style={{ color: '#64748b' }}>{'}'});</span>
                    </div>
                    <div style={{ paddingLeft: '20px' }}>
                      <span style={{ color: '#e11d48', fontWeight: 700 }}>return </span>
                      <span style={{ color: '#0f172a' }}>batch</span>
                      <span style={{ color: '#64748b' }}>.</span>
                      <span style={{ color: '#0284c7' }}>issueDigitalCredential</span>
                      <span style={{ color: '#64748b' }}>();</span>
                    </div>
                    <div>
                      <span style={{ color: '#64748b' }}>{'}'}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 2. STATS BAR: MATCHING SCREENSHOT 2                      */}
          {/* ======================================================== */}
          <section style={{ padding: '0 0 48px' }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
              padding: '28px 36px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px'
            }}>
              {[
                { number: '1,500+', label: 'Interns trained' },
                { number: '100%', label: 'Verifiable QR credentials' },
                { number: '6', label: 'ERP and AI tracks' },
                { number: '4.9 / 5', label: 'Mentor rating' }
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    borderRight: i < 3 ? '1px solid #f1f5f9' : 'none',
                    paddingRight: i < 3 ? '24px' : '0'
                  }}
                >
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0284c7', lineHeight: 1.1, marginBottom: '6px' }}>
                    {m.number}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#64748b', fontWeight: 500 }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 3. WHY THIS IS INDIA'S MOST PRACTICAL TECH INTERNSHIP   */}
          {/* ======================================================== */}
          <section style={{ padding: '0 0 54px' }}>
            <div style={{ marginBottom: '36px' }}>
              <h2 style={{ fontSize: '2.3rem', fontWeight: 900, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                Why this is India's most practical tech internship
              </h2>
              <p style={{ color: '#64748b', fontSize: '1rem', margin: 0 }}>
                Code that solves real business problems, reviewed by people who ship it.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px'
            }}>
              {[
                {
                  icon: Building,
                  title: 'Real commercial ERP architecture',
                  desc: 'Work on production codebases that power live enterprises, supply chains and multi-tenant cloud systems.'
                },
                {
                  icon: Award,
                  title: 'ISO 9001:2015 certificate and academic reports',
                  desc: 'Tamper-proof certificate with QR verification, plus synopsis, logbooks and AICTE reports.'
                },
                {
                  icon: Sparkles,
                  title: 'PPO and LOR pathway',
                  desc: 'Top performers get fast-tracked interviews for full-time roles and a Letter of Recommendation.'
                }
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#ffffff',
                      borderRadius: '24px',
                      padding: '32px 28px',
                      border: '1.5px solid #e2e8f0',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
                      transition: 'all 0.25s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#bae6fd';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.boxShadow = '0 14px 30px -6px rgba(2, 132, 199, 0.12)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.02)';
                    }}
                  >
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: '#f0f9ff',
                      border: '1px solid #e0f2fe',
                      color: '#0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px'
                    }}>
                      <Icon size={24} />
                    </div>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#0f172a', marginBottom: '10px' }}>
                      {card.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 4. TRACKS CATALOG: MATCHING SCREENSHOT 3 & 4            */}
          {/* ======================================================== */}
          <section id="tracks" style={{ padding: '0 0 60px' }}>
            {/* Live Cohort Countdown Timer Banner (Matching Screenshot 3) */}
            <div style={{
              background: '#e0f2fe',
              border: '1.5px solid #bae6fd',
              borderRadius: '24px',
              padding: '20px 28px',
              marginBottom: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px',
              boxShadow: '0 8px 24px -8px rgba(2, 132, 199, 0.15)'
            }}>
              <div>
                <span style={{
                  color: '#ea580c',
                  fontSize: '0.74rem',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  display: 'block',
                  marginBottom: '4px'
                }}>
                  🔥 ONLY 5 SEATS LEFT
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  November 2026 cohort closes in
                </h3>
              </div>

              {/* Digital Countdown Timer White Blocks */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { label: 'days', val: String(timeLeft.days).padStart(2, '0') },
                    { label: 'hrs', val: String(timeLeft.hours).padStart(2, '0') },
                    { label: 'mins', val: String(timeLeft.mins).padStart(2, '0') },
                    { label: 'secs', val: String(timeLeft.secs).padStart(2, '0') }
                  ].map((t, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: '#ffffff',
                        borderRadius: '12px',
                        padding: '8px 14px',
                        textAlign: 'center',
                        minWidth: '54px',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)'
                      }}
                    >
                      <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0284c7', lineHeight: 1.1 }}>
                        {t.val}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>
                        {t.label}
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href="#enroll"
                  style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
                    color: '#ffffff',
                    padding: '12px 28px',
                    borderRadius: '50px',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  Claim seat
                </a>
              </div>
            </div>

            {/* Catalog Heading & Subtitle */}
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ fontSize: '2.3rem', fontWeight: 900, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                Pick your tech domain and capstone
              </h2>
              <p style={{ color: '#64748b', fontSize: '1rem', margin: '0 0 24px' }}>
                Every track has live deliverables and mentor evaluation.
              </p>

              {/* Filter Pills matching Screenshot 3 */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {filterPills.map((pill) => (
                  <button
                    key={pill.label}
                    onClick={() => setActiveCategory(pill.label)}
                    style={{
                      padding: '8px 22px',
                      borderRadius: '50px',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: activeCategory === pill.label ? '1.5px solid #0284c7' : '1.5px solid #e2e8f0',
                      background: activeCategory === pill.label ? '#0284c7' : '#ffffff',
                      color: activeCategory === pill.label ? '#ffffff' : '#475569',
                      boxShadow: activeCategory === pill.label ? '0 4px 12px rgba(2, 132, 199, 0.25)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tracks Grid (Matching Screenshot 4) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px'
            }}>
              {filteredTracks.map((track) => (
                <div
                  key={track.id}
                  style={{
                    background: '#ffffff',
                    borderRadius: '24px',
                    border: '1.5px solid #e2e8f0',
                    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.02)',
                    padding: '24px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = '#bae6fd';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px -6px rgba(2, 132, 199, 0.12)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 0, 0, 0.02)';
                  }}
                >
                  <div>
                    {/* Top Badge matching Screenshot 4 */}
                    <div style={{
                      background: '#e0f2fe',
                      color: '#0284c7',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: '50px',
                      width: 'fit-content',
                      marginBottom: '14px'
                    }}>
                      {track.badge}
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontSize: '1.14rem',
                      fontWeight: 800,
                      color: '#0f172a',
                      marginBottom: '14px',
                      minHeight: '44px',
                      lineHeight: 1.3
                    }}>
                      {track.title}
                    </h3>

                    {/* Tags row: Duration & LOR + PPO */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                      <span style={{
                        background: '#f0f9ff',
                        color: '#0284c7',
                        border: '1px solid #bae6fd',
                        padding: '3px 10px',
                        borderRadius: '20px',
                        fontSize: '0.74rem',
                        fontWeight: 700
                      }}>
                        {track.duration.toLowerCase()}
                      </span>
                      <span style={{
                        background: '#dcfce7',
                        color: '#15803d',
                        border: '1px solid #bbf7d0',
                        padding: '3px 10px',
                        borderRadius: '20px',
                        fontSize: '0.74rem',
                        fontWeight: 700
                      }}>
                        LOR + PPO
                      </span>
                      {track.extraTags && track.extraTags.map((tag, tIdx) => (
                        <span key={tIdx} style={{
                          background: '#f0f9ff',
                          color: '#0284c7',
                          border: '1px solid #bae6fd',
                          padding: '3px 10px',
                          borderRadius: '20px',
                          fontSize: '0.74rem',
                          fontWeight: 700
                        }}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Tech stack chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                      {track.skills.slice(0, 3).map((s, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: '#f0f9ff',
                            border: '1px solid #e0f2fe',
                            color: '#0369a1',
                            padding: '3px 9px',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 600
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Curriculum link */}
                    <div style={{ marginBottom: '16px' }}>
                      <button
                        type="button"
                        onClick={() => setExpandedTrackId(prev => prev === track.id ? null : track.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          padding: 0,
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#0284c7',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <span>{expandedTrackId === track.id ? 'Hide curriculum ▲' : 'View 4-week curriculum ▾'}</span>
                      </button>

                      {expandedTrackId === track.id && (
                        <div style={{
                          marginTop: '10px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          padding: '10px 12px',
                          fontSize: '0.74rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px'
                        }}>
                          {track.curriculum.map((c, cIdx) => (
                            <div key={cIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                              <span style={{ color: '#0284c7', fontWeight: 800, flexShrink: 0 }}>{c.week}:</span>
                              <span style={{ color: '#334155', lineHeight: 1.3 }}>{c.title}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Enroll in track full-width button */}
                  <a
                    href="#enroll"
                    onClick={() => setEnrollForm(prev => ({ ...prev, track: track.title }))}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
                      color: '#ffffff',
                      padding: '11px 20px',
                      borderRadius: '50px',
                      fontSize: '0.92rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'block',
                      textAlign: 'center',
                      boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.opacity = '0.92'}
                    onMouseOut={e => e.currentTarget.style.opacity = '1'}
                  >
                    Enroll in track
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 4.2 20-SECOND TRACK RECOMMENDATION QUIZ                  */}
          {/* ======================================================== */}
          <section id="quiz" style={{ padding: '10px 0 44px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #090e17 0%, #0f172a 100%)',
              border: '1.5px solid rgba(56, 189, 248, 0.35)',
              borderRadius: '24px',
              padding: '36px 32px',
              color: '#ffffff',
              boxShadow: '0 20px 50px -10px rgba(15, 23, 42, 0.4)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <span style={{
                  color: '#38bdf8',
                  background: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  padding: '4px 14px',
                  borderRadius: '20px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  Smart Fitment Engine
                </span>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', color: '#ffffff' }}>
                  Not Sure Which Track Fits You? Find Out in 20 Seconds
                </h2>
                <p style={{ color: '#94a3b8', maxWidth: '640px', margin: '6px auto 0', fontSize: '0.92rem' }}>
                  Answer 3 quick questions and our curriculum engine will recommend the exact domain tailored to your background and career goals.
                </p>
              </div>

              {/* Step 0: Idle State / Start Trigger */}
              {quizStep === 0 && (
                <div style={{ textAlign: 'center', padding: '16px 0' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginBottom: '24px',
                    fontSize: '0.84rem',
                    color: '#cbd5e1'
                  }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>✓ 3 Questions Only</span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>✓ Personalized Domain Match</span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>✓ Instant Syllabus Recommendation</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuizStep(1)}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '13px 32px',
                      borderRadius: '50px',
                      fontSize: '0.98rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '9px',
                      boxShadow: '0 8px 24px rgba(2, 132, 199, 0.45)',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <Target size={18} />
                    <span>Start 20-Second Track Matcher</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {/* Step 1: Question 1 (Interest) */}
              {quizStep === 1 && (
                <div style={{ maxWidth: '680px', margin: '0 auto' }}>
                  <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                    QUESTION 1 OF 3
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                    What kind of technology excites you the most?
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                    {[
                      { key: 'erp', label: 'Enterprise Web & Full-Stack ERP', desc: 'React, Laravel, PostgreSQL & Business Engines', icon: Building },
                      { key: 'ai', label: 'AI, Machine Learning & Python', desc: 'PyTorch, OCR, Neural Networks & Computer Vision', icon: Cpu },
                      { key: 'cloud', label: 'Cloud Architecture & DevOps', desc: 'Docker, AWS Clusters, Kubernetes & CI/CD', icon: Layers },
                      { key: 'mobile', label: 'Cross-Platform Mobile Apps', desc: 'React Native, Android/iOS & SQLite Sync', icon: Smartphone },
                      { key: 'design', label: 'UI/UX Design Systems & Frontend', desc: 'Figma, Component Libraries & Micro-Interactions', icon: Laptop }
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleQuizAnswer('interest', opt.key)}
                          style={{
                            background: 'rgba(255, 255, 255, 0.04)',
                            border: '1.5px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '12px',
                            padding: '14px',
                            textAlign: 'left',
                            cursor: 'pointer',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            transition: 'all 0.15s'
                          }}
                          onMouseOver={e => {
                            e.currentTarget.style.borderColor = '#38bdf8';
                            e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)';
                          }}
                          onMouseOut={e => {
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                          }}
                        >
                          <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>{opt.label}</div>
                            <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>{opt.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Question 2 (Experience) */}
              {quizStep === 2 && (
                <div style={{ maxWidth: '680px', margin: '0 auto' }}>
                  <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                    QUESTION 2 OF 3
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                    What is your current programming comfort level?
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { key: 'beginner', label: '🐣 Beginner', desc: 'Know basic programming syntax (C/C++ or basic Python/Java), ready for structured guidance.' },
                      { key: 'intermediate', label: '🛠️ Intermediate', desc: 'Have built simple college mini-projects, looking to master commercial production architecture.' },
                      { key: 'advanced', label: '🚀 Experienced', desc: 'Comfortable with coding, want live production capstone defense and high-package placement pathway.' }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => handleQuizAnswer('experience', opt.key)}
                        style={{
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1.5px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '12px',
                          padding: '14px 18px',
                          textAlign: 'left',
                          cursor: 'pointer',
                          color: '#ffffff',
                          transition: 'all 0.15s'
                        }}
                        onMouseOver={e => {
                          e.currentTarget.style.borderColor = '#38bdf8';
                          e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)';
                        }}
                        onMouseOut={e => {
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                        }}
                      >
                        <div style={{ fontSize: '0.94rem', fontWeight: 800 }}>{opt.label}</div>
                        <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '2px' }}>{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Question 3 (Goal) */}
              {quizStep === 3 && (
                <div style={{ maxWidth: '680px', margin: '0 auto' }}>
                  <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                    QUESTION 3 OF 3
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                    What is your number one priority for this internship?
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { key: 'placement', label: '💼 High-Package Campus Placement (6.5L - 14L CTC)', desc: 'Want resume-differentiating production capstone code to ace technical interview rounds.' },
                      { key: 'academic', label: '🎓 University Credits & AICTE Logbook Compliance', desc: 'Need an official ISO 9001:2015 certificate, project synopsis, and college sign-off.' },
                      { key: 'ppo', label: '🏢 Fast-Track Pre-Placement Offer (PPO) at HiSoft', desc: 'Aiming for full-time Software Engineer offer upon completion of internship.' }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => handleQuizAnswer('goal', opt.key)}
                        style={{
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1.5px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '12px',
                          padding: '14px 18px',
                          textAlign: 'left',
                          cursor: 'pointer',
                          color: '#ffffff',
                          transition: 'all 0.15s'
                        }}
                        onMouseOver={e => {
                          e.currentTarget.style.borderColor = '#38bdf8';
                          e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)';
                        }}
                        onMouseOut={e => {
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                        }}
                      >
                        <div style={{ fontSize: '0.94rem', fontWeight: 800 }}>{opt.label}</div>
                        <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '2px' }}>{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Recommendation Result Card */}
              {quizStep === 4 && (
                <div style={{
                  maxWidth: '680px',
                  margin: '0 auto',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1.5px solid #38bdf8',
                  borderRadius: '18px',
                  padding: '24px',
                  textAlign: 'center'
                }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(34, 197, 94, 0.3)', color: '#4ade80', padding: '3px 12px', borderRadius: '20px', fontSize: '0.74rem', fontWeight: 800, marginBottom: '10px' }}>
                    <CheckCircle2 size={13} />
                    <span>98% COMPATIBILITY MATCH FOUND</span>
                  </div>

                  <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff', margin: '4px 0 10px' }}>
                    {TRACKS_DATA.find(t => t.id === recommendedTrack)?.title || 'Full-Stack Web & Enterprise ERP Engineering'}
                  </h3>

                  <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: '540px', margin: '0 auto 18px' }}>
                    Based on your interest in building real systems and your career goals, this track gives you hands-on experience on live codebases with high employer demand.
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <a
                      href="#enroll"
                      onClick={() => {
                        const matched = TRACKS_DATA.find(t => t.id === recommendedTrack);
                        if (matched) setEnrollForm(prev => ({ ...prev, track: matched.title }));
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                        color: '#ffffff',
                        padding: '11px 26px',
                        borderRadius: '50px',
                        fontSize: '0.9rem',
                        fontWeight: 800,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: '0 6px 18px rgba(2, 132, 199, 0.4)'
                      }}
                    >
                      <span>Claim This Track & Enroll</span>
                      <ArrowRight size={15} />
                    </a>

                    <button
                      type="button"
                      onClick={resetQuiz}
                      style={{
                        background: 'transparent',
                        color: '#94a3b8',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        padding: '11px 20px',
                        borderRadius: '50px',
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      ↺ Retake Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 5. STIPEND AND CTC CALCULATOR: MATCHING SCREENSHOT 5     */}
          {/* ======================================================== */}
          <section id="stipend" style={{ padding: '0 0 60px' }}>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '2.3rem', fontWeight: 900, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                Stipend and CTC calculator
              </h2>
              <p style={{ color: '#64748b', fontSize: '1rem', margin: 0 }}>
                Estimate entry-level pay and milestone stipend for your degree and domain.
              </p>
            </div>

            {/* Dual-Column Layout matching Screenshot 5 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '28px',
              alignItems: 'start'
            }}>
              {/* Left Column: Degree & Domain Selector Cards */}
              <div style={{
                background: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: '24px',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '26px'
              }}>
                {/* 1. Your Degree */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
                    1. your degree
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {[
                      { id: 'btech', label: 'B.Tech / B.E.' },
                      { id: 'mca', label: 'BCA / MCA' },
                      { id: 'bca', label: 'B.Sc / M.Sc' },
                      { id: 'diploma', label: 'Diploma' },
                      { id: 'grad', label: 'Job seeker' }
                    ].map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setCalcDegree(d.id)}
                        style={{
                          padding: '9px 18px',
                          borderRadius: '50px',
                          border: calcDegree === d.id ? '1.5px solid #0284c7' : '1.5px solid #e2e8f0',
                          background: calcDegree === d.id ? '#e0f2fe' : '#ffffff',
                          color: calcDegree === d.id ? '#0284c7' : '#475569',
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Your Domain */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
                    2. your domain
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {[
                      { id: 'fullstack-erp', label: 'Full-Stack ERP' },
                      { id: 'ai-ml-python', label: 'AI, ML & Python' },
                      { id: 'cloud-devops', label: 'Cloud & DevOps' },
                      { id: 'mobile-app', label: 'Mobile Apps' },
                      { id: 'ui-ux', label: 'UI/UX Design' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setCalcTrack(t.id)}
                        style={{
                          padding: '9px 18px',
                          borderRadius: '50px',
                          border: calcTrack === t.id ? '1.5px solid #0284c7' : '1.5px solid #e2e8f0',
                          background: calcTrack === t.id ? '#e0f2fe' : '#ffffff',
                          color: calcTrack === t.id ? '#0284c7' : '#475569',
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Cyan Card matching Screenshot 5 */}
              {(() => {
                const roi = getRoiData();
                const matchedTrackObj = TRACKS_DATA.find(t => t.id === calcTrack);

                return (
                  <div style={{
                    background: '#f0f9ff',
                    border: '1.5px solid #bae6fd',
                    borderRadius: '24px',
                    padding: '36px 32px',
                    boxShadow: '0 10px 30px -10px rgba(2, 132, 199, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '22px'
                  }}>
                    {/* Estimated Starting CTC */}
                    <div>
                      <div style={{ fontSize: '0.86rem', color: '#64748b', fontWeight: 500, marginBottom: '4px' }}>
                        Estimated starting CTC
                      </div>
                      <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0284c7', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                        ₹{roi.minCtc} – {roi.maxCtc} LPA
                      </div>
                    </div>

                    {/* Milestone Stipend */}
                    <div>
                      <div style={{ fontSize: '0.86rem', color: '#64748b', fontWeight: 500, marginBottom: '4px' }}>
                        Milestone stipend after code defence
                      </div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a' }}>
                        ₹{roi.stipend} / month
                      </div>
                    </div>

                    {/* Recruiters */}
                    <div style={{ fontSize: '0.84rem', color: '#64748b', fontWeight: 500 }}>
                      Recruiters: {roi.hiring.slice(0, 3).join(', ')}
                    </div>

                    {/* Lock in this pathway button */}
                    <a
                      href="#enroll"
                      onClick={() => {
                        if (matchedTrackObj) setEnrollForm(prev => ({ ...prev, track: matchedTrackObj.title }));
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
                        color: '#ffffff',
                        padding: '12px 28px',
                        borderRadius: '50px',
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 'fit-content',
                        boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      Lock in this pathway
                    </a>
                  </div>
                );
              })()}
            </div>
          </section>
          {/* ======================================================== */}
          <section id="capstones" style={{ padding: '36px 0 54px' }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '28px',
              border: '1.5px solid #bae6fd',
              padding: '40px 36px',
              boxShadow: '0 20px 50px -12px rgba(2, 132, 199, 0.12)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Soft Ambient Background Glow */}
              <div style={{
                position: 'absolute',
                top: '-80px',
                right: '-80px',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              {/* Section Header */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <span style={{
                  color: '#0284c7',
                  background: '#e0f2fe',
                  border: '1px solid #bae6fd',
                  padding: '5px 16px',
                  borderRadius: '30px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Sparkles size={13} color="#0284c7" />
                  <span>Production Workbench Demos</span>
                </span>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '10px', color: '#0f172a', letterSpacing: '-0.02em' }}>
                  Live Capstone Projects Built by HiSoft Interns
                </h2>
                <p style={{ color: '#64748b', maxWidth: '680px', margin: '8px auto 0', fontSize: '0.96rem', lineHeight: 1.6 }}>
                  Don't settle for shallow tutorial clones. Test real commercial modules designed, coded, and defended by our students during their industrial training.
                </p>

                {/* Sleek Segmented Dock Tabs */}
                <div style={{
                  display: 'inline-flex',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: '50px',
                  padding: '5px',
                  gap: '4px',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  marginTop: '24px',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.03)'
                }}>
                  {[
                    { id: 'erp', label: 'Multi-Branch ERP Ledger', icon: Building, color: '#0284c7' },
                    { id: 'ai', label: 'Neural OCR & Tax AI', icon: Cpu, color: '#7c3aed' },
                    { id: 'cloud', label: 'Kubernetes Cluster', icon: Layers, color: '#059669' },
                    { id: 'mobile', label: 'Field Agent Scanner', icon: Smartphone, color: '#d97706' }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeCapstone === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveCapstone(tab.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '7px',
                          padding: '9px 18px',
                          borderRadius: '50px',
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: 'none',
                          background: isActive ? '#ffffff' : 'transparent',
                          color: isActive ? tab.color : '#64748b',
                          boxShadow: isActive ? '0 4px 12px rgba(0, 0, 0, 0.08)' : 'none',
                          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      >
                        <Icon size={15} color={isActive ? tab.color : '#94a3b8'} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ultra-Premium Glassmorphism Console & Workbench Frame */}
              <div style={{
                background: 'radial-gradient(ellipse 90% 60% at 50% -15%, rgba(14, 165, 233, 0.18), rgba(15, 23, 42, 0.96)), #070c18',
                borderRadius: '24px',
                border: '1.5px solid rgba(56, 189, 248, 0.35)',
                boxShadow: '0 30px 80px -15px rgba(2, 132, 199, 0.3), 0 0 50px rgba(14, 165, 233, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                padding: '28px 32px',
                color: '#ffffff',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Subtle Ambient Glow Behind Screen */}
                <div style={{
                  position: 'absolute',
                  top: '-120px',
                  right: '-100px',
                  width: '320px',
                  height: '320px',
                  background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
                  pointerEvents: 'none',
                  zIndex: 0
                }} />

                {/* Terminal Titlebar with macOS Dots & Live Breadcrumb */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  paddingBottom: '16px',
                  marginBottom: '24px',
                  gap: '14px',
                  flexWrap: 'wrap',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', display: 'inline-block', boxShadow: '0 0 6px rgba(239, 68, 68, 0.6)' }} />
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308', display: 'inline-block', boxShadow: '0 0 6px rgba(234, 179, 8, 0.6)' }} />
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e', display: 'inline-block', boxShadow: '0 0 6px rgba(34, 197, 94, 0.6)' }} />
                    <span style={{
                      fontSize: '0.78rem',
                      color: '#94a3b8',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                      marginLeft: '10px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '3px 10px',
                      borderRadius: '6px',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}>
                      hisoft-prod-edge // capstone-{activeCapstone}.cluster.hisoft.in
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    {/* Mode Switcher Pill */}
                    <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '20px', padding: '3px', gap: '3px' }}>
                      <button
                        type="button"
                        onClick={() => setCapstoneViewMode('demo')}
                        style={{
                          background: capstoneViewMode === 'demo' ? '#0284c7' : 'transparent',
                          color: '#ffffff',
                          border: 'none',
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        ⚡ Live Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => setCapstoneViewMode('arch')}
                        style={{
                          background: capstoneViewMode === 'arch' ? '#0284c7' : 'transparent',
                          color: '#ffffff',
                          border: 'none',
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        📐 Architecture & API Specs
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.25)', padding: '4px 12px', borderRadius: '20px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                      <span style={{ fontSize: '0.74rem', color: '#4ade80', fontWeight: 800, letterSpacing: '0.04em' }}>
                        LIVE SIMULATOR READY
                      </span>
                    </div>
                  </div>
                </div>

                {/* ── DEMO SIMULATOR VIEW MODE ── */}
                {capstoneViewMode === 'demo' && (
                  <>
                    {/* ── 1. ERP LEDGER CAPSTONE TAB ── */}
                    {activeCapstone === 'erp' && (
                      <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Project Header & Trigger Button */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
                      <div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.25)', padding: '3px 10px', borderRadius: '6px' }}>
                          <Building size={12} />
                          <span>ENTERPRISE ERP CAPSTONE • PRODUCTION STAGE</span>
                        </div>
                        <h3 style={{ margin: '8px 0 4px', fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
                          Garment Factory Production Ledger & Dispatch Engine
                        </h3>
                        <div style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span>Built by: <strong style={{ color: '#ffffff' }}>Rahul Sharma</strong> (IIT Roorkee, '26)</span>
                          <span style={{ color: '#475569' }}>•</span>
                          <span style={{ color: '#38bdf8', fontWeight: 600 }}>Tech: React 19, Laravel 11, PostgreSQL, Redis MQ</span>
                          <span style={{ color: '#475569' }}>•</span>
                          <span style={{ color: '#22c55e', fontWeight: 700 }}>★ Grade A+ LOR</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSimulateBarcodeScan}
                        disabled={isScanningErp}
                        style={{
                          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                          color: '#ffffff',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          padding: '11px 22px',
                          borderRadius: '50px',
                          fontSize: '0.86rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '9px',
                          boxShadow: '0 8px 24px rgba(2, 132, 199, 0.45)',
                          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                        onMouseOver={e => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 12px 28px rgba(2, 132, 199, 0.6)';
                        }}
                        onMouseOut={e => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 8px 24px rgba(2, 132, 199, 0.45)';
                        }}
                      >
                        <Scan size={17} />
                        <span>{isScanningErp ? 'Scanning Laser Beam...' : '⚡ Scan Next Garment Batch (Live Demo)'}</span>
                      </button>
                    </div>

                    {/* Interactive Pipeline Visual Flow */}
                    <div style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.07)',
                      borderRadius: '14px',
                      padding: '14px 18px',
                      marginBottom: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px'
                    }}>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Ledger Pipeline:
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        {[
                          { label: 'Raw Yarn PO', status: 'done' },
                          { label: 'Weaving Mill QC', status: 'done' },
                          { label: 'Barcode Serialization', status: isScanningErp ? 'active' : 'done' },
                          { label: 'GST E-Way Auto-Bill', status: 'live' }
                        ].map((step, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              background: step.status === 'live' ? 'rgba(56, 189, 248, 0.15)' : step.status === 'active' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(34, 197, 94, 0.12)',
                              border: `1px solid ${step.status === 'live' ? '#38bdf8' : step.status === 'active' ? '#eab308' : 'rgba(34, 197, 94, 0.3)'}`,
                              padding: '4px 10px',
                              borderRadius: '20px',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              color: step.status === 'live' ? '#38bdf8' : step.status === 'active' ? '#fbbf24' : '#4ade80'
                            }}>
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: step.status === 'live' ? '#38bdf8' : step.status === 'active' ? '#fbbf24' : '#4ade80' }} />
                              <span>{step.label}</span>
                            </div>
                            {idx < 3 && <span style={{ color: '#475569', fontSize: '0.8rem' }}>→</span>}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3 Quick KPI Stat Badges */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '18px' }}>
                      <div style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '12px 16px' }}>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>Active Spinning Mills</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#38bdf8', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span>4 Units Synced</span>
                          <span style={{ fontSize: '0.68rem', color: '#22c55e', background: 'rgba(34, 197, 94, 0.15)', padding: '2px 6px', borderRadius: '4px' }}>99.9% Uptime</span>
                        </div>
                      </div>
                      <div style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '12px 16px' }}>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>Processed Shift Volume</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#4ade80', marginTop: '4px' }}>1,480 Meters Fabric</div>
                      </div>
                      <div style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '12px 16px' }}>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>GST 2.0 Compliance</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fbbf24', marginTop: '4px' }}>Instant NIC E-Way Bill</div>
                      </div>
                    </div>

                    {/* Live Data Grid with Scan Feedback */}
                    <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.09)', background: 'rgba(0, 0, 0, 0.35)', backdropFilter: 'blur(8px)' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ background: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid rgba(255, 255, 255, 0.09)', color: '#94a3b8', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em' }}>
                            <th style={{ padding: '12px 16px' }}>Lot #</th>
                            <th style={{ padding: '12px 16px' }}>Material / Yarn Specification</th>
                            <th style={{ padding: '12px 16px' }}>Quantity</th>
                            <th style={{ padding: '12px 16px' }}>Inspection Status</th>
                            <th style={{ padding: '12px 16px', textAlign: 'right' }}>Sync Latency</th>
                          </tr>
                        </thead>
                        <tbody>
                          {erpItems.map((item, i) => (
                            <tr key={i} style={{
                              borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                              background: i === 0 ? 'rgba(2, 132, 199, 0.12)' : 'transparent',
                              transition: 'background 0.3s'
                            }}>
                              <td style={{ padding: '12px 16px', fontFamily: 'monospace', color: '#38bdf8', fontWeight: 800 }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                  {i === 0 && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 6px #38bdf8' }} />}
                                  {item.lot}
                                </span>
                              </td>
                              <td style={{ padding: '12px 16px', color: '#f8fafc', fontWeight: 600 }}>{item.item}</td>
                              <td style={{ padding: '12px 16px', color: '#cbd5e1' }}>{item.qty}</td>
                              <td style={{ padding: '12px 16px' }}>
                                <span style={{
                                  background: 'rgba(34, 197, 94, 0.15)',
                                  border: '1px solid rgba(34, 197, 94, 0.35)',
                                  color: '#4ade80',
                                  padding: '3px 9px',
                                  borderRadius: '6px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}>
                                  ✓ {item.status}
                                </span>
                              </td>
                              <td style={{ padding: '12px 16px', textAlign: 'right', color: '#94a3b8', fontSize: '0.76rem', fontFamily: 'monospace' }}>
                                {item.syncTime}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* ── 2. AI OCR SCANNER TAB ── */}
                {activeCapstone === 'ai' && (
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
                      <div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#c084fc', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(192, 132, 252, 0.12)', border: '1px solid rgba(192, 132, 252, 0.25)', padding: '3px 10px', borderRadius: '6px' }}>
                          <Cpu size={12} />
                          <span>AI & COMPUTER VISION CAPSTONE</span>
                        </div>
                        <h3 style={{ margin: '8px 0 4px', fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
                          Industrial GST Tax Invoice Computer Vision Parser
                        </h3>
                        <div style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span>Built by: <strong style={{ color: '#ffffff' }}>Priya Verma</strong> (NIT Bhopal, '25)</span>
                          <span style={{ color: '#475569' }}>•</span>
                          <span style={{ color: '#c084fc', fontWeight: 600 }}>Tech: Python 3.12, PyTorch, OpenCV, FastAPI, Docker</span>
                          <span style={{ color: '#475569' }}>•</span>
                          <span style={{ color: '#22c55e', fontWeight: 700 }}>★ Research Paper Ready</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSimulateOcr}
                        disabled={ocrProcessing}
                        style={{
                          background: 'linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)',
                          color: '#ffffff',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          padding: '11px 22px',
                          borderRadius: '50px',
                          fontSize: '0.86rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '9px',
                          boxShadow: '0 8px 24px rgba(124, 58, 237, 0.45)',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <Play size={16} className={ocrProcessing ? 'animate-spin' : ''} />
                        <span>{ocrProcessing ? 'Scanning PyTorch Model Tensors...' : '⚡ Run Neural Vision Scan'}</span>
                      </button>
                    </div>

                    {/* Split View: Simulated Raw Document vs Structured JSON */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
                      {/* Left: Document View with Bounding Boxes */}
                      <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '14px', padding: '18px', position: 'relative' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Raw Input PDF (300 DPI)
                          </span>
                          <span style={{ fontSize: '0.7rem', color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                            OpenCV Contours Active
                          </span>
                        </div>

                        {/* Simulated Invoice Canvas with Detection Overlays */}
                        <div style={{ background: '#0b1329', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px', padding: '14px', fontSize: '0.82rem' }}>
                          <div style={{ border: '1px dashed #38bdf8', padding: '6px 10px', borderRadius: '4px', marginBottom: '8px', background: 'rgba(56, 189, 248, 0.06)' }}>
                            <div style={{ fontSize: '0.64rem', color: '#38bdf8', fontWeight: 800 }}>BOUNDING BOX [0,0, 320, 40] • VENDOR INFO</div>
                            <div style={{ color: '#ffffff', fontWeight: 800 }}>VARDHMAN TEXTILES LTD. — TAX INVOICE #EXP-2026-9041</div>
                            <div style={{ color: '#94a3b8', fontSize: '0.74rem' }}>GSTIN: 07AABCV1234F1Z5 • State: Punjab (03)</div>
                          </div>

                          <div style={{ border: '1px dashed #4ade80', padding: '6px 10px', borderRadius: '4px', marginBottom: '8px', background: 'rgba(74, 222, 128, 0.06)' }}>
                            <div style={{ fontSize: '0.64rem', color: '#4ade80', fontWeight: 800 }}>BOUNDING BOX [0,50, 320, 80] • TABLE EXTRACTOR</div>
                            <div style={{ color: '#e2e8f0', fontSize: '0.76rem' }}>
                              Item 1: 100% Combed Cotton Yarn 30s • HSN: 5205 • ₹ 4,82,500.00
                            </div>
                          </div>

                          <div style={{ border: '1px dashed #c084fc', padding: '6px 10px', borderRadius: '4px', background: 'rgba(192, 132, 252, 0.06)' }}>
                            <div style={{ fontSize: '0.64rem', color: '#c084fc', fontWeight: 800 }}>BOUNDING BOX [0,90, 320, 120] • TAX ENGINE</div>
                            <div style={{ color: '#e2e8f0', fontSize: '0.76rem' }}>
                              CGST (9%): ₹ 43,425.00 | SGST (9%): ₹ 43,425.00 | Total: ₹ 5,69,350.00
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Extracted Structured JSON */}
                      <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '14px', padding: '18px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span style={{ fontSize: '0.72rem', color: '#4ade80', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Extracted Structured Output (JSON)
                          </span>
                          <span style={{ background: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>
                            CONFIDENCE: 99.8%
                          </span>
                        </div>

                        <div style={{ background: '#050914', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '8px', padding: '12px', fontFamily: 'monospace', fontSize: '0.74rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                          <div><span style={{ color: '#38bdf8' }}>"invoice_no"</span>: <span style={{ color: '#4ade80' }}>"EXP-2026-9041"</span>,</div>
                          <div><span style={{ color: '#38bdf8' }}>"gstin"</span>: <span style={{ color: '#4ade80' }}>"07AABCV1234F1Z5"</span>,</div>
                          <div><span style={{ color: '#38bdf8' }}>"taxable_amount"</span>: <span style={{ color: '#fbbf24' }}>482500.00</span>,</div>
                          <div><span style={{ color: '#38bdf8' }}>"cgst"</span>: <span style={{ color: '#fbbf24' }}>43425.00</span>,</div>
                          <div><span style={{ color: '#38bdf8' }}>"sgst"</span>: <span style={{ color: '#fbbf24' }}>43425.00</span>,</div>
                          <div><span style={{ color: '#38bdf8' }}>"grand_total"</span>: <span style={{ color: '#4ade80', fontWeight: 800 }}>569350.00</span>,</div>
                          <div><span style={{ color: '#38bdf8' }}>"validation_passed"</span>: <span style={{ color: '#22c55e' }}>true</span></div>
                        </div>

                        <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80', fontSize: '0.76rem', fontWeight: 700 }}>
                          <span>✓ Verified by Indian GST Portal Checksum Algorithm</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── 3. CLOUD DEVOPS KUBERNETES TAB ── */}
                {activeCapstone === 'cloud' && (
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
                      <div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#34d399', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(52, 211, 153, 0.12)', border: '1px solid rgba(52, 211, 153, 0.25)', padding: '3px 10px', borderRadius: '6px' }}>
                          <Layers size={12} />
                          <span>CLOUD & DEVOPS INFRASTRUCTURE CAPSTONE</span>
                        </div>
                        <h3 style={{ margin: '8px 0 4px', fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
                          Kubernetes Auto-Scaling Cluster & Telemetry Pipeline
                        </h3>
                        <div style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span>Built by: <strong style={{ color: '#ffffff' }}>Aman Patel</strong> (GTU, '26)</span>
                          <span style={{ color: '#475569' }}>•</span>
                          <span style={{ color: '#34d399', fontWeight: 600 }}>Tech: Docker, AWS EKS, Prometheus, Grafana, Terraform</span>
                          <span style={{ color: '#475569' }}>•</span>
                          <span style={{ color: '#22c55e', fontWeight: 700 }}>★ High-Availability Certified</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleToggleScale}
                        style={{
                          background: cloudScaled ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                          color: '#ffffff',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          padding: '11px 22px',
                          borderRadius: '50px',
                          fontSize: '0.86rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '9px',
                          boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <Server size={17} />
                        <span>{cloudScaled ? '✓ Cluster Scaled: 7 Pods Active' : '🚀 Simulate Traffic Surge (Auto-Scale Pods)'}</span>
                      </button>
                    </div>

                    {/* Interactive Pod Cluster Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '18px' }}>
                      {[
                        { name: 'erp-core-gateway', pods: cloudScaled ? 3 : 1, cpu: cloudScaled ? '42% (Normal)' : '14% (Standby)', memory: '512 MB', az: 'ap-south-1a' },
                        { name: 'auth-jwt-service', pods: cloudScaled ? 2 : 1, cpu: cloudScaled ? '38% (Normal)' : '9% (Standby)', memory: '256 MB', az: 'ap-south-1b' },
                        { name: 'ocr-pytorch-worker', pods: cloudScaled ? 2 : 1, cpu: cloudScaled ? '68% (Optimized)' : '22% (Standby)', memory: '1.2 GB', az: 'ap-south-1c' }
                      ].map((srv, idx) => (
                        <div key={idx} style={{
                          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
                          border: '1px solid rgba(255, 255, 255, 0.09)',
                          borderRadius: '14px',
                          padding: '16px',
                          transition: 'all 0.3s'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: '#38bdf8', fontWeight: 800 }}>{srv.name}</span>
                            <span style={{ fontSize: '0.68rem', color: '#4ade80', background: 'rgba(74, 222, 128, 0.15)', padding: '2px 6px', borderRadius: '4px' }}>
                              {srv.az}
                            </span>
                          </div>
                          <div style={{ marginTop: '10px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Replicas:</span>
                            {Array.from({ length: srv.pods }).map((_, pIdx) => (
                              <span key={pIdx} style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '4px',
                                background: '#10b981',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.65rem',
                                fontWeight: 800,
                                color: '#ffffff',
                                boxShadow: '0 0 6px rgba(16, 185, 129, 0.6)'
                              }}>
                                P{pIdx + 1}
                              </span>
                            ))}
                          </div>
                          <div style={{ marginTop: '8px', fontSize: '0.76rem', color: '#cbd5e1' }}>
                            CPU Utilization: <strong style={{ color: '#4ade80' }}>{srv.cpu}</strong>
                          </div>
                          <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '2px' }}>
                            RAM Allocated: {srv.memory}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '10px', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '0.78rem', color: '#94a3b8' }}>
                      <span>Cluster Target: AWS Mumbai Multi-AZ (Active-Active)</span>
                      <span style={{ color: '#4ade80' }}>● Prometheus Health Probe: 200 OK (0 packet drop)</span>
                    </div>
                  </div>
                )}

                {/* ── 4. MOBILE POS SCANNER TAB ── */}
                {activeCapstone === 'mobile' && (
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '16px', marginBottom: '20px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#fbbf24', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(251, 191, 36, 0.12)', border: '1px solid rgba(251, 191, 36, 0.25)', padding: '3px 10px', borderRadius: '6px' }}>
                        <Smartphone size={12} />
                        <span>MOBILE APP ENGINEERING CAPSTONE</span>
                      </div>
                      <h3 style={{ margin: '8px 0 4px', fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
                        Field Logistics Agent Dispatch & Offline SQLite Sync
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span>Built by: <strong style={{ color: '#ffffff' }}>Sneha Mishra</strong> (VIT, '25)</span>
                        <span style={{ color: '#475569' }}>•</span>
                        <span style={{ color: '#fbbf24', fontWeight: 600 }}>Tech: React Native, Expo, SQLite, Geolocation, Canvas Sign</span>
                        <span style={{ color: '#475569' }}>•</span>
                        <span style={{ color: '#22c55e', fontWeight: 700 }}>★ App Store Ready</span>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                      {/* Phone Simulator Frame */}
                      <div style={{
                        background: '#040711',
                        border: '2px solid #334155',
                        borderRadius: '24px',
                        padding: '16px',
                        maxWidth: '300px',
                        margin: '0 auto',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                        width: '100%'
                      }}>
                        {/* Phone Notch */}
                        <div style={{ width: '80px', height: '14px', background: '#1e293b', borderRadius: '10px', margin: '0 auto 14px' }} />
                        <div style={{ background: '#0f172a', borderRadius: '14px', padding: '12px', border: '1px solid #1e293b' }}>
                          <div style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'flex', justifyContent: 'space-between' }}>
                            <span>9:41 AM</span>
                            <span style={{ color: '#4ade80' }}>⚡ Offline Mode</span>
                          </div>
                          <div style={{ margin: '12px 0', border: '2px dashed #fbbf24', borderRadius: '8px', height: '90px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(251, 191, 36, 0.05)' }}>
                            <Scan size={24} color="#fbbf24" />
                            <span style={{ fontSize: '0.68rem', color: '#fbbf24', marginTop: '4px', fontWeight: 700 }}>Laser Viewfinder Active</span>
                          </div>
                          <div style={{ fontSize: '0.74rem', color: '#ffffff', fontWeight: 700 }}>Garment Bale #B-8891</div>
                          <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>GPS: 28.7041° N, 77.1025° E</div>
                          <button type="button" style={{ width: '100%', marginTop: '10px', background: '#d97706', color: '#ffffff', border: 'none', padding: '6px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800 }}>
                            Confirm Customer Signature
                          </button>
                        </div>
                      </div>

                      {/* Architecture Highlights */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
                        <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '16px' }}>
                          <div style={{ color: '#fbbf24', fontWeight: 800, fontSize: '0.94rem' }}>⚡ Zero-Latency Offline-First Architecture</div>
                          <p style={{ color: '#94a3b8', margin: '6px 0 0', fontSize: '0.82rem', lineHeight: 1.5 }}>
                            Store dispatch deliveries locally in embedded SQLite when cellular network drops in underground mill basements, then auto-sync background queues upon reconnection.
                          </p>
                        </div>
                        <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '16px' }}>
                          <div style={{ color: '#34d399', fontWeight: 800, fontSize: '0.94rem' }}>📍 Real-Time Geofence & Digital Proof of Delivery</div>
                          <p style={{ color: '#94a3b8', margin: '6px 0 0', fontSize: '0.82rem', lineHeight: 1.5 }}>
                            Captures exact GPS dispatch coordinates within a 15-meter mill perimeter, smooth customer touch sign on canvas, and instant camera proof.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

                {/* ── ARCHITECTURE & API BLUEPRINT VIEW MODE ── */}
                {capstoneViewMode === 'arch' && (
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Header */}
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.25)', padding: '3px 10px', borderRadius: '6px' }}>
                        <span>SYSTEM ARCHITECTURE BLUEPRINT & API SCHEMAS</span>
                      </div>
                      <h3 style={{ margin: '8px 0 4px', fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
                        Enterprise Distributed Microservices Topology
                      </h3>
                      <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.84rem' }}>
                        How HiSoft intern capstone projects run in real production environments with multi-tenant partitioning, zero-downtime rolling updates, and TLS 1.3 encryption.
                      </p>
                    </div>

                    {/* 4-Tier Interactive Topology Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '18px' }}>
                      <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '12px', padding: '14px' }}>
                        <div style={{ fontSize: '0.68rem', color: '#38bdf8', fontWeight: 800 }}>LAYER 1 • EDGE & CLIENTS</div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>React 19 & Expo Apps</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '4px' }}>• Zebra Laser Handhelds</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>• WebSocket Live Stream</div>
                      </div>

                      <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(192, 132, 252, 0.25)', borderRadius: '12px', padding: '14px' }}>
                        <div style={{ fontSize: '0.68rem', color: '#c084fc', fontWeight: 800 }}>LAYER 2 • INGRESS & SECURITY</div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>Nginx + AWS NLB</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '4px' }}>• Cloudflare DDoS Shield</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>• JWT Sanctum Token Guard</div>
                      </div>

                      <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(52, 211, 153, 0.25)', borderRadius: '12px', padding: '14px' }}>
                        <div style={{ fontSize: '0.68rem', color: '#34d399', fontWeight: 800 }}>LAYER 3 • COMPUTE CLUSTER</div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>Docker & AWS EKS</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '4px' }}>• Laravel 11 ERP Pods</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>• PyTorch 2.2 OCR Worker</div>
                      </div>

                      <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(251, 191, 36, 0.25)', borderRadius: '12px', padding: '14px' }}>
                        <div style={{ fontSize: '0.68rem', color: '#fbbf24', fontWeight: 800 }}>LAYER 4 • DATA & EXT. APIS</div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>PostgreSQL 16 & Redis</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '4px' }}>• Redis 7 Pub/Sub Queue</div>
                        <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>• Indian NIC GST Portal</div>
                      </div>
                    </div>

                    {/* Interactive OpenAPI Spec & cURL Example */}
                    <div style={{ background: '#050914', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '12px', padding: '16px', fontFamily: 'monospace' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 800 }}>
                          PRODUCTION REST API ENDPOINT SPECIFICATION
                        </span>
                        <span style={{ fontSize: '0.68rem', color: '#22c55e', background: 'rgba(34, 197, 94, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                          HTTP/2 • TLS 1.3 Verified
                        </span>
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#cbd5e1', lineHeight: 1.6, overflowX: 'auto' }}>
                        <div><span style={{ color: '#22c55e', fontWeight: 800 }}>POST</span> <span style={{ color: '#ffffff' }}>https://api.cluster.hisoft.in/v1/erp/inventory/scan-dispatch</span></div>
                        <div style={{ color: '#64748b', margin: '4px 0' }}>Headers: Authorization: Bearer his_live_sec_prod904 • Content-Type: application/json</div>
                        <div style={{ color: '#fbbf24' }}>{'{ "lot_number": "LOT-4028", "fabric_meters": 1200, "mill_code": "SPIN-04", "eway_auto_sync": true }'}</div>
                        <div style={{ color: '#4ade80', marginTop: '4px' }}>──▶ Response 201 Created in 12.4ms (NIC E-Way Bill Generated: #EWB-2026-90412)</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Live Real-time Telemetry Stream Bar */}
                <div style={{
                  marginTop: '22px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '0.74rem',
                  color: '#94a3b8',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', flexShrink: 0 }} />
                    <span style={{ color: '#4ade80', fontWeight: 800 }}>LIVE LOG:</span>
                    <span style={{ color: '#e2e8f0', background: 'rgba(0,0,0,0.3)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.06)' }}>
                      {liveLog}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.7rem', color: '#64748b' }}>
                    <span>AWS Mumbai (ap-south-1)</span>
                    <span>•</span>
                    <span>PostgreSQL 16 Multi-Tenant</span>
                  </div>
                </div>
              </div>

              {/* Bottom Callout Banner */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                <div style={{ fontSize: '0.9rem', color: '#475569' }}>
                  Want to build and defend capstone software like this? <strong style={{ color: '#0f172a' }}>Admissions for Cohort 2026 are open.</strong>
                </div>
                <a
                  href="#enroll"
                  style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    padding: '9px 24px',
                    borderRadius: '50px',
                    fontSize: '0.86rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)'
                  }}
                >
                  <span>Apply for Internship</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 5. CERTIFICATION HIGHLIGHTS & COMPACT VERIFICATION TOOL    */}
          {/* ======================================================== */}
          <section id="certification" style={{ padding: '36px 0 50px' }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '28px',
              border: '1.5px solid #bae6fd',
              boxShadow: '0 12px 36px -10px rgba(2, 132, 199, 0.08)',
              padding: '36px 32px'
            }}>
              {/* Header */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <span style={{
                  color: '#0284c7',
                  background: '#e0f2fe',
                  padding: '4px 14px',
                  borderRadius: '20px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  Authentic Credentialing
                </span>
                <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
                  Official Certification & Academic Endorsement
                </h2>
                <p style={{ color: '#64748b', maxWidth: '680px', margin: '8px auto 0', fontSize: '0.94rem', lineHeight: 1.6 }}>
                  Upon successful capstone completion, students receive an official, tamper-proof Certificate of Completion verified under ISO 9001:2015 & MSME standards.
                </p>
              </div>

              {/* 4 Cards Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '20px',
                marginBottom: '36px'
              }}>
                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '22px 20px',
                  display: 'flex',
                  gap: '14px'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#e0f2fe',
                    color: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                      24/7 QR Verification
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                      Every credential includes a unique ID and QR code that opens instant verification for employers and colleges.
                    </p>
                  </div>
                </div>

                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '22px 20px',
                  display: 'flex',
                  gap: '14px'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#fef3c7',
                    color: '#d97706',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Award size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                      Letter of Recommendation (LOR)
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                      Outstanding performers receive an official recommendation letter signed by the Technical Director.
                    </p>
                  </div>
                </div>

                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '22px 20px',
                  display: 'flex',
                  gap: '14px'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#f0fdf4',
                    color: '#16a34a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                      University & AICTE Compliant
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                      Includes verified project report, weekly logbook, and completion sign-off for academic credits.
                    </p>
                  </div>
                </div>

                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '22px 20px',
                  display: 'flex',
                  gap: '14px'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#f3e8ff',
                    color: '#9333ea',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Share2 size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                      LinkedIn & Resume Ready
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                      Share your verified credential URL on LinkedIn, GitHub repositories, and employer applications.
                    </p>
                  </div>
                </div>
              </div>

              {/* Compact Credential Verification Box */}
              <div id="verify" style={{
                background: '#f0f9ff',
                border: '1.5px solid #bae6fd',
                borderRadius: '20px',
                padding: '28px 24px'
              }}>
                <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', marginBottom: '18px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                    🔍 Instant Credential Authenticator
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                    Enter any Certificate ID or Enrollment Number to check authenticity in real time.
                  </p>
                </div>

                <form onSubmit={handleVerifySearch} style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1 1 300px', position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                      type="text"
                      placeholder="Enter Certificate ID (e.g. HIS-INT-2026-1088)"
                      value={searchCertId}
                      onChange={(e) => setSearchCertId(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '11px 14px 11px 44px',
                        borderRadius: '10px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.92rem',
                        outline: 'none',
                        background: '#ffffff',
                        fontWeight: 600,
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSearchingCert}
                    style={{
                      background: '#0284c7',
                      color: '#ffffff',
                      padding: '11px 24px',
                      borderRadius: '10px',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      cursor: 'pointer'
                    }}
                  >
                    {isSearchingCert ? 'Checking...' : 'Verify Credential'}
                  </button>
                </form>

                {/* Sample Demo Chips */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                  <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600 }}>Try Demo ID:</span>
                  {Object.keys(SAMPLE_CERTIFICATES).map((cid) => (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => {
                        setSearchCertId(cid);
                        setVerifiedCert(SAMPLE_CERTIFICATES[cid]);
                        setCertSearchError('');
                      }}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #bae6fd',
                        borderRadius: '20px',
                        padding: '2px 10px',
                        fontSize: '0.74rem',
                        color: '#0284c7',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {cid} ({SAMPLE_CERTIFICATES[cid].studentName})
                    </button>
                  ))}
                </div>

                {certSearchError && (
                  <div style={{
                    maxWidth: '640px',
                    margin: '16px auto 0',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#b91c1c',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    textAlign: 'center'
                  }}>
                    ⚠️ {certSearchError}
                  </div>
                )}

                {/* Compact Verified Status Badge Card */}
                {verifiedCert && (
                  <div style={{
                    maxWidth: '640px',
                    margin: '20px auto 0',
                    background: '#ffffff',
                    border: '1.5px solid #86efac',
                    borderRadius: '16px',
                    padding: '20px 24px',
                    boxShadow: '0 4px 16px rgba(22, 163, 74, 0.08)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                      <span style={{
                        background: '#dcfce7',
                        color: '#166534',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        <CheckCircle2 size={15} />
                        <span>Verified & Authentic Credential</span>
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
                        ID: <strong style={{ color: '#0f172a' }}>{verifiedCert.id}</strong>
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', fontSize: '0.86rem' }}>
                      <div>
                        <span style={{ color: '#64748b', display: 'block', fontSize: '0.74rem' }}>Student Name:</span>
                        <strong style={{ color: '#0f172a', fontSize: '0.96rem' }}>{verifiedCert.studentName}</strong>
                      </div>
                      <div>
                        <span style={{ color: '#64748b', display: 'block', fontSize: '0.74rem' }}>Institute:</span>
                        <span style={{ color: '#334155', fontWeight: 600 }}>{verifiedCert.college}</span>
                      </div>
                      <div>
                        <span style={{ color: '#64748b', display: 'block', fontSize: '0.74rem' }}>Internship Track:</span>
                        <span style={{ color: '#0284c7', fontWeight: 700 }}>{verifiedCert.track}</span>
                      </div>
                      <div>
                        <span style={{ color: '#64748b', display: 'block', fontSize: '0.74rem' }}>Duration & Date:</span>
                        <span style={{ color: '#334155', fontWeight: 600 }}>{verifiedCert.duration} ({verifiedCert.issueDate})</span>
                      </div>
                    </div>

                    {/* View Full Certificate Modal Button */}
                    <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setCertModalData(verifiedCert);
                          setShowCertModal(true);
                        }}
                        style={{
                          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                          color: '#ffffff',
                          border: 'none',
                          padding: '8px 18px',
                          borderRadius: '50px',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '7px',
                          boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
                          transition: 'transform 0.15s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <Award size={15} />
                        <span>View Official Golden Stamped Certificate (Preview)</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 6. 5-STEP STRUCTURED ROADMAP                             */}
          {/* ======================================================== */}
          <section style={{ padding: '30px 0 50px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              borderRadius: '28px',
              padding: '44px 32px',
              color: '#ffffff',
              boxShadow: '0 20px 45px -10px rgba(15, 23, 42, 0.4)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                <span style={{
                  color: '#38bdf8',
                  background: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  padding: '4px 14px',
                  borderRadius: '20px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  Structured Milestones
                </span>
                <h2 style={{ fontSize: '2.1rem', fontWeight: 800, marginTop: '10px' }}>
                  How Your HiSoft Internship Progresses
                </h2>
                <p style={{ color: '#94a3b8', maxWidth: '640px', margin: '8px auto 0', fontSize: '0.94rem' }}>
                  Clear, transparent milestones from Day 1 onboarding to your final code defense and certificate sign-off.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '20px'
              }}>
                {[
                  { step: '01', title: 'Application & Track Selection', desc: 'Choose your preferred domain (Web, AI, Cloud, Mobile) and duration (1 to 6 months).' },
                  { step: '02', title: 'Welcome Kit & Mentor Allocation', desc: 'Receive Git repo access, technical documentation, and your dedicated senior engineer mentor.' },
                  { step: '03', title: 'Production Code Sprints', desc: 'Implement actual enterprise software features, attend weekly standups, and resolve real bugs.' },
                  { step: '04', title: 'Capstone Defense & PR Review', desc: 'Defend your project architecture, demonstrate system performance, and undergo peer code review.' },
                  { step: '05', title: 'Official Certification & LOR', desc: 'Receive your verified digital credential with QR code, credential hash, and performance LOR.' }
                ].map((s, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '18px',
                      padding: '22px 18px',
                      position: 'relative'
                    }}
                  >
                    <div style={{
                      fontSize: '1.8rem',
                      fontWeight: 900,
                      color: '#38bdf8',
                      marginBottom: '8px',
                      fontFamily: 'monospace'
                    }}>
                      {s.step}
                    </div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
                      {s.title}
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.55, margin: 0 }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 7. STUDENT ENROLLMENT PORTAL (MODERN TWO-COLUMN FORM)    */}
          {/* ======================================================== */}
          <section id="enroll" style={{ padding: '30px 0 50px' }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '28px',
              border: '2px solid #bae6fd',
              boxShadow: '0 16px 40px -10px rgba(2, 132, 199, 0.12)',
              padding: '36px 32px'
            }}>
              {/* Form Header */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <span style={{
                  color: '#0284c7',
                  background: '#e0f2fe',
                  padding: '4px 14px',
                  borderRadius: '20px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  Registration Desk
                </span>
                <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
                  Enroll in the HiSoft Internship Program
                </h2>
                <p style={{ color: '#64748b', maxWidth: '640px', margin: '6px auto 0', fontSize: '0.94rem' }}>
                  Fill out your details below. You will immediately receive your unique Application ID and provisional onboarding confirmation.
                </p>

                {/* Admin Quick Access Bar */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '14px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      loadAdminSubmissions();
                      setShowAdminModal(true);
                    }}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: '20px',
                      padding: '6px 16px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#0284c7',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      cursor: 'pointer',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                      transition: 'all 0.15s'
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.background = '#e0f2fe';
                      e.currentTarget.style.borderColor = '#7dd3fc';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.background = '#f8fafc';
                      e.currentTarget.style.borderColor = '#cbd5e1';
                    }}
                  >
                    <Users size={14} />
                    <span>👨‍💼 Website Owner: View Received Applications ({adminSubmissions.length})</span>
                  </button>
                </div>
              </div>

              {/* Success Notification Alert */}
              {enrollmentSuccess && (
                <div style={{
                  background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                  border: '1.5px solid #86efac',
                  borderRadius: '16px',
                  padding: '24px',
                  marginBottom: '28px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#16a34a',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px'
                  }}>
                    <Check size={26} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#166534', marginBottom: '4px' }}>
                    Congratulations, {enrollmentSuccess.studentName}! Application Enrolled!
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: '#15803d', maxWidth: '640px', margin: '0 auto 14px' }}>
                    Your internship enrollment has been successfully recorded. Welcome to HiSoft Tech Academy!
                  </p>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#ffffff',
                    border: '1px solid #bbf7d0',
                    borderRadius: '12px',
                    padding: '8px 18px',
                    fontWeight: 700,
                    color: '#0f172a',
                    fontSize: '0.9rem',
                    marginBottom: '10px'
                  }}>
                    <span>Your Enrollment ID:</span>
                    <strong style={{ color: '#0284c7' }}>{enrollmentSuccess.enrollmentId}</strong>
                    <span>|</span>
                    <span>Provisional Credential ID:</span>
                    <strong style={{ color: '#16a34a' }}>{enrollmentSuccess.previewCertId}</strong>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: '#166534', margin: '0 0 14px', fontWeight: 600 }}>
                    ✨ Your batch orientation details, GitHub invite & mentor schedule will be sent to your registered email.
                  </p>

                  <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => handleOpenOfferLetter(null)}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '50px',
                        padding: '11px 26px',
                        fontSize: '0.94rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: '0 6px 18px rgba(2, 132, 199, 0.35)',
                        transition: 'transform 0.15s'
                      }}
                      onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      <Download size={17} />
                      <span>Download Stamped Offer / NOC Letter (PDF)</span>
                    </button>

                    {enrollmentSuccess.internshipType === 'paid' && (
                      <button
                        type="button"
                        onClick={() => {
                          setUtrSuccess(false);
                          setShowUpiModal(true);
                        }}
                        style={{
                          background: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '50px',
                          padding: '11px 26px',
                          fontSize: '0.94rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          boxShadow: '0 6px 18px rgba(147, 51, 234, 0.35)',
                          transition: 'transform 0.15s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <QrCode size={17} />
                        <span>{utrSuccess ? '✓ Payment UTR Submitted' : 'Pay Pro Fee via UPI QR (₹2,999) →'}</span>
                      </button>
                    )}

                    <a
                      href="#study-materials-hub"
                      style={{
                        background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '50px',
                        padding: '11px 26px',
                        fontSize: '0.94rem',
                        fontWeight: 800,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: '0 6px 18px rgba(22, 163, 74, 0.35)',
                        transition: 'transform 0.15s',
                        cursor: 'pointer'
                      }}
                      onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      <BookOpen size={17} />
                      <span>Access Your Internship Study Materials &amp; Syllabus Now →</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Dual-Column Layout: Perks Checklist on Left, Form on Right */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '32px',
                alignItems: 'start'
              }}>
                {/* Left Card: Fast-Track Highlights */}
                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '20px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px'
                }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                    What You Get Upon Enrollment:
                  </div>

                  {[
                    '100% Free Initial Screening & Domain Counseling',
                    'Direct access to HiSoft ERP & AI code repositories',
                    'Assigned Senior Software Engineer mentor',
                    'Weekly code reviews & architectural sprint evaluations',
                    'Official ISO 9001:2015 verified certificate with QR code',
                    'College academic documentation & project report sign-off'
                  ].map((perk, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: '#334155' }}>
                      <CheckCircle2 size={18} color="#0284c7" style={{ flexShrink: 0 }} />
                      <span>{perk}</span>
                    </div>
                  ))}

                  <div style={{
                    marginTop: '12px',
                    background: '#f0f9ff',
                    border: '1px solid #bae6fd',
                    borderRadius: '14px',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <PhoneCall size={22} color="#0284c7" />
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0369a1' }}>
                        Need Guidance or College Customization?
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        Talk directly to our Academic Counseling Desk: <a href="tel:+919876543210" style={{ color: '#0284c7', fontWeight: 700 }}>support@hyperinfosoft.com</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: The Enrollment Form */}
                <form onSubmit={handleEnrollSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Full Name & Email */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        Student Full Name <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikramaditya Roy"
                        value={enrollForm.fullName}
                        onChange={(e) => setEnrollForm({ ...enrollForm, fullName: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        Email Address <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. student@college.edu"
                        value={enrollForm.email}
                        onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  {/* Phone & College */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        WhatsApp Number <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={enrollForm.phone}
                        onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        College / University <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. IIT Roorkee, NIT Trichy"
                        value={enrollForm.college}
                        onChange={(e) => setEnrollForm({ ...enrollForm, college: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  {/* Degree & Track */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        Degree Program
                      </label>
                      <select
                        value={enrollForm.degree}
                        onChange={(e) => setEnrollForm({ ...enrollForm, degree: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          background: '#ffffff',
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="B.Tech / B.E. (CSE / IT)">B.Tech / B.E. (CSE / IT)</option>
                        <option value="BCA / MCA">BCA / MCA (Computer Applications)</option>
                        <option value="B.Sc / M.Sc Computer Science">B.Sc / M.Sc Computer Science</option>
                        <option value="Diploma in Engineering">Diploma in Engineering</option>
                        <option value="Recent Graduate / Job Seeker">Recent Graduate / Job Seeker</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        Selected Track <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <select
                        value={enrollForm.track}
                        onChange={(e) => setEnrollForm({ ...enrollForm, track: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          background: '#ffffff',
                          fontWeight: 700,
                          color: '#0284c7',
                          boxSizing: 'border-box'
                        }}
                      >
                        {TRACKS_DATA.map((t) => (
                          <option key={t.id} value={t.title}>{t.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Duration & Mode */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        Duration
                      </label>
                      <select
                        value={enrollForm.duration}
                        onChange={(e) => setEnrollForm({ ...enrollForm, duration: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          background: '#ffffff',
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="4 Weeks (1 Month Fast-Track)">4 Weeks (1 Month Fast-Track)</option>
                        <option value="8 Weeks (2 Months Recommended)">8 Weeks (2 Months Recommended)</option>
                        <option value="12 Weeks (3 Months In-Depth)">12 Weeks (3 Months In-Depth)</option>
                        <option value="6 Months (Full Semester / Capstone)">6 Months (Full Semester / Capstone)</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                        Learning Mode
                      </label>
                      <select
                        value={enrollForm.mode}
                        onChange={(e) => setEnrollForm({ ...enrollForm, mode: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.9rem',
                          outline: 'none',
                          background: '#ffffff',
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="100% Online (Flexible Timing)">100% Online (Flexible Timing)</option>
                        <option value="Hybrid (Virtual + Office Sync)">Hybrid (Virtual + Office Sync)</option>
                        <option value="Office On-site (In-person)">Office On-site (In-person)</option>
                      </select>
                    </div>
                  </div>

                  {/* Plan Selection: Free vs Certified Fast-Track (Paid) */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                      Internship Enrollment Plan
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                      <div 
                        onClick={() => setEnrollForm({ ...enrollForm, internshipType: 'free' })}
                        style={{
                          border: enrollForm.internshipType === 'free' ? '2px solid #16a34a' : '1px solid #cbd5e1',
                          background: enrollForm.internshipType === 'free' ? '#f0fdf4' : '#ffffff',
                          borderRadius: '10px',
                          padding: '10px 14px',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                          <span style={{ fontWeight: 800, color: '#15803d', fontSize: '0.86rem' }}>Free Community Track</span>
                          <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a', background: '#dcfce7', padding: '1px 6px', borderRadius: '4px' }}>₹0</span>
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Open source study guides, self-paced syllabus &amp; community discord</div>
                      </div>

                      <div 
                        onClick={() => setEnrollForm({ ...enrollForm, internshipType: 'paid' })}
                        style={{
                          border: enrollForm.internshipType === 'paid' ? '2px solid #9333ea' : '1px solid #cbd5e1',
                          background: enrollForm.internshipType === 'paid' ? '#faf5ff' : '#ffffff',
                          borderRadius: '10px',
                          padding: '10px 14px',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                          <span style={{ fontWeight: 800, color: '#7e22ce', fontSize: '0.86rem' }}>Fast-Track Verified Track</span>
                          <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#9333ea', background: '#f3e8ff', padding: '1px 6px', borderRadius: '4px' }}>Paid / Pro</span>
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Live architect mentor sessions, capstone review &amp; ISO verified certificate</div>
                      </div>
                    </div>
                  </div>

                  {/* Portfolio or GitHub URL */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                      GitHub Profile / LinkedIn / Portfolio (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/your-username"
                      value={enrollForm.portfolioUrl}
                      onChange={(e) => setEnrollForm({ ...enrollForm, portfolioUrl: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.9rem',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <div style={{ marginTop: '8px' }}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '13px 24px',
                        fontSize: '0.98rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 6px 20px rgba(2, 132, 199, 0.3)',
                        transition: 'all 0.2s'
                      }}
                    >
                      <Send size={18} />
                      <span>{isSubmitting ? 'Registering Your Application...' : 'Submit Application & Generate Enrollment ID'}</span>
                    </button>
                    <div style={{ textAlign: 'center', fontSize: '0.76rem', color: '#64748b', marginTop: '8px' }}>
                      🔒 Zero Fees for Initial Screening • Instant Application ID Generated
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 8. ALUMNI SUCCESS STORIES & REVIEWS                      */}
          {/* ======================================================== */}
          <section style={{ padding: '30px 0 40px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span style={{
                color: '#0284c7',
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                background: '#e0f2fe',
                padding: '4px 14px',
                borderRadius: '20px'
              }}>
                Alumni Outcomes
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
                Hear From Interns Who Built Real Software
              </h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px'
            }}>
              {[
                {
                  name: 'Aarav Sharma',
                  college: 'IIT Roorkee',
                  track: 'Full-Stack ERP Engineering',
                  quote: 'Working on HiSoft garment manufacturing ERP opened my eyes to how enterprise code really behaves in production. The verified certificate and QR helped me tremendously in campus placement rounds!',
                  placedAt: 'Placed at Amazon (SDE-1)',
                  certId: 'HIS-INT-2026-1088'
                },
                {
                  name: 'Pooja Verma',
                  college: 'DTU Delhi',
                  track: 'AI & Machine Learning',
                  quote: 'I built an automated invoice OCR extraction pipeline during my 2-month internship. Having a live working system to demo during technical interviews made a huge impression on the interviewers.',
                  placedAt: 'Placed at Microsoft India',
                  certId: 'HIS-INT-2026-2490'
                },
                {
                  name: 'Rohan Mehta',
                  college: 'VIT Vellore',
                  track: 'Cloud Architecture & DevOps',
                  quote: 'The senior engineers at HiSoft reviewed every single pull request I submitted. The personalized Letter of Recommendation from the technical director was pivotal for my US university admits.',
                  placedAt: 'Accepted at Carnegie Mellon (MS CS)',
                  certId: 'HIS-INT-2026-3712'
                }
              ].map((alumni, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '20px',
                    padding: '24px',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '3px', color: '#eab308', marginBottom: '12px' }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={15} fill="#eab308" />
                      ))}
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '16px' }}>
                      "{alumni.quote}"
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                    <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0f172a' }}>{alumni.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{alumni.college} • {alumni.track}</div>
                    <div style={{
                      marginTop: '8px',
                      display: 'inline-block',
                      background: '#f0fdf4',
                      color: '#166534',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '3px 10px',
                      borderRadius: '12px'
                    }}>
                      🎉 {alumni.placedAt}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 9. FREQUENTLY ASKED QUESTIONS (FAQS ACCORDION)           */}
          {/* ======================================================== */}
          <section style={{ padding: '30px 0 60px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span style={{
                color: '#0284c7',
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                background: '#e0f2fe',
                padding: '4px 14px',
                borderRadius: '20px'
              }}>
                Common Inquiries
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
                Frequently Asked Questions
              </h2>
            </div>

            <div style={{ maxWidth: '880px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                {
                  q: 'How does certificate verification work for employers?',
                  a: 'Every certificate issued includes a unique Credential ID and a QR code. Employers and universities can scan the QR or search the ID on this portal to instantly confirm the student’s name, track, duration, and distinction grade.'
                },
                {
                  q: 'Can I submit this internship for college academic credits?',
                  a: 'Yes. HiSoft provides all necessary academic documentation including an official Offer Letter, Weekly Work Logbook, Project Synopsis, and the final Certificate with a Letter of Recommendation (LOR) compliant with AICTE and university requirements.'
                },
                {
                  q: 'What is the duration and timing of the internship?',
                  a: 'We offer flexible durations of 4 Weeks (1 month), 8 Weeks (2 months), 12 Weeks (3 months), or 6 Months (full semester project). The timings are flexible with 100% remote online or hybrid options to comfortably fit alongside college classes.'
                },
                {
                  q: 'Will I get to work on real commercial projects?',
                  a: 'Yes! You will be assigned modules and microservices associated with real industrial systems, such as Garment ERP, Logistics Fleet Trackers, FMCG Distribution engines, or AI invoice OCR analyzers.'
                },
                {
                  q: 'Who qualifies for a Letter of Recommendation (LOR)?',
                  a: 'Interns who maintain a high attendance record in weekly syncs, submit clean code adhering to best practices, and complete their capstone deliverables receive a special signed Letter of Recommendation from our Technical Director.'
                }
              ].map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '16px',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '18px 22px',
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                        color: '#0284c7',
                        flexShrink: 0
                      }}
                    />
                  </button>

                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div style={{
                          padding: '0 22px 20px',
                          color: '#64748b',
                          fontSize: '0.92rem',
                          lineHeight: 1.6,
                          borderTop: '1px solid #f1f5f9',
                          paddingTop: '12px'
                        }}>
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 10. BOTTOM CTA BANNER                                     */}
          {/* ======================================================== */}
          <section style={{ padding: '0 0 60px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              borderRadius: '24px',
              padding: '36px 40px',
              color: '#ffffff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '24px',
              boxShadow: '0 12px 30px rgba(2, 132, 199, 0.3)'
            }}>
              <div>
                <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '8px' }}>
                  Ready to Kickstart Your Software Engineering Career?
                </h2>
                <p style={{ fontSize: '0.96rem', opacity: 0.9, maxWidth: '620px', margin: 0 }}>
                  Enroll today, build production-grade software, and get your certified credential to showcase on LinkedIn and resumes.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="#enroll"
                  style={{
                    background: '#ffffff',
                    color: '#0284c7',
                    padding: '12px 28px',
                    borderRadius: '50px',
                    fontSize: '0.96rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)'
                  }}
                >
                  <GraduationCap size={18} />
                  <span>Apply Now for 2026 Batch</span>
                </a>
              </div>
            </div>
          </section>

        </div>

        {/* ── Admin Submissions Modal (Self-Contained On This Page) ── */}
        {showAdminModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(5px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '820px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '26px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.3)',
              position: 'relative'
            }}>
              {/* Modal Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: '#0284c7',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                      Website Owner: Received Applications
                    </h3>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      Showing students who submitted the enrollment form on this page.
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  style={{
                    background: '#f1f5f9',
                    border: 'none',
                    borderRadius: '8px',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontWeight: 800,
                    color: '#64748b'
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Submissions List */}
              {adminSubmissions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b' }}>
                  <GraduationCap size={40} style={{ margin: '0 auto 10px', color: '#cbd5e1' }} />
                  <h4 style={{ margin: 0, color: '#0f172a' }}>No applications yet</h4>
                  <p style={{ margin: '4px 0 0', fontSize: '0.86rem' }}>
                    When a student fills the form on this page, their details will appear right here immediately!
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {adminSubmissions.map((sub, i) => {
                    const cleanPhone = (sub.phone || '').replace(/[^0-9]/g, '');
                    const waNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hello ${sub.fullName}, this is regarding your internship application at Hyper InfoSoft for the ${sub.track || 'Internship'} program.`)}`;

                    return (
                      <div
                        key={i}
                        style={{
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          padding: '16px 18px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '14px'
                        }}
                      >
                        <div style={{ flex: '1 1 280px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <strong style={{ fontSize: '1rem', color: '#0f172a' }}>{sub.fullName}</strong>
                            <span style={{
                              background: '#e0f2fe',
                              color: '#0284c7',
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: '10px'
                            }}>
                              {sub.enrollmentId || `APP-${1000 + i}`}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '4px' }}>
                            <strong>Track:</strong> {sub.track} • <strong>Duration:</strong> {sub.duration}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                            {sub.email} • {sub.phone} • {sub.college || 'College N/A'}
                          </div>
                        </div>

                        {/* Quick 1-Click Action Buttons */}
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          {cleanPhone && (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noreferrer"
                              style={{
                                background: '#25D366',
                                color: '#ffffff',
                                padding: '7px 12px',
                                borderRadius: '8px',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '5px'
                              }}
                            >
                              <MessageSquare size={13} />
                              <span>WhatsApp</span>
                            </a>
                          )}
                          <a
                            href={`mailto:${sub.email}?subject=HiSoft Internship Application Confirmation - ${encodeURIComponent(sub.track || 'Track')}`}
                            style={{
                              background: '#eff6ff',
                              border: '1px solid #bfdbfe',
                              color: '#2563eb',
                              padding: '7px 12px',
                              borderRadius: '8px',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <Mail size={13} />
                            <span>Email</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Close Button */}
              <div style={{ marginTop: '20px', textAlign: 'right', borderTop: '1px solid #e2e8f0', paddingTop: '14px' }}>
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  style={{
                    background: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── 6-Track Curriculum Brochure (Printable & Downloadable PDF Modal) ── */}
        {showBrochureModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(6px)',
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '16px'
          }}>
            {/* Modal Top Control Bar */}
            <div style={{
              maxWidth: '920px',
              width: '100%',
              background: '#0f172a',
              color: '#ffffff',
              borderRadius: '14px 14px 0 0',
              padding: '12px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BookOpen size={20} color="#38bdf8" />
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>HiSoft Tech Academy • Official Curriculum Brochure (PDF)</div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Comprehensive 6-Track Syllabus, Weekly Milestones & Academic Compliance</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handlePrintBrochure}
                  style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 18px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    boxShadow: '0 2px 8px rgba(2, 132, 199, 0.4)'
                  }}
                >
                  <Download size={15} />
                  <span>Save as PDF / Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowBrochureModal(false)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    borderRadius: '8px',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Scrollable Document Container */}
            <div style={{
              maxWidth: '920px',
              width: '100%',
              background: '#f8fafc',
              borderRadius: '0 0 14px 14px',
              flex: 1,
              overflowY: 'auto',
              padding: '24px'
            }}>
              {/* Printable Content Wrapper (Passed to Print Window) */}
              <div
                id="hisoft-brochure-printable"
                style={{
                  background: '#ffffff',
                  borderRadius: '12px',
                  padding: '36px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                  color: '#0f172a',
                  lineHeight: 1.6
                }}
              >
                {/* Document Header */}
                <div className="header-bar" style={{ borderBottom: '2.5px solid #0284c7', paddingBottom: '16px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
                    <div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>
                        HiSoft <span style={{ color: '#0284c7' }}>Tech Academy</span>
                      </div>
                      <div style={{ fontSize: '0.84rem', color: '#64748b', fontWeight: 600 }}>
                        Hyper InfoSoft Technologies Pvt. Ltd. • Corporate Engineering Training Division
                      </div>
                      <div style={{ marginTop: '8px' }}>
                        <span className="badge" style={{ background: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '4px', fontSize: '0.74rem', fontWeight: 700, border: '1px solid #bae6fd', marginRight: '6px' }}>
                          ISO 9001:2015 REGISTERED
                        </span>
                        <span className="badge" style={{ background: '#dcfce7', color: '#166534', padding: '3px 8px', borderRadius: '4px', fontSize: '0.74rem', fontWeight: 700, border: '1px solid #bbf7d0', marginRight: '6px' }}>
                          MSME GOVT. RECOGNIZED
                        </span>
                        <span className="badge" style={{ background: '#fef3c7', color: '#92400e', padding: '3px 8px', borderRadius: '4px', fontSize: '0.74rem', fontWeight: 700, border: '1px solid #fde68a' }}>
                          AICTE / ACADEMIC CREDIT READY
                        </span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#64748b' }}>
                      <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>BATCH: 2026 ADMISSIONS</div>
                      <div>Doc Ref: HIS-SYLLABUS-2026-v4</div>
                      <div>Issued: January - December 2026</div>
                      <div style={{ color: '#0284c7', fontWeight: 700 }}>www.hyperinfosoft.com</div>
                    </div>
                  </div>
                </div>

                {/* Document Title Banner */}
                <div style={{ background: '#f0f9ff', border: '1.5px solid #bae6fd', borderRadius: '10px', padding: '16px 20px', marginBottom: '24px' }}>
                  <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 900, color: '#0369a1' }}>
                    Industrial Internship & Technical Training Program Curriculum
                  </h1>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#334155' }}>
                    This curriculum guide outlines the comprehensive technical competencies, weekly syllabus milestones, capstone live project deliverables, and academic evaluation standards for all 6 industrial tracks.
                  </p>
                </div>

                {/* Program Methodology & Pillars */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '26px' }}>
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#0f172a' }}>1. Real Production Code</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>Work directly on ERP modules, billing engines, and microservices.</div>
                  </div>
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#0f172a' }}>2. 1-on-1 Code Reviews</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>Direct PR reviews from senior software architects with 10+ yrs exp.</div>
                  </div>
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#0f172a' }}>3. Academic Compliance</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>College synopsis, weekly logbooks, and completion reports included.</div>
                  </div>
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#0f172a' }}>4. QR Verifiable Certificate</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>Permanent verification ID with tamper-proof digital authentication.</div>
                  </div>
                </div>

                {/* ── Complete 6 Tracks Syllabus Section ── */}
                <div style={{ marginBottom: '28px' }}>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', borderBottom: '1.5px solid #e2e8f0', paddingBottom: '8px', marginBottom: '16px' }}>
                    Detailed 6-Track Technical Syllabi
                  </h2>

                  {TRACKS_DATA.map((t, idx) => (
                    <div
                      key={t.id || idx}
                      className="track-card"
                      style={{
                        border: '1.5px solid #cbd5e1',
                        borderRadius: '10px',
                        padding: '16px 18px',
                        marginBottom: '18px',
                        background: '#fafafa',
                        pageBreakInside: 'avoid'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                        <div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 800, color: t.badgeColor, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            TRACK 0{idx + 1} • {t.category}
                          </span>
                          <h3 className="track-title" style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0f172a', margin: '2px 0 0' }}>
                            {t.title}
                          </h3>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ background: '#e2e8f0', color: '#334155', padding: '2px 8px', borderRadius: '4px', fontSize: '0.74rem', fontWeight: 700 }}>
                            {t.duration} • {t.level}
                          </span>
                        </div>
                      </div>

                      <p style={{ fontSize: '0.82rem', color: '#475569', margin: '0 0 10px', lineHeight: 1.5 }}>
                        {t.desc}
                      </p>

                      <div className="skills-text" style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: 700, marginBottom: '8px' }}>
                        <strong>Core Tech Stack:</strong> {t.skills.join(' • ')}
                      </div>

                      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px', marginBottom: '8px' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', marginBottom: '4px' }}>
                          Weekly Syllabus Milestones:
                        </div>
                        <ul className="curriculum-list" style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
                          {t.curriculum.map((w, wIdx) => (
                            <li key={wIdx} style={{ marginBottom: '3px' }}>
                              <strong>{w.week}:</strong> {w.title}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div style={{ fontSize: '0.78rem', color: '#047857', background: '#ecfdf5', padding: '6px 10px', borderRadius: '6px', fontWeight: 600 }}>
                        <strong>Capstone Deliverable:</strong> {t.highlights[0]}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Evaluation & Grading Scheme */}
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '16px 20px', marginBottom: '24px', pageBreakInside: 'avoid' }}>
                  <h3 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 800, color: '#0f172a' }}>
                    Academic Evaluation & Certification Criteria
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', fontSize: '0.8rem' }}>
                    <div>• <strong>Code Quality & Clean Architecture:</strong> 30%</div>
                    <div>• <strong>Concurrency & ACID Safety:</strong> 25%</div>
                    <div>• <strong>Weekly Standups & PR Reviews:</strong> 25%</div>
                    <div>• <strong>Capstone Defense & Synopsis:</strong> 20%</div>
                  </div>
                </div>

                {/* College TPO / University Academic Sign-Off Block */}
                <div className="sign-grid" style={{ border: '1.5px dashed #94a3b8', borderRadius: '10px', padding: '18px 22px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', background: '#ffffff', pageBreakInside: 'avoid' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                      University / College Endorsement
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#334155', marginTop: '6px' }}>
                      Candidate Roll No: ________________________
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#334155', marginTop: '4px' }}>
                      College / Institute: ________________________
                    </div>
                    <div style={{ marginTop: '28px', borderTop: '1px solid #cbd5e1', paddingTop: '4px', fontSize: '0.78rem', color: '#64748b' }}>
                      Head of Department (HOD) / TPO Signature & Seal
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase' }}>
                      Authorized Industry Partner
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
                      Hyper InfoSoft Technologies Pvt. Ltd.
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
                      Director of Engineering & Corporate Training
                    </div>
                    <div style={{ marginTop: '28px', borderTop: '1px solid #cbd5e1', paddingTop: '4px', fontSize: '0.78rem', color: '#0284c7', fontWeight: 700 }}>
                      ✓ Digitally Certified & ISO 9001:2015 Approved
                    </div>
                  </div>
                </div>

                {/* Document Footer */}
                <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', fontSize: '0.74rem', color: '#94a3b8' }}>
                  Hyper InfoSoft Technologies • Corporate Office: Tech Zone, Sector 62 • Email: internship@hyperinfosoft.com • Website: www.hyperinfosoft.com
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Official Stamped Provisional Offer Letter Modal ── */}
        {showOfferModal && offerLetterCandidate && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(7px)',
            zIndex: 10001,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '16px',
            overflowY: 'auto'
          }}>
            {/* Modal Control Header */}
            <div style={{
              maxWidth: '880px',
              width: '100%',
              background: '#0f172a',
              color: '#ffffff',
              borderRadius: '14px 14px 0 0',
              padding: '12px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FileCheck size={20} color="#38bdf8" />
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>
                    Official Provisional Offer Letter & College NOC Acceptance
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                    ISO 9001:2015 & MSME Registered • Authorized Letterhead with Digital Verification
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handlePrintOfferLetter}
                  style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 18px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    boxShadow: '0 2px 8px rgba(2, 132, 199, 0.4)'
                  }}
                >
                  <Download size={15} />
                  <span>Download / Print as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    borderRadius: '8px',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Printable Letterhead Paper */}
            <div
              id="hisoft-offer-printable"
              style={{
                maxWidth: '880px',
                width: '100%',
                background: '#ffffff',
                color: '#0f172a',
                padding: '40px 48px',
                boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
                boxSizing: 'border-box',
                fontFamily: 'Inter, system-ui, sans-serif'
              }}
            >
              {/* Letterhead Top Banner */}
              <div style={{ borderBottom: '2.5px solid #0284c7', paddingBottom: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>HYPER INFOSOFT TECHNOLOGIES</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 700, marginTop: '2px' }}>
                    Enterprise Software Development • Cloud Systems • Industrial Tech Academy
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '2px' }}>
                    Reg. Office: Corporate Campus, Indore, Madhya Pradesh - 452001, India | CIN: U72200MP2012PTC028456
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-block', background: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px', marginBottom: '4px' }}>
                    ISO 9001:2015 CERTIFIED
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    Email: support@hyperinfosoft.com<br />
                    Web: https://hyperinfosoft.com
                  </div>
                </div>
              </div>

              {/* Ref Number & Date */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#475569', marginBottom: '20px', background: '#f8fafc', padding: '10px 14px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                <div>
                  <strong>Ref No:</strong> HIS/HR/2026/INT-{offerLetterCandidate.enrollmentId ? offerLetterCandidate.enrollmentId.replace(/[^0-9]/g, '').slice(-4) : '8942'}
                </div>
                <div>
                  <strong>Date:</strong> {offerLetterCandidate.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>

              {/* Subject */}
              <div style={{ textAlign: 'center', margin: '22px 0 18px', textDecoration: 'underline', fontSize: '1.05rem', fontWeight: 900, color: '#0f172a' }}>
                SUB: PROVISIONAL SELECTION & INTERNSHIP CONFIRMATION LETTER (NOC)
              </div>

              {/* Salutation */}
              <div style={{ fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '14px' }}>
                To,<br />
                <strong>{offerLetterCandidate.fullName}</strong><br />
                {offerLetterCandidate.college}<br />
                {offerLetterCandidate.degree}
              </div>

              {/* Letter Body */}
              <div style={{ fontSize: '0.92rem', lineHeight: 1.7, color: '#1e293b', textAlign: 'justify', marginBottom: '18px' }}>
                <p style={{ margin: '0 0 12px' }}>
                  Dear <strong>{offerLetterCandidate.fullName}</strong>,
                </p>
                <p style={{ margin: '0 0 12px' }}>
                  With reference to your application and initial academic screening, we are pleased to inform you that you have been provisionally selected for the <strong>Industrial Software Engineering Internship Program</strong> at Hyper InfoSoft for the 2026 cohort.
                </p>
                <p style={{ margin: '0 0 14px' }}>
                  This training has been approved as an official industry internship compliant with university curriculum, AICTE semester requirements, and institutional academic credits.
                </p>

                {/* Offer Details Table */}
                <table style={{ width: '100%', borderCollapse: 'collapse', margin: '14px 0', fontSize: '0.88rem' }}>
                  <tbody>
                    <tr>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', background: '#f8fafc', fontWeight: 700, width: '35%' }}>Selected Track Domain</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', color: '#0284c7', fontWeight: 800 }}>{offerLetterCandidate.track}</td>
                    </tr>
                    <tr>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', background: '#f8fafc', fontWeight: 700 }}>Internship Duration</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px' }}>{offerLetterCandidate.duration}</td>
                    </tr>
                    <tr>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', background: '#f8fafc', fontWeight: 700 }}>Application / Enrollment ID</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', fontWeight: 700 }}>{offerLetterCandidate.enrollmentId}</td>
                    </tr>
                    <tr>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', background: '#f8fafc', fontWeight: 700 }}>Assigned Mentor Level</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px' }}>Senior Software Architect (1-on-1 Code Reviews)</td>
                    </tr>
                    <tr>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px', background: '#f8fafc', fontWeight: 700 }}>Credential on Completion</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '8px 12px' }}>ISO 9001:2015 Verified Certificate + Academic Synopsis + LOR</td>
                    </tr>
                  </tbody>
                </table>

                <p style={{ margin: '12px 0' }}>
                  During your tenure, you will work on live commercial ERP modules and software deliverables. Regular weekly sprint progress will be logged to support your college project viva and final semester evaluation.
                </p>
                <p style={{ margin: '12px 0 0' }}>
                  We congratulate you on your selection and look forward to mentoring you into a high-caliber production software engineer.
                </p>
              </div>

              {/* Signatures & Seal Section */}
              <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a' }}>For Hyper InfoSoft Technologies Pvt. Ltd.</div>
                  <div style={{ margin: '16px 0 6px', fontFamily: "'Caveat', cursive, sans-serif", fontSize: '1.6rem', color: '#0369a1', fontWeight: 700 }}>
                    Alok S. Verma
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Head of Engineering & Academic Talent</div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Technical Directorate • HiSoft Tech Academy</div>
                </div>

                {/* Digital Stamp Seal */}
                <div style={{
                  border: '2.5px dashed #0284c7',
                  borderRadius: '50%',
                  width: '110px',
                  height: '110px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  color: '#0284c7',
                  padding: '6px',
                  boxSizing: 'border-box',
                  transform: 'rotate(-5deg)',
                  background: '#f0f9ff'
                }}>
                  <div style={{ fontSize: '0.58rem', fontWeight: 900, textTransform: 'uppercase' }}>HYPER INFOSOFT</div>
                  <div style={{ fontSize: '0.55rem', fontWeight: 800, color: '#16a34a' }}>★ VERIFIED ★</div>
                  <div style={{ fontSize: '0.5rem', fontWeight: 700, color: '#475569' }}>ISO 9001:2015</div>
                  <div style={{ fontSize: '0.55rem', fontWeight: 800 }}>TECH ACADEMY</div>
                </div>

                {/* Student Signature Line */}
                <div style={{ textAlign: 'right' }}>
                  <div style={{ height: '35px' }} />
                  <div style={{ borderTop: '1px solid #94a3b8', width: '160px', marginBottom: '4px' }} />
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>Candidate Signature</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Date of Acceptance</div>
                </div>
              </div>

              {/* Bottom Notice */}
              <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.72rem', color: '#94a3b8', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
                This is an official computer-generated document issued by Hyper InfoSoft Technologies. Authenticity can be verified at https://hyperinfosoft.com/internship#verify
              </div>
            </div>
          </div>
        )}

        {/* ── Official Golden Stamped Certificate Modal ── */}
        {showCertModal && certModalData && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '860px',
              width: '100%',
              maxHeight: '94vh',
              overflowY: 'auto',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.4)',
              position: 'relative'
            }}>
              {/* Modal Top Control Bar */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 24px',
                borderBottom: '1px solid #e2e8f0',
                background: '#f8fafc'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={20} color="#d97706" />
                  <span style={{ fontSize: '0.94rem', fontWeight: 800, color: '#0f172a' }}>
                    Authentic Verified Credential Preview
                  </span>
                  <span style={{ background: '#dcfce7', color: '#166534', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '12px' }}>
                    ✓ 100% Tamper-Proof
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={handlePrintCertificate}
                    style={{
                      background: '#0284c7',
                      color: '#ffffff',
                      border: 'none',
                      padding: '7px 16px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Download size={14} />
                    <span>Print / PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCertModal(false)}
                    style={{
                      background: '#e2e8f0',
                      color: '#334155',
                      border: 'none',
                      padding: '7px 14px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    ✕ Close
                  </button>
                </div>
              </div>

              {/* The Certificate Canvas */}
              <div id="hisoft-certificate-printable" style={{
                padding: '36px',
                background: '#fffdf7',
                margin: '16px',
                border: '8px double #d97706',
                borderRadius: '8px',
                position: 'relative',
                boxShadow: 'inset 0 0 40px rgba(217, 119, 6, 0.05)'
              }}>
                {/* Certificate Watermark / Header */}
                <div style={{ textAlign: 'center', marginBottom: '22px' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#b45309', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Hyper InfoSoft Technologies • Centre for Software Excellence
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, marginTop: '2px' }}>
                    ISO 9001:2015 Certified Organization • Registered Under MSME, Government of India
                  </div>
                  <div style={{ height: '2px', width: '120px', background: 'linear-gradient(90deg, transparent, #d97706, transparent)', margin: '14px auto 0' }} />
                </div>

                {/* Certificate Title */}
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    This is proudly presented to
                  </div>
                  <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#0f172a', fontFamily: 'Georgia, serif', margin: '8px 0 4px', fontStyle: 'italic' }}>
                    {certModalData.studentName}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#475569', fontWeight: 600 }}>
                    from <strong style={{ color: '#0f172a' }}>{certModalData.college}</strong>
                  </div>
                </div>

                {/* Body Text */}
                <p style={{
                  textAlign: 'center',
                  maxWidth: '680px',
                  margin: '0 auto 28px',
                  fontSize: '0.94rem',
                  color: '#334155',
                  lineHeight: 1.7
                }}>
                  for successfully completing and defending industrial software engineering deliverables in the domain of <strong style={{ color: '#0284c7' }}>{certModalData.track}</strong> for a duration of <strong>{certModalData.duration}</strong>. During this internship, the candidate demonstrated exceptional problem-solving skills, production software design, and adherence to clean commercial coding standards.
                </p>

                {/* Bottom Row: QR & ID on Left, Seal in Center, Signature on Right */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  borderTop: '1px solid #fde68a',
                  paddingTop: '20px',
                  marginTop: '16px',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}>
                  {/* Left: QR & ID */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      border: '1.5px solid #d97706',
                      borderRadius: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#ffffff'
                    }}>
                      <QrCode size={40} color="#0f172a" />
                      <span style={{ fontSize: '0.52rem', fontWeight: 800, color: '#0284c7' }}>VERIFY QR</span>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 700 }}>CREDENTIAL ID:</div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 900, color: '#0f172a', fontFamily: 'monospace' }}>
                        {certModalData.id}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: '#16a34a', fontWeight: 700, marginTop: '2px' }}>
                        Status: Verified Authentic
                      </div>
                    </div>
                  </div>

                  {/* Center: Gold Foil Stamp */}
                  <div style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '50%',
                    border: '2px dashed #d97706',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    color: '#b45309',
                    padding: '4px',
                    transform: 'rotate(-5deg)',
                    background: '#fffbeb'
                  }}>
                    <div style={{ fontSize: '0.54rem', fontWeight: 900 }}>HYPER INFOSOFT</div>
                    <div style={{ fontSize: '0.5rem', fontWeight: 800, color: '#16a34a' }}>★ VERIFIED ★</div>
                    <div style={{ fontSize: '0.48rem', fontWeight: 700, color: '#78350f' }}>ISO 9001:2015</div>
                    <div style={{ fontSize: '0.5rem', fontWeight: 800 }}>ACADEMY SEAL</div>
                  </div>

                  {/* Right: Director Signatures */}
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'cursive', fontSize: '1.2rem', color: '#0284c7', marginBottom: '4px' }}>
                      Prakash Verma
                    </div>
                    <div style={{ borderTop: '1px solid #94a3b8', width: '160px', marginBottom: '3px' }} />
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a' }}>Director of Engineering</div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Date of Issue: {certModalData.issueDate}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Official UPI QR Code Payment Modal ── */}
        {showUpiModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '24px',
              maxWidth: '520px',
              width: '100%',
              padding: '30px',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.4)',
              position: 'relative'
            }}>
              <button
                type="button"
                onClick={() => setShowUpiModal(false)}
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  background: '#f1f5f9',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#64748b'
                }}
              >
                ✕
              </button>

              <div style={{ textAlign: 'center', marginBottom: '18px' }}>
                <span style={{
                  background: '#f3e8ff',
                  color: '#7e22ce',
                  padding: '4px 14px',
                  borderRadius: '20px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em'
                }}>
                  Official Payment Portal
                </span>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a', margin: '8px 0 4px' }}>
                  Scan &amp; Pay Fast-Track Course Fee
                </h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
                  Pro Certification &amp; Mentor Access Program
                </p>
              </div>

              {/* Amount Box */}
              <div style={{
                background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
                border: '1.5px solid #d8b4fe',
                borderRadius: '14px',
                padding: '14px',
                textAlign: 'center',
                marginBottom: '18px'
              }}>
                <div style={{ fontSize: '0.76rem', color: '#7e22ce', fontWeight: 700, textTransform: 'uppercase' }}>
                  Total Enrollment Fee
                </div>
                <div style={{ fontSize: '1.9rem', fontWeight: 900, color: '#581c87', marginTop: '2px' }}>
                  ₹2,999 <span style={{ fontSize: '0.82rem', color: '#9333ea', fontWeight: 600 }}>One-time</span>
                </div>
                <div style={{ fontSize: '0.74rem', color: '#6b21a8', marginTop: '3px' }}>
                  Includes 15+ Video Masterclasses, ERP GitHub Codebases &amp; ISO 9001:2015 Certificate
                </div>
              </div>

              {/* QR Code Container */}
              <div style={{ textAlign: 'center', marginBottom: '18px' }}>
                <div style={{
                  display: 'inline-block',
                  padding: '12px',
                  background: '#ffffff',
                  border: '2px solid #e2e8f0',
                  borderRadius: '16px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.06)'
                }}>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=upi://pay?pa=hyperinfosoft@upi%26pn=Hyper%20InfoSoft%20Technologies%26am=2999%26cu=INR`}
                    alt="UPI Payment QR Code"
                    style={{ width: '170px', height: '170px', display: 'block' }}
                  />
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
                  UPI ID: <span style={{ color: '#0284c7' }}>hyperinfosoft@upi</span>
                </div>
                <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '2px' }}>
                  Scan with GPay, PhonePe, Paytm, or any BHIM UPI app
                </div>
              </div>

              {/* UTR Submission Form */}
              {utrSuccess ? (
                <div style={{
                  background: '#f0fdf4',
                  border: '1.5px solid #86efac',
                  borderRadius: '12px',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#16a34a', fontWeight: 800, fontSize: '0.94rem', marginBottom: '4px' }}>
                    ✓ UTR Submitted Successfully!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: '#15803d' }}>
                    Your transaction ref <strong>{utrNumber}</strong> has been saved. Our team will verify and activate your Pro track access.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowUpiModal(false)}
                    style={{
                      marginTop: '12px',
                      background: '#16a34a',
                      color: '#fff',
                      border: 'none',
                      padding: '7px 18px',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleUtrSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155' }}>
                    Enter 12-Digit UPI / Bank Reference (UTR) No. <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 428901849102"
                      value={utrNumber}
                      onChange={e => setUtrNumber(e.target.value)}
                      style={{
                        flex: 1,
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.88rem',
                        outline: 'none',
                        letterSpacing: '0.04em'
                      }}
                    />
                    <button
                      type="submit"
                      disabled={isSubmittingUtr}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#9333ea',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {isSubmittingUtr ? 'Saving...' : 'Submit UTR'}
                    </button>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    Your payment will be linked with Enrollment ID: <strong>{enrollmentSuccess?.enrollmentId}</strong>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </main>
    </PageTransition>
  );
}
