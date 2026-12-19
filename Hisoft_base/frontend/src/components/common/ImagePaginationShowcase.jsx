import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const DEFAULT_SLIDES = [
  {
    step: '01',
    category: 'Enterprise ERP Suite',
    title: 'Integrated Business Operations & Financial Management',
    desc: 'Centralize multi-branch inventory, GST billing, general ledger accounting, and purchase workflows into one synchronized enterprise command center.',
    points: [
      'Automated GST 2.0 e-Invoicing & E-Way direct portal generation',
      'Real-time multi-warehouse stock reconciliation and valuation',
      'End-to-end audit trail with tamper-proof role-based approvals'
    ],
    ctaText: 'Explore ERP Modules',
    ctaLink: '/products',
    image: '/images/erp_dashboard_showcase.jpg',
    badge: 'Core Operations'
  },
  {
    step: '02',
    category: 'Smart Manufacturing & Shop Floor',
    title: 'Factory Automation, Lay Planning & Production BOM',
    desc: 'Purpose-engineered for Indian process manufacturing, garment apparel, and engineering plants. Track cut orders, karigar piece-rate wages, and eliminate fabric roll wastage.',
    points: [
      'Automated size-ratio markers & roll shrinkage optimization',
      'QR Barcode scanning for piece-rate karigar wage registers',
      'Live machine status, operator efficiency, and scrap reduction'
    ],
    ctaText: 'View Manufacturing ERP',
    ctaLink: '/products/his-simple-erp-garment',
    image: '/images/industrial_erp_showcase.jpg',
    badge: 'Shop Floor Automation'
  },
  {
    step: '03',
    category: 'Web & Mobile Ecosystem',
    title: 'Cross-Platform Applications for Field & Executive Visibility',
    desc: 'Extend your enterprise power to warehouse supervisors, sales teams on the road, and company executives with lightning-fast iOS, Android, and web portals.',
    points: [
      'Offline-first mobile dispatch & barcode scanner support',
      'Executive KPI mobile dashboard with push alerts for overdue accounts',
      'Zero latency cloud synchronization with central database'
    ],
    ctaText: 'Discover Mobile Apps',
    ctaLink: '/services',
    image: '/images/web_mobile_app_showcase.jpg',
    badge: 'Omnichannel Mobility'
  },
  {
    step: '04',
    category: 'AI & Predictive Analytics',
    title: 'Intelligent Demand Forecasting & OCR Automation',
    desc: 'Harness the power of AI to forecast seasonal stock spikes, extract line items from supplier PDF invoices with OCR, and automate bank reconciliation with 98% accuracy.',
    points: [
      'Predictive machine-learning stock reorder recommendations',
      'Smart OCR scanner converts paper invoices into digital vouchers',
      'Automated anomaly detection across high-volume transactions'
    ],
    ctaText: 'See AI Capabilities',
    ctaLink: '/products',
    image: '/images/ai_solutions_showcase.jpg',
    badge: 'AI Copilot'
  },
  {
    step: '05',
    category: 'Cloud Infrastructure & High Availability',
    title: 'Zero Downtime Architecture with High-Speed Microservices',
    desc: 'Enterprise security, automated daily snapshots, and microservices architecture designed to process millions of transactions without slowdowns or single points of failure.',
    points: [
      '99.98% high-availability cloud infrastructure with auto-failover',
      'End-to-end SSL/TLS 256-bit encryption with isolated multi-tenancy',
      'Universal REST API gateway connecting SAP, Tally, and custom portals'
    ],
    ctaText: 'Explore Architecture',
    ctaLink: '/contact',
    image: '/images/unified_enterprise_architecture.jpg',
    badge: 'Enterprise Cloud'
  }
];

