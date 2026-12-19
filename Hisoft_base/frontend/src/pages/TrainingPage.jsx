import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Lock,
  Unlock,
  FileText,
  Play,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  Download,
  ExternalLink,
  Search,
  Sparkles,
  ShieldCheck,
  Calendar,
  Clock,
  Building,
  CreditCard,
  QrCode,
  Check,
  HelpCircle,
  PhoneCall,
  X,
  ChevronDown,
  Briefcase,
  FileCheck,
  TrendingUp,
  Zap,
  CheckCircle,
  Award,
  Smartphone,
  Server,
  Star,
  Users,
  RefreshCw,
  Copy,
  Printer,
  CheckCheck
} from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import { getGuideForMaterial, triggerStudyGuideDownload } from '../data/trainingStudyGuides.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

// Comparison Matrix Data
const COMPARISON_ROWS = [
  { feature: 'Core Chapter PDF Guides & Handbooks', free: 'Sample 1-2 Chapters', full: 'Complete 12+ Chapters Library' },
  { feature: 'Architecture & System Blueprint Videos', free: 'Introductory 35 min Masterclass', full: 'Full 40+ Hours HD Video Modules' },
  { feature: 'Live Production ERP / AI Codebase Repo', free: 'Read-only Architecture Schema', full: 'Full GitHub Access with Clean Branching' },
  { feature: 'Weekly 1-on-1 Mentor Code Reviews', free: 'Community Forum', full: 'Dedicated Senior Software Architect' },
  { feature: 'Live Capstone Project Defense', free: 'Self-Practice Lab', full: 'Real Production Server Cloud Deployment' },
  { feature: 'ISO 9001:2015 Verifiable Certificate with QR', free: 'Not Included', full: 'Official Verifiable Credential' },
  { feature: 'Letter of Recommendation (LOR)', free: 'Not Included', full: 'Technical Director Endorsement' },
  { feature: 'HiSoft Placement & Interview Referrals', free: 'Job Board Access', full: 'Direct Interview Calls (PPO Pathway)' }
];

// FAQs Data
const FAQS_DATA = [
  {
    q: 'Can I access the free study materials without paying or signing up?',
    a: 'Yes, absolutely. The sample PDF handbooks, architectural blueprints, and starter video lectures under "Free Study Materials" are completely open and free to read or download immediately with 0 login.'
  },
  {
    q: 'Are the course fees completely transparent with no hidden charges?',
    a: '100% transparent. The fee displayed is stored directly in our database and includes complete curriculum access, mentor reviews, live ERP code repositories, Docker labs, and your verified ISO 9001 certificate.'
  },
  {
    q: 'How does payment verification and enrollment confirmation work?',
    a: 'When you submit your enrollment, a unique Student Enrollment ID (HIS-TRN-XXXX) is created in the database. After scanning our corporate UPI QR code, you submit your 12-digit transaction UTR reference. Our team verifies it instantly and dispatches your credentials to your WhatsApp and email.'
  },
  {
    q: 'What if I miss a live interactive class?',
    a: 'All live mentor sessions and code walkthroughs are recorded in high-definition and uploaded to your student portal within 2 hours, along with the source code diffs.'
  },
  {
    q: 'Is the certificate verifiable by future employers and universities?',
    a: 'Yes. Every certificate features a permanent 24/7 verifiable QR code and serial number aligned with ISO 9001:2015 and MSME government standards that employers can verify in 1 click.'
  }
];

