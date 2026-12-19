import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Send,
  Building2,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  MessageCircle,
  Car,
  Navigation,
  Check,
  Award,
  RefreshCw,
  User,
  Star,
  ChevronDown,
  Zap,
  Cpu,
  Layers,
  Smartphone,
  Server
} from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

// Rich Service Options with Icons and Subtitles
const SERVICE_CARDS = [
  {
    id: 'Custom ERP & Billing',
    title: 'Custom ERP & Billing',
    desc: 'Multi-branch ledgers, GST 2.0, inventory & e-way bills',
    icon: Layers
  },
  {
    id: 'Web & Cloud SaaS',
    title: 'Web & Cloud SaaS',
    desc: 'React 19, Laravel 11, microservices & scalable APIs',
    icon: Server
  },
  {
    id: 'Mobile Apps (iOS & Android)',
    title: 'Mobile POS & Apps',
    desc: 'Offline SQLite database sync, barcode scanner & POS',
    icon: Smartphone
  },
  {
    id: 'AI & Document OCR',
    title: 'AI, OCR & Automation',
    desc: 'Invoice data parsing, LLM copilots & smart workflows',
    icon: Cpu
  },
  {
    id: 'Cloud DevOps & Security',
    title: 'Cloud DevOps & Sec',
    desc: 'Docker, Kubernetes, zero-downtime CI/CD on AWS',
    icon: ShieldCheck
  },
  {
    id: 'Industrial Training & IT',
    title: 'Industrial Training',
    desc: 'Hands-on enterprise projects & ISO 9001 certification',
    icon: Award
  }
];

// Project Timelines
const TIMELINES = [
  'Urgent (< 2 Weeks)',
  '1 - 2 Months',
  '3 - 6 Months',
  'Exploratory / Planning'
];