export default function ImagePaginationShowcase({ slides = DEFAULT_SLIDES, title, subtitle }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();

  const currentSlide = slides[currentIndex];

  // Auto-advance every 6 seconds if user is not hovering
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, slides.length]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleSelect = (idx) => {
    setIsAutoPlaying(false);
    setCurrentIndex(idx);
  };

  return (
    <section 
      style={{ 
        padding: '44px 0', 
        background: '#ffffff', 
        borderBottom: '1px solid #e2e8f0',
        borderTop: '1px solid #e2e8f0',
        position: 'relative'
      }}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <style>{`
        .ips-badge-label {
          display: none;
        }
        @media (min-width: 768px) {
          .ips-badge-label {
            display: inline;
          }
        }
      `}</style>
      <div className="his-about-container" style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 40px' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 20px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#0067b8',
            fontWeight: 700,
            fontSize: '0.76rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '8px'
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#0067b8' }} />
            {subtitle || 'Platform Capabilities Showcase'}
          </div>
          <h2 style={{ 
            fontSize: 'clamp(1.5rem, 2.2vw, 1.85rem)', 
            fontWeight: 800, 
            color: '#0f172a', 
            letterSpacing: '-0.02em', 
            lineHeight: 1.25 
          }}>
            {title || 'Experience Enterprise Technology in Action'}
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '8px' }}>
            Click through the pagination numbers below to view our end-to-end digital solutions and real software workflows.
          </p>
        </div>

        {/* 5Exceptions-Style Pagination Number Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          background: '#f8fafc',
          padding: '12px 20px',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          marginBottom: '32px'
        }}>
          {/* Numbers list: 01, 02, 03, 04, 05 */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            {slides.map((s, idx) => {
              const isActive = currentIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  style={{
                    background: isActive ? '#0067b8' : '#ffffff',
                    color: isActive ? '#ffffff' : '#334155',
                    border: isActive ? '1px solid #0067b8' : '1px solid #cbd5e1',
                    padding: '8px 18px',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(0, 103, 184, 0.25)' : 'none'
                  }}
                >
                  <span>{s.step}</span>
                  <span 
                    className="ips-badge-label"
                    style={{ 
                      fontSize: '0.78rem', 
                      fontWeight: 600, 
                      color: isActive ? 'rgba(255,255,255,0.9)' : '#64748b'
                    }}
                  >
                    {s.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Navigation Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
              {currentSlide.step} / 0{slides.length}
            </span>

            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={handlePrev}
                aria-label="Previous Slide"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '1rem',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
                onMouseOut={(e) => e.currentTarget.style.background = '#ffffff'}
              >
                ‹
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Slide"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#0067b8',
                  border: '1px solid #0067b8',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '1rem',
                  boxShadow: '0 2px 8px rgba(0, 103, 184, 0.25)',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#005a9e'}
                onMouseOut={(e) => e.currentTarget.style.background = '#0067b8'}
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* Main Paginated Slide Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(320px, 1.1fr) minmax(360px, 1.3fr)',
              gap: '40px',
              background: '#f8fafc',
              borderRadius: '20px',
              padding: '36px 40px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 12px 30px -8px rgba(0, 0, 0, 0.06)',
              alignItems: 'center'
            }}
          >
            {/* Left Content Column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <span style={{
                  background: '#eff6ff',
                  color: '#0067b8',
                  border: '1px solid #bfdbfe',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  textTransform: 'uppercase'
                }}>
                  {currentSlide.category}
                </span>
                <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                  Step {currentSlide.step}
                </span>
              </div>

              <h3 style={{ 
                fontSize: '1.85rem', 
                fontWeight: 800, 
                color: '#0f172a', 
                marginBottom: '16px', 
                lineHeight: 1.25,
                letterSpacing: '-0.015em'
              }}>
                {currentSlide.title}
              </h3>

              <p style={{ fontSize: '1.02rem', color: '#475569', lineHeight: 1.7, marginBottom: '24px' }}>
                {currentSlide.desc}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
                {currentSlide.points.map((pt, pIdx) => (
                  <div key={pIdx} style={{ display: 'flex', alignItems: 'start', gap: '10px', color: '#334155', fontSize: '0.94rem', lineHeight: 1.5 }}>
                    <span style={{ color: '#16a34a', fontWeight: 800, fontSize: '1.1rem', lineHeight: 1 }}>✓</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  onClick={() => navigate(currentSlide.ctaLink)}
                  style={{
                    background: '#0067b8',
                    color: '#ffffff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0, 103, 184, 0.25)',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#005a9e'}
                  onMouseOut={(e) => e.currentTarget.style.background = '#0067b8'}
                >
                  {currentSlide.ctaText} ➔
                </button>

                <button
                  onClick={handleNext}
                  style={{
                    background: 'transparent',
                    color: '#0067b8',
                    border: '1px solid #bfdbfe',
                    padding: '11px 20px',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#eff6ff'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  Next Image Slide ({slides[(currentIndex + 1) % slides.length].step})
                </button>
              </div>
            </div>

            {/* Right REAL High-Resolution Image Container */}
            <div style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 16px 36px -10px rgba(15, 23, 42, 0.15)',
              border: '1px solid #cbd5e1',
              background: '#0f172a',
              aspectRatio: '16 / 10'
            }}>
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.5s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />

              {/* Floating Image Label Pill */}
              <div style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(8px)',
                color: '#ffffff',
                padding: '10px 16px',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid rgba(255, 255, 255, 0.15)'
              }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>
                  {currentSlide.title}
                </div>
                <span style={{ 
                  background: 'rgba(16, 185, 129, 0.2)', 
                  color: '#34d399', 
                  fontSize: '0.72rem', 
                  fontWeight: 700, 
                  padding: '2px 8px', 
                  borderRadius: '4px',
                  border: '1px solid rgba(16, 185, 129, 0.4)' 
                }}>
                  Live Enterprise Module
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
