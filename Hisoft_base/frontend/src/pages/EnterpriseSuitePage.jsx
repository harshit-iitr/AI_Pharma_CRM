import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/common/SEO.jsx';
import { 
  Stethoscope, Plane, Car, ShoppingBag, Factory, Bot, 
  ArrowRight, Play, CheckCircle, ShieldCheck, Zap, Star, 
  Sparkles, Calendar, PhoneCall, Globe, X, Server, Layers, Cpu,
  Cloud, Rocket, Activity, ShoppingCart, GraduationCap, Truck, Landmark, Home, LayoutGrid, MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';
import { FRONTEND_URL } from '../lib/config';

const ONLINE_SERVICES = [
  {
    id: 'his-enterprise',
    title: 'Hyper Info Soft (HIS)',
    category: 'Healthcare',
    icon: <Stethoscope size={24} className="text-sky-500" />,
    badge: '🟢 Live Demo Ready',
    color: '#0ea5e9',
    bgGradient: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(37, 99, 235, 0.03) 100%)',
    desc: 'Complete OPD Queue Management, Electronic Medical Records (EMR), Bed Occupancy, Pathology Labs, Pharmacy & Billing platform.',
    features: ['OPD Token Counter', 'IPD & Bed Allocation', 'Digital Prescription & PDF', 'Razorpay/Stripe Billing'],
    demoPath: '/app',
    externalUrl: `${FRONTEND_URL}/app`,
    tag: 'Healthcare Standard'
  },
  {
    id: 'his-cms-engine',
    title: 'Agentic CMS & Content Engine',
    category: 'SaaS & Marketing',
    icon: <Sparkles size={24} className="text-amber-500" />,
    badge: '🟢 Live Demo Ready (HiSoft Style)',
    color: '#f59e0b',
    bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(217, 119, 6, 0.03) 100%)',
    desc: 'Multi-tenant Cloud CMS & CRM platform with real-time landing page builder, SEO blogs, dynamic banners, lead feeds and quotations.',
    features: ['Multi-Tenant Isolation', 'Dynamic Visual Landing CMS', 'Inbuilt CRM & Lead Capture', 'Instant Guest Sandbox'],
    demoPath: 'http://localhost:5175',
    externalUrl: 'http://localhost:5175',
    tag: 'HiSoft SaaS Standard'
  },
  {
    id: 'travel-booking',
    title: 'Travel & Tour Booking Platform',
    category: 'Travel & Fleet',
    icon: <Plane size={24} className="text-emerald-500" />,
    badge: '⚡ Instant Setup',
    color: '#10b981',
    bgGradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.03) 100%)',
    desc: 'Flight & Hotel Aggregator, Tour Package Customizer, Booking Engine, Voucher Generation, and Passenger Itinerary Manager.',
    features: ['Real-time Inventory', 'Multi-currency Gateway', 'Automated Voucher PDF', 'B2B/B2C Agent Portal'],
    demoPath: '/products/his-transport',
    externalUrl: 'http://localhost:3000',
    tag: 'Travel Tech'
  },
  {
    id: 'taxi-cab',
    title: 'Taxi Fleet & Rental Cab System',
    category: 'Travel & Fleet',
    icon: <Car size={24} className="text-amber-500" />,
    badge: '🟢 Active Deployment',
    color: '#f59e0b',
    bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(217, 119, 6, 0.03) 100%)',
    desc: 'Automated Duty Slips, Driver Allocation, GPS Live Tracking, Outstation/Local Fare Engine & Corporate Ledger billing.',
    features: ['Driver Dispatch App', 'Corporate Account Billing', 'Metered Fare Engine', 'WhatsApp Receipts'],
    demoPath: '/products/his-cab',
    tag: 'Fleet Automation'
  },
  {
    id: 'kids-store',
    title: 'Kids Store & E-Commerce Suite',
    category: 'Retail',
    icon: <ShoppingBag size={24} className="text-purple-500" />,
    badge: '🛍️ High Converting',
    color: '#8b5cf6',
    bgGradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(109, 40, 217, 0.03) 100%)',
    desc: 'Multi-category Online Toy & Garment Store with Barcode POS, Inventory Stock Sync, Payment Gateway, and Delivery Tracking.',
    features: ['Smart Search & Filter', 'Cart & Instant Checkout', 'Coupon & Loyalty System', 'Order SMS Alerts'],
    demoPath: '/products/his-retail',
    tag: 'E-Commerce'
  },
  {
    id: 'garment-erp',
    title: 'Garment & Apparel Manufacturing ERP',
    category: 'Enterprise ERP',
    icon: <Factory size={24} className="text-blue-500" />,
    badge: '🛡️ Enterprise Choice',
    color: '#2563eb',
    bgGradient: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(29, 78, 216, 0.03) 100%)',
    desc: 'Fabric Costing, Cutting Room Tracking, Production Batches, Job Work Management, GST Invoicing & Export Documentation.',
    features: ['Cutting & Stitching Log', 'Multi-Godown Stock', 'GST Ledger Export', 'Export License Track'],
    demoPath: '/products/his-simple-erp-garment',
    tag: 'Manufacturing ERP'
  },
  {
    id: 'ai-automation',
    title: 'Enterprise AI & Automation Engine',
    category: 'AI & Cloud',
    icon: <Bot size={24} className="text-cyan-500" />,
    badge: '🤖 AI Powered',
    color: '#06b6d4',
    bgGradient: 'linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(14, 165, 233, 0.03) 100%)',
    desc: 'Intelligent AI Assistants, Automated Document Parser, Predictive Demand Forecasting, and OCR Invoice Processing.',
    features: ['OCR Receipt Extraction', 'Smart Voice Assistants', 'Predictive Analytics', '24/7 Automated Bot'],
    demoPath: '/utilities',
    tag: 'Next-Gen AI'
  }
];

