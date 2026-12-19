import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight, ShieldCheck } from 'lucide-react';

const footerLinks = {
  Solutions: [
    { label: 'ERP Solutions', path: '/enterprise' },
    { label: 'CRM Solutions', path: '/services/crm-development' },
    { label: 'Web Applications', path: '/services/web-development' },
    { label: 'Mobile Applications', path: '/services/mobile-app-development' },
    { label: 'Cloud Solutions', path: '/services/cloud-solutions' },
    { label: 'AI Solutions', path: '/services/ai-solutions' },
  ],
  Services: [
    { label: 'Digital Transformation', path: '/services/digital-transformation' },
    { label: 'UI/UX Design', path: '/services/ui-ux-design' },
    { label: 'IT Consulting', path: '/services/it-consulting' },
    { label: 'Software Support', path: '/services/software-maintenance' },
    { label: 'All Enterprise Services', path: '/services' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Internship & Certification', path: '/internship' },
    { label: '🎓 Student Portal (LMS)', path: '/student/login' },
    { label: '🛡️ Admin Portal', path: '/admin' },
    { label: 'Industries', path: '/industries' },
    { label: 'Our Approach', path: '/#our-approach' },
    { label: 'Client Portfolio', path: '/portfolio' },
    { label: 'Contact Us', path: '/contact' },
  ],
};

const certifications = ['MSME Certified'];

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isAboutPage = location.pathname === '/about';

  return (
    <>
      {/* ── Section 31: Floating Pre-Footer CTA Banner (Matching Mockup Card 2 - Compact Height, Wider Width) ── */}
      {!isHomePage && !isAboutPage && (
        <section style={{ padding: '10px 20px 40px', backgroundColor: '#ffffff' }}>
          <div style={{
            maxWidth: '1360px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '24px 32px',
            border: '1.5px solid #e0f2fe',
            boxShadow: '0 8px 28px -10px rgba(2, 132, 199, 0.08)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '24px',
              position: 'relative',
              zIndex: 1
            }}>
              {/* Left Column Content */}
              <div style={{ maxWidth: '720px', flex: '1 1 340px' }}>
                <span style={{
                  backgroundColor: '#e0f2fe',
                  color: '#0284c7',
                  border: '1px solid #bae6fd',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  marginBottom: '8px'
                }}>
                  READY TO GET STARTED?
                </span>

                <h2 style={{
                  fontSize: 'clamp(1.65rem, 2.5vw, 2.1rem)',
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: '6px',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2
                }}>
                  Ready to Build Software Around <span style={{ color: '#0284c7' }}>Your Business?</span>
                </h2>

                <p style={{
                  fontSize: '0.94rem',
                  color: '#0284c7',
                  fontWeight: 700,
                  marginBottom: '6px'
                }}>
                  Let's turn your business requirements into technology that works for you.
                </p>

                <p style={{
                  fontSize: '0.88rem',
                  color: '#64748b',
                  lineHeight: 1.5,
                  margin: '0 0 14px 0'
                }}>
                  Whether you are planning a new digital platform, modernizing an existing system, or looking to automate complex business processes, HyperInfoSoft can help you define and build the right solution.
                </p>

                {/* 3 Checklist Pills */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['Custom Software & ERP', 'Seamless Integrations', 'Cloud, AI & Transformation'].map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 12px',
                        borderRadius: '50px',
                        backgroundColor: '#f0f9ff',
                        border: '1px solid #bae6fd',
                        fontSize: '0.78rem',
                        color: '#334155',
                        fontWeight: 600
                      }}
                    >
                      <span style={{ color: '#0284c7', fontWeight: 800 }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column Enclosed Card Panel */}
              <div style={{
                backgroundColor: '#f0f9ff',
                border: '1.5px solid #bae6fd',
                borderRadius: '20px',
                padding: '18px 20px',
                minWidth: '270px',
                maxWidth: '320px',
                flex: '1 1 270px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 4px 16px -4px rgba(2, 132, 199, 0.06)'
              }}>
                {/* Concentric Curves Watermark inside Panel */}
                <svg
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    right: '-30px',
                    width: '180px',
                    height: '180px',
                    pointerEvents: 'none',
                    opacity: 0.4
                  }}
                  viewBox="0 0 180 180"
                  fill="none"
                >
                  <circle cx="140" cy="40" r="35" stroke="#bae6fd" strokeWidth="1.5" />
                  <circle cx="140" cy="40" r="75" stroke="#bae6fd" strokeWidth="1.5" />
                  <circle cx="140" cy="40" r="115" stroke="#bae6fd" strokeWidth="1.5" />
                </svg>

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    onClick={() => navigate('/contact')}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      padding: '10px 20px',
                      borderRadius: '10px',
                      fontSize: '0.92rem',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                      transition: 'transform 0.2s',
                      textAlign: 'center',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <span>Talk to an Expert</span>
                    <span>→</span>
                  </button>

                  <button
                    onClick={() => navigate('/contact')}
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#0f172a',
                      padding: '9px 18px',
                      borderRadius: '10px',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      border: '1.5px solid #bae6fd',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      textAlign: 'center',
                      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#0284c7';
                      e.currentTarget.style.color = '#0284c7';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = '#bae6fd';
                      e.currentTarget.style.color = '#0f172a';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Request a Free Consultation
                  </button>

                  {/* Phone Call info */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '0.8rem',
                    color: '#64748b',
                    marginTop: '2px'
                  }}>
                    <div style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '7px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #bae6fd',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0284c7',
                      fontSize: '11px'
                    }}>
                      📞
                    </div>
                    <span>Or call:</span>
                    <a
                      href="tel:+919424072730"
                      style={{
                        color: '#0284c7',
                        textDecoration: 'none',
                        fontWeight: 800
                      }}
                    >
                      +91 94240-72730
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Section 32: Main Footer (Light Sky Blue Theme) ── */}
      <footer className="his-footer" style={{ background: 'linear-gradient(180deg, #cde7fc 0%, #d8edfd 45%, #c5e3fb 100%)', color: '#334e68', borderTop: 'none', position: 'relative' }}>
        <div style={{ padding: '48px 0 40px' }}>
          <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(280px, 1.3fr) repeat(3, minmax(130px, 0.85fr)) minmax(210px, 1.05fr)',
                gap: '28px',
                alignItems: 'start'
              }}
              className="his-footer-main-grid"
            >
              {/* Column 1: Brand, Contact Info & Challenge Card */}
              <div style={{ maxWidth: '360px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '14px',
                    cursor: 'pointer'
                  }}
                  onClick={() => navigate('/')}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '1.3rem',
                      flexShrink: 0,
                      boxShadow: '0 3px 8px rgba(2, 132, 199, 0.3)'
                    }}
                  >
                    H
                  </div>
                  <div>
                    <div style={{ fontSize: '1.22rem', fontWeight: 900, color: '#0b2341', letterSpacing: '0.02em', lineHeight: 1.15 }}>
                      HYPER <span style={{ color: '#0284c7' }}>INFO</span> SOFT
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#0284c7', fontWeight: 700, letterSpacing: '0.03em' }}>
                      Custom Software. Built for Your Business.
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.84rem', color: '#334e68', lineHeight: 1.6, marginBottom: '16px' }}>
                  HyperInfoSoft develops industry-focused ERP, CRM, web, mobile, cloud, AI, and digital transformation solutions designed around the unique requirements of modern businesses.
                </p>

                {/* Contact List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '18px', fontSize: '0.82rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#0f2744' }}>
                    <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#ffffff', border: '1px solid #bae6fd', boxShadow: '0 2px 4px rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                      <MapPin size={11} color="#ef4444" />
                    </span>
                    <span>4th Floor, Dawa Bazar, 95, 13-14, RNT Marg, Indore, MP 452001</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f2744' }}>
                    <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#ffffff', border: '1px solid #bae6fd', boxShadow: '0 2px 4px rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Phone size={11} color="#0284c7" />
                    </span>
                    <a href="tel:+919424072730" style={{ color: '#0f2744', textDecoration: 'none', fontWeight: 600 }}>+91 94240-72730</a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f2744' }}>
                    <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#ffffff', border: '1px solid #bae6fd', boxShadow: '0 2px 4px rgba(2, 132, 199, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Mail size={11} color="#0284c7" />
                    </span>
                    <a href="mailto:info@hyperinfosoft.com" style={{ color: '#0f2744', textDecoration: 'none', fontWeight: 600 }}>info@hyperinfosoft.com</a>
                  </div>
                </div>


                {/* Trust Badges */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  {certifications.map((cert) => (
                    <span
                      key={cert}
                      style={{
                        background: '#ffffff',
                        color: '#0284c7',
                        border: '1px solid #bae6fd',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <ShieldCheck size={11} color="#0284c7" />
                      {cert}
                    </span>
                  ))}
                </div>

                {/* System Status Indicator */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#059669', fontWeight: 600, background: '#ffffff', padding: '3px 10px', borderRadius: '9999px', border: '1px solid #a7f3d0' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                  All Systems Operational
                </div>
              </div>

              {/* Column 2: SOLUTIONS */}
              <div>
                <h4
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1.2px',
                    color: '#0b2341',
                    marginBottom: '14px'
                  }}
                >
                  SOLUTIONS
                  <div style={{ width: '22px', height: '2.5px', background: '#0284c7', borderRadius: '2px', marginTop: '4px' }} />
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {footerLinks.Solutions.map((link) => (
                    <li key={link.label}>
                      <span
                        onClick={() => navigate(link.path)}
                        style={{
                          fontSize: '0.84rem',
                          color: '#334e68',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#0284c7';
                          e.currentTarget.style.transform = 'translateX(3px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = '#334e68';
                          e.currentTarget.style.transform = 'translateX(0)';
                        }}
                      >
                        <ChevronRight size={13} color="#0284c7" />
                        <span>{link.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: SERVICES */}
              <div>
                <h4
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1.2px',
                    color: '#0b2341',
                    marginBottom: '14px'
                  }}
                >
                  SERVICES
                  <div style={{ width: '22px', height: '2.5px', background: '#0284c7', borderRadius: '2px', marginTop: '4px' }} />
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {footerLinks.Services.map((link) => (
                    <li key={link.label}>
                      <span
                        onClick={() => navigate(link.path)}
                        style={{
                          fontSize: '0.84rem',
                          color: '#334e68',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#0284c7';
                          e.currentTarget.style.transform = 'translateX(3px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = '#334e68';
                          e.currentTarget.style.transform = 'translateX(0)';
                        }}
                      >
                        <ChevronRight size={13} color="#0284c7" />
                        <span>{link.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: COMPANY */}
              <div>
                <h4
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1.2px',
                    color: '#0b2341',
                    marginBottom: '14px'
                  }}
                >
                  COMPANY
                  <div style={{ width: '22px', height: '2.5px', background: '#0284c7', borderRadius: '2px', marginTop: '4px' }} />
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {footerLinks.Company.map((link) => (
                    <li key={link.label}>
                      <span
                        onClick={() => {
                          if (link.path.startsWith('/#')) {
                            navigate('/');
                            setTimeout(() => {
                              const el = document.getElementById(link.path.replace('/#', ''));
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          } else {
                            navigate(link.path);
                          }
                        }}
                        style={{
                          fontSize: '0.84rem',
                          color: '#334e68',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#0284c7';
                          e.currentTarget.style.transform = 'translateX(3px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = '#334e68';
                          e.currentTarget.style.transform = 'translateX(0)';
                        }}
                      >
                        <ChevronRight size={13} color="#0284c7" />
                        <span>{link.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 5: Business Challenge Card (Next to Company with Best Premium Button) */}
              <div style={{ paddingTop: '4px' }}>
                <div
                  style={{
                    background: '#ffffff',
                    padding: '18px 20px',
                    borderRadius: '16px',
                    border: '1.5px solid #bae6fd',
                    boxShadow: '0 6px 20px -4px rgba(2, 132, 199, 0.12), 0 2px 6px rgba(0, 0, 0, 0.02)',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#0284c7', boxShadow: '0 0 0 3px rgba(2, 132, 199, 0.2)' }} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Let's Connect
                    </span>
                  </div>

                  <p style={{ margin: '0 0 14px 0', fontSize: '0.85rem', color: '#0b2341', fontWeight: 700, lineHeight: 1.45 }}>
                    Have a business challenge? Let's build the right solution.
                  </p>

                  <button
                    onClick={() => navigate('/contact')}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '10px 16px',
                      borderRadius: '10px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
                      transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 18px rgba(2, 132, 199, 0.45)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 14px rgba(2, 132, 199, 0.3)';
                    }}
                  >
                    <span>Talk to an Expert</span>
                    <span style={{ fontSize: '13px', fontWeight: 800 }}>→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Polished Minimal Clean Bottom Bar ── */}
        <div style={{ borderTop: '1px solid rgba(186, 230, 253, 0.8)', padding: '18px 0 22px', background: 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(8px)', fontSize: '0.8rem' }}>
          <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
              <span style={{ color: '#475569' }}>
                © 2012 HyperInfoSoft. All rights reserved.
              </span>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', color: '#475569' }}>
                <span
                  style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#0284c7'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                  onClick={() => navigate('/privacy-policy')}
                >
                  Privacy Policy
                </span>
                <span>•</span>
                <span
                  style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#0284c7'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                  onClick={() => navigate('/terms-of-service')}
                >
                  Terms of Service
                </span>
                <span>•</span>
                <span
                  style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#0284c7'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                  onClick={() => navigate('/contact')}
                >
                  Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
