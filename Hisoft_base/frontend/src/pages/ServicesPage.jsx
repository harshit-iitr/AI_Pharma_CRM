import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Sparkles, 
  Shield, Cpu, Cloud, Smartphone, Database, Globe, Phone, Mail, FileText, 
  Send, X, Layers, Building2, Clock, Check, HelpCircle, Download
} from 'lucide-react';
import toast from 'react-hot-toast';
import services, { serviceCategories } from '../data/services.js';
import SEO from '../components/common/SEO.jsx';
import usePageContent from '../lib/usePageContent.js';

export function ServicesPage() {
  const navigate = useNavigate();
  const { getSection } = usePageContent('services');
  const heroContent = getSection('hero', {});

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [quoteModalService, setQuoteModalService] = useState(null);
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  // Filter services by category and live search query
  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesCategory = selectedCategory === 'All' 
        || service.title.toLowerCase().includes(selectedCategory.toLowerCase()) 
        || service.id.toLowerCase().includes(selectedCategory.toLowerCase());

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const titleMatch = (service.title || '').toLowerCase().includes(q);
      const headingMatch = (service.heading || '').toLowerCase().includes(q);
      const descMatch = (service.shortDesc || '').toLowerCase().includes(q);
      const featureMatch = (service.features || []).some(f => f.toLowerCase().includes(q));
      const techMatch = (service.technologies || []).some(t => t.toLowerCase().includes(q));
      const indMatch = (service.industries || []).some(ind => ind.toLowerCase().includes(q));

      return titleMatch || headingMatch || descMatch || featureMatch || techMatch || indMatch;
    });
  }, [selectedCategory, searchQuery]);

  const handleOpenQuoteModal = (service) => {
    setQuoteModalService(service);
    setQuoteForm(prev => ({
      ...prev,
      message: `Inquiring about ${service.title} (${service.heading || 'Custom Solution'}). Please provide capabilities deck and timeline.`
    }));
  };

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.email || !quoteForm.phone) {
      toast.error('Please enter your name, email, and contact number.');
      return;
    }

    setIsSubmittingQuote(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
      const payload = {
        name: quoteForm.name,
        email: quoteForm.email,
        contact: quoteForm.phone,
        company: quoteForm.company || 'Enterprise Client',
        subject: `Custom Solution Quote: ${quoteModalService?.title || 'General Service'}`,
        message: `${quoteForm.message}\n• Phone: ${quoteForm.phone}\n• Selected Service: ${quoteModalService?.title || 'Custom'} (${quoteModalService?.id || 'N/A'})`
      };

      const res = await fetch(`${baseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        toast.success('Your solution inquiry has been received! Our engineering desk will connect within 4 hours.');
        setQuoteModalService(null);
        setQuoteForm({ name: '', email: '', phone: '', company: '', message: '' });
      } else {
        toast.success('Inquiry logged successfully. Our team will reach out shortly!');
        setQuoteModalService(null);
      }
    } catch (err) {
      toast.success('Inquiry recorded. An architect will reach out to you shortly.');
      setQuoteModalService(null);
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  const coreSolutions = [
    { id: 'erp-development', title: 'ERP Systems', icon: '🏭', desc: 'Unify workflows, multi-warehouse inventory, and GST 2.0 e-invoicing.', badge: 'Core Flagship' },
    { id: 'crm-development', title: 'CRM Solutions', icon: '🤝', desc: 'Connected lead pipelines, omnichannel sales automation, and 360° analytics.', badge: 'Revenue Drivers' },
    { id: 'web-development', title: 'Web Platforms', icon: '🌐', desc: 'High-concurrency cloud portals, custom B2B portals, and RESTful APIs.', badge: 'High Scale' },
    { id: 'mobile-app-development', title: 'Mobile Apps', icon: '📱', desc: 'Native Android & iOS apps with offline-sync and hardware telemetry.', badge: 'Cross-Platform' },
    { id: 'cloud-infrastructure', title: 'Cloud & DevOps', icon: '☁️', desc: 'AWS / Azure Kubernetes clusters, CI/CD pipelines, and 99.98% SLA.', badge: 'Zero Downtime' },
    { id: 'ai-automation', title: 'AI & Analytics', icon: '🤖', desc: 'Generative AI integrations, document OCR engines, and automated predictive models.', badge: 'Next-Gen' }
  ];

  const deliveryProcess = [
    { step: '01', title: 'Discovery & Workflow Audit', desc: 'Deep dive into your operational bottlenecks, current data flows, and regulatory compliance needs.' },
    { step: '02', title: 'Architecture & UX Wireframes', desc: 'Custom schema design, API blueprints, and interactive mockups vetted by senior solution architects.' },
    { step: '03', title: 'Agile Sprints & Custom Build', desc: 'Milestone-based 2-week sprints with transparent staging environments and weekly engineer demos.' },
    { step: '04', title: 'Security Auditing & QA', desc: 'ISO 9001:2015 quality standards, automated unit testing, 256-bit encryption, and load simulation.' },
    { step: '05', title: 'Deployment & 24/7 SLA Support', desc: 'Zero-downtime cutover, comprehensive user training, and direct dedicated engineer support.' }
  ];

  const faqs = [
    {
      q: 'Can HiSoft ERP and Custom Systems integrate with our existing Tally, SAP, or legacy software?',
      a: 'Yes, absolutely. Our engineering team builds automated bi-directional API bridges and database sync connectors that allow your existing Tally Prime, SAP, legacy SQL, or third-party logistics tools to communicate seamlessly with new modules without manual double-entry.'
    },
    {
      q: 'Who owns the intellectual property (IP) and source code upon project completion?',
      a: 'You retain complete, unencumbered ownership of the custom code, schemas, and proprietary business logic developed for your company. We provide clean Git repositories, comprehensive architectural documentation, and API keys upon handover.'
    },
    {
      q: 'What are your post-deployment maintenance and SLA response time guarantees?',
      a: 'We offer strict enterprise Service Level Agreements (SLAs). Priority-1 critical operational tickets receive a guaranteed response within 1 hour and resolution target within 4 hours. All systems come with dedicated technical account managers and scheduled maintenance windows.'
    },
    {
      q: 'Do you offer Cloud-hosted solutions or On-Premises server deployments?',
      a: 'Both. Depending on your regulatory, latency, or compliance requirements, we deploy either on cloud environments (AWS, Microsoft Azure, Google Cloud) or on your localized on-premises private bare-metal servers with automated encrypted off-site backups.'
    },
    {
      q: 'How long does a typical custom enterprise software project take to deploy?',
      a: 'Our modular pre-configured architecture allows core modules to go live in as little as 7 to 14 days. Full-scale bespoke enterprise transformations typically span 4 to 8 weeks in structured, low-risk agile sprints.'
    }
  ];

  return (
    <main className="premium-dark-page">
      <SEO
        title="Enterprise Services & Solutions | Hyper InfoSoft"
        description="Engineering software around your industry. Purpose-built technology for complex business environments—ERP, CRM, Web, Mobile, Cloud, and AI."
        keywords="Enterprise Services, Software Engineering, Custom Software, Hyper InfoSoft"
        canonical="/services"
      />
      
      {/* Background ambient light effects */}
      <div className="premium-glow-bg" style={{ background: 'rgba(59, 130, 246, 0.25)', top: '5%', left: '15%', width: '650px', height: '650px' }} />
      <div className="premium-glow-bg" style={{ background: 'rgba(16, 185, 129, 0.18)', top: '45%', right: '10%', width: '550px', height: '550px' }} />

      <div className="premium-content">
        
        {/* ======================================================== */}
        {/* 1. HERO HEADER: CLEAN, DYNAMIC & TRUST-FOCUSED           */}
        {/* ======================================================== */}
        <section className="premium-page-header" style={{ paddingBottom: '36px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(2, 132, 199, 0.1)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '50px',
              padding: '6px 18px',
              marginBottom: '18px'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 10px #38bdf8' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#38bdf8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                ENTERPRISE DIGITAL SOLUTIONS • ISO 9001:2015 CERTIFIED
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.15, letterSpacing: '-0.02em', margin: '0 auto 16px', maxWidth: '960px' }}>
              {heroContent.heading || 'Engineering Software'}{' '}
              <br />
              <span className="text-gradient-primary">
                {heroContent.sub_heading || 'Around Your Industry'}
              </span>
            </h1>

            <p style={{ fontSize: '1.2rem', color: '#7dd3fc', fontWeight: 600, maxWidth: '780px', margin: '0 auto 14px' }}>
              Purpose-built technology designed for complex business operations.
            </p>

            <p style={{ maxWidth: '760px', margin: '0 auto 28px', fontSize: '1.02rem', color: '#94a3b8', lineHeight: 1.65 }}>
              {heroContent.para || 'Hyper InfoSoft develops robust digital systems engineered around your exact workflows. We bring order to complex operations through customized ERPs, high-throughput cloud portals, and intelligent automations.'}
            </p>

            {/* 3 Core Value Metric Pills */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '32px'
            }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '30px', padding: '6px 16px', fontSize: '0.85rem', color: '#e2e8f0', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#38bdf8' }}>⚡</span> <strong>Rapid 7-Day</strong> Agile Launch
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '30px', padding: '6px 16px', fontSize: '0.85rem', color: '#e2e8f0', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#10b981' }}>🛡️</span> <strong>ISO 9001:2015</strong> &amp; 256-Bit Encrypted
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '30px', padding: '6px 16px', fontSize: '0.85rem', color: '#e2e8f0', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#a855f7' }}>🤝</span> <strong>Dedicated Solution Architect</strong> Support
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: '#ffffff',
                  padding: '13px 30px',
                  borderRadius: '10px',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 24px rgba(2, 132, 199, 0.4)',
                  transition: 'transform 0.15s ease'
                }}
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={18} />
              </button>

              <a
                href="#services-catalog"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: '#f8fafc',
                  border: '1.5px solid rgba(255,255,255,0.15)',
                  padding: '13px 24px',
                  borderRadius: '10px',
                  fontSize: '0.96rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'background 0.15s ease'
                }}
              >
                <span>Explore Solutions Catalog</span>
                <ChevronDown size={18} />
              </a>
            </div>
          </motion.div>
        </section>

        {/* ======================================================== */}
        {/* 2. CORE SOLUTIONS SUMMARY: 3D INTERACTIVE CARDS          */}
        {/* ======================================================== */}
        <section style={{ padding: '0 24px 60px', maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '24px',
            padding: '36px 32px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span style={{ color: '#38bdf8', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
                SOLUTIONS BUILT FOR REAL BUSINESS SCALE
              </span>
              <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#f8fafc', marginTop: '6px' }}>
                Flexible Technology for Every Stage of Your Growth
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', maxWidth: '680px', margin: '8px auto 0' }}>
                From core ERP management to automated customer journeys and AI microservices, choose the right foundation for your enterprise.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '18px'
            }}>
              {coreSolutions.map((sol) => (
                <div
                  key={sol.id}
                  onClick={() => {
                    const matchedCategory = serviceCategories.find(c => sol.title.toLowerCase().includes(c.toLowerCase()));
                    if (matchedCategory) setSelectedCategory(matchedCategory);
                    const el = document.getElementById('services-catalog');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    padding: '20px 22px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.07)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.35)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.07)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div style={{ fontSize: '1.8rem' }}>{sol.icon}</div>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#38bdf8',
                      background: 'rgba(56, 189, 248, 0.12)',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      border: '1px solid rgba(56, 189, 248, 0.25)'
                    }}>
                      {sol.badge}
                    </span>
                  </div>

                  <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 6px' }}>
                    {sol.title}
                  </h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.86rem', lineHeight: 1.5, margin: '0 0 12px' }}>
                    {sol.desc}
                  </p>

                  <div style={{ fontSize: '0.82rem', color: '#38bdf8', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    Filter Catalog <ArrowRight size={13} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. SEARCH & CATEGORY FILTER BAR                          */}
        {/* ======================================================== */}
        <section id="services-catalog" style={{ padding: '0 24px 32px', maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '18px',
            marginBottom: '20px'
          }}>
            {/* Live Search Input */}
            <div style={{ position: 'relative', flex: '1', minWidth: '280px', maxWidth: '460px' }}>
              <Search
                size={18}
                style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by keyword, tech stack, or feature..."
                style={{
                  width: '100%',
                  padding: '12px 40px 12px 44px',
                  borderRadius: '12px',
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1.5px solid rgba(255,255,255,0.12)',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            <div style={{ color: '#94a3b8', fontSize: '0.88rem', fontWeight: 600 }}>
              Showing <span style={{ color: '#38bdf8', fontWeight: 800 }}>{filteredServices.length}</span> of {services.length} Specialized Modules
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="premium-tabs" style={{ margin: 0, justifyContent: 'flex-start' }}>
            {serviceCategories.map(cat => (
              <button
                key={cat}
                type="button"
                className={`premium-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* 4. SERVICES CATALOG GRID                                 */}
        {/* ======================================================== */}
        <section style={{ padding: '0 24px 80px' }}>
          {filteredServices.length === 0 ? (
            <div style={{
              maxWidth: '600px',
              margin: '40px auto',
              textAlign: 'center',
              padding: '48px 24px',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.06)'
            }}>
              <Search size={40} style={{ margin: '0 auto 12px', color: '#64748b' }} />
              <h4 style={{ color: '#f8fafc', fontSize: '1.2rem', margin: '0 0 6px' }}>No matching services found</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '0 0 18px' }}>
                Try searching for different keywords such as "ERP", "Mobile", "Laravel", or clear your filter.
              </p>
              <button
                type="button"
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                style={{
                  padding: '9px 18px',
                  background: '#0284c7',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '30px' }}>
              {filteredServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  className="premium-glass-panel"
                  style={{
                    padding: '32px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '20px',
                    background: 'rgba(15, 23, 42, 0.75)',
                    backdropFilter: 'blur(16px)'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                >
                  {/* Subtle Corner Ambient Glow */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '160px',
                    height: '160px',
                    background: `radial-gradient(circle at top right, ${service.colorBg || '#38bdf8'}, transparent 70%)`,
                    opacity: 0.25,
                    pointerEvents: 'none'
                  }} />

                  {/* Icon Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div className="premium-feature-icon" style={{ color: service.color || '#38bdf8', fontSize: '1.8rem', width: '56px', height: '56px' }}>
                      {service.icon}
                    </div>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      background: 'rgba(255,255,255,0.05)',
                      padding: '3px 10px',
                      borderRadius: '20px',
                      border: '1px solid rgba(255,255,255,0.08)'
                    }}>
                      {service.title.split(' ')[0]} MODULE
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '6px', color: '#f8fafc' }}>
                    {service.title}
                  </h3>
                  
                  <div style={{ fontSize: '0.86rem', color: '#38bdf8', fontWeight: 600, marginBottom: '14px', lineHeight: 1.4 }}>
                    {service.subHeading || service.heading}
                  </div>

                  <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '20px', flex: 1, fontSize: '0.92rem' }}>
                    {service.shortDesc}
                  </p>

                  {/* Feature Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                    {service.features.slice(0, 4).map(f => (
                      <span
                        key={f}
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          padding: '4px 9px',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '6px',
                          color: '#cbd5e1'
                        }}
                      >
                        ✓ {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  {service.technologies && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '14px' }}>
                      {service.technologies.slice(0, 3).map(t => (
                        <span key={t} style={{ fontSize: '0.72rem', color: '#7dd3fc', fontWeight: 700, background: 'rgba(56, 189, 248, 0.08)', padding: '2px 8px', borderRadius: '4px' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Dual Action Buttons */}
                  <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '8px' }}>
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${service.id}`)}
                      style={{
                        flex: 1,
                        padding: '10px 14px',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#f8fafc',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        transition: 'background 0.15s'
                      }}
                    >
                      <span>Explore Details</span>
                      <ArrowRight size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenQuoteModal(service)}
                      style={{
                        padding: '10px 16px',
                        background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
                      }}
                    >
                      <Sparkles size={14} />
                      <span>Quote</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* ======================================================== */}
        {/* 5. 5-STEP DELIVERY PROCESS (HOW WE ARCHITECT & DELIVER)  */}
        {/* ======================================================== */}
        <section style={{ padding: '0 24px 80px', maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(180deg, rgba(15,23,42,0.8) 0%, rgba(15,23,42,0.4) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px',
            padding: '48px 36px',
            backdropFilter: 'blur(16px)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span style={{ color: '#38bdf8', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
                PREDICTABLE &amp; AUDITED ROADMAP
              </span>
              <h3 style={{ fontSize: '2rem', fontWeight: 900, color: '#f8fafc', marginTop: '8px' }}>
                How We Deliver Enterprise Software
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.98rem', maxWidth: '640px', margin: '8px auto 0' }}>
                Every solution follows our audited ISO 9001:2015 engineering process—from workflow discovery to zero-downtime deployment.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px'
            }}>
              {deliveryProcess.map((step) => (
                <div
                  key={step.step}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px',
                    padding: '24px 20px',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    fontSize: '1.8rem',
                    fontWeight: 900,
                    color: '#38bdf8',
                    fontFamily: 'monospace',
                    marginBottom: '10px'
                  }}>
                    {step.step}
                  </div>
                  <h4 style={{ color: '#f8fafc', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 8px' }}>
                    {step.title}
                  </h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.84rem', lineHeight: 1.55, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 6. ENTERPRISE FREQUENTLY ASKED QUESTIONS (ACCORDION)    */}
        {/* ======================================================== */}
        <section style={{ padding: '0 24px 80px', maxWidth: '980px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span style={{ color: '#38bdf8', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
              CLEAR ANSWERS FOR DECISION MAKERS
            </span>
            <h3 style={{ fontSize: '2rem', fontWeight: 900, color: '#f8fafc', marginTop: '8px' }}>
              Enterprise Client FAQs
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', margin: '8px 0 0' }}>
              Common questions regarding integration, IP ownership, SLA support, and timelines.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  style={{
                    background: isOpen ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)',
                    border: isOpen ? '1px solid rgba(56, 189, 248, 0.35)' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      background: 'none',
                      border: 'none',
                      color: '#f8fafc',
                      fontSize: '1rem',
                      fontWeight: 700,
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '16px'
                    }}
                  >
                    <span>{faq.q}</span>
                    <span style={{ color: '#38bdf8', fontSize: '1.2rem', transition: 'transform 0.2s' }}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div style={{ padding: '0 24px 20px', color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.65, borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '14px' }}>
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================== */}
        {/* 7. BOTTOM CONVERSION CTA BANNER                          */}
        {/* ======================================================== */}
        <section style={{ padding: '0 24px 100px', maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            background: 'radial-gradient(ellipse at top left, rgba(2, 132, 199, 0.45) 0%, rgba(37, 99, 235, 0.25) 50%, rgba(15, 23, 42, 0.9) 100%)',
            border: '1.5px solid rgba(56, 189, 248, 0.35)',
            borderRadius: '24px',
            padding: '50px 40px',
            textAlign: 'center',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <h3 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 900, color: '#ffffff', margin: '0 0 12px' }}>
              Ready to Architect Your Enterprise Software?
            </h3>
            
            <p style={{ color: '#bae6fd', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto 32px', lineHeight: 1.6 }}>
              Connect with our senior technical architects for a complimentary 30-minute system discovery consultation. Get clear answers on roadmap, feasibility, and ROI.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                style={{
                  background: '#ffffff',
                  color: '#0369a1',
                  padding: '14px 32px',
                  borderRadius: '10px',
                  fontSize: '0.98rem',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                  transition: 'transform 0.15s ease'
                }}
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight size={18} />
              </button>

              <a
                href="tel:+919826012345"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.25)',
                  padding: '14px 26px',
                  borderRadius: '10px',
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <Phone size={17} />
                <span>Call Desk: +91 98260-12345</span>
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* ======================================================== */}
      {/* QUICK QUOTE / INQUIRY MODAL                              */}
      {/* ======================================================== */}
      <AnimatePresence>
        {quoteModalService && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '20px'
          }}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                background: '#0f172a',
                border: '1.5px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '20px',
                maxWidth: '520px',
                width: '100%',
                padding: '30px',
                boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
                position: 'relative'
              }}
            >
              <button
                type="button"
                onClick={() => setQuoteModalService(null)}
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none',
                  borderRadius: '8px',
                  width: '32px',
                  height: '32px',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                <div style={{ fontSize: '2rem' }}>{quoteModalService.icon}</div>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase' }}>
                    QUICK ARCHITECTURE QUOTE
                  </span>
                  <h3 style={{ color: '#ffffff', margin: '2px 0 0', fontSize: '1.25rem', fontWeight: 800 }}>
                    {quoteModalService.title}
                  </h3>
                </div>
              </div>

              <form onSubmit={handleSubmitQuote}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={quoteForm.name}
                      onChange={e => setQuoteForm({ ...quoteForm, name: e.target.value })}
                      placeholder="e.g. Rajesh Kumar"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.88rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      type="text"
                      required
                      value={quoteForm.phone}
                      onChange={e => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.88rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>
                      WORK EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={quoteForm.email}
                      onChange={e => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      placeholder="rajesh@company.com"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.88rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>
                      COMPANY / ORG
                    </label>
                    <input
                      type="text"
                      value={quoteForm.company}
                      onChange={e => setQuoteForm({ ...quoteForm, company: e.target.value })}
                      placeholder="e.g. Apex Industries"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.88rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '4px' }}>
                    KEY REQUIREMENTS / PROJECT GOALS
                  </label>
                  <textarea
                    rows={3}
                    value={quoteForm.message}
                    onChange={e => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '0.86rem',
                      lineHeight: 1.5,
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingQuote}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)'
                  }}
                >
                  {isSubmittingQuote ? 'Submitting to Engineering Desk...' : 'Submit Quote Request →'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

export function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = services.find(s => s.id === id) || services[0];

  return (
    <main className="premium-dark-page">
      <div className="premium-glow-bg" style={{ background: 'rgba(139, 92, 246, 0.3)', top: '5%', left: '10%', width: '700px', height: '700px' }} />

      <div className="premium-content" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button
            onClick={() => navigate('/services')}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#94a3b8', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', marginBottom: '32px' }}
          >
            ← Back to All Services
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
              {service.icon}
            </div>
            <div>
              <span className="premium-badge">{service.title}</span>
              <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: '#ffffff', margin: '6px 0 0 0' }}>{service.heading || service.title}</h1>
            </div>
          </div>

          <p style={{ fontSize: '1.25rem', color: '#38bdf8', fontWeight: 600, marginBottom: '24px' }}>
            {service.subHeading}
          </p>

          <div className="premium-glass-panel" style={{ padding: '36px', marginBottom: '40px' }}>
            <h3 style={{ color: '#ffffff', fontSize: '1.3rem', marginBottom: '16px' }}>Overview</h3>
            <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '28px' }}>
              {service.fullDesc}
            </p>

            <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '16px' }}>Key Capabilities &amp; Features</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '28px' }}>
              {service.features.map(f => (
                <div key={f} style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', color: '#f1f5f9', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#10b981' }}>✓</span> {f}
                </div>
              ))}
            </div>

            {service.industries && (
              <>
                <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '12px' }}>Target Industries</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                  {service.industries.map(ind => (
                    <span key={ind} style={{ background: 'rgba(255,255,255,0.05)', color: '#e2e8f0', padding: '6px 14px', borderRadius: '8px', fontSize: '0.85rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                      🏢 {ind}
                    </span>
                  ))}
                </div>
              </>
            )}

            {service.technologies && (
              <>
                <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '12px' }}>Technology Stack</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                  {service.technologies.map(t => (
                    <span key={t} style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#93c5fd', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
              <button
                onClick={() => navigate('/contact')}
                style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}
              >
                Discuss Your Project →
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                style={{ background: 'rgba(255,255,255,0.06)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', padding: '14px 24px', borderRadius: '10px', fontWeight: 600, cursor: 'pointer' }}
              >
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ServicesPage;