const INDUSTRIES_LIST = [
  { label: 'Manufacturing', icon: <Factory size={20} color="#0284c7" />, bg: '#e0f2fe', category: 'Enterprise ERP', path: '/products/his-simple-erp-garment' },
  { label: 'Healthcare', icon: <Activity size={20} color="#16a34a" />, bg: '#dcfce7', category: 'Healthcare', path: '/app' },
  { label: 'Retail', icon: <ShoppingCart size={20} color="#9333ea" />, bg: '#f3e8ff', category: 'Retail', path: '/products/his-retail' },
  { label: 'Education', icon: <GraduationCap size={20} color="#ea580c" />, bg: '#ffedd5', category: 'All', path: '/products' },
  { label: 'Logistics', icon: <Truck size={20} color="#0891b2" />, bg: '#cffafe', category: 'Travel & Fleet', path: '/products/his-transport' },
  { label: 'Finance', icon: <Landmark size={20} color="#2563eb" />, bg: '#dbeafe', category: 'Enterprise ERP', path: '/products/his-gst-accounting' },
  { label: 'Real Estate', icon: <Home size={20} color="#e11d48" />, bg: '#ffe4e6', category: 'All', path: '/products' },
  { label: 'And More', icon: <LayoutGrid size={20} color="#7c3aed" />, bg: '#ede9fe', category: 'All', path: '/products' },
];

