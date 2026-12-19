import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import portfolio, { portfolioCategories } from '../data/portfolio.js';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [selectedCat, setSelectedCat] = useState('All');

  const filtered = selectedCat === 'All' 
    ? portfolio 
    : portfolio.filter(p => p.category?.toLowerCase() === selectedCat.toLowerCase() || p.tags?.includes(selectedCat));

  return (
    <PageTransition>
      <main style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '70px', fontFamily: 'Inter, -apple-system, sans-serif' }}>
        <SEO 
          title="Client Portfolio & Enterprise Case Studies | Hyper InfoSoft"
          description="Explore our proven ERP systems, mobile applications, and enterprise platforms built for growing businesses across India."
          keywords="HiSoft Portfolio, ERP Case Studies, Software Projects, Mobile Apps, Enterprise Systems"
          canonical="/portfolio"
        />

        {/* ── 1. CLEAN HERO SECTION ── */}
        <section style={{ 
          background: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)', 
          borderBottom: '1px solid #e2e8f0', 
          padding: '54px 24px 44px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <span style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#eff6ff', 
              color: '#2563eb', 
              border: '1px solid #bfdbfe', 
              padding: '5px 16px', 
              borderRadius: '999px', 
              fontSize: '0.78rem', 
              fontWeight: 700, 
              letterSpacing: '0.8px', 
              textTransform: 'uppercase',
              marginBottom: '14px' 
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2563eb' }} />
              PROVEN DEPLOYMENTS & CLIENT SUCCESS
            </span>

            <h1 style={{ 
              fontSize: 'clamp(2rem, 3.5vw, 2.7rem)', 
              fontWeight: 800, 
              color: '#0f172a', 
              margin: '0 0 14px 0', 
              letterSpacing: '-0.025em',
              lineHeight: 1.2
            }}>
              Software Engineered Around Real Business Workflows
            </h1>

            <p style={{ 
              fontSize: '1.02rem', 
              color: '#64748b', 
              maxWidth: '680px', 
              margin: '0 auto 28px', 
              lineHeight: 1.6 
            }}>
              Over 14 years of building custom ERP systems, industrial production tracking, and mobile solutions for businesses across India.
            </p>

            {/* Quick Metrics Bar */}
            <div style={{ 
              display: 'inline-flex', 
              background: '#ffffff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '12px', 
              padding: '10px 24px', 
              gap: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              <div>
                <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.1rem' }}>10+ </span>
                <span style={{ color: '#64748b', fontSize: '0.82rem' }}>Flagship Suites</span>
              </div>
              <div style={{ width: '1px', background: '#e2e8f0' }} />
              <div>
                <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.1rem' }}>500+ </span>
                <span style={{ color: '#64748b', fontSize: '0.82rem' }}>Deployments</span>
              </div>
              <div style={{ width: '1px', background: '#e2e8f0' }} />
              <div>
                <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.1rem' }}>100% </span>
                <span style={{ color: '#64748b', fontSize: '0.82rem' }}>GST & E-Way Ready</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. FILTER PILLS BAR ── */}
        <section style={{ maxWidth: '1200px', margin: '30px auto 0', padding: '0 24px' }}>
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            overflowX: 'auto', 
            padding: '4px',
            scrollbarWidth: 'none',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            {portfolioCategories.map(cat => {
              const isSelected = selectedCat === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  style={{
                    background: isSelected ? '#2563eb' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#475569',
                    border: isSelected ? '1px solid #2563eb' : '1px solid #e2e8f0',
                    padding: '7px 18px',
                    borderRadius: '20px',
                    fontSize: '0.84rem',
                    fontWeight: isSelected ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.25)' : '0 1px 3px rgba(0,0,0,0.02)'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = '#cbd5e1';
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* ── 3. PROJECTS GRID ── */}
        <section style={{ maxWidth: '1200px', margin: '28px auto 0', padding: '0 24px' }}>
          <motion.div 
            layout 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
              gap: '24px' 
            }}
          >
            <AnimatePresence>
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    background: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.borderColor = item.color || '#2563eb';
                    e.currentTarget.style.boxShadow = `0 12px 28px -6px ${item.color || '#2563eb'}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.03)';
                  }}
                >
                  <div>
                    {/* Top Row: Thumbnail + Category + Year */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ 
                          width: '42px', 
                          height: '42px', 
                          borderRadius: '10px', 
                          background: `${item.color || '#2563eb'}12`, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          fontSize: '1.4rem' 
                        }}>
                          {item.thumbnail || '💼'}
                        </div>
                        <div>
                          <span style={{ 
                            fontSize: '0.74rem', 
                            fontWeight: 700, 
                            color: item.color || '#2563eb', 
                            textTransform: 'uppercase', 
                            letterSpacing: '0.5px' 
                          }}>
                            {item.category}
                          </span>
                          {item.year && (
                            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Est. {item.year}</div>
                          )}
                        </div>
                      </div>

                      <span style={{ 
                        background: '#f8fafc', 
                        color: '#64748b', 
                        border: '1px solid #e2e8f0', 
                        padding: '3px 10px', 
                        borderRadius: '12px', 
                        fontSize: '0.72rem', 
                        fontWeight: 600 
                      }}>
                        {item.industry?.split(' ')[0] || 'Enterprise'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 style={{ 
                      fontSize: '1.2rem', 
                      fontWeight: 700, 
                      color: '#0f172a', 
                      margin: '0 0 8px 0', 
                      lineHeight: 1.35 
                    }}>
                      {item.title}
                    </h3>

                    {/* Client summary */}
                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '12px', fontWeight: 500 }}>
                      📍 {item.client}
                    </div>

                    {/* Description */}
                    <p style={{ 
                      fontSize: '0.88rem', 
                      color: '#475569', 
                      lineHeight: 1.6, 
                      margin: '0 0 16px 0' 
                    }}>
                      {item.description}
                    </p>

                    {/* Key Features pills */}
                    {item.features && item.features.length > 0 && (
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                        {item.features.slice(0, 3).map((f, fIdx) => (
                          <span 
                            key={fIdx} 
                            style={{ 
                              background: '#f8fafc', 
                              border: '1px solid #f1f5f9', 
                              color: '#334155', 
                              padding: '3px 8px', 
                              borderRadius: '6px', 
                              fontSize: '0.74rem', 
                              fontWeight: 500 
                            }}
                          >
                            ✓ {f}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Results Highlight Banner */}
                    {item.results && (
                      <div style={{ 
                        background: '#f8fafc', 
                        padding: '10px 14px', 
                        borderRadius: '8px', 
                        borderLeft: `3px solid ${item.color || '#2563eb'}`,
                        marginBottom: '18px'
                      }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>
                          ⚡ {item.results}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Action Footer */}
                  <div style={{ 
                    borderTop: '1px solid #f1f5f9', 
                    paddingTop: '14px', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}>
                    {/* Tech pills */}
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {item.technologies?.slice(0, 3).map((tech, tIdx) => (
                        <span 
                          key={tIdx} 
                          style={{ 
                            background: '#f1f5f9', 
                            color: '#475569', 
                            fontSize: '0.7rem', 
                            padding: '2px 7px', 
                            borderRadius: '4px',
                            fontWeight: 600
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => navigate('/contact')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: item.color || '#2563eb',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        padding: '4px 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                      Request Demo →
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
              <p style={{ fontSize: '1rem' }}>No projects found under this category.</p>
            </div>
          )}
        </section>

        {/* ── 4. CLEAN CONSULTATION BANNER ── */}
        <section style={{ maxWidth: '1200px', margin: '60px auto 0', padding: '0 24px' }}>
          <div style={{ 
            background: '#ffffff', 
            borderRadius: '16px', 
            border: '1px solid #e2e8f0', 
            padding: '36px 40px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px'
          }}>
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                Need a Custom Solution for Your Business?
              </h3>
              <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0, maxWidth: '620px' }}>
                Talk directly with our software architects in Indore. We analyze your requirements and deliver reliable software on time.
              </p>
            </div>

            <button
              onClick={() => navigate('/contact')}
              style={{
                background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 26px',
                fontSize: '0.92rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(37,99,235,0.25)',
                whiteSpace: 'nowrap'
              }}
            >
              Talk to an Expert →
            </button>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
