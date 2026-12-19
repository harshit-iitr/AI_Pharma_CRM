import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/common/SEO.jsx';
import { 
  Code, Cloud, Settings, Truck, HeartPulse, ShoppingCart, Rocket, 
  Users, Calendar, Layers, Send, ArrowRight, Play, Database, 
  ShoppingBag, Megaphone, LayoutGrid, Sparkles, CheckCircle, 
  X, Activity, Server, Package, MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';
import { usePageContent } from '../lib/usePageContent.js';

const PRODUCTS_GRID = [
  {
    id: 'enterprise-erp',
    title: 'HiSoft Enterprise',
    sub: 'ERP Suite',
    icon: <Database size={20} color="#0284c7" />,
    bg: '#e0f2fe',
    path: '/enterprise'
  },
  {
    id: 'transport-erp',
    title: 'Transport',
    sub: 'Management System',
    icon: <Truck size={20} color="#0891b2" />,
    bg: '#cffafe',
    path: '/products/his-transport'
  },
  {
    id: 'fmcg-erp',
    title: 'FMCG',
    sub: 'Management System',
    icon: <ShoppingBag size={20} color="#9333ea" />,
    bg: '#f3e8ff',
    path: '/products/his-fmcg-logistics'
  },
  {
    id: 'hospital-erp',
    title: 'Hospital',
    sub: 'Management System',
    icon: <HeartPulse size={20} color="#ea580c" />,
    bg: '#ffedd5',
    path: '/app'
  },
  {
    id: 'garment-erp',
    title: 'Garment',
    sub: 'Management System',
    icon: <Package size={20} color="#e11d48" />,
    bg: '#ffe4e6',
    path: '/products/his-simple-erp-garment'
  },
  {
    id: 'pharma-erp',
    title: 'Pharma',
    sub: 'Management System',
    icon: <Activity size={20} color="#16a34a" />,
    bg: '#dcfce7',
    path: '/products/his-simple-erp-pharma'
  },
  {
    id: 'marketing-erp',
    title: 'Marketing',
    sub: 'Management System',
    icon: <Megaphone size={20} color="#7c3aed" />,
    bg: '#ede9fe',
    path: '/products/his-crm-tools'
  },
  {
    id: 'more-erp',
    title: 'And More',
    sub: 'Solutions',
    icon: <LayoutGrid size={20} color="#0284c7" />,
    bg: '#e0f2fe',
    path: '/products'
  }
];

export default function ModularUtilitiesPage() {
  const navigate = useNavigate();
  const { getSection } = usePageContent('utilities');
  const heroData = getSection('hero');
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', company: '', notes: '' });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you! Our technical consultant will contact you within 15 minutes.');
    setShowDemoModal(false);
    setFormData({ name: '', phone: '', email: '', company: '', notes: '' });
  };

  return (
    <div className="mu-page-wrapper" style={{ 
      background: 'linear-gradient(180deg, #f0f7ff 0%, #e6f3fc 35%, #f8fafc 70%, #ffffff 100%)', 
      color: '#0f172a', 
      minHeight: '100vh', 
      paddingBottom: '80px',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      <SEO
        title="Modular Business Utilities & Software Solutions | Hyper InfoSoft"
        description="Explore HiSoft modular business utilities, ERP systems, and cloud software engineered for specific workflows."
        keywords="Software Solutions, HiSoft Utilities, ERP Suite, Cloud Applications, Hyper InfoSoft"
        canonical="/products/modular-utilities"
      />

      {/* Scoped CSS Styles to avoid collision with App.css */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');
        
        .mu-handwriting {
          font-family: 'Caveat', cursive, sans-serif;
        }

        .mu-hero-section {
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px 24px 20px;
          position: relative;
          z-index: 2;
        }

        .mu-hero-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          position: relative;
        }

        .mu-hero-col-left {
          flex: 1 1 50%;
          max-width: 620px;
          z-index: 3;
        }

        .mu-hero-col-right {
          flex: 1 1 50%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          min-height: 480px;
        }

        .mu-btn-primary {
          background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
          color: #ffffff;
          border: none;
          padding: 10px 24px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 8px 20px -4px rgba(2, 132, 199, 0.45);
          transition: all 0.25s ease;
          text-decoration: none;
        }
        .mu-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px -4px rgba(2, 132, 199, 0.55);
        }

        .mu-btn-secondary {
          background: #ffffff;
          color: #1e293b;
          border: 1.5px solid #e2e8f0;
          padding: 9px 20px 9px 12px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
          transition: all 0.25s ease;
        }
        .mu-btn-secondary:hover {
          transform: translateY(-2px);
          border-color: #cbd5e1;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        }

        /* ── Rotating Circular Orbit System (Ultra-Refined & Alive) ── */
        @keyframes muSpinInfinite {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        /* Gentle Floating Micro-Animations for Orbit Badges */
        @keyframes muFloat1 {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -6px); }
        }
        @keyframes muFloat2 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes muFloat3 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @keyframes muFloat4 {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 5px); }
        }
        @keyframes muFloat5 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @keyframes muFloat6 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes muPulseAura {
          0%, 100% {
            box-shadow: 0 10px 30px rgba(2, 132, 199, 0.16), 0 0 0 0 rgba(56, 189, 248, 0.35);
          }
          50% {
            box-shadow: 0 16px 42px rgba(2, 132, 199, 0.22), 0 0 0 14px rgba(56, 189, 248, 0), 0 0 45px rgba(56, 189, 248, 0.22);
          }
        }

        .mu-orbit-container {
          position: relative;
          width: 500px;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }

        /* Top Handwriting Title: Ideas -> Code -> Growth ✈ */
        .mu-orbit-title {
          position: absolute;
          top: -34px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 15;
          white-space: nowrap;
          pointer-events: none;
        }

        .mu-orbit-title-row {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .mu-orbit-handwriting {
          font-family: 'Outfit', 'Caveat', 'Comic Sans MS', sans-serif;
          font-size: 1.55rem;
          font-weight: 800;
          color: #0284c7;
          letter-spacing: 0.5px;
          text-shadow: 0 1px 2px rgba(2, 132, 199, 0.12);
        }

        .mu-airplane-icon {
          color: #0284c7;
          fill: #0284c7;
          transform: rotate(45deg);
          filter: drop-shadow(0 2px 4px rgba(2, 132, 199, 0.25));
          animation: muFloat2 3s ease-in-out infinite;
        }

        /* Continuous Rotating Round Line (Refined, Thin & Crisp) */
        .mu-orbit-spin-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 410px;
          height: 410px;
          pointer-events: none;
          z-index: 2;
          animation: muSpinInfinite 25s linear infinite;
        }

        /* Central Circle Developer Workspace */
        .mu-orbit-center-circle {
          position: relative;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          overflow: hidden;
          background: #ffffff;
          border: 4px solid #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 4;
          animation: muPulseAura 4s ease-in-out infinite;
        }

        /* Orbit Badges (Compact, Sleek & Floating) */
        .mu-orbit-badge {
          position: absolute;
          background: #ffffff;
          border: 1px solid rgba(224, 242, 254, 0.95);
          border-radius: 10px;
          padding: 5px 11px 5px 6px;
          display: flex;
          align-items: center;
          gap: 7px;
          box-shadow: 0 6px 18px -3px rgba(2, 132, 199, 0.12), 0 2px 6px rgba(0, 0, 0, 0.03);
          z-index: 10;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease;
          white-space: nowrap;
          cursor: pointer;
        }

        .mu-badge-icon {
          width: 27px;
          height: 27px;
          border-radius: 7px;
          background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(2, 132, 199, 0.25);
        }

        .mu-badge-text {
          text-align: left;
          line-height: 1.2;
        }

        .mu-badge-title {
          font-size: 0.74rem;
          font-weight: 700;
          color: #0f172a;
        }

        .mu-badge-sub {
          font-size: 0.63rem;
          font-weight: 500;
          color: #64748b;
        }

        /* Exact coordinates around 410px circle with Independent Floating */
        .mu-badge-top {
          top: 14px;
          left: 50%;
          animation: muFloat1 4.5s ease-in-out infinite;
        }
        .mu-badge-top:hover {
          transform: translateX(-50%) translateY(-5px) scale(1.06) !important;
          box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.28);
          border-color: #38bdf8;
        }

        .mu-badge-top-right {
          top: 22%;
          right: -10px;
          animation: muFloat2 3.8s ease-in-out infinite 0.4s;
        }
        .mu-badge-top-right:hover {
          transform: translateY(-5px) scale(1.06) !important;
          box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.28);
          border-color: #38bdf8;
        }

        .mu-badge-bottom-right {
          bottom: 20%;
          right: -5px;
          animation: muFloat3 4.2s ease-in-out infinite 0.8s;
        }
        .mu-badge-bottom-right:hover {
          transform: translateY(-5px) scale(1.06) !important;
          box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.28);
          border-color: #38bdf8;
        }

        .mu-badge-bottom {
          bottom: 12px;
          left: 50%;
          animation: muFloat4 4.8s ease-in-out infinite 1.2s;
        }
        .mu-badge-bottom:hover {
          transform: translateX(-50%) translateY(5px) scale(1.06) !important;
          box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.28);
          border-color: #38bdf8;
        }

        .mu-badge-bottom-left {
          bottom: 20%;
          left: -5px;
          animation: muFloat5 3.9s ease-in-out infinite 0.6s;
        }
        .mu-badge-bottom-left:hover {
          transform: translateY(-5px) scale(1.06) !important;
          box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.28);
          border-color: #38bdf8;
        }

        .mu-badge-top-left {
          top: 22%;
          left: -10px;
          animation: muFloat6 4.4s ease-in-out infinite 0.2s;
        }
        .mu-badge-top-left:hover {
          transform: translateY(-5px) scale(1.06) !important;
          box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.28);
          border-color: #38bdf8;
        }

        @media (max-width: 600px) {
          .mu-orbit-container {
            width: 350px;
            height: 350px;
            transform: scale(0.78);
          }
        }

        /* Product Cards */
        .mu-product-card {
          background: #ffffff;
          border: 1.5px solid #eef2f6;
          border-radius: 14px;
          padding: 14px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mu-product-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 24px -5px rgba(2, 132, 199, 0.15);
          border-color: #7dd3fc !important;
        }
        .mu-product-card:hover .mu-card-arrow {
          transform: translateX(4px);
          color: #0284c7;
        }

        @media (max-width: 992px) {
          .mu-hero-row {
            flex-direction: column;
            text-align: center;
            gap: 40px;
          }
          .mu-hero-col-left {
            max-width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .mu-hero-btns {
            justify-content: center;
          }
          .mu-products-layout {
            flex-direction: column !important;
            gap: 30px !important;
          }
          .mu-products-left {
            max-width: 100% !important;
            text-align: center;
          }
          .mu-products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 600px) {
          .mu-products-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Decorative ambient background glows */}
      <div style={{ position: 'absolute', top: '5%', left: '15%', width: '380px', height: '380px', background: 'rgba(186, 230, 253, 0.35)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '15%', right: '10%', width: '420px', height: '420px', background: 'rgba(224, 242, 254, 0.45)', borderRadius: '50%', filter: 'blur(110px)', pointerEvents: 'none' }} />

      {/* ── 1. Hero Section (Matching Image 2) ── */}
      <section className="mu-hero-section">
        <div className="mu-hero-row">
          
          {/* LEFT COLUMN: Headline, Text, Action Buttons */}
          <div className="mu-hero-col-left">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <span style={{
                background: '#e0f2fe',
                color: '#0284c7',
                border: '1px solid rgba(2, 132, 199, 0.25)',
                padding: '6px 18px',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: '700',
                letterSpacing: '0.5px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0284c7' }} />
                Trusted IT Solutions for a Smarter Tomorrow
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
              style={{ 
                fontSize: 'clamp(2.4rem, 3.8vw, 3.5rem)', 
                fontWeight: '800', 
                lineHeight: '1.16', 
                marginTop: '20px', 
                marginBottom: '16px', 
                letterSpacing: '-1px', 
                color: '#0f172a' 
              }}
            >
              {heroData.heading ? (
                <>
                  {heroData.heading}<br />
                  <span style={{ color: '#0284c7' }}>{heroData.sub_heading || 'Complete Digital Solutions'}</span>
                </>
              ) : (
                <>
                  Software That Fits<br />
                  <span style={{ color: '#0284c7' }}>Your Business.</span><br />
                  Not the Other Way Around.
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
              style={{ fontSize: '1.12rem', color: '#475569', lineHeight: '1.65', maxWidth: '540px', margin: '0 0 32px' }}
            >
              {heroData.para || 'We build innovative, scalable and easy-to-use software solutions that help businesses grow, streamline operations and stay ahead in a digital world.'}
            </motion.p>

            <motion.div 
              className="mu-hero-btns"
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}
            >
              <button 
                className="mu-btn-primary"
                onClick={() => setShowDemoModal(true)}
              >
                <span>Request a Free Demo</span>
                <ArrowRight size={18} />
              </button>

              <button 
                className="mu-btn-secondary"
                onClick={() => {
                  const el = document.getElementById('mu-products-anchor');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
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
                <span>Explore Solutions</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Female Developer Workspace in Rotating Circular Orbit System (Matching Image 1) */}
          <motion.div 
            className="mu-hero-col-right"
            initial={{ opacity: 0, scale: 0.96 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="mu-orbit-container">
              {/* Top Handwriting Note: Ideas -> Code -> Growth + Paper Airplane with Flight Trail */}
              <div className="mu-orbit-title">
                <div className="mu-orbit-title-row">
                  <span className="mu-orbit-handwriting">Ideas &rarr; Code &rarr; Growth</span>
                  <Send size={22} className="mu-airplane-icon" />
                </div>
                {/* Dotted Flight Wave Trail */}
                <svg width="220" height="16" viewBox="0 0 220 16" fill="none" style={{ marginTop: '-4px', opacity: 0.8 }}>
                  <path d="M 5 11 Q 60 2, 120 9 T 205 6" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />
                </svg>
              </div>

              {/* Continuous Rotating Round Line with Glowing Comet Star */}
              <div className="mu-orbit-spin-ring">
                <svg width="410" height="410" viewBox="0 0 410 410" style={{ width: '100%', height: '100%', display: 'block' }}>
                  <defs>
                    <linearGradient id="muRefinedOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0284c7" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>

                    {/* Radial Glow for the Orbit Comet Star */}
                    <radialGradient id="muCometGlow">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="35%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="rgba(2, 132, 199, 0)" />
                    </radialGradient>
                  </defs>

                  {/* Ultra-thin, fine dashed orbit ring */}
                  <circle
                    cx="205"
                    cy="205"
                    r="192"
                    fill="none"
                    stroke="url(#muRefinedOrbit)"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    opacity="0.8"
                  />

                  {/* Primary Glowing Shooting Star on the Orbit Line */}
                  <circle cx="205" cy="13" r="8" fill="url(#muCometGlow)" />
                  <circle cx="205" cy="13" r="3" fill="#ffffff" />

                  {/* Secondary Glowing Star on Opposite Orbit */}
                  <circle cx="13" cy="205" r="7" fill="url(#muCometGlow)" opacity="0.8" />
                  <circle cx="13" cy="205" r="2.5" fill="#ffffff" />

                  {/* Fine satellite dots */}
                  <circle cx="397" cy="205" r="2.5" fill="#38bdf8" />
                  <circle cx="205" cy="397" r="2.5" fill="#0284c7" />
                </svg>
              </div>

              {/* Central Circle with Developer Illustration & Ambient Nucleus Aura */}
              <div className="mu-orbit-center-circle">
                <img 
                  src="/images/utilities_developer.jpg" 
                  alt="HyperInfoSoft Software Engineering & Business Utilities" 
                  style={{
                    width: '135%',
                    height: '135%',
                    objectFit: 'cover',
                    objectPosition: '56% 40%',
                    display: 'block'
                  }}
                />
              </div>

              {/* 1. Top Node: Web & Mobile Applications (Clickable with smooth scroll) */}
              <div 
                className="mu-orbit-badge mu-badge-top"
                onClick={() => document.getElementById('mu-products-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                title="Explore Web & Mobile Solutions"
              >
                <div className="mu-badge-icon">
                  <Code size={14} />
                </div>
                <div className="mu-badge-text">
                  <div className="mu-badge-title">Web & Mobile</div>
                  <div className="mu-badge-sub">Applications</div>
                </div>
              </div>

              {/* 2. Top-Right Node: Logistics Solutions */}
              <div 
                className="mu-orbit-badge mu-badge-top-right"
                onClick={() => document.getElementById('mu-products-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                title="Explore Logistics Solutions"
              >
                <div className="mu-badge-icon">
                  <Truck size={14} />
                </div>
                <div className="mu-badge-text">
                  <div className="mu-badge-title">Logistics</div>
                  <div className="mu-badge-sub">Solutions</div>
                </div>
              </div>

              {/* 3. Bottom-Right Node: E-commerce Solutions */}
              <div 
                className="mu-orbit-badge mu-badge-bottom-right"
                onClick={() => document.getElementById('mu-products-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                title="Explore E-commerce Solutions"
              >
                <div className="mu-badge-icon">
                  <ShoppingCart size={14} />
                </div>
                <div className="mu-badge-text">
                  <div className="mu-badge-title">E-commerce</div>
                  <div className="mu-badge-sub">Solutions</div>
                </div>
              </div>

              {/* 4. Bottom Node: Hospital Management */}
              <div 
                className="mu-orbit-badge mu-badge-bottom"
                onClick={() => document.getElementById('mu-products-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                title="Explore Hospital Management"
              >
                <div className="mu-badge-icon">
                  <HeartPulse size={14} />
                </div>
                <div className="mu-badge-text">
                  <div className="mu-badge-title">Hospital</div>
                  <div className="mu-badge-sub">Management</div>
                </div>
              </div>

              {/* 5. Bottom-Left Node: ERP & Business Software */}
              <div 
                className="mu-orbit-badge mu-badge-bottom-left"
                onClick={() => document.getElementById('mu-products-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                title="Explore ERP & Business Software"
              >
                <div className="mu-badge-icon">
                  <Layers size={14} />
                </div>
                <div className="mu-badge-text">
                  <div className="mu-badge-title">ERP & Business</div>
                  <div className="mu-badge-sub">Software</div>
                </div>
              </div>

              {/* 6. Top-Left Node: Cloud Solutions */}
              <div 
                className="mu-orbit-badge mu-badge-top-left"
                onClick={() => document.getElementById('mu-products-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                title="Explore Cloud Solutions"
              >
                <div className="mu-badge-icon">
                  <Cloud size={14} />
                </div>
                <div className="mu-badge-text">
                  <div className="mu-badge-title">Cloud</div>
                  <div className="mu-badge-sub">Solutions</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── 2. Quick Metrics Bar (Matching Image 2) ── */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }}
          style={{ 
            background: '#ffffff',
            border: '1.5px solid #e2e8f0',
            borderRadius: '24px',
            boxShadow: '0 16px 36px -8px rgba(2, 132, 199, 0.1), 0 2px 10px rgba(0, 0, 0, 0.02)',
            padding: '24px 36px',
            marginTop: '45px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}
        >
          {[
            { label: 'Projects Delivered', val: '500+', icon: <Rocket size={22} color="#0284c7" /> },
            { label: 'Happy Clients', val: '150+', icon: <Users size={22} color="#0284c7" /> },
            { label: 'Years of Experience', val: '15+', icon: <Calendar size={22} color="#0284c7" /> },
            { label: 'Industries Served', val: '12+', icon: <Layers size={22} color="#0284c7" /> },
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

      {/* ── 3. OUR PRODUCTS Section (Matching Image 2) ── */}
      <section id="mu-products-anchor" style={{ padding: '70px 24px 40px', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div className="mu-products-layout" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
          
          {/* Left Summary Box */}
          <div className="mu-products-left" style={{ flex: '0 0 320px', maxWidth: '320px' }}>
            <div style={{ 
              color: '#0284c7', 
              fontSize: '0.82rem', 
              fontWeight: 800, 
              letterSpacing: '2px', 
              textTransform: 'uppercase', 
              marginBottom: '10px' 
            }}>
              — OUR PRODUCTS
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 2.8vw, 2.4rem)', fontWeight: 800, color: '#0f172a', margin: '0 0 14px 0', lineHeight: 1.2 }}>
              Powerful Systems for Every Industry
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.98rem', lineHeight: 1.6, margin: '0 0 24px 0' }}>
              Smart, flexible and purpose-built solutions to simplify your business operations.
            </p>
            <button 
              onClick={() => navigate('/products')}
              style={{
                background: 'transparent',
                color: '#0284c7',
                border: '1.5px solid #0284c7',
                padding: '11px 24px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#0284c7';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#0284c7';
              }}
            >
              <span>View All Products</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right 8 Products Grid (4 x 2) */}
          <div className="mu-products-grid" style={{ 
            flex: 1, 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '14px' 
          }}>
            {PRODUCTS_GRID.map((prod) => (
              <div
                key={prod.id}
                className="mu-product-card"
                onClick={() => navigate(prod.path)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: prod.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {prod.icon}
                  </div>
                  <div style={{ overflow: 'hidden', textAlign: 'left', lineHeight: 1.25 }}>
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {prod.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {prod.sub}
                    </div>
                  </div>
                </div>
                <ArrowRight size={13} className="mu-card-arrow" style={{ color: '#94a3b8', transition: 'all 0.2s ease', flexShrink: 0 }} />
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Script Signature */}
        <div style={{ textAlign: 'right', marginTop: '30px', paddingRight: '20px' }}>
          <span className="mu-handwriting" style={{ color: '#0284c7', fontSize: '1.4rem', fontWeight: 700 }}>
            Better Software. Brighter Future.
          </span>
        </div>
      </section>

      {/* ── 4. The Modular Advantage (Light Modern Aesthetic) ── */}
      <section style={{ padding: '40px 24px 60px', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
            The Modular Advantage
          </h2>
          <p style={{ color: '#64748b', fontSize: '1rem', margin: 0 }}>
            Stop buying bloated suites. Start building targeted solutions.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <div style={{ background: '#ffffff', padding: '32px', borderRadius: '18px', border: '1.5px solid #eef2f6', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
            <div style={{ width: '48px', height: '48px', background: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '18px' }}>🧱</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>Pick Your Blocks</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
              Need an Inventory Tool but not HR? Just select the Inventory utility. Our micro-apps work independently, meaning you don't carry the weight of unused features.
            </p>
          </div>

          <div style={{ background: '#ffffff', padding: '32px', borderRadius: '18px', border: '1.5px solid #eef2f6', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
            <div style={{ width: '48px', height: '48px', background: '#d1fae5', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '18px' }}>🔌</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>Seamlessly Connect</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
              As your business grows, plug in more utilities on demand. They sync together automatically, creating a unified tech ecosystem built for your process.
            </p>
          </div>

          <div style={{ background: '#ffffff', padding: '32px', borderRadius: '18px', border: '1.5px solid #eef2f6', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
            <div style={{ width: '48px', height: '48px', background: '#e0e7ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '18px' }}>💸</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>Pay As You Use</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
              Drastically reduce your IT budget. Why pay for expensive monolithic suites when you can subscribe only to the micro-tools your operations require?
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. Request Free Demo Modal ── */}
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
                Request Software Demo
              </h3>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '22px' }}>
              Experience HyperInfoSoft industry solutions tailored to your workflow.
            </p>

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Your Full Name</label>
                <input
                  type="text" required placeholder="e.g. Rahul Sharma"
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
                  type="text" placeholder="e.g. Apex Logistics Ltd"
                  value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Expected Requirements</label>
                <textarea
                  rows={3} placeholder="Tell us about the software modules or workflow you want to optimize..."
                  value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: '0.92rem', outline: 'none', resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowDemoModal(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '11px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600 }}>
                  Cancel
                </button>
                <button type="submit" style={{ background: 'linear-gradient(135deg, #0284c7, #0369a1)', color: '#fff', border: 'none', padding: '11px 24px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 14px rgba(2,132,199,0.35)' }}>
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
