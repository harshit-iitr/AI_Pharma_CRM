import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { services } from '../data/services.js';
import { industries } from '../data/industries.js';
import testimonials from '../data/testimonials.js';
import SEO from '../components/common/SEO.jsx';
import EcosystemSection from '../components/home/EcosystemSection.jsx';
import BentoGrid from '../components/home/BentoGrid.jsx';
import MagneticSpotlight from '../components/home/MagneticSpotlight.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import ParticleBackground from '../components/home/ParticleBackground.jsx';
import TechMarquee from '../components/home/TechMarquee.jsx';
import InteractiveRoiSection from '../components/home/InteractiveRoiSection.jsx';
import { Check, X, ArrowRight, ChevronLeft, ChevronRight, Phone, Mail, MapPin } from 'lucide-react';
import { usePageContent } from '../lib/usePageContent.js';

/* ──────────────────────────────────────────
   ANIMATED COUNTER HOOK
────────────────────────────────────────── */
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* ──────────────────────────────────────────
   1. MICROSOFT DYNAMICS 365 STYLE HERO (Section 1)
────────────────────────────────────────── */
function HeroSection({ navigate, data }) {
  const badge = data?.items?.badge || data?.brief || '✨ Next-Gen IT Solutions & Enterprise Software v5.0';
  const heading = data?.heading || 'Technology & Software.';
  const subHeading = data?.sub_heading || 'Built for Your Industry.';
  const desc = data?.para || 'Technology that works the way your business works. HyperInfoSoft creates industry-focused software solutions designed around your processes, challenges, and growth goals.';
  const primaryBtnText = data?.items?.primary_btn_text || data?.short_description || 'Get a Free Consultation';
  const primaryBtnLink = data?.items?.primary_btn_link || '/contact';
  const secondaryBtnText = data?.items?.secondary_btn_text || data?.detailed_description || 'Explore Solutions';
  const secondaryBtnLink = data?.items?.secondary_btn_link || '/enterprise';
  const trustText = data?.items?.trust_text || '150+ businesses across India trust HyperInfoSoft';

  return (
    <section className="ms-hero" style={{ position: 'relative', overflow: 'hidden' }}>
      <ParticleBackground />

      <div className="container ms-hero-container">
        {/* LEFT — Text */}
        <div className="ms-hero-left">
          <motion.div
            className="ms-hero-pill-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="ms-pill-dot" /> {badge}
          </motion.div>

          <motion.h1
            className="ms-hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {heading}<br />
            <span className="ms-hero-title-highlight">{subHeading}</span>
          </motion.h1>

          <motion.p
            className="ms-hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {desc}
          </motion.p>

          <motion.div
            className="ms-hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <button className="ms-btn-primary" onClick={() => navigate(primaryBtnLink)}>
              {primaryBtnText}
            </button>
            <button className="ms-btn-outline" onClick={() => navigate(secondaryBtnLink)}>
              {secondaryBtnText}
            </button>
          </motion.div>

          {/* Trust row */}
          <motion.div
            className="ms-hero-trust-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            <div className="ms-trust-avatars">
              {['SK', 'RP', 'AJ', 'VS', 'MG'].map((a, i) => (
                <div key={i} className="ms-trust-av" style={{ marginLeft: i > 0 ? '-10px' : 0, zIndex: 10 - i }}>
                  {a}
                </div>
              ))}
            </div>
            <span className="ms-trust-text">{trustText}</span>
          </motion.div>
        </div>

        {/* RIGHT — Orbital visual */}
        <motion.div
          className="ms-hero-right"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="ms-orbital-canvas">
            {/* Center Ping Ripples */}
            <motion.div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '96px',
                height: '96px',
                margin: '-48px 0 0 -48px',
                borderRadius: '50%',
                border: '2px solid rgba(37, 99, 235, 0.35)',
                pointerEvents: 'none'
              }}
              animate={{ scale: [1, 1.55, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '96px',
                height: '96px',
                margin: '-48px 0 0 -48px',
                borderRadius: '50%',
                border: '1.5px solid rgba(99, 102, 241, 0.25)',
                pointerEvents: 'none'
              }}
              animate={{ scale: [1, 1.85, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />

            {/* Central hub */}
            <div
              className="ms-orbital-hub"
              style={{
                width: '96px',
                height: '96px',
                background: 'linear-gradient(135deg, #ffffff 0%, #f4f8ff 100%)',
                boxShadow: '0 12px 35px rgba(26, 86, 219, 0.22), 0 0 0 1px rgba(26, 86, 219, 0.12), inset 0 1px 2px rgba(255, 255, 255, 0.9)',
                border: 'none',
                zIndex: 20
              }}
            >
              <div className="ms-hub-inner" style={{ textAlign: 'center' }}>
                <img
                  src="/logo.png"
                  alt="HyperInfoSoft Logo"
                  style={{ width: '26px', height: '26px', objectFit: 'contain', filter: 'drop-shadow(0 2px 6px rgba(26, 86, 219, 0.2))' }}
                />
                <span style={{ fontSize: '0.66rem', fontWeight: 800, color: '#1e3a8a', letterSpacing: '0.02em', marginTop: '2px' }}>
                  HiSoft ERP
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '1px' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 6px #10b981' }} />
                  <span style={{ fontSize: '0.52rem', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Connected
                  </span>
                </div>
              </div>
            </div>

            {/* Orbit background rings */}
            <div className="ms-ring ms-ring-1" />
            <div className="ms-ring ms-ring-2" />
            <div className="ms-ring ms-ring-3" />

            {/* Synchronized 360° Circular Orbit Ring (Proper Round Distribution) */}
            <motion.div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '350px',
                height: '350px',
                margin: '-175px 0 0 -175px',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: 15
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            >
              {/* Radial connector spokes to each module */}
              <svg
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '350px',
                  height: '350px',
                  pointerEvents: 'none'
                }}
              >
                {[0, 60, 120, 180, 240, 300].map((angle, idx) => {
                  const rad = (angle - 90) * (Math.PI / 180);
                  const x = 175 + 175 * Math.cos(rad);
                  const y = 175 + 175 * Math.sin(rad);
                  return (
                    <line
                      key={idx}
                      x1={175}
                      y1={175}
                      x2={x}
                      y2={y}
                      stroke="rgba(99, 102, 241, 0.2)"
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                    />
                  );
                })}
              </svg>

              {[
                { label: 'Operations', icon: '⚙️', color: '#2563eb', bg: '#eff6ff', angle: 0 },
                { label: 'CRM', icon: '🤝', color: '#d97706', bg: '#fffbeb', angle: 60 },
                { label: 'AI & Cloud', icon: '🤖', color: '#0284c7', bg: '#f0f9ff', angle: 120 },
                { label: 'Finance', icon: '💰', color: '#7c3aed', bg: '#faf5ff', angle: 180 },
                { label: 'Inventory', icon: '📦', color: '#059669', bg: '#ecfdf5', angle: 240 },
                { label: 'HRMS', icon: '👥', color: '#e11d48', bg: '#fff1f2', angle: 300 },
              ].map((mod) => {
                // Exact trigonometric coordinates on 350px circle (Radius = 175px)
                const rad = (mod.angle - 90) * (Math.PI / 180);
                const left = 175 + 175 * Math.cos(rad);
                const top = 175 + 175 * Math.sin(rad);

                return (
                  <div
                    key={mod.label}
                    style={{
                      position: 'absolute',
                      left: `${left}px`,
                      top: `${top}px`,
                      transform: 'translate(-50%, -50%)',
                      pointerEvents: 'auto'
                    }}
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                      style={{
                        background: 'rgba(255, 255, 255, 0.95)',
                        border: `1.5px solid ${mod.color}35`,
                        borderRadius: '9999px',
                        padding: '6px 14px 6px 7px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        whiteSpace: 'nowrap',
                        boxShadow: `0 8px 24px -4px rgba(15, 23, 42, 0.08), 0 0 16px -2px ${mod.color}25, inset 0 1px 1px rgba(255, 255, 255, 0.95)`,
                        backdropFilter: 'blur(14px)',
                        cursor: 'pointer',
                        userSelect: 'none',
                        transition: 'border-color 0.2s ease'
                      }}
                      whileHover={{
                        scale: 1.12,
                        boxShadow: `0 12px 30px -4px rgba(15, 23, 42, 0.15), 0 0 24px ${mod.color}45`,
                        borderColor: mod.color
                      }}
                    >
                      <div
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          backgroundColor: mod.bg,
                          border: `1px solid ${mod.color}30`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.9rem',
                          flexShrink: 0
                        }}
                      >
                        {mod.icon}
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.01em' }}>
                        {mod.label}
                      </span>
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: mod.color,
                          boxShadow: `0 0 6px ${mod.color}`,
                          flexShrink: 0
                        }}
                      />
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   2. LOGO MARQUEE (Section 2 - Trust)
────────────────────────────────────────── */
function TrustedBySection() {
  return null;
}

/* ──────────────────────────────────────────
   3. STATS STRIP (Section 2 & 27 - Results)
────────────────────────────────────────── */
function StatsSection({ data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  
  const defaultStats = [
    { value: 200, suffix: '+', label: 'Projects Delivered' },
    { value: 50, suffix: '+', label: 'Active Enterprise Clients' },
    { value: 20, suffix: '+', label: 'Years of Experience' },
    { value: 12, suffix: '', label: 'Industries Served' },
  ];

  const rawStats = (data?.items && Array.isArray(data.items) && data.items.length > 0)
    ? data.items
    : defaultStats;

  const stats = rawStats.map(s => ({
    ...s,
    numericVal: parseInt(s.value, 10) || 0
  }));

  function Counter({ target, suffix, start }) {
    const count = useCounter(target, 1800, start);
    return <span>{count}{suffix}</span>;
  }

  return (
    <section ref={ref} style={{ 
      padding: '24px 0', 
      background: '#ffffff', 
      borderTop: '1px solid #e2e8f0', 
      borderBottom: '1px solid #e2e8f0' 
    }}>
      <div className="container" style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          alignItems: 'center' 
        }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              style={{
                textAlign: 'center',
                padding: '6px 16px',
                borderRight: i < 3 ? '1px solid #e2e8f0' : 'none'
              }}
            >
              <div style={{ 
                fontSize: '1.9rem', 
                fontWeight: 800, 
                color: '#0f172a', 
                letterSpacing: '-0.03em', 
                lineHeight: 1.1,
                marginBottom: '2px'
              }}>
                {s.numericVal > 0 ? (
                  <Counter target={s.numericVal} suffix={s.suffix} start={isInView} />
                ) : (
                  <span>{s.value}{s.suffix}</span>
                )}
              </div>
              <div style={{ 
                fontSize: '0.8rem', 
                fontWeight: 600, 
                color: '#64748b', 
                letterSpacing: '0.01em' 
              }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   4. WHAT WE DO & MODULAR SOLUTIONS (Section 3 & 5)
────────────────────────────────────────── */
function UtilitiesGridSection({ navigate }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const solutionsList = [
    { icon: '🏭', name: 'ERP Solutions', desc: 'Unify business operations, resources, finance & inventory', path: '/enterprise' },
    { icon: '🤝', name: 'CRM Solutions', desc: 'Manage customer relationships, leads & sales pipeline', path: '/services/crm-development' },
    { icon: '🌐', name: 'Web Applications', desc: 'Secure, scalable applications built for internal & external users', path: '/services/web-development' },
    { icon: '📱', name: 'Mobile Applications', desc: 'Android, iOS, and cross-platform apps connected to operations', path: '/services/mobile-app-development' },
    { icon: '☁️', name: 'Cloud Solutions', desc: 'Modernize infrastructure with high availability and scalability', path: '/services/cloud-solutions' },
    { icon: '🤖', name: 'AI Solutions', desc: 'Intelligent automation, predictive analytics & AI assistants', path: '/services/ai-solutions' },
    { icon: '👥', name: 'HRMS Solutions', desc: 'Centralize employees, attendance, leave & payroll management', path: '/services/hrms-solutions' },
    { icon: '🛒', name: 'E-Commerce Platforms', desc: 'Catalogs, checkout, payment integrations & inventory sync', path: '/services/e-commerce-development' },
  ];

  return (
    <section className="section" ref={ref} style={{ background: 'var(--bg-light)', padding: '80px 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
      <div className="container">
        <motion.div
          className="ms-section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <p className="ms-section-eyebrow" style={{ color: '#2563eb', fontWeight: 700, letterSpacing: '1px', marginBottom: '12px' }}>
            WHAT WE DO • OUR SOLUTIONS
          </p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '16px' }}>
            From Business Challenges to Digital Solutions
          </h2>
          <p className="lead center" style={{ color: 'var(--text-medium)', maxWidth: '750px', margin: '0 auto', fontSize: '1.15rem' }}>
            One technology partner for your complete digital journey. Flexible technology for every stage of your business.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          {solutionsList.map((u, i) => (
            <motion.div
              key={i}
              onClick={() => navigate(u.path)}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              style={{ background: 'var(--bg-white)', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}
              whileHover={{ y: -4, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', borderColor: '#93c5fd' }}
            >
              <div style={{ background: '#eff6ff', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>
                {u.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.08rem', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '4px' }}>{u.name}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-light)', lineHeight: 1.45 }}>{u.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button onClick={() => navigate('/services')} className="ms-btn-outline" style={{ background: 'var(--bg-white)' }}>
            Explore All Solutions →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   5. PRODUCTS SHOWCASE (Sections 6 & 7 - HiSoft ERP Suite)
────────────────────────────────────────── */
function ProductsShowcase({ navigate }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const productCards = [
    { id: 'his-simple-erp-garment', icon: '🧵', title: 'HiSoft Garment ERP', tagline: 'Order costing, cutting, bundle tracking & export production.', color: '#1a56db', clients: '35+' },
    { id: 'his-simple-erp-pharma', icon: '💊', title: 'HiSoft Pharma ERP', tagline: 'Batch control, expiry management & wholesale distribution.', color: '#057a55', clients: '28+' },
    { id: 'his-transport', icon: '🚛', title: 'HiSoft Transport ERP', tagline: 'LR / Bilty generation, freight logistics & trip management.', color: '#c27803', clients: '18+' },
    { id: 'his-restaurant', icon: '🍽️', title: 'HiSoft Restaurant ERP', tagline: 'Table layout, touch KOT billing & inventory recipe stock.', color: '#7c3aed', clients: '15+' },
    { id: 'his-retail', icon: '🏪', title: 'HiSoft Retail & POS', tagline: 'High-speed barcode checkout, loyalty & multi-branch sync.', color: '#0ea5e9', clients: '42+' },
    { id: 'his-cab', icon: '🚖', title: 'HiSoft Cab System', tagline: 'Booking dispatch, duty slips & corporate billing ledger.', color: '#f97316', clients: '6+' },
  ];

  return (
    <section className="ms-products-section" style={{ padding: '32px 0 48px' }} ref={ref}>
      <div className="container">
        <motion.div
          className="ms-section-header"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="ms-section-eyebrow">ERP SOLUTIONS</p>
          <h2>HiSoft Custom ERP Suite</h2>
          <p className="lead center" style={{ fontSize: '0.88rem', maxWidth: '640px', margin: '0 auto', color: '#64748b' }}>
            One connected platform for the way your business operates. Customizable ERP ecosystem designed around your industry's workflows, operational requirements, and growth objectives.
          </p>
        </motion.div>

        <div className="ms-products-grid">
          {productCards.map((p, i) => (
            <motion.div
              key={p.id}
              className="ms-product-card"
              onClick={() => navigate(`/products/${p.id}`)}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className="ms-product-icon-wrap" style={{ background: `${p.color}12` }}>
                <span style={{ fontSize: '1.35rem' }}>{p.icon}</span>
              </div>
              <h3 className="ms-product-title">{p.title}</h3>
              <p className="ms-product-tagline">{p.tagline}</p>
              <div className="ms-product-footer">
                <span className="ms-product-clients" style={{ color: p.color }}>{p.clients} clients active</span>
                <span className="ms-product-arrow">→</span>
              </div>
              {/* Bottom color border */}
              <div className="ms-product-color-bar" style={{ background: p.color }} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="ms-btn-outline-dark" onClick={() => navigate('/enterprise')}>
            Explore HiSoft ERP Suite →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   6. ENTERPRISE SERVICES (Sections 4 & 8–18)
────────────────────────────────────────── */
function ServicesSection({ navigate }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const serviceHighlights = services.slice(0, 6);

  return (
    <section className="ms-services-section section" ref={ref}>
      <div className="container">
        <motion.div
          className="ms-section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="ms-section-eyebrow">ENTERPRISE SERVICES</p>
          <h2>Engineering Software Around Your Industry</h2>
          <p className="lead center">
            Purpose-built technology for complex business environments. Robust digital systems around industry-specific processes and objectives.
          </p>
        </motion.div>

        <div className="ms-services-grid">
          {serviceHighlights.map((svc, i) => (
            <motion.div
              key={svc.id}
              className="ms-service-card"
              onClick={() => navigate(`/services/${svc.id}`)}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
            >
              <div className="ms-svc-icon" style={{ background: svc.colorBg, color: svc.color }}>
                {svc.icon}
              </div>
              <h4 className="ms-svc-title">{svc.title}</h4>
              <p className="ms-svc-desc">{svc.shortDesc}</p>
              <span className="ms-svc-link" style={{ color: svc.color }}>Learn more →</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="ms-btn-primary" onClick={() => navigate('/services')}>See all services</button>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   7. WHY CHOOSE US (Section 23 - Why HyperInfoSoft + Laptop Dashboard)
────────────────────────────────────────── */
function WhyChooseSection({ navigate, data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeDashTab, setActiveDashTab] = useState('Overview');

  const subHeading = data?.sub_heading || 'WHY HYPERINFOSOFT';
  const heading = data?.heading || 'Why Businesses Choose HyperInfoSoft';
  const desc = data?.para || 'Because software should solve business problems—not create new ones. We combine business understanding, technical expertise, and long-term support to deliver technology that creates practical value.';

  const defaultSteps = [
    {
      num: '1',
      title: 'Built Around Your Business',
      desc: 'We start with your processes and requirements instead of forcing your organization into a predefined template.'
    },
    {
      num: '2',
      title: 'Industry-Focused Thinking',
      desc: 'Our solutions address the operational realities and workflows of specific business environments.'
    },
    {
      num: '3',
      title: 'Scalable Technology',
      desc: 'We build solutions with the flexibility to support changing requirements, integrations, and future growth.'
    }
  ];

  const steps = (data?.items && Array.isArray(data.items) && data.items.length > 0)
    ? data.items.map((it, idx) => ({
        num: String(idx + 1),
        title: it.title || it.heading || '',
        desc: it.desc || it.para || ''
      }))
    : defaultSteps;

  return (
    <section className="ms-why-section section" ref={ref} style={{ background: '#e8f4fc', padding: '80px 0 88px' }}>
      <div className="container" style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '56px', alignItems: 'center' }}>
          
          {/* Left Column: Heading & Connected Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p style={{ color: '#0070ba', fontSize: '0.82rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
              {subHeading}
            </p>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.65rem)', fontWeight: 900, color: '#0b2341', letterSpacing: '-0.025em', lineHeight: 1.18, margin: '0 0 16px' }}>
              {heading}
            </h2>
            <p style={{ fontSize: '1.02rem', color: '#47627d', lineHeight: 1.6, margin: '0 0 36px', maxWidth: '520px' }}>
              {desc}
            </p>

            {/* Connected Vertical Timeline List */}
            <div style={{ position: 'relative', paddingLeft: '56px', marginBottom: '36px' }}>
              {/* Vertical Dashed Line */}
              <div 
                style={{ 
                  position: 'absolute', 
                  left: '17px', 
                  top: '20px', 
                  bottom: '24px', 
                  width: '2px', 
                  borderLeft: '2px dashed rgba(2, 132, 199, 0.45)' 
                }} 
              />

              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  style={{ position: 'relative', marginBottom: i === steps.length - 1 ? 0 : '32px' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.45 }}
                >
                  {/* Step Number Circle (Theme Sky Blue) */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-56px',
                      top: '0px',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #0070ba 0%, #0284c7 100%)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0, 112, 186, 0.28)',
                      zIndex: 2
                    }}
                  >
                    {step.num}
                  </div>

                  <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem', fontWeight: 800, color: '#0b2341', letterSpacing: '-0.015em' }}>
                    {step.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: '#4a627a', lineHeight: 1.55 }}>
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button className="ms-btn-primary" onClick={() => navigate('/contact')}>Get Consultation</button>
              <button className="ms-btn-outline-dark" onClick={() => navigate('/portfolio')}>View Success Stories</button>
            </div>
          </motion.div>

          {/* Right Column: Sleek Laptop Mockup with Live Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Laptop Bezel Frame */}
            <div
              style={{
                background: '#111827',
                borderRadius: '20px 20px 4px 4px',
                padding: '12px 12px 0 12px',
                boxShadow: '0 30px 60px -15px rgba(11, 35, 65, 0.22), 0 0 0 1px rgba(0, 0, 0, 0.1)',
                position: 'relative'
              }}
            >
              {/* Top Camera Dot */}
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#374151',
                  margin: '0 auto 8px',
                  boxShadow: 'inset 0 0 2px rgba(0,0,0,0.8)'
                }}
              />

              {/* White Screen Canvas */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: '8px 8px 0 0',
                  padding: '24px 28px 26px',
                  overflow: 'hidden'
                }}
              >
                {/* Header Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  <span style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b2341' }}>
                    Business Dashboard
                  </span>
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', letterSpacing: '0.04em' }}>
                    ● LIVE INTERACTIVE
                  </span>
                </div>

                {/* Tabs Bar */}
                <div style={{ display: 'flex', gap: '22px', borderBottom: '1px solid #e2e8f0', marginBottom: '22px' }}>
                  {['Overview', 'Finance', 'Inventory'].map(tab => {
                    const isActive = activeDashTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveDashTab(tab)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          padding: '8px 2px 10px',
                          color: isActive ? '#0070ba' : '#64748b',
                          borderBottom: isActive ? '2.5px solid #0070ba' : '2.5px solid transparent',
                          fontWeight: isActive ? 800 : 600,
                          fontSize: '0.92rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          position: 'relative',
                          bottom: '-1px'
                        }}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* 4 KPI Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '28px' }}>
                  {[
                    { value: '₹1.8L', trend: '+14%', up: true },
                    { value: '₹68L', trend: '+5%', up: true },
                    { value: '47', trend: '-3', up: false },
                    { value: '₹12L', trend: '-8%', up: false },
                  ].map((k, idx) => (
                    <div key={idx}>
                      <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b2341', lineHeight: 1.1 }}>
                        {k.value}
                      </div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: k.up ? '#16a34a' : '#ef4444', marginTop: '2px' }}>
                        {k.trend}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Donut Chart + Legend Row (Theme Sky Blue) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '20px', padding: '8px 10px 4px' }}>
                  {/* SVG Donut Chart */}
                  <div style={{ position: 'relative', width: '150px', height: '150px', flexShrink: 0 }}>
                    <svg viewBox="0 0 160 160" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                      {/* Segment 1: Overview - 52% (color: #0284c7) */}
                      <circle
                        cx="80"
                        cy="80"
                        r="55"
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="24"
                        strokeDasharray="175.7 169.87"
                        strokeDashoffset="0"
                      />
                      {/* Segment 2: Finance - 28% (color: #7dd3fc) */}
                      <circle
                        cx="80"
                        cy="80"
                        r="55"
                        fill="none"
                        stroke="#7dd3fc"
                        strokeWidth="24"
                        strokeDasharray="92.76 252.81"
                        strokeDashoffset="-179.7"
                      />
                      {/* Segment 3: Inventory - 20% (color: #0f2942) */}
                      <circle
                        cx="80"
                        cy="80"
                        r="55"
                        fill="none"
                        stroke="#0f2942"
                        strokeWidth="24"
                        strokeDasharray="65.11 280.46"
                        strokeDashoffset="-276.45"
                      />
                    </svg>

                    {/* Center Text inside Donut */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        pointerEvents: 'none'
                      }}
                    >
                      <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b2341' }}>
                        {activeDashTab === 'Overview' ? '₹1.8L' : activeDashTab === 'Finance' ? '₹24.5L' : '4.8k'}
                      </span>
                    </div>
                  </div>

                  {/* Legend Items */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: '#0284c7' }} />
                      <span style={{ fontSize: '0.94rem', fontWeight: 700, color: '#0b2341' }}>Overview</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: '#7dd3fc' }} />
                      <span style={{ fontSize: '0.94rem', fontWeight: 700, color: '#0b2341' }}>Finance</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: '#0f2942' }} />
                      <span style={{ fontSize: '0.94rem', fontWeight: 700, color: '#0b2341' }}>Inventory</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base/Stand with Trackpad Notch */}
            <div
              style={{
                height: '14px',
                background: 'linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)',
                borderRadius: '0 0 16px 16px',
                margin: '0 -16px',
                position: 'relative',
                boxShadow: '0 18px 30px -8px rgba(11, 35, 65, 0.18)'
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '5px',
                  backgroundColor: '#94a3b8',
                  borderRadius: '0 0 4px 4px',
                  margin: '0 auto'
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   8. INDUSTRIES GRID (Section 25)
────────────────────────────────────────── */
function IndustriesSection() {
  return null;
}

/* ──────────────────────────────────────────
   9. OUR APPROACH (Section 24 - Crisp Dynamics 365 Style)
────────────────────────────────────────── */
function OurApproachSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const steps = [
    { num: '01', title: 'Understand', desc: 'We learn about your business, users, processes, challenges, and objectives.', color: '#2563eb', bg: '#eff6ff' },
    { num: '02', title: 'Design', desc: 'We define the solution structure, workflows, user experience, and technology architecture.', color: '#059669', bg: '#ecfdf5' },
    { num: '03', title: 'Build', desc: 'Our engineering team develops the solution using modern and scalable technologies.', color: '#7c3aed', bg: '#f5f3ff' },
    { num: '04', title: 'Integrate & Validate', desc: 'We connect required systems, test functionality, and validate against requirements.', color: '#d97706', bg: '#fffbeb' },
    { num: '05', title: 'Support & Evolve', desc: 'After launch, we continue to support, optimize, and enhance your software.', color: '#0891b2', bg: '#ecfeff' },
  ];

  return (
    <section className="ms-approach-section section" ref={ref} style={{ padding: '80px 0', background: 'var(--bg-white)', borderBottom: '1px solid #e2e8f0' }}>
      <div className="container">
        <motion.div
          className="ms-section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <p className="ms-section-eyebrow" style={{ color: '#2563eb', fontWeight: 700, letterSpacing: '1.5px' }}>OUR APPROACH</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '14px' }}>From Requirement to Results</h2>
          <p className="lead center" style={{ color: 'var(--text-medium)', maxWidth: '750px', margin: '0 auto', fontSize: '1.15rem' }}>
            A structured approach to building technology that works. We turn business requirements into practical digital solutions through a clear, collaborative development process.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '18px' }}>
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              style={{
                background: 'var(--bg-white)',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px 20px',
                position: 'relative',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column'
              }}
              whileHover={{ y: -4, borderColor: s.color, boxShadow: '0 10px 20px -5px rgba(0,0,0,0.06)' }}
            >
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: s.bg, color: s.color, fontWeight: 800, fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                {s.num}
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-light)', lineHeight: 1.55, margin: 0, flex: 1 }}>{s.desc}</p>
              <div style={{ marginTop: '16px', height: '3px', background: s.color, borderRadius: '2px', width: '32px' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   10. BUSINESS VALUE / RESULTS (Section 27)
────────────────────────────────────────── */
function BusinessValueSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const values = [
    { icon: '⚡', title: 'Reduce Manual Work', desc: 'Automate repetitive processes and minimize unnecessary administrative effort across operations.', color: '#2563eb', bg: '#eff6ff' },
    { icon: '👁️', title: 'Improve Visibility', desc: 'Bring important information together so teams can understand operations and metrics clearly.', color: '#059669', bg: '#ecfdf5' },
    { icon: '🔗', title: 'Connect Teams', desc: 'Create better information flow and coordination between departments and digital applications.', color: '#7c3aed', bg: '#f5f3ff' },
    { icon: '🚀', title: 'Accelerate Decisions', desc: 'Make critical business information easier to access, interpret, and act upon in real time.', color: '#d97706', bg: '#fffbeb' },
    { icon: '📈', title: 'Scale With Confidence', desc: 'Build dependable technology that can seamlessly evolve alongside your organizational growth.', color: '#0891b2', bg: '#ecfeff' },
  ];

  return (
    <section className="ms-value-section section" ref={ref} style={{ padding: '80px 0', background: 'var(--bg-light)', borderBottom: '1px solid #e2e8f0' }}>
      <div className="container">
        <motion.div
          className="ms-section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <p className="ms-section-eyebrow" style={{ color: '#2563eb', fontWeight: 700, letterSpacing: '1.5px' }}>RESULTS &amp; BUSINESS VALUE</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '14px' }}>Technology That Creates Business Value</h2>
          <p className="lead center" style={{ color: 'var(--text-medium)', maxWidth: '750px', margin: '0 auto', fontSize: '1.15rem' }}>
            Better processes today. A stronger business tomorrow. Our goal is to help organizations operate more efficiently and make better use of technology.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '18px' }}>
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              style={{
                background: 'var(--bg-white)',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px 20px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
                display: 'flex',
                flexDirection: 'column'
              }}
              whileHover={{ y: -4, borderColor: v.color, boxShadow: '0 10px 20px -5px rgba(0,0,0,0.06)' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: v.bg, fontSize: '1.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                {v.icon}
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '8px' }}>{v.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-light)', lineHeight: 1.55, margin: 0 }}>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   11. ABOUT HYPERINFOSOFT (Section 28)
────────────────────────────────────────── */
function AboutSection({ navigate }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const comparisonRows = [
    { label: 'Built around your workflows', hisoft: true, generic: false },
    { label: 'Business understanding first', hisoft: true, generic: false },
    { label: 'Modern software engineering', hisoft: true, generic: false },
    { label: 'Continuous support', hisoft: true, generic: false },
    { label: 'Evolves as you grow', hisoft: true, generic: false }
  ];

  const processSteps = [
    { num: '1', title: 'Understand', desc: 'the problem' },
    { num: '2', title: 'Design', desc: 'the right solution' },
    { num: '3', title: 'Build', desc: 'it properly' },
    { num: '4', title: 'Evolve', desc: 'with continuous support' }
  ];

  return (
    <section 
      className="ms-about-section" 
      ref={ref} 
      style={{ 
        padding: '72px 0 68px', 
        background: '#ffffff', 
        borderBottom: '1px solid #e2e8f0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 24px' }}>
        {/* Top 2-Column Grid */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '44px', 
            alignItems: 'center' 
          }}
        >
          {/* Left Column: Brand Story & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {/* 01 Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <span 
                style={{ 
                  background: '#0284c7', 
                  color: '#ffffff', 
                  fontSize: '0.75rem', 
                  fontWeight: 800, 
                  padding: '3px 8px', 
                  borderRadius: '6px',
                  letterSpacing: '0.04em'
                }}
              >
                01
              </span>
              <span 
                style={{ 
                  color: '#0284c7', 
                  fontSize: '0.82rem', 
                  fontWeight: 800, 
                  letterSpacing: '0.12em', 
                  textTransform: 'uppercase' 
                }}
              >
                ABOUT HYPERINFOSOFT
              </span>
            </div>

            <h2 
              style={{ 
                fontSize: 'clamp(2.1rem, 3.2vw, 2.75rem)', 
                fontWeight: 900, 
                color: '#0b2341', 
                marginBottom: '14px', 
                lineHeight: 1.2,
                letterSpacing: '-0.025em'
              }}
            >
              Building Technology Around Business
            </h2>

            <p 
              style={{ 
                fontSize: '1.14rem', 
                color: '#0284c7', 
                fontWeight: 600, 
                marginBottom: '14px', 
                lineHeight: 1.5 
              }}
            >
              We create software with a simple belief: technology should adapt to people and processes.
            </p>

            <p 
              style={{ 
                fontSize: '0.96rem', 
                color: '#47627d', 
                lineHeight: 1.7, 
                marginBottom: '24px' 
              }}
            >
              HyperInfoSoft is a technology company focused on developing customized software and digital solutions for businesses with unique operational requirements.
            </p>

            <button 
              onClick={() => navigate('/contact')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'linear-gradient(135deg, #0070ba 0%, #0284c7 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '13px 26px',
                borderRadius: '12px',
                fontSize: '0.98rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 8px 20px -4px rgba(2, 132, 199, 0.35)',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 24px -4px rgba(2, 132, 199, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 20px -4px rgba(2, 132, 199, 0.35)';
              }}
            >
              Talk to an Expert <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Right Column: Comparison Matrix Card (Soft Sky-Tinted on White Canvas) */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
            style={{
              background: 'linear-gradient(180deg, #f3f8fd 0%, #ebf4fc 100%)',
              borderRadius: '22px',
              padding: '28px 28px 24px',
              boxShadow: '0 12px 32px -6px rgba(2, 132, 199, 0.08)',
              border: '1px solid #cce4f8'
            }}
          >
            <p 
              style={{ 
                fontSize: '0.92rem', 
                color: '#47627d', 
                lineHeight: 1.65, 
                marginBottom: '20px' 
              }}
            >
              We work with organizations that need more than generic software. By combining business understanding, software engineering, modern technology, and continuous support, we create digital platforms that fit specific workflows and objectives.
            </p>

            {/* Comparison Table */}
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <div 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 110px 110px', 
                  alignItems: 'center',
                  paddingBottom: '10px',
                  borderBottom: '2px solid #d4e7f8'
                }}
              >
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Capability
                </span>
                <span 
                  style={{ 
                    fontSize: '0.82rem', 
                    fontWeight: 800, 
                    color: '#0284c7', 
                    textAlign: 'center',
                    background: '#ffffff',
                    border: '1px solid #bae6fd',
                    padding: '3px 8px',
                    borderRadius: '6px'
                  }}
                >
                  HyperInfoSoft
                </span>
                <span 
                  style={{ 
                    fontSize: '0.8rem', 
                    fontWeight: 600, 
                    color: '#94a3b8', 
                    textAlign: 'center' 
                  }}
                >
                  Generic software
                </span>
              </div>

              {comparisonRows.map((row, idx) => (
                <div 
                  key={idx}
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 110px 110px', 
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: idx !== comparisonRows.length - 1 ? '1px solid rgba(203, 228, 249, 0.6)' : 'none'
                  }}
                >
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0b2341' }}>
                    {row.label}
                  </span>
                  
                  {/* HyperInfoSoft check */}
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <div 
                      style={{ 
                        width: '22px', 
                        height: '22px', 
                        borderRadius: '50%', 
                        background: '#dcfce7', 
                        color: '#16a34a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Check size={13} strokeWidth={3} />
                    </div>
                  </div>

                  {/* Generic software cross */}
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <div 
                      style={{ 
                        width: '22px', 
                        height: '22px', 
                        borderRadius: '50%', 
                        background: '#ffffff', 
                        border: '1px solid #e2e8f0',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <X size={13} strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}


/* ──────────────────────────────────────────
   12. TESTIMONIALS CAROUSEL (Section 29 - Client Trust)
────────────────────────────────────────── */
function TestimonialsSection({ data }) {
  const dynamicItems = (data?.items && Array.isArray(data.items) && data.items.length > 0)
    ? data.items
    : testimonials;
  const [items, setItems] = useState(dynamicItems);
  
  useEffect(() => {
    if (data?.items && Array.isArray(data.items) && data.items.length > 0) {
      setItems(data.items);
    }
  }, [data]);

  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const nextSlide = () => setActive((prev) => (prev + 1) % items.length);
  const prevSlide = () => setActive((prev) => (prev - 1 + items.length) % items.length);

  useEffect(() => {
    if (!items.length) return;
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), 6500);
    return () => clearInterval(t);
  }, [items.length]);

  const current = items[active] || items[0] || {};
  const subHeading = data?.sub_heading || 'CLIENT / TRUST';
  const heading = data?.heading || 'Built for Businesses That Expect More From Technology';

  return (
    <section 
      ref={ref} 
      style={{ 
        padding: '64px 0 80px', 
        background: '#e8f4fc',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ maxWidth: '1060px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          style={{ textAlign: 'center', marginBottom: '26px' }}
        >
          <p 
            style={{ 
              color: '#0284c7', 
              fontSize: '0.8rem', 
              fontWeight: 800, 
              letterSpacing: '0.12em', 
              textTransform: 'uppercase', 
              marginBottom: '6px' 
            }}
          >
            {subHeading}
          </p>
          <h2 
            style={{ 
              fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', 
              fontWeight: 900, 
              color: '#0b2341', 
              letterSpacing: '-0.025em', 
              lineHeight: 1.2, 
              margin: 0 
            }}
          >
            {heading}
          </h2>
        </motion.div>

        {/* Split Card Matching Second Image */}
        <div style={{ maxWidth: '940px', margin: '0 auto' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              style={{
                background: '#ffffff',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px -8px rgba(11, 35, 65, 0.08), 0 2px 6px rgba(0, 0, 0, 0.02)',
                border: '1px solid rgba(215, 230, 245, 0.9)',
                display: 'grid',
                gridTemplateColumns: 'minmax(260px, 310px) 1fr',
                minHeight: '340px'
              }}
              className="his-testimonial-split"
            >
              {/* Left Profile Sidebar (Light Sky Blue) */}
              <div
                style={{
                  background: 'linear-gradient(180deg, #d8eefd 0%, #cae7fc 100%)',
                  padding: '44px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center'
                }}
              >
                {/* Big Circular Avatar */}
                <div
                  style={{
                    width: '76px',
                    height: '76px',
                    borderRadius: '50%',
                    background: current?.avatarColor || '#0f766e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '1.45rem',
                    boxShadow: '0 8px 20px -4px rgba(15, 118, 110, 0.35)',
                    letterSpacing: '0.04em'
                  }}
                >
                  {current?.avatar}
                </div>

                {/* Name */}
                <h3
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    color: '#0b2341',
                    margin: '18px 0 4px',
                    lineHeight: 1.25
                  }}
                >
                  {current?.name}
                </h3>

                {/* Designation & Company */}
                <p
                  style={{
                    fontSize: '0.84rem',
                    color: '#47627d',
                    margin: '0 0 14px',
                    fontWeight: 500,
                    lineHeight: 1.4
                  }}
                >
                  {current?.designation} · {current?.company}
                </p>

                {/* Pill Tag */}
                <span
                  style={{
                    display: 'inline-block',
                    background: '#ffffff',
                    borderRadius: '20px',
                    padding: '5px 14px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#0284c7',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                    border: '1px solid rgba(224, 242, 254, 0.8)'
                  }}
                >
                  {current?.industry} · {current?.location}
                </span>
              </div>

              {/* Right Content Area (Crisp White) */}
              <div
                style={{
                  background: '#ffffff',
                  padding: '38px 42px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  {/* Amber Stars */}
                  <div
                    style={{
                      color: '#f59e0b',
                      fontSize: '1.25rem',
                      letterSpacing: '3px',
                      marginBottom: '16px'
                    }}
                  >
                    ★★★★★
                  </div>

                  {/* Testimonial Quote */}
                  <p
                    style={{
                      fontSize: '1.02rem',
                      lineHeight: 1.7,
                      color: '#1e293b',
                      fontWeight: 450,
                      margin: 0
                    }}
                  >
                    "{current?.text}"
                  </p>

                  {/* Impact Metric Pill */}
                  {current?.metric && (
                    <div style={{ marginTop: '18px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          background: '#e0f2fe',
                          color: '#0284c7',
                          borderRadius: '20px',
                          padding: '6px 16px',
                          fontSize: '0.82rem',
                          fontWeight: 700
                        }}
                      >
                        {current.metric}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Navigation: Dots + Next/Prev Arrows */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '28px',
                    paddingTop: '16px'
                  }}
                >
                  {/* Dots Indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {items.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActive(i)}
                        style={{
                          width: i === active ? '24px' : '8px',
                          height: '8px',
                          borderRadius: i === active ? '4px' : '50%',
                          background: i === active ? '#0284c7' : '#bae6fd',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          transition: 'all 0.25s ease'
                        }}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>

                  {/* Prev & Next Rounded Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={prevSlide}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        border: '1px solid #bae6fd',
                        background: '#ffffff',
                        color: '#0284c7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#e0f2fe';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#ffffff';
                      }}
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft size={18} strokeWidth={2.2} />
                    </button>

                    <button
                      type="button"
                      onClick={nextSlide}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        border: '1px solid #bae6fd',
                        background: '#ffffff',
                        color: '#0284c7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#e0f2fe';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#ffffff';
                      }}
                      aria-label="Next testimonial"
                    >
                      <ChevronRight size={18} strokeWidth={2.2} />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}


/* ──────────────────────────────────────────
   13. FAQ SECTION (Section 30 - Questions Before You Get Started)
────────────────────────────────────────── */
function FaqSection({ navigate }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState(0);
  const [userQuery, setUserQuery] = useState('');
  const [customReply, setCustomReply] = useState(null);

  const defaultFaqs = [
    {
      q: 'Do you build completely custom software?',
      a: 'Yes. We design software around your business requirements, workflows, users, and objectives rather than forcing your processes into a generic template.'
    },
    {
      q: 'Can you customize ERP software?',
      a: 'Yes. HiSoft ERP can be structured around industry-specific workflows, modules, integrations, reporting requirements, and organizational processes.'
    },
    {
      q: 'Can you integrate existing software?',
      a: 'Yes. We can design integrations between applications, APIs, databases, and other business systems where technically and operationally appropriate.'
    },
    {
      q: 'Do you provide support after deployment?',
      a: 'Yes. We provide ongoing maintenance, technical support, updates, optimization, and enhancement services.'
    },
    {
      q: 'Can you modernize an existing application?',
      a: 'Yes. We can assess existing applications and help modernize architecture, workflows, integrations, infrastructure, and user experiences.'
    },
    {
      q: 'How do we start a project?',
      a: 'Start by sharing your business requirement, current challenge, or software idea. Our team can then understand the requirement and discuss the appropriate approach.'
    }
  ];

  const handleSend = (e) => {
    e?.preventDefault();
    if (!userQuery.trim()) return;

    const qLower = userQuery.toLowerCase();
    const matchedIdx = defaultFaqs.findIndex(f => 
      f.q.toLowerCase().includes(qLower) || 
      qLower.includes(f.q.toLowerCase().slice(0, 10))
    );

    if (matchedIdx !== -1) {
      setOpenIndex(matchedIdx);
      setCustomReply(null);
    } else {
      setCustomReply({
        q: userQuery,
        a: "Thank you for asking! Our engineering team can evaluate your custom software requirements in detail. Feel free to contact us directly or click 'Talk to an Expert'."
      });
      setOpenIndex(-1);
    }
    setUserQuery('');
  };

  return (
    <section 
      ref={ref} 
      style={{ 
        padding: '64px 0 76px', 
        background: '#ffffff', 
        borderBottom: '1px solid #e2e8f0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ maxWidth: '1060px', margin: '0 auto', padding: '0 20px' }}>
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '36px', 
            alignItems: 'flex-start' 
          }}
        >
          {/* Left Column: Heading & Copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45 }}
            style={{ position: 'sticky', top: '90px' }}
          >
            <p 
              style={{ 
                color: '#0284c7', 
                fontSize: '0.78rem', 
                fontWeight: 800, 
                letterSpacing: '0.12em', 
                textTransform: 'uppercase',
                marginBottom: '10px'
              }}
            >
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 
              style={{ 
                fontSize: 'clamp(1.9rem, 2.8vw, 2.4rem)', 
                fontWeight: 900, 
                color: '#0b2341', 
                lineHeight: 1.2, 
                letterSpacing: '-0.025em',
                marginBottom: '12px'
              }}
            >
              Questions<br />Before You Get Started?
            </h2>
            <p 
              style={{ 
                fontSize: '0.94rem', 
                color: '#47627d', 
                lineHeight: 1.6, 
                maxWidth: '400px',
                margin: '0 0 22px'
              }}
            >
              Here are answers to some common questions about working with HyperInfoSoft.
            </p>

            {/* Quick Contact Card */}
            <div
              style={{
                background: '#f8fbfe',
                border: '1px solid #cce4f8',
                borderRadius: '14px',
                padding: '16px 18px',
                maxWidth: '360px'
              }}
            >
              <h4 style={{ margin: '0 0 4px', fontSize: '0.92rem', fontWeight: 800, color: '#0b2341' }}>
                Have a different question?
              </h4>
              <p style={{ margin: '0 0 12px', fontSize: '0.82rem', color: '#64748b', lineHeight: 1.45 }}>
                Our enterprise architecture and engineering experts are here to help.
              </p>
              <button
                type="button"
                onClick={() => navigate ? navigate('/contact') : window.location.href = '/contact'}
                style={{
                  background: 'linear-gradient(135deg, #0070ba 0%, #0284c7 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 3px 10px -2px rgba(2, 132, 199, 0.3)',
                  transition: 'all 0.2s ease'
                }}
              >
                Talk to an Expert →
              </button>
            </div>
          </motion.div>

          {/* Right Column: Compact Assistant Chat & Accordion Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 }}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '20px 22px',
              boxShadow: '0 12px 36px -10px rgba(2, 132, 199, 0.11), 0 2px 6px rgba(0, 0, 0, 0.02)',
              border: '1px solid #d4e7f8',
              display: 'flex',
              flexDirection: 'column',
              maxWidth: '540px'
            }}
          >
            {/* Assistant Header */}
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                paddingBottom: '14px', 
                borderBottom: '1px solid #f0f7fe',
                marginBottom: '16px'
              }}
            >
              <div 
                style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '8px', 
                  background: 'linear-gradient(135deg, #0070ba 0%, #0284c7 100%)', 
                  color: '#ffffff', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  boxShadow: '0 3px 8px -2px rgba(2, 132, 199, 0.3)'
                }}
              >
                H
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0b2341', lineHeight: 1.2 }}>
                  HyperInfoSoft Assistant
                </div>
                <div style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', marginTop: '1px' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                  Online · Instant FAQ Support
                </div>
              </div>
            </div>

            {/* Custom Query Response (if user asked via search bar) */}
            {customReply && (
              <div style={{ marginBottom: '14px', padding: '12px 14px', background: '#f0f8ff', borderRadius: '12px', border: '1px solid #bae6fd' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#0284c7' }}>Your Question:</span>
                  <button 
                    type="button" 
                    onClick={() => setCustomReply(null)}
                    style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.76rem', fontWeight: 700 }}
                  >
                    ✕ Close
                  </button>
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0b2341', marginBottom: '6px' }}>
                  "{customReply.q}"
                </div>
                <div style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.55, background: '#ffffff', padding: '10px 14px', borderRadius: '10px', border: '1px solid #e0f2fe' }}>
                  {customReply.a}
                </div>
              </div>
            )}

            {/* All Original FAQs in Compact Accordion */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
              {defaultFaqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={i}
                    style={{
                      background: isOpen ? '#f8fbfe' : '#ffffff',
                      border: `1px solid ${isOpen ? '#0284c7' : '#e5edf5'}`,
                      borderRadius: '13px',
                      overflow: 'hidden',
                      boxShadow: isOpen ? '0 4px 16px -4px rgba(2, 132, 199, 0.08)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      style={{
                        width: '100%',
                        padding: '11px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <span 
                        style={{ 
                          fontSize: '0.88rem', 
                          fontWeight: 700, 
                          color: isOpen ? '#0070ba' : '#0b2341',
                          lineHeight: 1.35,
                          transition: 'color 0.2s ease'
                        }}
                      >
                        {faq.q}
                      </span>
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: isOpen ? '#0284c7' : '#f0f7fe',
                          color: isOpen ? '#ffffff' : '#0284c7',
                          border: isOpen ? 'none' : '1px solid #cce4f8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.85rem',
                          fontWeight: 800,
                          flexShrink: 0,
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                        >
                          <div 
                            style={{ 
                              padding: '0 14px 12px', 
                              borderTop: '1px solid #edf4fa' 
                            }}
                          >
                            {/* Assistant Speech Bubble */}
                            <div
                              style={{
                                marginTop: '10px',
                                background: '#ffffff',
                                border: '1px solid #d4e7f8',
                                borderRadius: '11px 11px 11px 3px',
                                padding: '10px 14px',
                                fontSize: '0.84rem',
                                color: '#334155',
                                lineHeight: 1.55,
                                boxShadow: '0 2px 6px rgba(2, 132, 199, 0.03)'
                              }}
                            >
                              {faq.a}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Input Form Bar */}
            <form 
              onSubmit={handleSend}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#ffffff',
                border: '1px solid #cce4f8',
                borderRadius: '12px',
                padding: '4px 6px 4px 12px',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
              }}
            >
              <input 
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Ask your own question..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.84rem',
                  color: '#0b2341',
                  background: 'transparent'
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #0070ba 0%, #0284c7 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '7px 14px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  boxShadow: '0 3px 8px -2px rgba(2, 132, 199, 0.3)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Send →
              </button>
            </form>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   10. BOTTOM CTA (Section 31 - Final CTA)
────────────────────────────────────────── */
function BottomCTASection({ navigate, data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const badge = data?.sub_heading || 'FINAL CALL TO ACTION';
  const heading = data?.heading || 'Ready to Modernize Your Operations?';
  const desc = data?.para || "Let's turn your business requirements into technology that works for you. Whether you are planning a new digital platform, modernizing an existing system, or looking to automate complex business processes, HyperInfoSoft can help you define and build the right solution.";
  const primaryBtnText = data?.items?.primary_btn_text || 'Talk to an Expert →';
  const primaryBtnLink = data?.items?.primary_btn_link || '/contact';
  const phone = data?.items?.phone_text || '+91 94240-72730';
  const email = data?.items?.email_text || 'info@hyperinfosoft.com';

  return (
    <section 
      ref={ref} 
      style={{ 
        position: 'relative',
        background: 'linear-gradient(145deg, #38bdf8 0%, #0ea5e9 45%, #0284c7 100%)',
        padding: '36px 20px 0',
        overflow: 'hidden',
        textAlign: 'center'
      }}
    >
      {/* Decorative Geometric Rings & Bokeh */}
      {/* Top Left Soft Glow & Ring */}
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          left: '-20px',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.22)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-60px',
          left: '-40px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          border: '1.5px solid rgba(255, 255, 255, 0.3)',
          pointerEvents: 'none'
        }}
      />

      {/* Top Right Concentric Rings */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '160px',
          height: '160px',
          borderRadius: '50%',
          border: '1.5px solid rgba(255, 255, 255, 0.35)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          pointerEvents: 'none'
        }}
      />

      {/* Bottom Right Concentric Ring */}
      <div
        style={{
          position: 'absolute',
          bottom: '50px',
          right: '5%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '780px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Pill Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#ffffff',
              borderRadius: '9999px',
              padding: '5px 16px',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
              marginBottom: '12px'
            }}
          >
            <span
              style={{
                fontSize: '0.66rem',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#0284c7',
                textTransform: 'uppercase'
              }}
            >
              {badge}
            </span>
          </div>

          {/* Heading */}
          <h2
            style={{
              fontSize: 'clamp(1.4rem, 2.3vw, 1.95rem)',
              fontWeight: 900,
              color: '#0b2341',
              lineHeight: 1.22,
              letterSpacing: '-0.025em',
              margin: '0 0 10px'
            }}
          >
            {heading}
          </h2>

          {/* Description */}
          <p
            style={{
              fontSize: 'clamp(0.84rem, 0.95vw, 0.92rem)',
              color: '#ffffff',
              lineHeight: 1.55,
              maxWidth: '620px',
              margin: '0 auto 18px',
              fontWeight: 500,
              opacity: 0.95
            }}
          >
            {desc}
          </p>

          {/* Buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '20px'
            }}
          >
            <button
              type="button"
              onClick={() => navigate(primaryBtnLink)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#0b2341',
                color: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 700,
                padding: '9px 22px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(11, 35, 65, 0.28)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(11, 35, 65, 0.38)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(11, 35, 65, 0.28)';
              }}
            >
              {primaryBtnText}
            </button>
            <button
              type="button"
              onClick={() => navigate('/enterprise')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: '#ffffff',
                color: '#0b2341',
                fontSize: '0.84rem',
                fontWeight: 700,
                padding: '9px 22px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.08)';
              }}
            >
              Explore HiSoft ERP
            </button>
          </div>

          {/* Contact Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              flexWrap: 'wrap'
            }}
          >
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                color: '#0b2341',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                padding: '5px 14px',
                borderRadius: '9999px',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: '#e0f2fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0284c7'
                }}
              >
                <Phone size={11} />
              </span>
              {phone}
            </a>

            <a
              href={`mailto:${email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                color: '#0b2341',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                padding: '5px 14px',
                borderRadius: '9999px',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: '#e0f2fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0284c7'
                }}
              >
                <Mail size={11} />
              </span>
              {email}
            </a>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#0b2341',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                padding: '5px 14px',
                borderRadius: '9999px',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)'
              }}
            >
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: '#fee2e2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ef4444'
                }}
              >
                <MapPin size={11} />
              </span>
              Indore, M.P., India
            </span>
          </div>
        </motion.div>
      </div>

      {/* Flowing Organic Wave into Light Sky Blue Footer */}
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden', lineHeight: 0, marginTop: '24px', marginBottom: '-1px' }}>
        <svg 
          viewBox="0 0 1440 50" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '36px', display: 'block' }}
          preserveAspectRatio="none"
        >
          <path 
            d="M0,0 C360,40 720,0 1080,35 C1260,48 1380,18 1440,0 L1440,50 L0,50 Z" 
            fill="#cde7fc" 
          />
        </svg>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   MAIN HOME PAGE EXPORT
────────────────────────────────────────── */
export default function HomePage() {
  const navigate = useNavigate();
  const { getSection } = usePageContent('home');

  const heroData = getSection('hero');
  const statsData = getSection('stats');
  const whyData = getSection('why_choose_us');
  const testimonialsData = getSection('testimonials');
  const ctaData = getSection('cta');

  return (
    <PageTransition>
      <main className="ms-homepage">
        <SEO
          title="Hyper InfoSoft | Enterprise ERP, Cloud Solutions & Industrial Software"
          description="Hyper InfoSoft delivers enterprise-grade ERP systems, custom industrial software, cloud architectures, and ISO 9001:2015 verified tech academy programs across India."
          keywords="Hyper InfoSoft, Enterprise ERP India, Garment ERP, Pharmaceutical ERP, Cloud Solutions, Custom Software Development, Tech Internship"
          canonical="/"
          schema={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            'name': 'Hyper InfoSoft',
            'url': 'https://hyperinfosoft.com',
            'potentialAction': {
              '@type': 'SearchAction',
              'target': 'https://hyperinfosoft.com/products?search={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          }}
        />
        <HeroSection navigate={navigate} data={heroData} />
        
        <StatsSection data={statsData} />
        <BentoGrid />
        <EcosystemSection navigate={navigate} />
        <ProductsShowcase navigate={navigate} />
        <InteractiveRoiSection navigate={navigate} />
        <ServicesSection navigate={navigate} />
        <WhyChooseSection navigate={navigate} data={whyData} />
        <OurApproachSection />
        <MagneticSpotlight />
        <AboutSection navigate={navigate} />
        <TestimonialsSection data={testimonialsData} />
        <FaqSection navigate={navigate} />
        <BottomCTASection navigate={navigate} data={ctaData} />
      </main>
    </PageTransition>
  );
}