export default function TrainingPage() {
  // State
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroCodeTab, setHeroCodeTab] = useState('erp'); // 'erp' | 'react' | 'sql'

  // Free Study Materials State (Direct on Page)
  const [freeMaterials, setFreeMaterials] = useState([]);
  const [freeFilter, setFreeFilter] = useState('all'); // 'all' | 'pdf' | 'video'
  
  // Interactive Certificate Preview Name
  const [certStudentName, setCertStudentName] = useState('Rahul Sharma');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Selected course for detail modal
  const [activeCourse, setActiveCourse] = useState(null);
  const [detailTab, setDetailTab] = useState('free'); // 'free' | 'locked' | 'syllabus'
  
  // Free material preview modal
  const [previewMaterial, setPreviewMaterial] = useState(null);
  const [readerTab, setReaderTab] = useState('theory'); // 'theory' | 'code' | 'qa'
  const [copiedCodeIdx, setCopiedCodeIdx] = useState(null);
  const [freeTrackFilter, setFreeTrackFilter] = useState('All');
  
  // Enrollment modal state
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState(null);
  const [enrollStep, setEnrollStep] = useState(1); // 1 = details, 2 = payment, 3 = success
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [enrollmentResult, setEnrollmentResult] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    degree: '',
    year: '3rd Year',
    mode: 'Online Interactive',
    batch_timing: 'Weekend Batch (Sat & Sun)'
  });
  
  // Payment state
  const [transactionRef, setTransactionRef] = useState('');
  const [paymentSubmitting, setPaymentSubmitting] = useState(false);

  // Fee calculator state
  const [calcCourseId, setCalcCourseId] = useState(1);
  const [calcDuration, setCalcDuration] = useState('8 Weeks');
  const [calcMode, setCalcMode] = useState('Online Interactive');

  // Fetch courses from DB
  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/training/courses`);
      const data = await res.json();
      if (data.success && data.courses) {
        setCourses(data.courses);
        if (data.courses.length > 0 && !calcCourseId) {
          setCalcCourseId(data.courses[0].id);
        }
      } else {
        toast.error('Unable to fetch dynamic courses');
      }
    } catch (err) {
      console.error('Failed to fetch courses:', err);
      toast.error('Error connecting to course database');
    } finally {
      setLoading(false);
    }
  };

  // Fetch all free study materials from DB
  const fetchFreeMaterials = async () => {
    try {
      const res = await fetch(`${API_BASE}/training/free-materials`);
      const data = await res.json();
      if (data.success && data.materials) {
        setFreeMaterials(data.materials);
      }
    } catch (err) {
      console.error('Failed to fetch free materials:', err);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchFreeMaterials();
  }, []);

  // Fetch complete course details with materials
  const openCourseDetail = async (courseId, initialTab = 'free') => {
    setDetailTab(initialTab);
    try {
      const res = await fetch(`${API_BASE}/training/courses/${courseId}`);
      const data = await res.json();
      if (data.success && data.course) {
        setActiveCourse(data.course);
      }
    } catch (err) {
      console.error('Error fetching course detail:', err);
      toast.error('Could not load course curriculum');
    }
  };

  // Filter categories
  const categories = ['All', 'Web & Enterprise', 'AI & Data Science', 'Cloud & Infrastructure', 'Mobile Dev', 'Design & Frontend'];

  const filteredCourses = courses.filter((course) => {
    const matchesCat = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (course.skills && JSON.stringify(course.skills).toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  // Unique tracks for free materials filter
  const freeTracks = ['All', ...new Set(freeMaterials.map((m) => m.course_title).filter(Boolean))];

  // Filtered Free Materials with Track and Type matching
  const filteredFreeMaterials = freeMaterials.filter((mat) => {
    const matchesType = freeFilter === 'all' || mat.type === freeFilter;
    const matchesTrack = freeTrackFilter === 'All' || mat.course_title === freeTrackFilter;
    return matchesType && matchesTrack;
  });

  // Handle Enrollment Submission
  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !enrollCourse) {
      toast.error('Please fill in all mandatory fields');
      return;
    }
    setEnrollLoading(true);
    try {
      const res = await fetch(`${API_BASE}/training/enroll`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          training_course_id: enrollCourse.id,
          ...formData,
          fee_amount: enrollCourse.fee
        })
      });
      const data = await res.json();
      if (data.success) {
        setEnrollmentResult(data.enrollment);
        setEnrollStep(2);
        toast.success(`Enrollment ID Generated: ${data.enrollment.enrollment_id}`);
      } else {
        toast.error(data.message || 'Enrollment registration failed');
      }
    } catch (err) {
      console.error('Enroll error:', err);
      toast.error('Server error during enrollment');
    } finally {
      setEnrollLoading(false);
    }
  };

  // Handle Payment Submit
  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!transactionRef || transactionRef.trim().length < 6) {
      toast.error('Please enter a valid 12-digit UPI / UTR Transaction ID');
      return;
    }
    setPaymentSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/training/payment-submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          enrollment_id: enrollmentResult.enrollment_id,
          transaction_reference: transactionRef
        })
      });
      const data = await res.json();
      if (data.success) {
        setEnrollStep(3);
        toast.success('Payment submitted for instant verification!');
      } else {
        toast.error(data.message || 'Payment submission failed');
      }
    } catch (err) {
      console.error('Payment error:', err);
      toast.error('Server error submitting payment');
    } finally {
      setPaymentSubmitting(false);
    }
  };

  // Quick Open Enrollment Modal
  const openEnrollFor = (course) => {
    setEnrollCourse(course);
    setEnrollStep(1);
    setEnrollModalOpen(true);
  };

  // Calculator calculation
  const currentCalcCourse = courses.find((c) => c.id === parseInt(calcCourseId)) || courses[0];
  const calculatedFee = currentCalcCourse ? currentCalcCourse.fee : 2999;
  const calculatedOriginal = currentCalcCourse ? currentCalcCourse.original_fee : 6499;

  return (
    <PageTransition>
      <SEO
        title="Industrial IT & ERP Training Academy | Free Study Material & Verified Certification | HiSoft"
        description="Enroll in industrial IT, ERP, Full-Stack, AI & Cloud DevOps training with live enterprise codebases. Access free study material previews, transparent database-backed fees, and ISO 9001:2015 recognized credentials."
      />

      {/* Main Container with Light Sky Blue Theme */}
      <div style={{
        backgroundColor: '#f8fafc',
        backgroundImage: 'linear-gradient(180deg, #e0f2fe 0%, #f0f9ff 18%, #f8fafc 40%, #ffffff 70%, #f0f9ff 100%)',
        color: '#0f172a',
        minHeight: '100vh',
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif"
      }}>
        
        {/* ======================================================== */}
        {/* 1. HERO SECTION (LIGHT SKY BLUE & ENROLLING ACTIVE)      */}
        {/* ======================================================== */}
        {/* 1. HERO SECTION (STATE-OF-THE-ART 2-COLUMN INDUSTRIAL ACADEMY LAYOUT) */}
        {/* ========================================================================= */}
        <section style={{
          position: 'relative',
          padding: '42px 24px 48px',
          background: 'radial-gradient(ellipse 90% 60% at 50% -10%, rgba(56, 189, 248, 0.22), rgba(240, 249, 255, 0))',
          borderBottom: '1.5px solid #bae6fd',
          overflow: 'hidden'
        }}>
          {/* Subtle Decorative Background Orbs */}
          <div style={{
            position: 'absolute',
            top: '-80px',
            right: '15%',
            width: '550px',
            height: '240px',
            background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(224, 242, 254, 0) 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none'
          }} />

          <div style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            
            {/* Top Subsidized Notice Ribbon */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '22px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 16px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1.5px solid #7dd3fc',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.12)',
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: '#fef3c7',
                  color: '#b45309',
                  padding: '2px 8px',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 800
                }}>
                  🔥 60% SUBSIDIZED COHORT
                </span>
                <span style={{ color: '#0369a1', fontSize: '0.8rem', fontWeight: 700 }}>
                  Next Industrial ERP Batch Starts Monday
                </span>
                <span style={{ color: '#94a3b8' }}>•</span>
                <span style={{ color: '#16a34a', fontSize: '0.78rem', fontWeight: 800 }}>
                  Only 5 Seats Left
                </span>
              </div>
            </div>

            {/* 2-Column Responsive Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
              gap: '40px',
              alignItems: 'center',
              marginBottom: '40px'
            }}>
              
              {/* Left Column: Headlines, Social Proof & CTAs */}
              <div style={{ textAlign: 'left' }}>
                {/* Social Proof Star Pill */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>
                    4.9 / 5.0 Rating
                  </span>
                  <span style={{ color: '#cbd5e1' }}>|</span>
                  <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
                    1,250+ Engineers Trained in Central India
                  </span>
                </div>

                {/* Primary Hero Headline */}
                <h1 style={{
                  fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
                  fontWeight: 900,
                  lineHeight: 1.18,
                  letterSpacing: '-0.03em',
                  marginBottom: '16px',
                  color: '#0b192c'
                }}>
                  Master Practical Engineering on <br />
                  <span style={{
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 60%, #0c4a6e 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    Live Enterprise ERP & AI Codebases
                  </span>
                </h1>

                {/* Hero Description */}
                <p style={{
                  fontSize: '0.98rem',
                  color: '#475569',
                  lineHeight: 1.65,
                  marginBottom: '26px',
                  maxWidth: '580px'
                }}>
                  Tired of theoretical toy projects? Build real manufacturing engines, GST billing modules, and Dockerized cloud microservices with direct senior architect mentorship.
                </p>

                {/* Primary Call to Action Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '26px' }}>
                  <a
                    href="#free-materials"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#10b981',
                      color: '#ffffff',
                      padding: '12px 24px',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(16, 185, 129, 0.35)',
                      transition: 'all 0.2s',
                      border: '1px solid #059669'
                    }}
                  >
                    <Unlock size={17} />
                    <span>Browse Free Study Materials ({freeMaterials.length || 22})</span>
                  </a>

                  <a
                    href="#courses"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      padding: '12px 24px',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(2, 132, 199, 0.35)',
                      transition: 'all 0.2s',
                      border: '1px solid #0284c7'
                    }}
                  >
                    <BookOpen size={17} />
                    <span>Explore Courses & Fees</span>
                    <ArrowRight size={15} />
                  </a>

                  <a
                    href="#certificate-preview"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#ffffff',
                      color: '#0369a1',
                      padding: '12px 20px',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      border: '1.5px solid #bae6fd',
                      boxShadow: '0 2px 10px rgba(2, 132, 199, 0.08)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <Award size={17} color="#0284c7" />
                    <span>ISO Certificate</span>
                  </a>
                </div>

                {/* Quick Track Filter Pills */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Popular Tracks:
                  </span>
                  {[
                    { label: '⚡ Full Stack ERP', category: 'All' },
                    { label: '🏭 Manufacturing IT', category: 'All' },
                    { label: '🤖 AI & Automation', category: 'All' },
                    { label: '☁️ Cloud DevOps', category: 'All' },
                  ].map((chip, ci) => (
                    <a
                      key={ci}
                      href="#courses"
                      onClick={() => setSelectedCategory(chip.category)}
                      style={{
                        padding: '4px 11px',
                        borderRadius: '8px',
                        background: '#eff6ff',
                        color: '#0284c7',
                        border: '1px solid #bfdbfe',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {chip.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive Code & Career Simulator (Light Sky Blue Glassmorphism) */}
              <div style={{ position: 'relative' }}>
                
                {/* Main Code Terminal Container */}
                <div style={{
                  background: '#ffffff',
                  border: '1.5px solid #bae6fd',
                  borderRadius: '20px',
                  boxShadow: '0 20px 45px -10px rgba(2, 132, 199, 0.18), 0 0 0 1px rgba(2, 132, 199, 0.06)',
                  overflow: 'hidden',
                  textAlign: 'left'
                }}>
                  
                  {/* Terminal Header Bar */}
                  <div style={{
                    background: 'linear-gradient(90deg, #f0f9ff 0%, #e0f2fe 100%)',
                    borderBottom: '1px solid #bae6fd',
                    padding: '12px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}>
                    {/* Mac Dots */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#f87171', display: 'inline-block' }} />
                      <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#fbbf24', display: 'inline-block' }} />
                      <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />
                      <span style={{ marginLeft: '8px', fontSize: '0.76rem', fontFamily: 'monospace', fontWeight: 800, color: '#0369a1' }}>
                        hisoft-enterprise-core • Live Branch
                      </span>
                    </div>

                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      background: '#ffffff',
                      border: '1px solid #7dd3fc',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: '#0284c7'
                    }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
                      <span>STUDENT PRODUCTION REPO</span>
                    </div>
                  </div>

                  {/* Interactive Code Switcher Tabs */}
                  <div style={{ display: 'flex', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '0 8px' }}>
                    {[
                      { id: 'erp', label: '1. ERP Controller (PHP)', lang: 'Laravel 11' },
                      { id: 'react', label: '2. Live Telemetry (JSX)', lang: 'React 19' },
                      { id: 'sql', label: '3. Ledger Schema (SQL)', lang: 'MySQL 8' },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHeroCodeTab(tab.id)}
                        style={{
                          padding: '10px 14px',
                          border: 'none',
                          borderBottom: heroCodeTab === tab.id ? '2px solid #0284c7' : '2px solid transparent',
                          background: heroCodeTab === tab.id ? '#ffffff' : 'transparent',
                          color: heroCodeTab === tab.id ? '#0284c7' : '#64748b',
                          fontWeight: heroCodeTab === tab.id ? 800 : 600,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <Code2 size={13} color={heroCodeTab === tab.id ? '#0284c7' : '#94a3b8'} />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Code Snippet Box */}
                  <div style={{
                    padding: '18px 20px',
                    backgroundColor: '#0b192c',
                    color: '#f8fafc',
                    fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
                    fontSize: '0.82rem',
                    lineHeight: 1.65,
                    overflowX: 'auto',
                    minHeight: '230px'
                  }}>
                    {heroCodeTab === 'erp' && (
                      <div>
                        <div style={{ color: '#64748b' }}>// Production Dispatch Engine with GST Sync</div>
                        <div style={{ color: '#93c5fd' }}>class <span style={{ color: '#38bdf8' }}>ProductionBatchController</span> extends Controller &#123;</div>
                        <div style={{ paddingLeft: '16px', color: '#e2e8f0' }}>
                          <span style={{ color: '#a78bfa' }}>public function</span> <span style={{ color: '#34d399' }}>dispatchToGodown</span>(Request $req) &#123;<br />
                          &nbsp;&nbsp;$batch = ProductionBatch::findOrFail($req-&gt;id);<br />
                          &nbsp;&nbsp;<span style={{ color: '#64748b' }}>// Auto calculate karigar piece-rate & heat loss</span><br />
                          &nbsp;&nbsp;$yield = $batch-&gt;<span style={{ color: '#38bdf8' }}>computeYieldMargin</span>();<br />
                          &nbsp;&nbsp;$eWay = $batch-&gt;<span style={{ color: '#fbbf24' }}>generateGSTSyncHash</span>();<br />
                          &nbsp;&nbsp;<span style={{ color: '#a78bfa' }}>return</span> response()-&gt;json([<br />
                          &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#34d399' }}>'status'</span> =&gt; <span style={{ color: '#38bdf8' }}>'DISPATCHED'</span>,<br />
                          &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#34d399' }}>'efficiency'</span> =&gt; <span style={{ color: '#f59e0b' }}>'+19.4%'</span><br />
                          &nbsp;&nbsp;]);<br />
                          &#125;
                        </div>
                        <div style={{ color: '#93c5fd' }}>&#125;</div>
                      </div>
                    )}

                    {heroCodeTab === 'react' && (
                      <div>
                        <div style={{ color: '#64748b' }}>// Real-time Industrial Shopfloor Telemetry</div>
                        <div style={{ color: '#93c5fd' }}>export default function <span style={{ color: '#38bdf8' }}>PlantDashboard</span>() &#123;</div>
                        <div style={{ paddingLeft: '16px', color: '#e2e8f0' }}>
                          const &#123; liveOutput, latency &#125; = <span style={{ color: '#34d399' }}>usePlantTelemetry</span>();<br />
                          <br />
                          <span style={{ color: '#a78bfa' }}>return</span> (<br />
                          &nbsp;&nbsp;&lt;<span style={{ color: '#38bdf8' }}>ShopfloorGrid</span>&gt;<br />
                          &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: '#34d399' }}>MachineStatus</span> active=&#123;true&#125; ping=&#123;latency&#125; /&gt;<br />
                          &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: '#fbbf24' }}>ProductionSpeed</span> value=&#123;liveOutput&#125; /&gt;<br />
                          &nbsp;&nbsp;&lt;/<span style={{ color: '#38bdf8' }}>ShopfloorGrid</span>&gt;<br />
                          &nbsp;&nbsp;);
                        </div>
                        <div style={{ color: '#93c5fd' }}>&#125;</div>
                      </div>
                    )}

                    {heroCodeTab === 'sql' && (
                      <div>
                        <div style={{ color: '#64748b' }}>-- Enterprise ERP Ledger Table with Audit Log</div>
                        <div style={{ color: '#38bdf8' }}>CREATE TABLE <span style={{ color: '#34d399' }}>his_factory_ledger</span> (</div>
                        <div style={{ paddingLeft: '16px', color: '#e2e8f0' }}>
                          `batch_id` VARCHAR(64) PRIMARY KEY,<br />
                          `plant_code` VARCHAR(20) NOT NULL,<br />
                          `raw_material_tons` DECIMAL(10,3) NOT NULL,<br />
                          `heat_loss_percent` DECIMAL(4,2) DEFAULT 0.00,<br />
                          `gst_e_way_verified` BOOLEAN DEFAULT TRUE<br />
                        </div>
                        <div style={{ color: '#38bdf8' }}>) ENGINE=InnoDB ROW_FORMAT=DYNAMIC;</div>
                      </div>
                    )}
                  </div>

                  {/* Terminal Bottom Status Bar */}
                  <div style={{
                    padding: '10px 18px',
                    background: '#f8fafc',
                    borderTop: '1px solid #e2e8f0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.74rem',
                    color: '#64748b'
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCheck size={14} color="#16a34a" /> Verified Docker Container Running
                    </span>
                    <span style={{ fontWeight: 700, color: '#0284c7' }}>
                      100% Industry Standard
                    </span>
                  </div>
                </div>

                {/* Floating Student Success Badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '-22px',
                  left: '-15px',
                  background: '#ffffff',
                  border: '1.5px solid #bae6fd',
                  borderRadius: '14px',
                  padding: '10px 16px',
                  boxShadow: '0 12px 30px rgba(2, 132, 199, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  zIndex: 2
                }}>
                  <div style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: '0.9rem'
                  }}>
                    PS
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b192c' }}>
                      Priya S. • Placed SDE
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700 }}>
                      ₹7.2 LPA • Software Engineer
                    </div>
                  </div>
                </div>

                {/* Floating Certificate Badge */}
                <div style={{
                  position: 'absolute',
                  top: '-18px',
                  right: '-10px',
                  background: '#ffffff',
                  border: '1.5px solid #bae6fd',
                  borderRadius: '12px',
                  padding: '6px 14px',
                  boxShadow: '0 8px 24px rgba(2, 132, 199, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 2
                }}>
                  <Award size={18} color="#7c3aed" />
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0b192c' }}>
                    ISO 9001:2015 QR Credential
                  </span>
                </div>

              </div>

            </div>

            {/* 4 Premium Glassmorphism Feature Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              textAlign: 'left'
            }}>
              {[
                {
                  icon: <Unlock size={20} color="#0284c7" />,
                  bg: '#e0f2fe',
                  badge: '22+ FREE GUIDES',
                  badgeColor: '#0369a1',
                  badgeBg: '#e0f2fe',
                  title: 'Free Sample Material',
                  desc: 'Read open PDF handbooks & watch architecture videos before enrolling.'
                },
                {
                  icon: <ShieldCheck size={20} color="#16a34a" />,
                  bg: '#dcfce7',
                  badge: 'FROM ₹2,499 ONLY',
                  badgeColor: '#15803d',
                  badgeBg: '#dcfce7',
                  title: 'Subsidized Fees',
                  desc: 'Transparent, subsidized pricing stored and fetched directly from database.'
                },
                {
                  icon: <Code2 size={20} color="#0284c7" />,
                  bg: '#e0f2fe',
                  badge: 'GITHUB LIVE ACCESS',
                  badgeColor: '#0369a1',
                  badgeBg: '#e0f2fe',
                  title: 'Production ERP Repos',
                  desc: 'Complete source code with GST engine, karigar modules & Docker cloud.'
                },
                {
                  icon: <Award size={20} color="#7c3aed" />,
                  bg: '#f3e8ff',
                  badge: '24/7 QR VERIFIABLE',
                  badgeColor: '#7e22ce',
                  badgeBg: '#f3e8ff',
                  title: 'ISO 9001 Certified',
                  desc: 'Official certificate recognized across IT firms with Letter of Recommendation.'
                }
              ].map((card, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '18px 20px',
                    borderRadius: '16px',
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #bae6fd',
                    boxShadow: '0 4px 18px rgba(2, 132, 199, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease',
                    cursor: 'default'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.borderColor = '#38bdf8';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(2, 132, 199, 0.12)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = '#bae6fd';
                    e.currentTarget.style.boxShadow = '0 4px 18px rgba(2, 132, 199, 0.06)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: '10px',
                      background: card.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {card.icon}
                    </div>
                    <span style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: card.badgeColor,
                      background: card.badgeBg,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      letterSpacing: '0.04em'
                    }}>
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 6px', fontSize: '0.98rem', fontWeight: 800, color: '#0b192c' }}>
                      {card.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5 }}>
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ======================================================== */}
        {/* 2. DEDICATED FREE STUDY MATERIALS REPOSITORY SECTION     */}
        {/* ======================================================== */}
        <section id="free-materials" style={{
          padding: '44px 20px 40px',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #bae6fd'
        }}>
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            
            {/* Header & Filter Controls */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              marginBottom: '26px'
            }}>
              <div>
                <span style={{
                  color: '#15803d',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  backgroundColor: '#dcfce7',
                  padding: '3px 10px',
                  borderRadius: '5px',
                  border: '1px solid #bbf7d0',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  marginBottom: '6px'
                }}>
                  <Unlock size={12} color="#16a34a" />
                  <span>100% Free Open Knowledge Library</span>
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0 6px', color: '#0f172a' }}>
                  Free Study Materials & Engineering Handbooks
                </h2>
                <p style={{ color: '#475569', fontSize: '0.86rem', margin: 0, maxWidth: '640px' }}>
                  Instant access to official chapter PDFs, architecture schematics, and video masterclasses. Read online or download freely without any login or fees.
                </p>
              </div>

              {/* Free Material Filter Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <button
                    onClick={() => setFreeFilter('all')}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      backgroundColor: freeFilter === 'all' ? '#0284c7' : '#f0f9ff',
                      color: freeFilter === 'all' ? '#ffffff' : '#0369a1',
                      border: freeFilter === 'all' ? '1px solid #0284c7' : '1px solid #bae6fd'
                    }}
                  >
                    All Resources ({freeMaterials.length})
                  </button>
                  <button
                    onClick={() => setFreeFilter('pdf')}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      backgroundColor: freeFilter === 'pdf' ? '#0284c7' : '#f0f9ff',
                      color: freeFilter === 'pdf' ? '#ffffff' : '#0369a1',
                      border: freeFilter === 'pdf' ? '1px solid #0284c7' : '1px solid #bae6fd'
                    }}
                  >
                    📄 PDF Handbooks ({freeMaterials.filter(m => m.type === 'pdf').length})
                  </button>
                  <button
                    onClick={() => setFreeFilter('source_code')}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      backgroundColor: freeFilter === 'source_code' ? '#0284c7' : '#f0f9ff',
                      color: freeFilter === 'source_code' ? '#ffffff' : '#0369a1',
                      border: freeFilter === 'source_code' ? '1px solid #0284c7' : '1px solid #bae6fd'
                    }}
                  >
                    💻 Starter Kits ({freeMaterials.filter(m => m.type === 'source_code').length})
                  </button>
                  <button
                    onClick={() => setFreeFilter('video')}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      backgroundColor: freeFilter === 'video' ? '#0284c7' : '#f0f9ff',
                      color: freeFilter === 'video' ? '#ffffff' : '#0369a1',
                      border: freeFilter === 'video' ? '1px solid #0284c7' : '1px solid #bae6fd'
                    }}
                  >
                    🎥 Masterclasses ({freeMaterials.filter(m => m.type === 'video').length})
                  </button>
                </div>

                {/* Track Selector Pills */}
                {freeTracks.length > 2 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Filter Track:</span>
                    {freeTracks.map((tr) => (
                      <button
                        key={tr}
                        onClick={() => setFreeTrackFilter(tr)}
                        style={{
                          padding: '3px 8px',
                          borderRadius: '9999px',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          backgroundColor: freeTrackFilter === tr ? '#0284c7' : '#ffffff',
                          color: freeTrackFilter === tr ? '#ffffff' : '#475569',
                          border: freeTrackFilter === tr ? '1px solid #0284c7' : '1px solid #cbd5e1'
                        }}
                      >
                        {tr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Grid of Free Materials */}
            {filteredFreeMaterials.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                <p style={{ margin: '0 0 8px', fontSize: '0.88rem' }}>No free study materials match this filter.</p>
                <button
                  onClick={() => { setFreeFilter('all'); setFreeTrackFilter('All'); }}
                  style={{ color: '#0284c7', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.8rem', fontWeight: 600 }}
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                gap: '16px'
              }}>
                {filteredFreeMaterials.map((mat) => (
                  <motion.div
                    key={mat.id}
                    whileHover={{ translateY: -3 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}
                  >
                    <div>
                      {/* Top Type & Course Tag */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{
                          padding: '2px 7px',
                          borderRadius: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          backgroundColor: mat.type === 'pdf' ? '#fee2e2' : mat.type === 'source_code' ? '#dcfce7' : '#e0f2fe',
                          color: mat.type === 'pdf' ? '#dc2626' : mat.type === 'source_code' ? '#15803d' : '#0284c7',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          {mat.type === 'pdf' ? <FileText size={12} /> : mat.type === 'source_code' ? <Code2 size={12} /> : <Play size={12} />}
                          <span>{mat.type === 'pdf' ? 'PDF Handbook' : mat.type === 'source_code' ? 'Starter Kit' : 'Video Class'}</span>
                        </span>

                        <span style={{
                          fontSize: '0.68rem',
                          color: '#15803d',
                          fontWeight: 800,
                          backgroundColor: '#dcfce7',
                          padding: '1px 6px',
                          borderRadius: '3px'
                        }}>
                          FREE ACCESS
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.94rem', fontWeight: 750, color: '#0f172a', margin: '0 0 3px', lineHeight: 1.35 }}>
                        {mat.title}
                      </h4>

                      <span style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                        Track: {mat.course_title}
                      </span>

                      <p style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.45, margin: '0 0 12px' }}>
                        {mat.description}
                      </p>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>Specs: <strong>{mat.file_size}</strong></span>
                        <span>•</span>
                        <span>Duration: <strong>{mat.duration}</strong></span>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        <button
                          onClick={() => {
                            setReaderTab('theory');
                            setPreviewMaterial(mat);
                          }}
                          style={{
                            padding: '7px 10px',
                            borderRadius: '6px',
                            backgroundColor: '#0284c7',
                            color: '#ffffff',
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px'
                          }}
                        >
                          <ExternalLink size={12} />
                          <span>
                            {mat.type === 'pdf' ? 'Read Online' : mat.type === 'source_code' ? 'Explore Code' : 'Watch Free'}
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            triggerStudyGuideDownload(mat);
                            toast.success(`Downloaded: ${mat.title}`);
                          }}
                          style={{
                            padding: '7px 10px',
                            borderRadius: '6px',
                            backgroundColor: '#ffffff',
                            color: '#0284c7',
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            border: '1px solid #7dd3fc',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px'
                          }}
                        >
                          <Download size={12} />
                          <span>{mat.type === 'source_code' ? 'Starter Kit' : 'Download'}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

          </div>
        </section>


        {/* ======================================================== */}
        {/* 3. DYNAMIC COURSES CATALOG SECTION                       */}
        {/* ======================================================== */}
        <section id="courses" style={{ padding: '48px 20px 36px', maxWidth: '1240px', margin: '0 auto' }}>
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{
              color: '#0284c7',
              fontSize: '0.74rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              backgroundColor: '#e0f2fe',
              padding: '3px 10px',
              borderRadius: '5px'
            }}>
              Live Database Catalog
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '6px 0 8px', color: '#0f172a', letterSpacing: '-0.015em' }}>
              Select Your Specialized Engineering Track
            </h2>
            <p style={{ color: '#475569', maxWidth: '600px', margin: '0 auto', fontSize: '0.86rem', lineHeight: 1.5 }}>
              Each course includes free sample study materials, complete weekly industrial syllabus, and verified training credentials.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '24px',
            padding: '10px 16px',
            borderRadius: '12px',
            backgroundColor: '#ffffff',
            border: '1px solid #bae6fd',
            boxShadow: '0 2px 10px rgba(2, 132, 199, 0.04)'
          }}>
            {/* Category Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    backgroundColor: selectedCategory === cat ? '#0284c7' : '#f0f9ff',
                    color: selectedCategory === cat ? '#ffffff' : '#0369a1',
                    border: selectedCategory === cat ? '1px solid #0284c7' : '1px solid #bae6fd'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', minWidth: '230px' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#0284c7' }} />
              <input
                type="text"
                placeholder="Search tech stack, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '7px 10px 7px 30px',
                  borderRadius: '6px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #bae6fd',
                  color: '#0f172a',
                  fontSize: '0.8rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          {/* Courses Loading State */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px 0', color: '#475569' }}>
              <RefreshCw size={26} className="animate-spin" style={{ margin: '0 auto 10px', color: '#0284c7' }} />
              <p style={{ fontWeight: 500, fontSize: '0.84rem' }}>Connecting to database & loading live courses...</p>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 0', color: '#475569' }}>
              <p style={{ fontSize: '0.96rem', marginBottom: '8px', color: '#0f172a', fontWeight: 600 }}>No courses match your filter.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                style={{ color: '#0284c7', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 600, fontSize: '0.82rem' }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
              gap: '18px'
            }}>
              {filteredCourses.map((course) => {
                const skillsArray = Array.isArray(course.skills)
                  ? course.skills
                  : typeof course.skills === 'string'
                  ? course.skills.split(' ')
                  : [];

                return (
                  <motion.div
                    key={course.id}
                    whileHover={{ translateY: -3 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      borderRadius: '12px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #bae6fd',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: '0 4px 16px -4px rgba(2, 132, 199, 0.08)'
                    }}
                  >
                    {/* Card Top Ribbon */}
                    <div style={{
                      padding: '12px 18px 10px',
                      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                      borderBottom: '1px solid #bae6fd',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{
                          padding: '2px 7px',
                          borderRadius: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          backgroundColor: '#ffffff',
                          color: '#0284c7',
                          border: '1px solid #7dd3fc'
                        }}>
                          {course.category}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '3px', fontWeight: 500 }}>
                          <Clock size={11} color="#0284c7" /> {course.duration}
                        </span>
                      </div>

                      {course.badge && (
                        <span style={{
                          padding: '2px 7px',
                          borderRadius: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          backgroundColor: '#fef3c7',
                          color: '#b45309',
                          border: '1px solid #fde68a'
                        }}>
                          ★ {course.badge}
                        </span>
                      )}
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h3 style={{ fontSize: '1.04rem', fontWeight: 750, margin: '0 0 6px', color: '#0f172a', lineHeight: 1.35 }}>
                        {course.title}
                      </h3>

                      <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.45, margin: '0 0 12px', flex: 1 }}>
                        {course.description}
                      </p>

                      {/* Tech Skills Pills */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '12px' }}>
                        {skillsArray.slice(0, 4).map((skill, idx) => (
                          <span
                            key={idx}
                            style={{
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              backgroundColor: '#f0f9ff',
                              color: '#0369a1',
                              border: '1px solid #bae6fd'
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                        {skillsArray.length > 4 && (
                          <span style={{ padding: '2px 4px', fontSize: '0.68rem', color: '#64748b', fontWeight: 500 }}>
                            +{skillsArray.length - 4} more
                          </span>
                        )}
                      </div>

                      {/* Free Preview Callout Badge */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '7px 10px',
                        borderRadius: '6px',
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        marginBottom: '12px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#15803d', fontSize: '0.74rem', fontWeight: 700 }}>
                          <Unlock size={12} color="#16a34a" />
                          <span>Free Study Material Included</span>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: '#15803d', fontWeight: 800, backgroundColor: '#dcfce7', padding: '1px 5px', borderRadius: '3px' }}>
                          {course.free_materials_count || 2} Samples Free
                        </span>
                      </div>

                      {/* Pricing Box (From Database) */}
                      <div style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        marginBottom: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.68rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>
                            Training Fee (All Incl.)
                          </div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px', marginTop: '1px' }}>
                            <span style={{ fontSize: '1.32rem', fontWeight: 800, color: '#0284c7' }}>
                              ₹{course.fee?.toLocaleString()}
                            </span>
                            {course.original_fee && (
                              <span style={{ fontSize: '0.8rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                                ₹{course.original_fee?.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>

                        {course.discount_percent && (
                          <span style={{
                            padding: '2px 7px',
                            borderRadius: '4px',
                            backgroundColor: '#fee2e2',
                            color: '#b91c1c',
                            border: '1px solid #fecaca',
                            fontSize: '0.7rem',
                            fontWeight: 800
                          }}>
                            {course.discount_percent}% OFF
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <button
                          onClick={() => openCourseDetail(course.id, 'free')}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '7px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            backgroundColor: '#ffffff',
                            color: '#0284c7',
                            border: '1px solid #7dd3fc',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px',
                            transition: 'all 0.15s'
                          }}
                        >
                          <BookOpen size={13} />
                          <span>Free Preview</span>
                        </button>

                        <button
                          onClick={() => openEnrollFor(course)}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '7px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            backgroundColor: '#0284c7',
                            color: '#ffffff',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px',
                            transition: 'all 0.15s',
                            boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                          }}
                        >
                          <span>Enroll Now</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

        </section>


        {/* ======================================================== */}
        {/* 4. INTERACTIVE LIVE CERTIFICATE PREVIEW GENERATOR         */}
        {/* ======================================================== */}
        <section id="certificate-preview" style={{
          padding: '48px 20px',
          background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 40%, #f0f9ff 100%)',
          borderTop: '1px solid #bae6fd',
          borderBottom: '1px solid #bae6fd'
        }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span style={{
                color: '#0284c7',
                fontSize: '0.74rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                backgroundColor: '#ffffff',
                padding: '3px 10px',
                borderRadius: '5px',
                border: '1px solid #bae6fd'
              }}>
                Instant Credential Preview
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '6px 0 8px', color: '#0f172a' }}>
                Preview Your Verifiable ISO 9001:2015 Certificate
              </h2>
              <p style={{ color: '#475569', maxWidth: '580px', margin: '0 auto', fontSize: '0.86rem', lineHeight: 1.5 }}>
                Type your name below to see your live corporate certificate with instant 24/7 QR authentication.
              </p>

              {/* Student Name Live Input */}
              <div style={{
                maxWidth: '400px',
                margin: '18px auto 0',
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#ffffff',
                border: '2px solid #0284c7',
                borderRadius: '8px',
                padding: '4px 8px',
                boxShadow: '0 2px 10px rgba(2, 132, 199, 0.15)'
              }}>
                <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, paddingLeft: '6px', whiteSpace: 'nowrap' }}>
                  Student Name:
                </span>
                <input
                  type="text"
                  value={certStudentName}
                  onChange={(e) => setCertStudentName(e.target.value)}
                  placeholder="Enter your name"
                  style={{
                    width: '100%',
                    padding: '6px 10px',
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    color: '#0284c7'
                  }}
                />
              </div>
            </div>

            {/* Certificate Visual Mockup */}
            <div style={{
              maxWidth: '750px',
              margin: '0 auto',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '3px solid #0284c7',
              padding: '28px 36px',
              boxShadow: '0 12px 35px -8px rgba(2, 132, 199, 0.2)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Corner Ornaments */}
              <div style={{ position: 'absolute', top: '10px', left: '10px', width: '20px', height: '20px', borderTop: '2px solid #0284c7', borderLeft: '2px solid #0284c7' }} />
              <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', borderTop: '2px solid #0284c7', borderRight: '2px solid #0284c7' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '20px', height: '20px', borderBottom: '2px solid #0284c7', borderLeft: '2px solid #0284c7' }} />
              <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '20px', height: '20px', borderBottom: '2px solid #0284c7', borderRight: '2px solid #0284c7' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={28} color="#0284c7" />
                  <div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', letterSpacing: '0.02em' }}>
                      HISOFT TECH ACADEMY
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b' }}>
                      Govt. of India MSME Registered • ISO 9001:2015 Certified
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.64rem', color: '#64748b', display: 'block' }}>Credential ID:</span>
                  <span style={{ fontSize: '0.76rem', color: '#0284c7', fontWeight: 700, fontFamily: 'monospace' }}>
                    HIS-TRN-2026-{certStudentName.length * 142}
                  </span>
                </div>
              </div>

              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', fontWeight: 700 }}>
                  Certificate of Industrial Training & Project Competency
                </span>
                <p style={{ fontSize: '0.82rem', color: '#475569', margin: '8px 0 4px' }}>
                  This is to certify that
                </p>
                <div style={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: '#0284c7',
                  fontFamily: 'serif',
                  margin: '4px 0 8px',
                  borderBottom: '1px dashed #bae6fd',
                  display: 'inline-block',
                  padding: '0 20px 4px'
                }}>
                  {certStudentName || 'Your Name Here'}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#475569', maxWidth: '520px', margin: '0 auto 18px', lineHeight: 1.5 }}>
                  has successfully completed the intensive industrial software engineering curriculum covering production ERP architecture, live database optimization, and cloud microservices.
                </p>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                borderTop: '1px solid #e2e8f0',
                paddingTop: '14px'
              }}>
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a', fontStyle: 'italic', fontFamily: 'serif' }}>
                    Pankaj Sharma
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Technical Director, HiSoft</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#f8fafc', padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <QrCode size={36} color="#0284c7" />
                  <div style={{ textAlign: 'left' }}>
                    <span style={{ fontSize: '0.62rem', fontWeight: 700, color: '#16a34a', display: 'block' }}>● 100% VERIFIED</span>
                    <span style={{ fontSize: '0.6rem', color: '#64748b' }}>Scan to Authenticate</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>Date of Issue</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>October 2026 • Permanent</div>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* ======================================================== */}
        {/* 5. COMPARISON MATRIX (FREE PREVIEW VS FULL ENROLLED)      */}
        {/* ======================================================== */}
        <section style={{ padding: '48px 20px', maxWidth: '980px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{
              color: '#0284c7',
              fontSize: '0.74rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              backgroundColor: '#e0f2fe',
              padding: '3px 10px',
              borderRadius: '5px'
            }}>
              Transparent Value Matrix
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '6px 0 8px', color: '#0f172a' }}>
              Free Sample Preview vs. Full Enrolled Training
            </h2>
            <p style={{ color: '#475569', maxWidth: '560px', margin: '0 auto', fontSize: '0.86rem', lineHeight: 1.5 }}>
              Compare what you can access for free immediately versus the production privileges unlocked upon enrollment.
            </p>
          </div>

          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1px solid #bae6fd',
            overflow: 'hidden',
            boxShadow: '0 4px 18px rgba(2, 132, 199, 0.06)'
          }}>
            {/* Table Header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '2.5fr 1.5fr 1.8fr',
              padding: '12px 20px',
              background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
              borderBottom: '1px solid #bae6fd',
              fontWeight: 700,
              fontSize: '0.82rem',
              color: '#0f172a'
            }}>
              <div>Curriculum Feature & Deliverable</div>
              <div style={{ color: '#059669', textAlign: 'center' }}>Free Sample Preview 🟢</div>
              <div style={{ color: '#0284c7', textAlign: 'center' }}>Full Enrolled Training 🏆</div>
            </div>

            {/* Table Rows */}
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2.5fr 1.5fr 1.8fr',
                  padding: '12px 20px',
                  borderBottom: idx !== COMPARISON_ROWS.length - 1 ? '1px solid #f1f5f9' : 'none',
                  backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc',
                  fontSize: '0.8rem',
                  alignItems: 'center'
                }}
              >
                <div style={{ fontWeight: 600, color: '#334155' }}>
                  {row.feature}
                </div>
                <div style={{
                  textAlign: 'center',
                  color: row.free.includes('Not') ? '#94a3b8' : '#059669',
                  fontWeight: 500
                }}>
                  {row.free}
                </div>
                <div style={{
                  textAlign: 'center',
                  color: '#0284c7',
                  fontWeight: 700
                }}>
                  {row.full}
                </div>
              </div>
            ))}
          </div>

        </section>


        {/* ======================================================== */}
        {/* 6. INTERACTIVE TRAINING FEE CALCULATOR                    */}
        {/* ======================================================== */}
        <section id="calculator" style={{
          padding: '48px 20px',
          background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)',
          borderTop: '1px solid #bae6fd',
          borderBottom: '1px solid #bae6fd'
        }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span style={{
                color: '#0284c7',
                fontSize: '0.74rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                backgroundColor: '#ffffff',
                padding: '3px 10px',
                borderRadius: '5px',
                border: '1px solid #bae6fd'
              }}>
                Transparent DB Pricing
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '6px 0 8px', color: '#0f172a' }}>
                Interactive Training Fee Calculator
              </h2>
              <p style={{ color: '#475569', maxWidth: '580px', margin: '0 auto', fontSize: '0.86rem', lineHeight: 1.5 }}>
                Select your engineering course and training mode to review the exact database-backed subsidized charges. No hidden fees.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              backgroundColor: '#ffffff',
              padding: '24px',
              borderRadius: '16px',
              border: '1px solid #bae6fd',
              boxShadow: '0 8px 25px -8px rgba(2, 132, 199, 0.1)'
            }}>
              
              {/* Left Column: Selectors */}
              <div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  1. Configure Your Training Preferences
                </h4>

                {/* Course Selector */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#334155', fontWeight: 700, marginBottom: '5px' }}>
                    Select Course Track
                  </label>
                  <select
                    value={calcCourseId}
                    onChange={(e) => setCalcCourseId(Number(e.target.value))}
                    style={{
                      width: '100%',
                      padding: '9px 11px',
                      borderRadius: '7px',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      color: '#0f172a',
                      fontSize: '0.84rem',
                      outline: 'none',
                      fontWeight: 500
                    }}
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} — ₹{c.fee?.toLocaleString()} ({c.category})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration Radio */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#334155', fontWeight: 700, marginBottom: '5px' }}>
                    Training Duration & Project Scope
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {['6 - 8 Weeks (Core)', '10 - 12 Weeks (Capstone)'].map((dur) => (
                      <button
                        key={dur}
                        onClick={() => setCalcDuration(dur)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '7px',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          backgroundColor: calcDuration === dur ? '#0284c7' : '#f0f9ff',
                          color: calcDuration === dur ? '#ffffff' : '#0369a1',
                          border: calcDuration === dur ? '1px solid #0284c7' : '1px solid #bae6fd'
                        }}
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mode of Training */}
                <div style={{ marginBottom: '10px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#334155', fontWeight: 700, marginBottom: '5px' }}>
                    Mode of Training
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {['Online Interactive', 'Hybrid Offline Campus'].map((m) => (
                      <button
                        key={m}
                        onClick={() => setCalcMode(m)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '7px',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          backgroundColor: calcMode === m ? '#0284c7' : '#f0f9ff',
                          color: calcMode === m ? '#ffffff' : '#0369a1',
                          border: calcMode === m ? '1px solid #0284c7' : '1px solid #bae6fd'
                        }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic Price Summary */}
              <div style={{
                backgroundColor: '#f0f9ff',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #7dd3fc',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#0369a1', textTransform: 'uppercase', fontWeight: 700 }}>
                      Live Database Calculation
                    </span>
                    <span style={{
                      backgroundColor: '#dcfce7',
                      color: '#15803d',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '2px 7px',
                      borderRadius: '4px',
                      border: '1px solid #bbf7d0'
                    }}>
                      Subsidized Rate
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>
                    {currentCalcCourse?.title}
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: '#475569', margin: '0 0 14px' }}>
                    Mode: <strong style={{ color: '#0369a1' }}>{calcMode}</strong> • Duration: <strong style={{ color: '#0369a1' }}>{calcDuration}</strong>
                  </p>

                  <div style={{ borderTop: '1px solid #bae6fd', paddingTop: '10px', marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.8rem' }}>
                      <span style={{ color: '#64748b' }}>Standard Corporate Fee:</span>
                      <span style={{ color: '#94a3b8', textDecoration: 'line-through', fontWeight: 600 }}>₹{calculatedOriginal?.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.8rem' }}>
                      <span style={{ color: '#64748b' }}>Student Academic Subsidy:</span>
                      <span style={{ color: '#16a34a', fontWeight: 700 }}>- ₹{(calculatedOriginal - calculatedFee)?.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '8px', borderTop: '1px dashed #7dd3fc' }}>
                      <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>Total Payable Amount:</span>
                      <span style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0284c7' }}>₹{calculatedFee?.toLocaleString()}</span>
                    </div>
                  </div>

                  <ul style={{ paddingLeft: '16px', margin: '0 0 16px', fontSize: '0.76rem', color: '#475569', lineHeight: 1.5 }}>
                    <li>Instant unlock of Full Production GitHub Codebase upon payment</li>
                    <li>Live 1-on-1 mentor code reviews & architectural guidance</li>
                    <li>Official ISO 9001:2015 & MSME recognized certificate with QR code</li>
                    <li>Letter of Recommendation (LOR) for top performing students</li>
                  </ul>
                </div>

                <button
                  onClick={() => openEnrollFor(currentCalcCourse)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '8px',
                    backgroundColor: '#0284c7',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    boxShadow: '0 3px 10px rgba(2, 132, 199, 0.3)'
                  }}
                >
                  <CreditCard size={15} />
                  <span>Enroll in this Course at ₹{calculatedFee?.toLocaleString()}</span>
                </button>
              </div>

            </div>

          </div>
        </section>


        {/* ======================================================== */}
        {/* 7. ACADEMIC FAQS ACCORDION SECTION                       */}
        {/* ======================================================== */}
        <section style={{ padding: '48px 20px', maxWidth: '820px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{
              color: '#0284c7',
              fontSize: '0.74rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              backgroundColor: '#e0f2fe',
              padding: '3px 10px',
              borderRadius: '5px'
            }}>
              Got Questions?
            </span>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '6px 0 8px', color: '#0f172a' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: '#475569', fontSize: '0.86rem' }}>
              Everything you need to know about course fees, free previews, and certification.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {FAQS_DATA.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  borderRadius: '10px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #bae6fd',
                  overflow: 'hidden'
                }}
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={16}
                    color="#0284c7"
                    style={{
                      transform: openFaqIndex === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s',
                      flexShrink: 0,
                      marginLeft: '10px'
                    }}
                  />
                </button>

                {openFaqIndex === idx && (
                  <div style={{
                    padding: '0 18px 14px',
                    fontSize: '0.82rem',
                    color: '#475569',
                    lineHeight: 1.55,
                    borderTop: '1px solid #f1f5f9'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </section>


        {/* ======================================================== */}
        {/* 8. MODAL: COURSE DETAIL & STUDY MATERIAL HUB             */}
        {/* ======================================================== */}
        <AnimatePresence>
          {activeCourse && (
            <div style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(6px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px'
            }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                style={{
                  width: '100%',
                  maxWidth: '780px',
                  maxHeight: '88vh',
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #bae6fd',
                  boxShadow: '0 20px 50px -12px rgba(2, 132, 199, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}
              >
                {/* Modal Header */}
                <div style={{
                  padding: '16px 22px',
                  background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                  borderBottom: '1px solid #bae6fd',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <span style={{
                        padding: '2px 7px',
                        borderRadius: '4px',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        backgroundColor: '#ffffff',
                        color: '#0284c7',
                        border: '1px solid #7dd3fc'
                      }}>
                        {activeCourse.category}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#475569', fontWeight: 600 }}>
                        Duration: {activeCourse.duration}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {activeCourse.title}
                    </h2>
                  </div>

                  <button
                    onClick={() => setActiveCourse(null)}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #bae6fd',
                      color: '#64748b',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Tab Switcher */}
                <div style={{
                  display: 'flex',
                  borderBottom: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc',
                  padding: '0 22px'
                }}>
                  <button
                    onClick={() => setDetailTab('free')}
                    style={{
                      padding: '10px 14px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: 'none',
                      border: 'none',
                      borderBottom: detailTab === 'free' ? '3px solid #0284c7' : '3px solid transparent',
                      color: detailTab === 'free' ? '#0284c7' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Unlock size={13} />
                    <span>Free Study Material Samples</span>
                    <span style={{
                      backgroundColor: '#dbeafe',
                      color: '#0284c7',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      padding: '1px 5px',
                      borderRadius: '6px'
                    }}>
                      Free
                    </span>
                  </button>

                  <button
                    onClick={() => setDetailTab('locked')}
                    style={{
                      padding: '10px 14px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: 'none',
                      border: 'none',
                      borderBottom: detailTab === 'locked' ? '3px solid #0284c7' : '3px solid transparent',
                      color: detailTab === 'locked' ? '#0284c7' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Lock size={13} />
                    <span>Locked Curriculum Materials</span>
                    <span style={{
                      backgroundColor: '#fef3c7',
                      color: '#b45309',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      padding: '1px 5px',
                      borderRadius: '6px'
                    }}>
                      Enrolled
                    </span>
                  </button>

                  <button
                    onClick={() => setDetailTab('syllabus')}
                    style={{
                      padding: '10px 14px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: 'none',
                      border: 'none',
                      borderBottom: detailTab === 'syllabus' ? '3px solid #0284c7' : '3px solid transparent',
                      color: detailTab === 'syllabus' ? '#0284c7' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Calendar size={13} />
                    <span>Weekly Syllabus</span>
                  </button>
                </div>

                {/* Modal Body */}
                <div style={{ padding: '20px 22px', overflowY: 'auto', flex: 1, backgroundColor: '#ffffff' }}>
                  
                  {/* TAB 1: FREE STUDY MATERIALS */}
                  {detailTab === 'free' && (
                    <div>
                      <div style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        marginBottom: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <CheckCircle2 size={16} color="#16a34a" />
                        <span style={{ fontSize: '0.8rem', color: '#166534', fontWeight: 600 }}>
                          These study materials are completely free to preview and read immediately. No payment or registration required.
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {activeCourse.materials?.filter((m) => m.is_free).map((material) => (
                          <div
                            key={material.id}
                            style={{
                              padding: '12px 14px',
                              borderRadius: '10px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #e2e8f0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '10px'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                backgroundColor: material.type === 'pdf' ? '#fee2e2' : '#e0f2fe',
                                color: material.type === 'pdf' ? '#dc2626' : '#0284c7',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}>
                                {material.type === 'pdf' ? <FileText size={18} /> : <Play size={18} />}
                              </div>
                              <div>
                                <h4 style={{ margin: '0 0 2px', fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                                  {material.title}
                                </h4>
                                <p style={{ margin: '0 0 2px', fontSize: '0.76rem', color: '#475569' }}>
                                  {material.description}
                                </p>
                                <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 500 }}>
                                  {material.file_size} • {material.duration}
                                </span>
                              </div>
                            </div>

                            <button
                              onClick={() => setPreviewMaterial(material)}
                              style={{
                                padding: '6px 12px',
                                borderRadius: '6px',
                                backgroundColor: '#0284c7',
                                color: '#ffffff',
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                border: 'none',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                flexShrink: 0
                              }}
                            >
                              <ExternalLink size={12} />
                              <span>Preview Free</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: LOCKED CURRICULUM MATERIALS */}
                  {detailTab === 'locked' && (
                    <div>
                      <div style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#fffbeb',
                        border: '1px solid #fde68a',
                        marginBottom: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Lock size={16} color="#b45309" />
                          <span style={{ fontSize: '0.8rem', color: '#92400e', fontWeight: 600 }}>
                            Advanced modules, full ERP code repos, and deployment scripts unlock automatically upon training enrollment.
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setActiveCourse(null);
                            openEnrollFor(activeCourse);
                          }}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '6px',
                            backgroundColor: '#0284c7',
                            color: '#ffffff',
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            border: 'none',
                            cursor: 'pointer',
                            flexShrink: 0
                          }}
                        >
                          Enroll to Unlock
                        </button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {activeCourse.materials?.filter((m) => !m.is_free).map((material) => (
                          <div
                            key={material.id}
                            style={{
                              padding: '12px 14px',
                              borderRadius: '10px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #e2e8f0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '10px'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                backgroundColor: '#f1f5f9',
                                color: '#94a3b8',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}>
                                <Lock size={16} />
                              </div>
                              <div>
                                <h4 style={{ margin: '0 0 2px', fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
                                  {material.title}
                                </h4>
                                <p style={{ margin: '0 0 2px', fontSize: '0.76rem', color: '#64748b' }}>
                                  {material.description}
                                </p>
                                <span style={{ fontSize: '0.7rem', color: '#64748b' }}>
                                  {material.file_size} • {material.duration} • <span style={{ color: '#b45309', fontWeight: 700 }}>Requires Enrollment</span>
                                </span>
                              </div>
                            </div>

                            <button
                              onClick={() => {
                                setActiveCourse(null);
                                openEnrollFor(activeCourse);
                              }}
                              style={{
                                padding: '5px 10px',
                                borderRadius: '6px',
                                backgroundColor: '#ffffff',
                                color: '#64748b',
                                fontSize: '0.74rem',
                                fontWeight: 600,
                                border: '1px solid #cbd5e1',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px'
                              }}
                            >
                              <Lock size={11} />
                              <span>Locked</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: WEEKLY SYLLABUS */}
                  {detailTab === 'syllabus' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {activeCourse.syllabus?.map((syl, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '10px 14px',
                            borderRadius: '8px',
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                          }}
                        >
                          <span style={{
                            padding: '2px 7px',
                            borderRadius: '4px',
                            backgroundColor: '#e0f2fe',
                            color: '#0284c7',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            flexShrink: 0
                          }}>
                            {syl.week}
                          </span>
                          <span style={{ fontSize: '0.84rem', color: '#0f172a', fontWeight: 600 }}>
                            {syl.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

                {/* Modal Footer */}
                <div style={{
                  padding: '14px 22px',
                  borderTop: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Complete Program Fee:</span>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0284c7' }}>
                      ₹{activeCourse.fee?.toLocaleString()}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveCourse(null);
                      openEnrollFor(activeCourse);
                    }}
                    style={{
                      padding: '9px 18px',
                      borderRadius: '8px',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                    }}
                  >
                    <span>Enroll Now in this Course</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>


        {/* ======================================================== */}
        {/* 9. MODAL: FREE STUDY MATERIAL VIEWER                     */}
        {/* ======================================================== */}
        <AnimatePresence>
          {previewMaterial && (
            <div style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              backdropFilter: 'blur(6px)',
              zIndex: 10000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px'
            }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{
                  width: '100%',
                  maxWidth: '860px',
                  height: '84vh',
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #bae6fd',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  boxShadow: '0 20px 45px -12px rgba(2, 132, 199, 0.25)'
                }}
              >
                {(() => {
                  const guide = getGuideForMaterial(previewMaterial);
                  const isVideo = previewMaterial.type === 'video';
                  const embedUrl = previewMaterial.file_url?.includes('embed')
                    ? previewMaterial.file_url
                    : (previewMaterial.file_url?.includes('watch?v=')
                      ? previewMaterial.file_url.replace('watch?v=', 'embed/')
                      : 'https://www.youtube.com/embed/dQw4w9WgXcQ');

                  return (
                    <>
                      {/* Modal Header */}
                      <div style={{
                        padding: '14px 20px',
                        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                        borderBottom: '1px solid #bae6fd',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '12px'
                      }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                            <span style={{
                              backgroundColor: '#dcfce7',
                              color: '#15803d',
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              padding: '2px 7px',
                              borderRadius: '4px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}>
                              <Unlock size={10} color="#16a34a" />
                              <span>100% Free Open Educational Material</span>
                            </span>
                            <span style={{ fontSize: '0.68rem', color: '#0369a1', fontWeight: 600 }}>
                              {guide.badge}
                            </span>
                          </div>

                          <h3 style={{
                            margin: 0,
                            fontSize: '1.02rem',
                            color: '#0f172a',
                            fontWeight: 800,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {previewMaterial.title}
                          </h3>
                          <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                            Track: {previewMaterial.course_title || 'HiSoft Academy'} • {previewMaterial.file_size || '3.5 MB'} • {previewMaterial.duration || 'Full Module'}
                          </span>
                        </div>

                        {/* Top Action Buttons */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                          <button
                            onClick={() => {
                              triggerStudyGuideDownload(previewMaterial);
                              toast.success(`Downloaded: ${previewMaterial.title}`);
                            }}
                            title="Download Study Guide (.md)"
                            style={{
                              padding: '6px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#ffffff',
                              border: '1px solid #7dd3fc',
                              color: '#0284c7',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Download size={12} />
                            <span>Download</span>
                          </button>

                          <button
                            onClick={() => window.print()}
                            title="Print or Save as PDF"
                            style={{
                              padding: '6px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#ffffff',
                              border: '1px solid #7dd3fc',
                              color: '#0284c7',
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Printer size={12} />
                            <span>Print</span>
                          </button>

                          <button
                            onClick={() => setPreviewMaterial(null)}
                            style={{
                              background: '#ffffff',
                              border: '1px solid #bae6fd',
                              color: '#64748b',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              padding: '5px'
                            }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Mode Navigation Tabs (For Handbooks / Starter Code) */}
                      {!isVideo && (
                        <div style={{
                          display: 'flex',
                          backgroundColor: '#f8fafc',
                          borderBottom: '1px solid #e2e8f0',
                          padding: '0 20px'
                        }}>
                          <button
                            onClick={() => setReaderTab('theory')}
                            style={{
                              padding: '10px 14px',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: readerTab === 'theory' ? '#0284c7' : '#64748b',
                              borderBottom: readerTab === 'theory' ? '2px solid #0284c7' : '2px solid transparent',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <BookOpen size={13} />
                            <span>Chapter Notes & Principles</span>
                          </button>

                          <button
                            onClick={() => setReaderTab('code')}
                            style={{
                              padding: '10px 14px',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: readerTab === 'code' ? '#0284c7' : '#64748b',
                              borderBottom: readerTab === 'code' ? '2px solid #0284c7' : '2px solid transparent',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <Code2 size={13} />
                            <span>Production Code & Schemas</span>
                          </button>

                          <button
                            onClick={() => setReaderTab('qa')}
                            style={{
                              padding: '10px 14px',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: readerTab === 'qa' ? '#0284c7' : '#64748b',
                              borderBottom: readerTab === 'qa' ? '2px solid #0284c7' : '2px solid transparent',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <Award size={13} />
                            <span>Recruiter Interview Q&A</span>
                          </button>
                        </div>
                      )}

                      {/* Modal Viewer Body */}
                      <div style={{ flex: 1, overflowY: 'auto', padding: '20px', backgroundColor: '#ffffff' }}>
                        
                        {/* CASE 1: VIDEO MASTERCLASS VIEWER */}
                        {isVideo ? (
                          <div>
                            <div style={{ position: 'relative', paddingBottom: '52%', height: 0, marginBottom: '18px' }}>
                              <iframe
                                src={embedUrl}
                                title={previewMaterial.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{
                                  position: 'absolute',
                                  top: 0,
                                  left: 0,
                                  width: '100%',
                                  height: '100%',
                                  borderRadius: '10px',
                                  border: '1px solid #bae6fd'
                                }}
                              />
                            </div>

                            <div style={{
                              padding: '16px',
                              borderRadius: '10px',
                              backgroundColor: '#f0f9ff',
                              border: '1px solid #bae6fd',
                              marginBottom: '16px'
                            }}>
                              <h4 style={{ margin: '0 0 6px', fontSize: '0.94rem', fontWeight: 800, color: '#0f172a' }}>
                                Masterclass Curriculum & Key Timestamps
                              </h4>
                              <p style={{ margin: '0 0 12px', fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                                {previewMaterial.description}
                              </p>

                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                                <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', fontSize: '0.74rem' }}>
                                  <strong style={{ color: '#0284c7' }}>00:00</strong> — Architecture & Core Design
                                </div>
                                <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', fontSize: '0.74rem' }}>
                                  <strong style={{ color: '#0284c7' }}>08:30</strong> — Dev Setup & Config Files
                                </div>
                                <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', fontSize: '0.74rem' }}>
                                  <strong style={{ color: '#0284c7' }}>18:45</strong> — Live Coding & Error Handling
                                </div>
                                <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', fontSize: '0.74rem' }}>
                                  <strong style={{ color: '#0284c7' }}>28:10</strong> — Verification & Benchmarks
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* CASE 2: INTERACTIVE DIGITAL STUDY GUIDE READER */
                          <div>
                            
                            {/* TAB 1: THEORY & CHAPTER NOTES */}
                            {readerTab === 'theory' && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{
                                  padding: '14px 16px',
                                  borderRadius: '10px',
                                  backgroundColor: '#f0fdf4',
                                  border: '1px solid #bbf7d0',
                                  fontSize: '0.82rem',
                                  color: '#166534',
                                  lineHeight: 1.5
                                }}>
                                  <strong>Study Guide Synopsis:</strong> {previewMaterial.description} All chapters below are extracted directly from HiSoft Tech Academy's production training syllabus.
                                </div>

                                {guide.chapters.map((ch, idx) => (
                                  <div
                                    key={idx}
                                    style={{
                                      padding: '16px',
                                      borderRadius: '10px',
                                      backgroundColor: '#f8fafc',
                                      border: '1px solid #e2e8f0'
                                    }}
                                  >
                                    <h4 style={{ margin: '0 0 6px', fontSize: '0.94rem', fontWeight: 800, color: '#0f172a' }}>
                                      {ch.title}
                                    </h4>
                                    {ch.summary && (
                                      <p style={{ margin: '0 0 10px', fontSize: '0.78rem', color: '#64748b', fontStyle: 'italic' }}>
                                        {ch.summary}
                                      </p>
                                    )}
                                    {ch.content && (
                                      <div style={{
                                        fontSize: '0.82rem',
                                        color: '#334155',
                                        lineHeight: 1.6,
                                        whiteSpace: 'pre-line'
                                      }}>
                                        {ch.content}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* TAB 2: PRODUCTION CODE & SCHEMAS */}
                            {readerTab === 'code' && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {guide.chapters.filter((ch) => ch.code).map((ch, idx) => (
                                  <div
                                    key={idx}
                                    style={{
                                      borderRadius: '10px',
                                      backgroundColor: '#0f172a',
                                      color: '#f8fafc',
                                      border: '1px solid #1e293b',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    <div style={{
                                      padding: '10px 14px',
                                      backgroundColor: '#1e293b',
                                      borderBottom: '1px solid #334155',
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center'
                                    }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Code2 size={14} color="#38bdf8" />
                                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f1f5f9' }}>
                                          {ch.title}
                                        </span>
                                        <span style={{
                                          fontSize: '0.64rem',
                                          padding: '1px 6px',
                                          borderRadius: '4px',
                                          backgroundColor: '#0284c7',
                                          color: '#ffffff',
                                          textTransform: 'uppercase',
                                          fontWeight: 700
                                        }}>
                                          {ch.codeLanguage || 'code'}
                                        </span>
                                      </div>

                                      <button
                                        onClick={() => {
                                          navigator.clipboard.writeText(ch.code);
                                          setCopiedCodeIdx(idx);
                                          toast.success('Code copied to clipboard!');
                                          setTimeout(() => setCopiedCodeIdx(null), 2500);
                                        }}
                                        style={{
                                          padding: '4px 10px',
                                          borderRadius: '5px',
                                          backgroundColor: copiedCodeIdx === idx ? '#10b981' : '#334155',
                                          color: '#ffffff',
                                          fontSize: '0.7rem',
                                          fontWeight: 700,
                                          border: 'none',
                                          cursor: 'pointer',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '4px',
                                          transition: 'all 0.15s'
                                        }}
                                      >
                                        {copiedCodeIdx === idx ? <Check size={12} /> : <Copy size={12} />}
                                        <span>{copiedCodeIdx === idx ? 'Copied!' : 'Copy Code'}</span>
                                      </button>
                                    </div>

                                    <pre style={{
                                      margin: 0,
                                      padding: '14px',
                                      fontSize: '0.78rem',
                                      lineHeight: 1.5,
                                      overflowX: 'auto',
                                      fontFamily: "'Fira Code', 'Consolas', monospace",
                                      color: '#7dd3fc'
                                    }}>
                                      <code>{ch.code}</code>
                                    </pre>
                                  </div>
                                ))}

                                {guide.chapters.filter((ch) => ch.code).length === 0 && (
                                  <div style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>
                                    Production code snippets available in the downloadable full handbook repository.
                                  </div>
                                )}
                              </div>
                            )}

                            {/* TAB 3: RECRUITER INTERVIEW Q&A */}
                            {readerTab === 'qa' && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {guide.chapters.flatMap((ch) => ch.qa || []).map((item, idx) => (
                                  <div
                                    key={idx}
                                    style={{
                                      padding: '14px 16px',
                                      borderRadius: '10px',
                                      backgroundColor: '#f8fafc',
                                      border: '1px solid #e2e8f0'
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                                      <span style={{
                                        width: '22px',
                                        height: '22px',
                                        borderRadius: '50%',
                                        backgroundColor: '#e0f2fe',
                                        color: '#0284c7',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.7rem',
                                        fontWeight: 800,
                                        flexShrink: 0
                                      }}>
                                        Q{idx + 1}
                                      </span>
                                      <h5 style={{ margin: 0, fontSize: '0.86rem', fontWeight: 750, color: '#0f172a', lineHeight: 1.4 }}>
                                        {item.q}
                                      </h5>
                                    </div>

                                    <div style={{
                                      paddingLeft: '30px',
                                      fontSize: '0.8rem',
                                      color: '#334155',
                                      lineHeight: 1.55
                                    }}>
                                      <strong style={{ color: '#16a34a' }}>Model Answer: </strong>
                                      {item.a}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                          </div>
                        )}

                      </div>

                      {/* Modal Footer */}
                      <div style={{
                        padding: '12px 20px',
                        borderTop: '1px solid #e2e8f0',
                        backgroundColor: '#f8fafc',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px'
                      }}>
                        <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                          HiSoft Open Library • <strong>{previewMaterial.duration}</strong> • 100% Free Forever
                        </div>

                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => {
                              triggerStudyGuideDownload(previewMaterial);
                              toast.success(`Downloaded: ${previewMaterial.title}`);
                            }}
                            style={{
                              padding: '7px 14px',
                              borderRadius: '6px',
                              backgroundColor: '#0284c7',
                              color: '#ffffff',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              border: 'none',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                            }}
                          >
                            <Download size={13} />
                            <span>Download Full Handbook (.md)</span>
                          </button>

                          <button
                            onClick={() => window.print()}
                            style={{
                              padding: '7px 14px',
                              borderRadius: '6px',
                              backgroundColor: '#ffffff',
                              color: '#0284c7',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              border: '1px solid #7dd3fc',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <Printer size={13} />
                            <span>Print / PDF</span>
                          </button>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </div>
          )}
        </AnimatePresence>


        {/* ======================================================== */}
        {/* 10. MODAL: ENROLLMENT & PAYMENT FLOW                     */}
        {/* ======================================================== */}
        <AnimatePresence>
          {enrollModalOpen && (
            <div style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              backdropFilter: 'blur(6px)',
              zIndex: 10000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px'
            }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{
                  width: '100%',
                  maxWidth: '620px',
                  maxHeight: '88vh',
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #bae6fd',
                  boxShadow: '0 20px 50px -12px rgba(2, 132, 199, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}
              >
                {/* Header */}
                <div style={{
                  padding: '16px 20px',
                  background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                  borderBottom: '1px solid #bae6fd',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: '#0284c7', fontWeight: 800, textTransform: 'uppercase' }}>
                      Step {enrollStep} of 3 • Industrial Training Enrollment
                    </span>
                    <h3 style={{ margin: '3px 0 0', fontSize: '1.1rem', color: '#0f172a', fontWeight: 800 }}>
                      {enrollStep === 1 && 'Student Information & Course Confirmation'}
                      {enrollStep === 2 && 'Submit Payment & Activate Instant Access'}
                      {enrollStep === 3 && 'Enrollment Confirmed & Verified!'}
                    </h3>
                  </div>

                  <button
                    onClick={() => setEnrollModalOpen(false)}
                    style={{ background: '#ffffff', border: '1px solid #bae6fd', color: '#64748b', borderRadius: '6px', cursor: 'pointer', padding: '4px' }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Modal Body */}
                <div style={{ padding: '18px 20px', overflowY: 'auto', flex: 1, backgroundColor: '#ffffff' }}>
                  
                  {/* STEP 1: STUDENT DETAILS */}
                  {enrollStep === 1 && (
                    <form onSubmit={handleEnrollSubmit}>
                      
                      {/* Course Card Preview */}
                      <div style={{
                        padding: '12px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#f0f9ff',
                        border: '1px solid #bae6fd',
                        marginBottom: '16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>Selected Program:</div>
                          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>
                            {enrollCourse?.title}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: '#475569' }}>
                            {enrollCourse?.duration} • {enrollCourse?.category}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>Total Fee:</div>
                          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0284c7' }}>
                            ₹{enrollCourse?.fee?.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      {/* Input Fields */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Rahul Sharma"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '8px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              fontSize: '0.82rem',
                              outline: 'none'
                            }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="rahul@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '8px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              fontSize: '0.82rem',
                              outline: 'none'
                            }}
                          />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                            WhatsApp / Mobile *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '8px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              fontSize: '0.82rem',
                              outline: 'none'
                            }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                            College / Institute
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. IIT, NIT, RTU Kota..."
                            value={formData.college}
                            onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '8px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              fontSize: '0.82rem',
                              outline: 'none'
                            }}
                          />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                            Degree / Branch
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. B.Tech (CSE) / MCA"
                            value={formData.degree}
                            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '8px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              fontSize: '0.82rem',
                              outline: 'none'
                            }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                            Preferred Training Mode
                          </label>
                          <select
                            value={formData.mode}
                            onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '8px 10px',
                              borderRadius: '6px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              fontSize: '0.82rem',
                              outline: 'none'
                            }}
                          >
                            <option value="Online Interactive">Online Live Interactive</option>
                            <option value="Hybrid Offline Campus">Hybrid Offline Campus</option>
                            <option value="Self-Paced Mentored">Self-Paced with Mentor Reviews</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={enrollLoading}
                        style={{
                          width: '100%',
                          padding: '11px',
                          borderRadius: '8px',
                          backgroundColor: '#0284c7',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.86rem',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                        }}
                      >
                        {enrollLoading ? (
                          <>
                            <RefreshCw size={15} className="animate-spin" />
                            <span>Saving Student Data into Database...</span>
                          </>
                        ) : (
                          <>
                            <span>Generate Enrollment ID & Proceed to Payment</span>
                            <ArrowRight size={15} />
                          </>
                        )}
                      </button>

                    </form>
                  )}

                  {/* STEP 2: PAYMENT & UTR SUBMISSION */}
                  {enrollStep === 2 && enrollmentResult && (
                    <form onSubmit={handlePaymentSubmit}>
                      <div style={{
                        padding: '12px 16px',
                        borderRadius: '8px',
                        backgroundColor: '#f0f9ff',
                        border: '1px solid #7dd3fc',
                        marginBottom: '16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.68rem', color: '#0369a1', fontWeight: 600 }}>Student Enrollment ID:</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0284c7' }}>
                            {enrollmentResult.enrollment_id}
                          </div>
                          <div style={{ fontSize: '0.74rem', color: '#334155' }}>
                            Student: {enrollmentResult.name} ({enrollmentResult.phone})
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '0.68rem', color: '#0369a1', fontWeight: 600 }}>Payable Amount:</div>
                          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#16a34a' }}>
                            ₹{enrollmentResult.fee_amount?.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      {/* Payment QR & Bank Details */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '110px 1fr',
                        gap: '14px',
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #bae6fd',
                        marginBottom: '16px',
                        alignItems: 'center'
                      }}>
                        {/* QR Code Box */}
                        <div style={{
                          width: '110px',
                          height: '110px',
                          borderRadius: '8px',
                          backgroundColor: '#ffffff',
                          padding: '6px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid #bae6fd'
                        }}>
                          <QrCode size={80} color="#0f172a" />
                          <span style={{ fontSize: '0.56rem', color: '#0284c7', fontWeight: 800, marginTop: '2px' }}>
                            HISOFT ACADEMY
                          </span>
                        </div>

                        <div>
                          <h4 style={{ margin: '0 0 4px', fontSize: '0.88rem', color: '#0f172a', fontWeight: 800 }}>
                            Scan UPI QR with Any App
                          </h4>
                          <p style={{ margin: '0 0 4px', fontSize: '0.72rem', color: '#475569' }}>
                            Google Pay • PhonePe • Paytm • BHIM UPI
                          </p>
                          <div style={{
                            padding: '5px 8px',
                            borderRadius: '4px',
                            backgroundColor: '#e0f2fe',
                            fontSize: '0.72rem',
                            color: '#0369a1',
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            marginBottom: '4px',
                            border: '1px solid #bae6fd'
                          }}>
                            UPI ID: hisofttech@okhdfcbank
                          </div>
                          <span style={{ fontSize: '0.68rem', color: '#64748b' }}>
                            Account: HiSoft Technologies Pvt Ltd • HDFC Bank
                          </span>
                        </div>
                      </div>

                      {/* UTR Reference Input */}
                      <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '0.76rem', color: '#334155', fontWeight: 700, marginBottom: '4px' }}>
                          Enter 12-Digit UPI Ref / UTR / Transaction ID *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 429612345678"
                          value={transactionRef}
                          onChange={(e) => setTransactionRef(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '9px 11px',
                            borderRadius: '6px',
                            backgroundColor: '#f8fafc',
                            border: '1px solid #7dd3fc',
                            color: '#0f172a',
                            fontSize: '0.84rem',
                            outline: 'none',
                            letterSpacing: '0.04em',
                            fontWeight: 600
                          }}
                        />
                        <span style={{ fontSize: '0.7rem', color: '#64748b', display: 'block', marginTop: '3px' }}>
                          Find the 12-digit UPI Transaction ID or UTR in your payment app receipt.
                        </span>
                      </div>

                      <button
                        type="submit"
                        disabled={paymentSubmitting}
                        style={{
                          width: '100%',
                          padding: '11px',
                          borderRadius: '8px',
                          backgroundColor: '#16a34a',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.86rem',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 8px rgba(22, 163, 74, 0.25)'
                        }}
                      >
                        {paymentSubmitting ? (
                          <>
                            <RefreshCw size={15} className="animate-spin" />
                            <span>Verifying & Recording Payment in DB...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 size={15} />
                            <span>Submit Payment Reference & Unlock Training Access</span>
                          </>
                        )}
                      </button>

                    </form>
                  )}

                  {/* STEP 3: SUCCESS CONFIRMATION */}
                  {enrollStep === 3 && (
                    <div style={{ textAlign: 'center', padding: '14px 0' }}>
                      <div style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        backgroundColor: '#dcfce7',
                        color: '#16a34a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 14px',
                        border: '2px solid #bbf7d0'
                      }}>
                        <Check size={28} />
                      </div>

                      <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>
                        Enrollment Registered & Confirmed!
                      </h3>

                      <p style={{ color: '#475569', fontSize: '0.8rem', maxWidth: '420px', margin: '0 auto 16px', lineHeight: 1.5 }}>
                        Your registration has been saved to the database under Enrollment ID:{' '}
                        <strong style={{ color: '#0284c7' }}>{enrollmentResult?.enrollment_id}</strong>.
                        Our training team will verify your payment and dispatch batch schedule & GitHub repo credentials to your WhatsApp and email.
                      </p>

                      <div style={{
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: '#f0f9ff',
                        border: '1px solid #bae6fd',
                        maxWidth: '400px',
                        margin: '0 auto 18px',
                        textAlign: 'left',
                        fontSize: '0.78rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ color: '#64748b' }}>Course:</span>
                          <span style={{ color: '#0f172a', fontWeight: 700 }}>{enrollCourse?.title}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ color: '#64748b' }}>Student Name:</span>
                          <span style={{ color: '#0f172a', fontWeight: 600 }}>{formData.name}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ color: '#64748b' }}>UTR Reference:</span>
                          <span style={{ color: '#0284c7', fontFamily: 'monospace', fontWeight: 700 }}>{transactionRef}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#64748b' }}>Status:</span>
                          <span style={{ color: '#16a34a', fontWeight: 800 }}>Submitted for Verification</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setEnrollModalOpen(false);
                          setEnrollStep(1);
                        }}
                        style={{
                          padding: '9px 22px',
                          borderRadius: '7px',
                          backgroundColor: '#0284c7',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          border: 'none',
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
                        }}
                      >
                        Return to Academy Hub
                      </button>
                    </div>
                  )}

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </PageTransition>
  );
}