// Consultation FAQs
const CONTACT_FAQS = [
  {
    q: 'How fast can our software project kick off after this consultation?',
    a: 'Typically within 3 to 5 business days. Once we complete the initial architectural discovery call and align on milestone specifications, our engineering team sets up the repository and sprint roadmap immediately.'
  },
  {
    q: 'Do you sign a Non-Disclosure Agreement (NDA) before reviewing requirements?',
    a: 'Yes, absolutely. We treat intellectual property with enterprise-grade confidentiality. We are pleased to execute our standard mutual NDA or review your corporate agreement before inspecting any existing code or databases.'
  },
  {
    q: 'Can you demonstrate working ERP or software modules relevant to our industry?',
    a: 'Yes. During our live consultation, we provide live interactive demonstrations of our production ERPs across textile manufacturing, pharma billing, wholesale FMCG distribution, and logistics.'
  },
  {
    q: 'How does your milestone payment and delivery structure work?',
    a: 'We operate on transparent milestone deliverables. Payments are linked directly to working software demonstrations at each sprint review—ensuring zero financial risk and complete visibility.'
  },
  {
    q: 'Can you migrate or modernize our existing Excel spreadsheets or legacy database?',
    a: 'Yes, this is our core specialty. We build automated data migration pipelines to sanitize and import legacy SQL, FoxPro, Tally, or Excel workbooks into modern cloud databases without any operational downtime.'
  }
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    timeline: '1 - 2 Months',
    message: ''
  });

  const [selectedService, setSelectedService] = useState('Custom ERP & Billing');
  const [openFaq, setOpenFaq] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all mandatory fields');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company || 'Not Specified',
          subject: `Website Inquiry: ${selectedService}`,
          message: `Phone / WhatsApp: ${formData.phone || 'N/A'}\nInterested Service: ${selectedService}\nTarget Timeline: ${formData.timeline}\nCompany: ${formData.company || 'N/A'}\n\nClient Requirement:\n${formData.message}`
        })
      });

      if (response.ok || response.status === 201 || response.status === 200) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', company: '', timeline: '1 - 2 Months', message: '' });
        toast.success('Consultation request submitted! Our software architects will connect with you.');
      } else {
        const errorData = await response.json().catch(() => ({}));
        setStatus('error');
        setErrorMessage(errorData.message || 'Something went wrong. Please try again.');
        toast.error(errorData.message || 'Submission failed');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Unable to connect to server. Please try again later.');
      toast.error('Server connection error');
    }
  };

  return (
    <PageTransition>
      <SEO
        title="Contact Hyper InfoSoft | Request a Free Consultation & Software Demo"
        description="Ready to build software around your business? Connect with senior ERP software consultants and technology architects at Hyper InfoSoft Indore."
        keywords="Contact Hyper InfoSoft, Free Consultation, Custom Software Development, ERP Solutions, Indore, Bhopal, India"
        canonical="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          'name': 'Contact Hyper InfoSoft',
          'description': 'Get in touch for custom ERP software demonstrations, technology consulting, and enterprise inquiries.',
          'url': 'https://hyperinfosoft.com/contact'
        }}
      />

      {/* Main Container with Light Sky Blue Theme */}
      <div style={{
        backgroundColor: '#f8fafc',
        backgroundImage: 'linear-gradient(180deg, #e0f2fe 0%, #f0f9ff 18%, #f8fafc 40%, #ffffff 70%, #f0f9ff 100%)',
        color: '#0f172a',
        minHeight: '100vh',
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif"
      }}>

        {/* ── 1. HERO SECTION (LIGHT SKY BLUE & COMPACT PROPORTIONS) ── */}
        <section style={{
          position: 'relative',
          padding: '48px 20px 36px',
          background: 'radial-gradient(ellipse 90% 60% at 50% -10%, rgba(56, 189, 248, 0.25), rgba(240, 249, 255, 0))',
          borderBottom: '1px solid #bae6fd',
          textAlign: 'center',
          overflow: 'hidden'
        }}>
          {/* Subtle Decorative Background Glow */}
          <div style={{
            position: 'absolute',
            top: '-80px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '650px',
            height: '240px',
            background: 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, rgba(224, 242, 254, 0) 70%)',
            filter: 'blur(35px)',
            pointerEvents: 'none'
          }} />

          <div style={{ maxWidth: '980px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            
            {/* Top Pill Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 14px',
              borderRadius: '9999px',
              backgroundColor: '#ffffff',
              border: '1px solid #7dd3fc',
              color: '#0284c7',
              fontSize: '0.78rem',
              fontWeight: 700,
              marginBottom: '14px',
              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.08)'
            }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#10b981',
                boxShadow: '0 0 6px #10b981',
                display: 'inline-block'
              }} />
              <span>DIRECT CONSULTATION DESK • 100% FREE TECHNICAL DISCOVERY</span>
            </div>

            {/* Main Headline */}
            <h1 style={{
              fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: '12px',
              color: '#0f172a'
            }}>
              Ready to Build Software Around <br />
              <span style={{
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 60%, #0c4a6e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Your Exact Business Operations?
              </span>
            </h1>

            {/* Subheading */}
            <p style={{
              fontSize: '0.92rem',
              color: '#475569',
              maxWidth: '720px',
              margin: '0 auto 24px',
              lineHeight: 1.55,
              fontWeight: 450
            }}>
              Connect directly with software architects, not generic sales representatives. We analyze your operational workflows, database requirements, and provide a fixed-scope milestone roadmap with zero obligation.
            </p>

            {/* Quick KPI Highlights Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '12px',
              textAlign: 'left'
            }}>
              <div style={{
                padding: '12px 14px',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                border: '1px solid #bae6fd',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#0284c7', marginBottom: '3px' }}>
                  <Zap size={16} />
                  <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#0369a1' }}>&lt; 15 Min Response</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: '#64748b', lineHeight: 1.4 }}>
                  Fast technical callback from senior engineering architects.
                </p>
              </div>

              <div style={{
                padding: '12px 14px',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                border: '1px solid #bae6fd',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#059669', marginBottom: '3px' }}>
                  <ShieldCheck size={16} />
                  <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#047857' }}>Mutual NDA Protected</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: '#64748b', lineHeight: 1.4 }}>
                  100% intellectual property & data confidentiality guarantee.
                </p>
              </div>

              <div style={{
                padding: '12px 14px',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                border: '1px solid #bae6fd',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#0284c7', marginBottom: '3px' }}>
                  <Layers size={16} />
                  <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#0369a1' }}>Live Working Demos</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: '#64748b', lineHeight: 1.4 }}>
                  Inspect production textile, pharma, & retail ERP software.
                </p>
              </div>

              <div style={{
                padding: '12px 14px',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                border: '1px solid #bae6fd',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#7c3aed', marginBottom: '3px' }}>
                  <Award size={16} />
                  <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#6d28d9' }}>ISO 9001:2015</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.74rem', color: '#64748b', lineHeight: 1.4 }}>
                  Govt MSME certified with 12+ years enterprise software delivery.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ── 2. TWO-COLUMN BENTO: DETAILS & LIGHT SKY BLUE CONTACT FORM ── */}
        <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '40px 20px 48px' }}>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
            gap: '24px',
            alignItems: 'flex-start'
          }}>

            {/* ── LEFT COLUMN: VALUE PROPOSITIONS & CHANNELS ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Card 1: What You Can Expect */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #bae6fd',
                padding: '24px',
                boxShadow: '0 4px 18px rgba(2, 132, 199, 0.05)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '120px',
                  height: '120px',
                  background: 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(255,255,255,0) 70%)',
                  pointerEvents: 'none'
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: '#e0f2fe',
                    color: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                      What You Can Expect
                    </h3>
                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Our 4-Point Engineering Commitment</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#334155', lineHeight: 1.45 }}>
                      <strong style={{ color: '#0f172a' }}>Tailored Consultation:</strong> Direct technical discussion with software architects, not aggressive sales scripts.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#334155', lineHeight: 1.45 }}>
                      <strong style={{ color: '#0f172a' }}>Workflow Discovery:</strong> We assess your current operational bottlenecks, accounting ledgers, and API requirements.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#334155', lineHeight: 1.45 }}>
                      <strong style={{ color: '#0f172a' }}>Clear Roadmap & Fixed Pricing:</strong> Practical, scalable milestone plan with transparent deliverables and zero hidden costs.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#334155', lineHeight: 1.45 }}>
                      <strong style={{ color: '#0f172a' }}>Mutual NDA Protection:</strong> Strict enterprise data confidentiality agreements before any codebase inspection.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Direct Contact Channels & Instant WhatsApp */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #bae6fd',
                padding: '24px',
                boxShadow: '0 4px 18px rgba(2, 132, 199, 0.05)'
              }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                  Direct Communication Channels
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  
                  {/* WhatsApp Quick Connect Card */}
                  <div style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #bbf7d0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: '#16a34a',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <MessageCircle size={20} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.7rem', color: '#15803d', fontWeight: 700, textTransform: 'uppercase', display: 'block' }}>
                          Instant Messaging Desk
                        </span>
                        <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
                          WhatsApp Technical Hotline
                        </span>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/919424072730?text=Hello%20HiSoft%20team,%20I%20would%20like%20to%20discuss%20a%20software%20project"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        backgroundColor: '#16a34a',
                        color: '#ffffff',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        boxShadow: '0 2px 6px rgba(22, 163, 74, 0.3)'
                      }}
                    >
                      <span>Chat Now</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>

                  {/* Phone */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: '#e0f2fe',
                      color: '#0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Phone size={16} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
                        Direct Helpline
                      </span>
                      <a href="tel:+919424072730" style={{ color: '#0284c7', fontSize: '0.94rem', fontWeight: 700, textDecoration: 'none' }}>
                        +91 94240-72730
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: '#e0f2fe',
                      color: '#0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Mail size={16} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
                        Corporate Email
                      </span>
                      <a href="mailto:info@hyperinfosoft.com" style={{ color: '#0284c7', fontSize: '0.9rem', fontWeight: 700, textDecoration: 'none' }}>
                        info@hyperinfosoft.com
                      </a>
                    </div>
                  </div>

                  {/* Head Office */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: '#fef3c7',
                      color: '#b45309',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <MapPin size={16} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
                        Headquarters
                      </span>
                      <div style={{ color: '#1e293b', fontSize: '0.84rem', fontWeight: 600, lineHeight: 1.4 }}>
                        4th Floor, Dawa Bazar, 95, 13-14, RNT Marg, Indore, MP 452001
                      </div>
                    </div>
                  </div>

                </div>

                {/* Trust Credentials Ribbon */}
                <div style={{
                  marginTop: '16px',
                  paddingTop: '14px',
                  borderTop: '1px solid #f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  flexWrap: 'wrap'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem', color: '#0369a1', fontWeight: 600 }}>
                    <ShieldCheck size={14} color="#0284c7" />
                    <span>ISO 9001:2015</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem', color: '#0369a1', fontWeight: 600 }}>
                    <Building2 size={14} color="#0284c7" />
                    <span>Govt MSME Reg.</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem', color: '#0369a1', fontWeight: 600 }}>
                    <Award size={14} color="#0284c7" />
                    <span>12+ Years Delivery</span>
                  </div>
                </div>

              </div>

              {/* Card 3: Enterprise Social Proof Testimonial */}
              <div style={{
                backgroundColor: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                borderRadius: '16px',
                border: '1px solid #bae6fd',
                padding: '20px',
                boxShadow: '0 2px 10px rgba(2, 132, 199, 0.04)'
              }}>
                <div style={{ display: 'flex', gap: '3px', color: '#f59e0b', marginBottom: '8px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" />
                  ))}
                </div>
                <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: '#334155', lineHeight: 1.5, fontStyle: 'italic' }}>
                  "HyperInfoSoft engineered our multi-branch manufacturing & GST dispatch ERP in 6 weeks. System uptime has been 99.9% across 4 regional warehouses."
                </p>
                <div style={{ fontSize: '0.74rem', color: '#0f172a', fontWeight: 700 }}>
                  — Rajesh Jain, <span style={{ color: '#64748b', fontWeight: 500 }}>Managing Director, Malwa Garments & Textiles</span>
                </div>
              </div>

            </div>

            {/* ── RIGHT COLUMN: BEST LIGHT SKY BLUE CONTACT FORM CARD ── */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '18px',
              border: '1.5px solid #bae6fd',
              boxShadow: '0 10px 35px -10px rgba(2, 132, 199, 0.12)',
              overflow: 'hidden'
            }}>
              
              {/* Form Card Top Banner (Light Sky Blue Gradient) */}
              <div style={{
                padding: '18px 24px',
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                borderBottom: '1px solid #bae6fd',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <span style={{
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '9999px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}>
                      Priority Callback
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#0369a1', fontWeight: 600 }}>
                      ⚡ Typical response: Under 15 mins
                    </span>
                  </div>

                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                    Request a Free Consultation & Demo
                  </h3>
                </div>

                <div style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #7dd3fc',
                  color: '#0284c7',
                  fontSize: '0.72rem',
                  fontWeight: 700
                }}>
                  No Sales Pressure • 100% Free
                </div>
              </div>

              {/* Form Body */}
              <div style={{ padding: '24px' }}>
                
                {/* 1. Interactive Service Cards Selector */}
                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                    1. Select Your Area of Interest *
                  </label>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '8px'
                  }}>
                    {SERVICE_CARDS.map((srv) => {
                      const IconComp = srv.icon;
                      const isSelected = selectedService === srv.id;

                      return (
                        <div
                          key={srv.id}
                          onClick={() => setSelectedService(srv.id)}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease-in-out',
                            backgroundColor: isSelected ? '#0284c7' : '#f8fafc',
                            color: isSelected ? '#ffffff' : '#0f172a',
                            border: isSelected ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                            boxShadow: isSelected ? '0 4px 12px rgba(2, 132, 199, 0.25)' : 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <div style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '6px',
                              backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : '#e0f2fe',
                              color: isSelected ? '#ffffff' : '#0284c7',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}>
                              <IconComp size={13} />
                            </div>
                            {isSelected && <Check size={14} color="#ffffff" />}
                          </div>

                          <div style={{ fontSize: '0.78rem', fontWeight: 750, lineHeight: 1.25 }}>
                            {srv.title}
                          </div>
                          <div style={{
                            fontSize: '0.64rem',
                            color: isSelected ? '#e0f2fe' : '#64748b',
                            marginTop: '2px',
                            lineHeight: 1.3
                          }}>
                            {srv.desc}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* The Form Fields */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  
                  {/* Full Name & Phone Number */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Your Full Name *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <User size={15} color="#0284c7" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rajesh Kumar"
                          style={{
                            width: '100%',
                            padding: '9px 12px 9px 34px',
                            borderRadius: '8px',
                            backgroundColor: '#f8fafc',
                            border: '1.5px solid #bae6fd',
                            color: '#0f172a',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            outline: 'none',
                            boxSizing: 'border-box',
                            transition: 'border-color 0.15s'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#0284c7';
                            e.target.style.backgroundColor = '#ffffff';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#bae6fd';
                            e.target.style.backgroundColor = '#f8fafc';
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Phone / WhatsApp *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <Phone size={15} color="#0284c7" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          style={{
                            width: '100%',
                            padding: '9px 12px 9px 34px',
                            borderRadius: '8px',
                            backgroundColor: '#f8fafc',
                            border: '1.5px solid #bae6fd',
                            color: '#0f172a',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            outline: 'none',
                            boxSizing: 'border-box',
                            transition: 'border-color 0.15s'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#0284c7';
                            e.target.style.backgroundColor = '#ffffff';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#bae6fd';
                            e.target.style.backgroundColor = '#f8fafc';
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email & Company */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Corporate / Work Email *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <Mail size={15} color="#0284c7" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rajesh@company.com"
                          style={{
                            width: '100%',
                            padding: '9px 12px 9px 34px',
                            borderRadius: '8px',
                            backgroundColor: '#f8fafc',
                            border: '1.5px solid #bae6fd',
                            color: '#0f172a',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            outline: 'none',
                            boxSizing: 'border-box',
                            transition: 'border-color 0.15s'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#0284c7';
                            e.target.style.backgroundColor = '#ffffff';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#bae6fd';
                            e.target.style.backgroundColor = '#f8fafc';
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Company / Organization
                      </label>
                      <div style={{ position: 'relative' }}>
                        <Building2 size={15} color="#0284c7" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="e.g. Apex Textiles Ltd"
                          style={{
                            width: '100%',
                            padding: '9px 12px 9px 34px',
                            borderRadius: '8px',
                            backgroundColor: '#f8fafc',
                            border: '1.5px solid #bae6fd',
                            color: '#0f172a',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            outline: 'none',
                            boxSizing: 'border-box',
                            transition: 'border-color 0.15s'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#0284c7';
                            e.target.style.backgroundColor = '#ffffff';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#bae6fd';
                            e.target.style.backgroundColor = '#f8fafc';
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Target Project Timeline */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      Target Project Timeline
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {TIMELINES.map((tm) => (
                        <button
                          key={tm}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeline: tm })}
                          style={{
                            padding: '4px 10px',
                            borderRadius: '6px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            backgroundColor: formData.timeline === tm ? '#e0f2fe' : '#ffffff',
                            color: formData.timeline === tm ? '#0284c7' : '#475569',
                            border: formData.timeline === tm ? '1.5px solid #0284c7' : '1px solid #cbd5e1'
                          }}
                        >
                          {tm}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Business Requirement or Challenge */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      Operational Requirements or Challenge *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <textarea
                        name="message"
                        required
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us what processes you want to automate, current spreadsheet pain points, or modules required (e.g. inventory, GST billing, multi-branch syncing)..."
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          backgroundColor: '#f8fafc',
                          border: '1.5px solid #bae6fd',
                          color: '#0f172a',
                          fontSize: '0.82rem',
                          lineHeight: 1.5,
                          resize: 'vertical',
                          outline: 'none',
                          boxSizing: 'border-box',
                          transition: 'border-color 0.15s'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0284c7';
                          e.target.style.backgroundColor = '#ffffff';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#bae6fd';
                          e.target.style.backgroundColor = '#f8fafc';
                        }}
                      />
                    </div>
                  </div>

                  {/* Status Alerts */}
                  {status === 'success' && (
                    <div style={{
                      padding: '12px',
                      backgroundColor: '#dcfce7',
                      border: '1px solid #bbf7d0',
                      color: '#15803d',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <CheckCircle2 size={16} color="#16a34a" />
                      <span>Thank you! Your request has been transmitted. Our software architect will contact you within 15 minutes.</span>
                    </div>
                  )}

                  {errorMessage && (
                    <div style={{
                      padding: '10px 12px',
                      backgroundColor: '#fee2e2',
                      border: '1px solid #fecaca',
                      color: '#b91c1c',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 600
                    }}>
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit CTA Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    style={{
                      padding: '13px 24px',
                      borderRadius: '9px',
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      fontWeight: 750,
                      fontSize: '0.9rem',
                      border: 'none',
                      cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                      boxShadow: '0 4px 16px rgba(2, 132, 199, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      marginTop: '4px',
                      transition: 'all 0.2s'
                    }}
                  >
                    {status === 'loading' ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>Transmitting Consultation Request...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Request Free Technical Consultation & Demo →</span>
                      </>
                    )}
                  </button>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    fontSize: '0.72rem',
                    color: '#64748b',
                    marginTop: '2px'
                  }}>
                    <span>🔒 100% Confidential</span>
                    <span>•</span>
                    <span>No Spam Policy</span>
                    <span>•</span>
                    <span>Fast Callback Guarantee</span>
                  </div>

                </form>

              </div>

            </div>

          </div>

          {/* ── 3. CONSULTATION & ENGAGEMENT FAQ ACCORDION ── */}
          <div style={{
            marginTop: '44px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #bae6fd',
            padding: '28px',
            boxShadow: '0 4px 18px rgba(2, 132, 199, 0.05)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '22px' }}>
              <span style={{
                color: '#0284c7',
                fontSize: '0.72rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                backgroundColor: '#e0f2fe',
                padding: '3px 10px',
                borderRadius: '5px'
              }}>
                Got Questions?
              </span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '6px 0 4px', color: '#0f172a' }}>
                Frequently Asked Questions About Consultation & Engagement
              </h3>
              <p style={{ color: '#475569', fontSize: '0.82rem', margin: 0 }}>
                Transparent information regarding project kickoff, confidentiality, and pricing models.
              </p>
            </div>

            <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {CONTACT_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    borderRadius: '10px',
                    border: '1px solid #e0f2fe',
                    backgroundColor: openFaq === idx ? '#f0f9ff' : '#ffffff',
                    overflow: 'hidden',
                    transition: 'all 0.15s'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      color="#0284c7"
                      style={{
                        transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.2s'
                      }}
                    />
                  </button>

                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ padding: '0 16px 14px', fontSize: '0.8rem', color: '#334155', lineHeight: 1.55 }}
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* ── 4. FULL-WIDTH OFFICE LOCATION & MAP SECTION ── */}
          <div style={{
            marginTop: '28px',
            padding: '24px',
            borderRadius: '16px',
            backgroundColor: '#ffffff',
            border: '1px solid #bae6fd',
            boxShadow: '0 4px 20px rgba(2, 132, 199, 0.05)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '16px',
              flexWrap: 'wrap',
              gap: '14px'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <MapPin size={18} color="#0284c7" />
                  <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    Our Indore Headquarters & Office Map
                  </h3>
                </div>
                <p style={{ color: '#475569', fontSize: '0.82rem', margin: 0 }}>
                  Hyper Info Soft — 4th Floor, Dawa Bazar, 95, 13-14, RNT Marg, Indore, MP 452001
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    backgroundColor: '#e0f2fe',
                    color: '#0369a1',
                    padding: '3px 8px',
                    borderRadius: '5px',
                    border: '1px solid #bae6fd',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: 600
                  }}>
                    <Clock size={12} />
                    <span>Mon - Sat: 10:00 AM - 7:00 PM</span>
                  </span>

                  <span style={{
                    fontSize: '0.72rem',
                    backgroundColor: '#dcfce7',
                    color: '#15803d',
                    padding: '3px 8px',
                    borderRadius: '5px',
                    border: '1px solid #bbf7d0',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: 600
                  }}>
                    <Car size={12} />
                    <span>Parking Available at Dawa Bazar</span>
                  </span>

                  <span style={{
                    fontSize: '0.72rem',
                    backgroundColor: '#fef3c7',
                    color: '#b45309',
                    padding: '3px 8px',
                    borderRadius: '5px',
                    border: '1px solid #fde68a',
                    fontWeight: 600
                  }}>
                    🏥 Landmark: Near MY Hospital
                  </span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Hyper+Info+Soft+Indore+Dawa+Bazar+4th+Floor"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  backgroundColor: '#f0f9ff',
                  border: '1px solid #7dd3fc',
                  borderRadius: '7px',
                  color: '#0284c7',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 6px rgba(2, 132, 199, 0.08)'
                }}
              >
                <Navigation size={13} />
                <span>Get Directions on Google Maps ↗</span>
              </a>
            </div>

            {/* Google Maps Iframe */}
            <div style={{
              width: '100%',
              height: '380px',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid #bae6fd',
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.06)'
            }}>
              <iframe
                src="https://maps.google.com/maps?q=Hyper%20Info%20Soft%20Indore%20Dawa%20Bazar%204th%20Floor&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hyper Info Soft Office Location Map"
              />
            </div>
          </div>

        </section>

      </div>
    </PageTransition>
  );
};

export default ContactPage;
