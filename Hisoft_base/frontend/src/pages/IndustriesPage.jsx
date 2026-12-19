import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import industries from '../data/industries.js';
import SEO from '../components/common/SEO.jsx';

export function IndustriesPage() {
  const navigate = useNavigate();

  return (
    <main className="his-industries-page" style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '80px' }}>
      <SEO 
        title="Industry Solutions | Purpose-Built Technology | Hyper InfoSoft"
        description="Purpose-built software solutions for Manufacturing, Healthcare, Retail, Education, Logistics, Finance, and Hospitality by Hyper InfoSoft."
        keywords="Industry Software, Custom ERP for Manufacturing, Healthcare Software, Logistics ERP, Retail Solutions, Hyper InfoSoft"
        canonical="/industries"
      />
      
      {/* ── Section 25 Header ── */}
      <section style={{ 
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
        color: '#fff', 
        padding: '110px 24px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.08, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        
        <div className="container" style={{ maxWidth: '940px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <span style={{ 
            background: 'rgba(59, 130, 246, 0.15)', 
            color: '#60a5fa', 
            border: '1px solid rgba(59, 130, 246, 0.3)', 
            padding: '6px 16px', 
            borderRadius: '50px', 
            fontSize: '0.8rem', 
            fontWeight: '700', 
            letterSpacing: '1.5px', 
            textTransform: 'uppercase' 
          }}>
            INDUSTRY-FOCUSED SOFTWARE
          </span>

          <h1 style={{ fontSize: '3.4rem', fontWeight: '800', color: '#ffffff', marginTop: '18px', marginBottom: '14px', letterSpacing: '-0.5px' }}>
            Technology That Understands Your Industry
          </h1>

          <p style={{ fontSize: '1.25rem', color: '#38bdf8', fontWeight: 600, marginBottom: '18px' }}>
            Purpose-built solutions for the way different businesses operate.
          </p>

          <p style={{ fontSize: '1.02rem', color: '#cbd5e1', lineHeight: '1.7', maxWidth: '820px', margin: '0 auto 32px' }}>
            HyperInfoSoft develops software around industry-specific workflows, operational requirements, and business challenges. Different industries have different processes, terminology, compliance requirements, customer expectations, and operational priorities. Our industry-focused approach allows us to design solutions that reflect how your organization actually works rather than relying on generic software models.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button 
              onClick={() => navigate('/contact')} 
              style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#fff', border: 'none', padding: '14px 32px', fontSize: '1rem', fontWeight: '700', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 4px 16px rgba(37, 99, 235, 0.4)' }}
            >
              Request Industry Consultation
            </button>
            <button 
              onClick={() => navigate('/enterprise')} 
              style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '14px 28px', fontSize: '1rem', fontWeight: '600', borderRadius: '10px', cursor: 'pointer' }}
            >
              Explore HiSoft ERP Suite
            </button>
          </div>
        </div>
      </section>

      {/* ── 12 Industry Sectors Grid ── */}
      <section style={{ padding: '70px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ color: '#2563eb', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>SECTORS WE EMPOWER</span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>12 Specialized Industry Domains</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {industries.map((ind, i) => (
            <motion.div
              key={ind.id}
              onClick={() => navigate(`/industries/${ind.id}`)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '28px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = ind.color;
                e.currentTarget.style.boxShadow = '0 12px 25px -5px rgba(0,0,0,0.08)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.03)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: ind.colorBg, color: ind.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', border: `1px solid ${ind.color}30` }}>
                  {ind.icon}
                </div>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: ind.color, background: `${ind.color}15`, padding: '4px 12px', borderRadius: '20px' }}>
                  {ind.clients}+ Deployments
                </span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>{ind.title}</h3>
              <p style={{ fontSize: '0.88rem', color: '#2563eb', fontWeight: 600, marginBottom: '10px' }}>{ind.tagline}</p>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6, marginBottom: '20px', flex: 1 }}>{ind.description}</p>

              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: ind.color, fontWeight: 700 }}>Explore Sector Solution</span>
                <span style={{ color: ind.color }}>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

export function IndustryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const ind = industries.find(i => i.id === id) || industries[0];

  return (
    <main className="his-industry-detail" style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '80px' }}>
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: 'white', padding: '100px 24px 70px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button 
            onClick={() => navigate('/industries')}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#94a3b8', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', marginBottom: '24px' }}
          >
            ← Back to All Industries
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
            <span style={{ fontSize: '3.2rem', background: 'rgba(255,255,255,0.08)', padding: '16px', borderRadius: '16px' }}>{ind.icon}</span>
            <div>
              <span style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>INDUSTRY SOLUTION</span>
              <h1 style={{ color: 'white', margin: '8px 0 4px', fontSize: '2.6rem', fontWeight: 800 }}>{ind.title} Software Solutions</h1>
              <p style={{ color: '#38bdf8', fontSize: '1.2rem', fontWeight: 600, margin: 0 }}>{ind.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: '1000px', margin: '40px auto 0', padding: '0 24px' }}>
        <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>Overview</h2>
          <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.8, marginBottom: '32px' }}>{ind.description}</p>

          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '14px' }}>Core Challenges We Solve</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '32px' }}>
            {ind.challenges.map(c => (
              <div key={c} style={{ background: '#fff1f2', border: '1px solid #fecdd3', padding: '12px 16px', borderRadius: '8px', color: '#9f1239', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>⚠</span> {c}
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '14px' }}>Tailored Software Modules</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '32px' }}>
            {ind.solutions.map(s => (
              <div key={s} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '12px 16px', borderRadius: '8px', color: '#166534', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>✓</span> {s}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
            <button 
              onClick={() => navigate('/contact')} 
              style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '14px 30px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}
            >
              Get Consultation for {ind.title} →
            </button>
            <button 
              onClick={() => navigate('/enterprise')} 
              style={{ background: '#f1f5f9', color: '#0f172a', border: '1px solid #cbd5e1', padding: '14px 24px', borderRadius: '10px', fontWeight: 600, cursor: 'pointer' }}
            >
              Explore HiSoft ERP
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default IndustriesPage;