export default function EnterpriseSuitePage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', orgName: '', notes: '' });

  const categories = ['All', 'Healthcare', 'Travel & Fleet', 'Retail', 'Enterprise ERP', 'AI & Cloud'];

  const filteredServices = activeCategory === 'All' 
    ? ONLINE_SERVICES 
    : ONLINE_SERVICES.filter(s => s.category === activeCategory);

  const handleBookDemo = (service) => {
    setSelectedService(service);
    setShowDemoModal(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    toast.success(`Demo request submitted for ${selectedService ? selectedService.title : 'Selected Service'}! Our technical architect will contact you in 15 mins.`);
    setShowDemoModal(false);
    setFormData({ name: '', phone: '', email: '', orgName: '', notes: '' });
  };

  return (
    <div className="es-page-wrapper" style={{ 
      background: 'linear-gradient(180deg, #f0f7ff 0%, #e6f3fc 35%, #f8fafc 70%, #ffffff 100%)', 
      color: '#0f172a', 
      minHeight: '100vh', 
      paddingBottom: '90px',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      <SEO
        title="Online Services & Enterprise Solutions | Hyper InfoSoft"
        description="Explore HiSoft Online Services including Hyper Info Soft (HIS), Travel Booking, Taxi Fleet, E-Commerce Stores & Custom ERP."
        keywords="Online Services, HIS Enterprise Software, Travel Booking Platform, Taxi Management, Custom ERP, Hyper InfoSoft"
        canonical="/products/enterprise-suite"
      />

      {/* Scoped CSS Styles to avoid any collision with App.css */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');
        
        .es-hero-section {
          max-width: 1380px;
          margin: 0 auto;
          padding: 40px 24px 20px;
          position: relative;
          z-index: 2;
        }

        .es-hero-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          position: relative;
        }

        .es-hero-col-left {
          flex: 1 1 50%;
          max-width: 620px;
          z-index: 3;
        }

        .es-hero-col-right {
          flex: 1 1 50%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .es-handwriting {
          font-family: 'Caveat', cursive, sans-serif;
        }

        .es-btn-primary {
          background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
          color: #ffffff;
          border: none;
          padding: 13px 30px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          box-shadow: 0 10px 25px -4px rgba(2, 132, 199, 0.45);
          transition: all 0.25s ease;
          text-decoration: none;
        }
        .es-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px -4px rgba(2, 132, 199, 0.55);
        }

        .es-btn-secondary {
          background: #ffffff;
          color: #1e293b;
          border: 1.5px solid #e2e8f0;
          padding: 11px 26px 11px 16px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
          transition: all 0.25s ease;
        }
        .es-btn-secondary:hover {
          transform: translateY(-2px);
          border-color: #cbd5e1;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        }

        .es-industry-grid {
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          gap: 12px;
        }

        .es-ind-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 16px;
          padding: 14px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .es-ind-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 28px -6px rgba(2, 132, 199, 0.16);
          border-color: #7dd3fc !important;
        }
        .es-ind-card:hover .es-ind-arrow {
          transform: translateX(4px);
          color: #0284c7;
        }

        @media (max-width: 1200px) {
          .es-industry-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 14px;
          }
        }

        @media (max-width: 992px) {
          .es-hero-row {
            flex-direction: column;
            text-align: center;
            gap: 40px;
          }
          .es-hero-col-left {
            max-width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .es-hero-btns {
            justify-content: center;
          }
          .es-industry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .es-industry-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Decorative ambient background glows */}
      <div style={{ position: 'absolute', top: '5%', left: '15%', width: '380px', height: '380px', background: 'rgba(186, 230, 253, 0.35)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '15%', right: '10%', width: '420px', height: '420px', background: 'rgba(224, 242, 254, 0.45)', borderRadius: '50%', filter: 'blur(110px)', pointerEvents: 'none' }} />

      {/* ── 1. Hero Section (Two-Column Flex Layout Matching Image 2) ── */}
      <section className="es-hero-section">
        <div className="es-hero-row">
          
          {/* LEFT COLUMN: Headline, Text, Action Buttons */}
          <div className="es-hero-col-left">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <span style={{
                background: '#e0f2fe',
                color: '#0284c7',
                border: '1px solid rgba(2, 132, 199, 0.25)',
                padding: '6px 18px',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: '700',
                letterSpacing: '1px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Cloud size={16} /> CLOUD ENTERPRISE ONLINE SERVICES
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
              style={{ 
                fontSize: 'clamp(2.3rem, 3.8vw, 3.4rem)', 
                fontWeight: '800', 
                lineHeight: '1.18', 
                marginTop: '20px', 
                marginBottom: '16px', 
                letterSpacing: '-1px', 
                color: '#0f172a' 
              }}
            >
              Digital Software Solutions <br />
              <span style={{ color: '#0284c7' }}>Built for Your Industry</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
              style={{ fontSize: '1.12rem', color: '#475569', lineHeight: '1.65', maxWidth: '540px', margin: '0 0 32px' }}
            >
              Launch instant cloud demos, explore specialized industry software platforms, and experience zero-friction enterprise technology engineered by <strong style={{ color: '#0284c7', fontWeight: 700 }}>HyperInfoSoft</strong>.
            </motion.p>

            <motion.div 
              className="es-hero-btns"
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}
            >
              <button 
                className="es-btn-primary"
                onClick={() => navigate('/products')}
              >
                <span>Explore Our Products</span>
                <ArrowRight size={18} />
              </button>

              <button 
                className="es-btn-secondary"
                onClick={() => setShowDemoModal(true)}
              >
                <span style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#e0f2fe',
                  color: '#0284c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Play size={13} fill="#0284c7" />
                </span>
                <span>Watch Demo</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Realistic 3D Laptop & Smartphone Scene with Handwritten Note */}
          <motion.div 
            className="es-hero-col-right"
            initial={{ opacity: 0, scale: 0.96 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {/* Handwritten Note with Curved Arrow pointing to laptop */}
            <div style={{
              position: 'absolute',
              top: '5px',
              left: '10px',
              zIndex: 10,
              pointerEvents: 'none'
            }}>
              <div 
                className="es-handwriting"
                style={{
                  color: '#0284c7',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  lineHeight: '1.15',
                  transform: 'rotate(-4deg)',
                  whiteSpace: 'nowrap'
                }}
              >
                Smarter<br />
                Technology<br />
                for a Better<br />
                Tomorrow
              </div>
              <svg width="60" height="38" viewBox="0 0 70 45" fill="none" style={{ marginLeft: '55px', marginTop: '-12px' }}>
                <path d="M5 8 C 28 10, 48 20, 50 35" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                <path d="M40 30 L 50 35 L 46 24" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Seamless 3D Laptop + Phone Device Showcase */}
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '620px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img 
                src="/images/enterprise_hero_devices.jpg" 
                alt="HyperInfoSoft Enterprise Dashboard & Mobile Platform Showcase" 
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  mixBlendMode: 'multiply',
                  filter: 'drop-shadow(0 15px 30px rgba(2, 132, 199, 0.12))'
                }}
              />
            </div>
          </motion.div>

        </div>

        {/* ── 2. Floating Quick Metrics Bar (Exact Pill Card from Image 2) ── */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }}
          style={{ 
            background: '#ffffff',
            border: '1.5px solid #e2e8f0',
            borderRadius: '24px',
            boxShadow: '0 16px 36px -8px rgba(2, 132, 199, 0.1), 0 2px 10px rgba(0, 0, 0, 0.02)',
            padding: '24px 36px',
            marginTop: '40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}
        >
          {[
            { label: 'Active Deployments', val: '500+', icon: <Rocket size={22} color="#0284c7" /> },
            { label: 'Uptime SLA Guarantee', val: '99.9%', icon: <Zap size={22} color="#0284c7" /> },
            { label: 'Security Standard', val: 'ISO 27001', icon: <ShieldCheck size={22} color="#0284c7" /> },
            { label: 'Industries Powered', val: '12+', icon: <Layers size={22} color="#0284c7" /> },
          ].map(m => (
            <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#e0f2fe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {m.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
                  {m.val}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '4px', fontWeight: 500 }}>
                  {m.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── 3. TRUSTED BY LEADING INDUSTRIES Section (Matching Image 2) ── */}
      <section style={{ padding: '60px 24px 40px', maxWidth: '1380px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            color: '#0284c7', 
            fontSize: '0.82rem', 
            fontWeight: 800, 
            letterSpacing: '2px', 
            textTransform: 'uppercase', 
            marginBottom: '8px' 
          }}>
            TRUSTED BY LEADING INDUSTRIES
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.6rem)', fontWeight: 800, color: '#0f172a', margin: '0 0 12px 0' }}>
            Powerful Solutions for <span style={{ color: '#0284c7' }}>Every Business Need</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '720px', margin: '0 auto', lineHeight: 1.6 }}>
            From industry-specific ERP to custom software development, we build solutions that help you work smarter, move faster and grow bigger.
          </p>
        </div>

        {/* 8 Industry Cards Row */}
        <div className="es-industry-grid">
          {INDUSTRIES_LIST.map((ind) => (
            <div
              key={ind.label}
              className="es-ind-card"
              onClick={() => {
                if (ind.category !== 'All') {
                  setActiveCategory(ind.category);
                  const el = document.getElementById('services-grid-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate(ind.path);
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: ind.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {ind.icon}
                </div>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {ind.label}
                </span>
              </div>
              <ArrowRight size={13} className="es-ind-arrow" style={{ color: '#94a3b8', transition: 'all 0.2s ease', flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. Interactive Live Demos & Software Services Section ── */}
      <section id="services-grid-section" style={{ padding: '30px 24px 60px', maxWidth: '1380px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
            Explore Live Enterprise Software Platforms
          </h3>
          <p style={{ color: '#64748b', fontSize: '0.98rem', margin: 0 }}>
            Select an industry category to filter demo systems or launch live sandboxes.
          </p>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '26px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                background: activeCategory === cat ? 'linear-gradient(135deg, #0284c7, #0369a1)' : '#ffffff',
                color: activeCategory === cat ? '#ffffff' : '#475569',
                border: activeCategory === cat ? 'none' : '1.5px solid #e2e8f0',
                padding: '7px 18px',
                borderRadius: '50px',
                fontSize: '0.84rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: activeCategory === cat ? '0 4px 14px rgba(2, 132, 199, 0.3)' : '0 2px 6px rgba(0,0,0,0.02)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid (Compact & Best SaaS Design) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: '16px' }}>
          <AnimatePresence mode="wait">
            {filteredServices.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #eef2f6',
                  borderRadius: '16px',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.04)',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = service.color;
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = `0 10px 24px -4px ${service.color}25`;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#eef2f6';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(2, 132, 199, 0.04)';
                }}
              >
                {/* Top Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ 
                    width: '38px', 
                    height: '38px', 
                    borderRadius: '10px', 
                    background: `${service.color}14`, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    {React.cloneElement(service.icon, { size: 19 })}
                  </div>
                  <span style={{ 
                    background: '#f8fafc', 
                    color: '#0369a1', 
                    padding: '3px 10px', 
                    borderRadius: '20px', 
                    fontSize: '0.72rem', 
                    fontWeight: 600, 
                    border: '1px solid #e2e8f0' 
                  }}>
                    {service.badge}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: '0 0 5px 0', letterSpacing: '-0.01em' }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: '1.45', margin: '0 0 12px 0' }}>
                    {service.desc}
                  </p>

                  {/* Highlights Bullet List in compact 2-column format */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 10px', marginBottom: '16px' }}>
                    {service.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem', color: '#334155' }}>
                        <CheckCircle size={12} color={service.color} style={{ flexShrink: 0 }} />
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions Bar */}
                <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                  <button
                    onClick={() => service.demoPath && service.demoPath.startsWith('http') ? window.open(service.demoPath, '_blank') : navigate(service.demoPath)}
                    style={{
                      flex: 1,
                      background: `linear-gradient(135deg, ${service.color}, #0284c7)`,
                      color: '#ffffff',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontWeight: '700',
                      fontSize: '0.80rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                      boxShadow: `0 3px 10px ${service.color}30`,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(1.08)'}
                    onMouseOut={(e) => e.currentTarget.style.filter = 'brightness(1)'}
                  >
                    <Play size={11} fill="#fff" /> Launch Demo
                  </button>
                  <button
                    onClick={() => handleBookDemo(service)}
                    style={{
                      background: '#ffffff',
                      color: '#334155',
                      border: '1.5px solid #e2e8f0',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontSize: '0.80rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.background = '#f8fafc';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.background = '#ffffff';
                    }}
                  >
                    Book Walkthrough
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ── 5. Consultation & Customization Banner ── */}
      <section style={{ padding: '20px 24px 60px', maxWidth: '1380px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{
          background: 'linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)',
          borderRadius: '24px',
          padding: '46px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          boxShadow: '0 20px 45px -5px rgba(2, 132, 199, 0.35)'
        }}>
          <div style={{ maxWidth: '650px' }}>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
              Need a Custom Solution Built for Your Industry?
            </h2>
            <p style={{ fontSize: '1.02rem', color: '#e0f2fe', margin: 0, lineHeight: 1.6 }}>
              Our software architects design bespoke enterprise platforms, multi-branch ERP systems, and cloud portals tailored around your exact workflows.
            </p>
          </div>
          <button
            onClick={() => navigate('/contact')}
            style={{
              background: '#ffffff',
              color: '#0284c7',
              border: 'none',
              padding: '15px 32px',
              borderRadius: '50px',
              fontWeight: 800,
              fontSize: '0.98rem',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.25s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Speak to Software Architect <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ── 6. Floating "Chat with us" Pill Button (Matching Image 2) ── */}
      <div 
        onClick={() => navigate('/contact')}
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          zIndex: 990,
          background: '#0284c7',
          color: '#ffffff',
          padding: '12px 22px',
          borderRadius: '50px',
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          fontWeight: 700,
          fontSize: '0.92rem',
          boxShadow: '0 10px 25px -4px rgba(2, 132, 199, 0.5), 0 4px 10px rgba(0,0,0,0.1)',
          cursor: 'pointer',
          border: 'none',
          transition: 'all 0.25s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageSquare size={17} fill="#ffffff" />
        <span>Chat with us</span>
      </div>

      {/* ── 7. Book Walkthrough Modal ── */}
      {showDemoModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.5)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2000, padding: '20px'
        }} onClick={() => setShowDemoModal(false)}>
          <div style={{
            background: '#ffffff', border: '1px solid #e2e8f0',
            borderRadius: '24px', padding: '34px', width: '100%', maxWidth: '500px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative'
          }} onClick={e => e.stopPropagation()}>
            <button style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: '#64748b', fontSize: '1.2rem', cursor: 'pointer' }} onClick={() => setShowDemoModal(false)}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles color="#0284c7" size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 700, color: '#0f172a' }}>
                Schedule Guided Walkthrough
              </h3>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '22px' }}>
              Selected Solution: <strong style={{ color: '#0284c7' }}>{selectedService?.title || 'HyperInfoSoft Platform'}</strong>
            </p>

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Your Full Name</label>
                <input
                  type="text" required placeholder="e.g. Rajesh Kumar"
                  value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Phone / WhatsApp</label>
                  <input
                    type="tel" required placeholder="+91 98765 43210"
                    value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Work Email</label>
                  <input
                    type="email" required placeholder="name@company.com"
                    value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Company Name</label>
                <input
                  type="text" placeholder="e.g. City Tech Solutions"
                  value={formData.orgName} onChange={e => setFormData({ ...formData, orgName: e.target.value })}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Requirements / Notes</label>
                <textarea
                  rows={3} placeholder="Tell us about your team size, process requirements, or expected launch date..."
                  value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none', resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowDemoModal(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '11px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600 }}>
                  Cancel
                </button>
                <button type="submit" style={{ background: 'linear-gradient(135deg, #0284c7, #0369a1)', color: '#fff', border: 'none', padding: '11px 24px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 14px rgba(2,132,199,0.35)' }}>
                  Confirm Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
