import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products, erpModules } from '../data/products.js';
import SEO from '../components/common/SEO.jsx';
import PaginatedModuleShowcase from '../components/products/PaginatedModuleShowcase.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [isTagFlipped, setIsTagFlipped] = useState(false);
  const [isTagHovered, setIsTagHovered] = useState(false);
  const [selectedTagItem, setSelectedTagItem] = useState(null);
  const [isTagSwinging, setIsTagSwinging] = useState(false);
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  const handleTagToggle = () => {
    setIsTagSwinging(true);
    setIsTagFlipped(prev => !prev);
    setTimeout(() => setIsTagSwinging(false), 700);
  };

  // Find the product by ID (support hyphens and underscores)
  const product = products.find(
    (p) => p.id === id || p.id === id?.replace(/_/g, '-') || p.id?.replace(/-/g, '_') === id
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div style={{ padding: '120px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')} className="ms-btn ms-btn-primary" style={{ marginTop: '20px', padding: '10px 20px', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Back to Products
        </button>
      </div>
    );
  }

  // Map product modules to erpModules if possible to get rich data (icons, colors, descriptions)
  // For the zig-zag layout, we need rich details.
  const richModules = product.modules.map(modName => {
    // Try to find a matching module in erpModules
    const match = erpModules.find(em => em.title.toLowerCase().includes(modName.toLowerCase()) || modName.toLowerCase().includes(em.id.toLowerCase()));
    if (match) {
      return match;
    }
    // Fallback if no direct match
    return {
      title: modName,
      icon: '✨',
      color: product.color,
      colorBg: `${product.color}20`,
      desc: `Streamline your ${modName.toLowerCase()} processes with intelligent automation, real-time insights, and connected workflows tailored for your business.`
    };
  });

  // Clean description paragraphs
  const cleanDescription = (product.description || '').replace(/\\n/g, '\n');
  const descriptionParagraphs = cleanDescription.split(/\n\s*\n/).filter(Boolean);
  const isLongDescription = cleanDescription.length > 420;
  let shortDescription = cleanDescription;
  if (isLongDescription) {
    const dotIndex = cleanDescription.indexOf('. ', 360);
    if (dotIndex !== -1 && dotIndex < 480) {
      shortDescription = cleanDescription.slice(0, dotIndex + 1);
    } else {
      const spaceIdx = cleanDescription.indexOf(' ', 390);
      shortDescription = (spaceIdx !== -1 && spaceIdx < 450)
        ? cleanDescription.slice(0, spaceIdx).replace(/[,.\s]+$/, '') + '...'
        : cleanDescription.slice(0, 400).replace(/[,.\s]+$/, '') + '...';
    }
  }

  return (
    <main className="d365-product-detail" style={{ backgroundColor: 'var(--bg-white)', color: 'var(--text-dark)' }}>
      <SEO
        title={`${product.name} | HiSoft Industrial ERP Suite`}
        description={(product.description || product.tagline || "Customizable ERP solutions built for your industry workflows by HyperInfoSoft.").slice(0, 160)}
        keywords={`${product.name}, Custom ERP, Enterprise Solutions, Industrial Software, HyperInfoSoft`}
        canonical={`/products/${product.id}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          'name': product.name,
          'applicationCategory': 'BusinessApplication',
          'operatingSystem': 'Windows, Web, Cloud',
          'description': (product.description || product.tagline || '').slice(0, 200),
          'offers': {
            '@type': 'Offer',
            'price': 'Contact for Quote',
            'priceCurrency': 'INR'
          }
        }}
      />

      {/* HERO SECTION - Interactive Garment Clothing Hangtag Style (Seamless Full-Bleed) */}
      <section 
        className="garment-hero-section"
        style={{ 
          background: 'linear-gradient(180deg, #e0f2fe 0%, #edf7fe 35%, #ffffff 100%)', 
          padding: '48px 24px 75px', 
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background Decorative Rings (Top-Left) */}
        <svg
          style={{
            position: 'absolute',
            top: '-40px',
            left: '-40px',
            width: '360px',
            height: '360px',
            pointerEvents: 'none',
            opacity: 0.35
          }}
          viewBox="0 0 360 360"
          fill="none"
        >
          <circle cx="100" cy="100" r="80" stroke="#bae6fd" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="150" stroke="#bae6fd" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="220" stroke="#bae6fd" strokeWidth="1.5" />
        </svg>

        {/* Background Decorative Rings (Top-Right) */}
        <svg
          style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '380px',
            height: '380px',
            pointerEvents: 'none',
            opacity: 0.3
          }}
          viewBox="0 0 380 380"
          fill="none"
        >
          <circle cx="280" cy="100" r="90" stroke="#bae6fd" strokeWidth="1.5" />
          <circle cx="280" cy="100" r="160" stroke="#bae6fd" strokeWidth="1.5" />
          <circle cx="280" cy="100" r="230" stroke="#bae6fd" strokeWidth="1.5" />
        </svg>

        <style>{`
          .garment-hero-container {
            max-width: 1220px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 50px;
            position: relative;
            z-index: 1;
          }
          .garment-hero-left {
            flex: 1.25;
            max-width: 640px;
            text-align: left;
          }
          .garment-pill-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: #ffffff;
            border: 1.5px solid #bae6fd;
            border-radius: 9999px;
            padding: 6px 18px;
            box-shadow: 0 2px 12px rgba(2, 132, 199, 0.08);
            margin-bottom: 20px;
          }
          .garment-pulse-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #0284c7;
            box-shadow: 0 0 0 0 rgba(2, 132, 199, 0.7);
            animation: pulseDot 2s infinite;
          }
          @keyframes pulseDot {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(2, 132, 199, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(2, 132, 199, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(2, 132, 199, 0); }
          }
          .garment-hero-title {
            font-size: clamp(1.85rem, 2.8vw, 2.45rem);
            font-weight: 800;
            line-height: 1.2;
            color: #0f172a;
            margin: 0 0 14px 0;
            letter-spacing: -0.025em;
          }
          .garment-hero-desc {
            font-size: 0.94rem;
            line-height: 1.62;
            color: #475569;
            margin: 0;
            max-width: 580px;
          }
          .garment-badges-row {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            margin-bottom: 28px;
          }
          .garment-pill-feat {
            display: flex;
            align-items: center;
            gap: 6px;
            background: #ffffff;
            border: 1px solid #bae6fd;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            color: #1e293b;
            font-weight: 600;
            box-shadow: 0 1px 4px rgba(2, 132, 199, 0.05);
          }
          .garment-primary-btn {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
            color: #ffffff;
            border: none;
            border-radius: 12px;
            padding: 13px 28px;
            font-size: 0.98rem;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 10px 25px -4px rgba(2, 132, 199, 0.4);
            transition: all 0.25s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;
          }
          .garment-primary-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 14px 28px -4px rgba(2, 132, 199, 0.5);
          }
          .garment-secondary-btn {
            background: #ffffff;
            color: #0369a1;
            border: 1.5px solid #bae6fd;
            border-radius: 12px;
            padding: 12px 26px;
            font-size: 0.96rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
          }
          .garment-secondary-btn:hover {
            background: #f0f9ff;
            border-color: #0284c7;
            transform: translateY(-2px);
          }

          /* --- 3D INTERACTIVE HANGTAG STYLES --- */
          .garment-hangtag-perspective {
            perspective: 1200px;
            width: 350px;
            position: relative;
            user-select: none;
          }
          .garment-hangtag-flipper {
            position: relative;
            width: 100%;
            transform-style: preserve-3d;
            transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease;
            transform-origin: top center;
            cursor: pointer;
          }
          /* Resting State: gentle angle */
          .garment-hangtag-flipper.resting {
            transform: rotate(5deg);
          }
          /* Hover State: upright, lifted, elevated shadow */
          .garment-hangtag-flipper:hover {
            transform: rotate(0deg) translateY(-10px) scale(1.025);
            filter: drop-shadow(0 25px 35px rgba(2, 132, 199, 0.22));
          }
          /* Flipped State (3D 180deg flip) */
          .garment-hangtag-flipper.is-flipped {
            transform: rotateY(180deg) rotate(0deg) translateY(-8px) scale(1.025);
          }
          .garment-hangtag-flipper.is-flipped:hover {
            transform: rotateY(180deg) rotate(-2deg) translateY(-12px) scale(1.035);
          }

          /* Swing keyframe animation on tap */
          @keyframes hangtagSwing {
            0% { transform: rotate(5deg); }
            25% { transform: rotate(-5deg) translateY(-8px) scale(1.02); }
            50% { transform: rotate(4deg) translateY(-4px) scale(1.01); }
            75% { transform: rotate(-2deg); }
            100% { transform: rotate(0deg); }
          }
          .garment-hangtag-flipper.swinging {
            animation: hangtagSwing 0.75s ease-in-out;
          }

          /* Tag Faces */
          .hangtag-face {
            background: #ffffff;
            border-radius: 28px;
            border: 1.5px solid rgba(186, 230, 253, 0.9);
            box-shadow: 0 20px 45px -10px rgba(2, 132, 199, 0.16), 0 8px 16px -4px rgba(0, 0, 0, 0.04);
            padding: 26px 24px 22px 24px;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
            position: relative;
            overflow: hidden;
            box-sizing: border-box;
          }
          .hangtag-back {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            transform: rotateY(180deg);
            background: linear-gradient(175deg, #ffffff 0%, #f0f9ff 65%, #e0f2fe 100%);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          /* Barcode Laser Scan Animation */
          .barcode-container {
            position: relative;
            overflow: hidden;
            display: inline-block;
          }
          .barcode-laser {
            position: absolute;
            left: -5px;
            right: -5px;
            top: 0;
            height: 2px;
            background: linear-gradient(90deg, transparent, #0284c7, #38bdf8, #0284c7, transparent);
            box-shadow: 0 0 8px rgba(56, 189, 248, 0.9), 0 0 14px rgba(2, 132, 199, 0.6);
            opacity: 0;
            pointer-events: none;
          }
          .garment-hangtag-flipper:hover .barcode-laser {
            opacity: 1;
            animation: laserScan 1.6s ease-in-out infinite;
          }
          @keyframes laserScan {
            0% { transform: translateY(0); }
            50% { transform: translateY(34px); }
            100% { transform: translateY(0); }
          }

          /* Module row hover highlight */
          .hangtag-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 10px;
            margin: 0 -6px;
            border-radius: 10px;
            border-bottom: 1px dashed #e2e8f0;
            transition: all 0.2s ease;
            cursor: pointer;
          }
          .hangtag-row:last-child {
            border-bottom: none;
          }
          .hangtag-row:hover, .hangtag-row.active {
            background-color: #f0f9ff;
            border-bottom-color: transparent;
            transform: translateX(4px);
          }

          @media (max-width: 960px) {
            .garment-hero-container {
              flex-direction: column;
              align-items: center;
              text-align: center;
              gap: 40px;
            }
            .garment-hero-left {
              text-align: center;
              display: flex;
              flex-direction: column;
              align-items: center;
            }
            .garment-badges-row {
              justify-content: center;
            }
            .garment-hangtag-flipper.resting {
              transform: rotate(0deg);
            }
          }
        `}</style>

        <div className="garment-hero-container">
          {/* LEFT CONTENT */}
          <motion.div 
            className="garment-hero-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Pill Badge */}
            <div className="garment-pill-badge">
              <span className="garment-pulse-dot" />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>
              </svg>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#0369a1', letterSpacing: '0.3px' }}>
                {product.name}
              </span>
            </div>

            {/* Main Title with Gradient Accent */}
            <h1 className="garment-hero-title">
              Type : <span style={{ color: '#0284c7' }}>Desktop / ERP</span> Application
            </h1>

            {/* Description with Smart Compact View & Read More Toggle */}
            <div style={{ marginBottom: '22px', maxWidth: '580px' }}>
              <p className="garment-hero-desc">
                {isDescExpanded ? cleanDescription : shortDescription}
              </p>
              {isLongDescription && (
                <button
                  type="button"
                  onClick={() => setIsDescExpanded(!isDescExpanded)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '6px 0 0 0',
                    color: '#0284c7',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#0369a1'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#0284c7'}
                >
                  <span>{isDescExpanded ? 'Show Less' : 'Read Full Overview'}</span>
                  <span>{isDescExpanded ? '▴' : '▾'}</span>
                </button>
              )}
            </div>

            {/* 3 Quick Value Badges */}
            <div className="garment-badges-row">
              <div className="garment-pill-feat">
                <span style={{ color: '#0284c7' }}>⚡</span>
                <span>15-Min Quick Setup</span>
              </div>
              <div className="garment-pill-feat">
                <span style={{ color: '#0284c7' }}>🛡️</span>
                <span>100% GST & E-Way Ready</span>
              </div>
              <div className="garment-pill-feat">
                <span style={{ color: '#0284c7' }}>🖨️</span>
                <span>Barcode & POS Integrated</span>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '22px' }}>
              <button 
                className="garment-primary-btn"
                onClick={() => navigate('/contact')}
              >
                <span>Request Free Demo</span>
                <span>→</span>
              </button>
              <button 
                className="garment-secondary-btn"
                onClick={() => navigate('/contact')}
              >
                Contact Sales
              </button>
            </div>

            {/* Trust Metric Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', fontSize: '0.82rem', color: '#64748b', fontWeight: '600' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ color: '#f59e0b' }}>★</span> 4.9/5 Garment Rating
              </span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ color: '#0284c7' }}>🏢</span> 35+ Active Mills & Retailers
              </span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ color: '#10b981' }}>✓</span> 24/7 Dedicated Support
              </span>
            </div>
          </motion.div>

          {/* RIGHT CONTENT: INTERACTIVE 3D HANGING CLOTHING TAG */}
          <motion.div 
            style={{ position: 'relative', marginTop: '20px' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Realistic Hanging String Loop with Silver Display Pin */}
            <svg 
              style={{ 
                position: 'absolute', 
                top: '-48px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                width: '120px', 
                height: '56px', 
                overflow: 'visible',
                pointerEvents: 'none',
                zIndex: 10
              }} 
              viewBox="0 0 120 56" 
              fill="none"
            >
              {/* Metallic Silver Display Pin at Top */}
              <circle cx="60" cy="6" r="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
              <circle cx="60" cy="6" r="3" fill="#0284c7" />

              {/* String Soft Ambient Shadow */}
              <path 
                d="M60 6 C42 22, 45 42, 56 52 C58 54, 62 54, 64 52 C75 42, 78 22, 60 6" 
                stroke="rgba(2, 132, 199, 0.18)" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
              />
              {/* Main Hanging Braided Thread */}
              <path 
                d="M60 6 C42 22, 45 42, 56 52 C58 54, 62 54, 64 52 C75 42, 78 22, 60 6" 
                stroke="#0284c7" 
                strokeWidth="2.2" 
                strokeLinecap="round" 
              />
              {/* Eyelet Knot at Bottom */}
              <circle cx="60" cy="52" r="3" fill="#0369a1" />
            </svg>

            {/* 3D Perspective Wrapper */}
            <div className="garment-hangtag-perspective">
              <div 
                className={`garment-hangtag-flipper ${isTagFlipped ? 'is-flipped' : 'resting'} ${isTagSwinging ? 'swinging' : ''}`}
                onClick={handleTagToggle}
                onMouseEnter={() => setIsTagHovered(true)}
                onMouseLeave={() => setIsTagHovered(false)}
                title="Click to Flip & Inspect Specs"
              >
                {/* ── FRONT FACE: MODULES & BARCODE ── */}
                <div className="hangtag-face">
                  {/* Chrome Eyelet Punch Hole */}
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%)',
                    border: '2px solid #94a3b8',
                    margin: '0 auto 12px auto',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: '#e0f2fe',
                      boxShadow: 'inset 0 2px 4px rgba(15, 23, 42, 0.5)'
                    }} />
                  </div>

                  {/* Tag Header */}
                  <div style={{
                    fontSize: '11px',
                    fontWeight: '800',
                    letterSpacing: '0.18em',
                    color: '#0284c7',
                    textTransform: 'uppercase',
                    textAlign: 'center'
                  }}>
                    {(product.industry || (product.name.toLowerCase().includes('pharma') ? 'PHARMACEUTICAL & HEALTHCARE' : 'GARMENT & FABRIC INDUSTRIES')).toUpperCase()}
                  </div>

                  {/* Tag Title */}
                  <div style={{
                    fontSize: '19px',
                    fontWeight: '800',
                    color: '#0c4a6e',
                    textAlign: 'center',
                    marginTop: '4px'
                  }}>
                    {product.name}
                  </div>

                  {/* Tag Subtitle */}
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#64748b',
                    textAlign: 'center',
                    marginTop: '3px',
                    marginBottom: '16px'
                  }}>
                    {product.tagline?.replace('Type : ', '') || 'Desktop / ERP Application'}
                  </div>

                  {/* 5 Interactive Feature Rows */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    {/* 1. Accounting */}
                    <div 
                      className={`hangtag-row ${selectedTagItem === 0 ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setSelectedTagItem(selectedTagItem === 0 ? null : 0); }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/>
                          </svg>
                        </div>
                        <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#1e293b' }}>Accounting</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', background: '#e0f2fe', padding: '2px 8px', borderRadius: '12px' }}>
                        GST Ready
                      </span>
                    </div>

                    {/* 2. Inventory */}
                    <div 
                      className={`hangtag-row ${selectedTagItem === 1 ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setSelectedTagItem(selectedTagItem === 1 ? null : 1); }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
                          </svg>
                        </div>
                        <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#1e293b' }}>Inventory</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', background: '#e0f2fe', padding: '2px 8px', borderRadius: '12px' }}>
                        Fabric Stock
                      </span>
                    </div>

                    {/* 3. Billing */}
                    <div 
                      className={`hangtag-row ${selectedTagItem === 2 ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setSelectedTagItem(selectedTagItem === 2 ? null : 2); }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
                          </svg>
                        </div>
                        <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#1e293b' }}>Billing</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', background: '#e0f2fe', padding: '2px 8px', borderRadius: '12px' }}>
                        Fast POS
                      </span>
                    </div>

                    {/* 4. Barcode */}
                    <div 
                      className={`hangtag-row ${selectedTagItem === 3 ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setSelectedTagItem(selectedTagItem === 3 ? null : 3); }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>
                          </svg>
                        </div>
                        <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#1e293b' }}>Barcode</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', background: '#e0f2fe', padding: '2px 8px', borderRadius: '12px' }}>
                        1D/2D QR
                      </span>
                    </div>

                    {/* 5. Management */}
                    <div 
                      className={`hangtag-row ${selectedTagItem === 4 ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setSelectedTagItem(selectedTagItem === 4 ? null : 4); }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                          </svg>
                        </div>
                        <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#1e293b' }}>Management</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', background: '#e0f2fe', padding: '2px 8px', borderRadius: '12px' }}>
                        Control
                      </span>
                    </div>
                  </div>

                  {/* Bottom Barcode Graphic with Laser Scanner Animation */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '16px' }}>
                    <div className="barcode-container">
                      <div className="barcode-laser" />
                      <svg width="105" height="34" viewBox="0 0 105 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="0" y="0" width="3" height="34" fill="#0f172a" />
                        <rect x="5" y="0" width="1.5" height="34" fill="#0f172a" />
                        <rect x="8.5" y="0" width="4" height="34" fill="#0f172a" />
                        <rect x="14.5" y="0" width="2" height="34" fill="#0f172a" />
                        <rect x="18.5" y="0" width="3.5" height="34" fill="#0f172a" />
                        <rect x="24" y="0" width="2" height="34" fill="#0f172a" />
                        <rect x="28" y="0" width="3" height="34" fill="#0f172a" />
                        <rect x="33" y="0" width="1.5" height="34" fill="#0f172a" />
                        <rect x="36.5" y="0" width="5.5" height="34" fill="#0f172a" />
                        <rect x="44" y="0" width="2" height="34" fill="#0f172a" />
                        <rect x="48" y="0" width="3.5" height="34" fill="#0f172a" />
                        <rect x="53.5" y="0" width="1.5" height="34" fill="#0f172a" />
                        <rect x="57" y="0" width="3" height="34" fill="#0f172a" />
                        <rect x="62" y="0" width="4.5" height="34" fill="#0f172a" />
                        <rect x="68.5" y="0" width="2" height="34" fill="#0f172a" />
                        <rect x="72.5" y="0" width="3.5" height="34" fill="#0f172a" />
                        <rect x="78" y="0" width="1.5" height="34" fill="#0f172a" />
                        <rect x="81.5" y="0" width="4" height="34" fill="#0f172a" />
                        <rect x="87.5" y="0" width="2" height="34" fill="#0f172a" />
                        <rect x="91.5" y="0" width="3.5" height="34" fill="#0f172a" />
                        <rect x="97" y="0" width="1.5" height="34" fill="#0f172a" />
                        <rect x="100.5" y="0" width="4" height="34" fill="#0f172a" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '9.5px', color: '#64748b', letterSpacing: '1px', fontWeight: '700', marginTop: '3px' }}>
                      *HIS-GARMENT-ERP-2026*
                    </span>
                  </div>

                  {/* Micro Flip Hint at Bottom */}
                  <div style={{ textAlign: 'center', marginTop: '10px' }}>
                    <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span>↻</span> Click card to flip specs
                    </span>
                  </div>
                </div>

                {/* ── BACK FACE: TECHNICAL SPECIFICATIONS SHEET ── */}
                <div className="hangtag-face hangtag-back">
                  <div>
                    {/* Chrome Eyelet Punch Hole */}
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%)',
                      border: '2px solid #94a3b8',
                      margin: '0 auto 10px auto',
                      boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: '#e0f2fe',
                        boxShadow: 'inset 0 2px 4px rgba(15, 23, 42, 0.5)'
                      }} />
                    </div>

                    {/* Back Header */}
                    <div style={{
                      fontSize: '11px',
                      fontWeight: '800',
                      letterSpacing: '0.18em',
                      color: '#0284c7',
                      textTransform: 'uppercase',
                      textAlign: 'center'
                    }}>
                      TECHNICAL SPECIFICATIONS
                    </div>

                    <div style={{
                      fontSize: '17px',
                      fontWeight: '800',
                      color: '#0c4a6e',
                      textAlign: 'center',
                      marginTop: '4px',
                      marginBottom: '14px'
                    }}>
                      Garment Edition v5.4
                    </div>

                    {/* Spec List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: '#ffffff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <span style={{ color: '#64748b', fontWeight: '600' }}>💻 Deployment</span>
                        <span style={{ color: '#0f172a', fontWeight: '700' }}>Desktop LAN / Multi-User</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: '#ffffff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <span style={{ color: '#64748b', fontWeight: '600' }}>🗄️ Database</span>
                        <span style={{ color: '#0f172a', fontWeight: '700' }}>SQL Engine + Cloud Backup</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: '#ffffff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <span style={{ color: '#64748b', fontWeight: '600' }}>🖨️ Hardware</span>
                        <span style={{ color: '#0f172a', fontWeight: '700' }}>Thermal POS & TSC Barcode</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: '#ffffff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <span style={{ color: '#64748b', fontWeight: '600' }}>🧾 Tax & GST</span>
                        <span style={{ color: '#0f172a', fontWeight: '700' }}>GSTR-1, 2, 3B & E-Way Ready</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: '#ffffff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <span style={{ color: '#64748b', fontWeight: '600' }}>🔒 Security</span>
                        <span style={{ color: '#0f172a', fontWeight: '700' }}>Role Access & Auto Daily Safe</span>
                      </div>
                    </div>
                  </div>

                  {/* Certified Seal at Bottom */}
                  <div style={{ marginTop: '14px', textAlign: 'center' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '5px 14px',
                      borderRadius: '50px',
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: '800',
                      letterSpacing: '0.4px',
                      boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
                    }}>
                      <span>★</span> 100% GARMENT CERTIFIED <span>★</span>
                    </div>

                    <div style={{ marginTop: '10px' }}>
                      <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#0284c7', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <span>↺</span> Click to return to modules
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Toggle Pill below the Tag */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
              <button
                onClick={handleTagToggle}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#ffffff',
                  border: '1.5px solid #bae6fd',
                  color: '#0284c7',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(2, 132, 199, 0.08)',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#0284c7';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.color = '#0284c7';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>↻</span>
                <span>{isTagFlipped ? 'Show Front Features' : 'Click to Flip Specs'}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STICKY NAV */}
      <div style={{ position: 'sticky', top: '64px', backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', zIndex: 100, borderBottom: '1px solid var(--border-color)', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', gap: '40px', maxWidth: '1200px', margin: '0 auto', padding: '0 24px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {['Overview', 'Key Features', 'Benefits', 'Modules'].map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              style={{
                padding: '20px 0',
                color: i === 0 ? product.color : 'var(--text-medium)',
                fontWeight: i === 0 ? '700' : '500',
                textDecoration: 'none',
                borderBottom: i === 0 ? `3px solid ${product.color}` : '3px solid transparent',
                fontSize: '1.05rem',
                transition: 'color 0.2s'
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* 5EXCEPTIONS-STYLE PAGINATED INTERACTIVE MODULE SHOWCASE */}
      <div id="overview">
        <PaginatedModuleShowcase product={product} />
      </div>

      {/* KEY FEATURES SECTION - Matching Uploaded Design */}
      {product.keyFeatures && product.keyFeatures.length > 0 && (() => {
        const KEY_FEATURE_THEMES = [
          {
            // 01 Management of Accounts (Soft Blue)
            bg: '#f0f9ff',
            border: '#bae6fd',
            accent: '#0284c7',
            dash: '#38bdf8',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <line x1="8" y1="6" x2="16" y2="6" />
                <line x1="16" y1="14" x2="16" y2="18" />
                <path d="M16 10h.01" /><path d="M12 10h.01" /><path d="M8 10h.01" />
                <path d="M12 14h.01" /><path d="M8 14h.01" />
                <path d="M12 18h.01" /><path d="M8 18h.01" />
              </svg>
            )
          },
          {
            // 02 Management of Invoices (Soft Lavender / Purple)
            bg: '#f5f3ff',
            border: '#ddd6fe',
            accent: '#7c3aed',
            dash: '#a78bfa',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            )
          },
          {
            // 03 Purchase & Sales Management (Soft Pink / Rose)
            bg: '#fdf2f8',
            border: '#fbcfe8',
            accent: '#db2777',
            dash: '#f472b6',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            )
          },
          {
            // 04 Stock Management (Soft Warm Yellow / Amber)
            bg: '#fefce8',
            border: '#fef08a',
            accent: '#ca8a04',
            dash: '#facc15',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m7.5 4.27 9 5.15" />
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
            )
          },
          {
            // 05 Stock Analysis (Soft Mint / Light Green)
            bg: '#f0fdf4',
            border: '#bbf7d0',
            accent: '#16a34a',
            dash: '#4ade80',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
            )
          },
          {
            // 06 Key Reports (Soft Orange / Peach)
            bg: '#fff7ed',
            border: '#fed7aa',
            accent: '#ea580c',
            dash: '#fb923c',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="18" x2="9" y2="15" />
                <line x1="15" y1="18" x2="15" y2="13" />
              </svg>
            )
          },
          {
            // 07 Customer & Dealer Handling (Soft Teal / Cyan)
            bg: '#f0fdfa',
            border: '#99f6e4',
            accent: '#0d9488',
            dash: '#2dd4bf',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            )
          },
          {
            // 08 Easy Management through Barcodes (Soft Ice Blue + Barcode Graphic)
            bg: '#f0f9ff',
            border: '#bae6fd',
            accent: '#0284c7',
            dash: '#38bdf8',
            hasBarcode: true,
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5v14" /><path d="M8 5v14" /><path d="M12 5v14" /><path d="M17 5v14" /><path d="M21 5v14" />
              </svg>
            )
          },
          {
            // 09 Additional Fallback / Taxation (Soft Indigo)
            bg: '#eef2ff',
            border: '#c7d2fe',
            accent: '#4f46e5',
            dash: '#818cf8',
            icon: (color) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            )
          }
        ];

        // If product has the 8 key features matching the image, show the 8 cards
        const displayedFeatures = (product.keyFeatures.length >= 8 && product.id.includes('garment'))
          ? product.keyFeatures.slice(0, 8)
          : product.keyFeatures;

        return (
          <section id="key-features" style={{ backgroundColor: '#ffffff', padding: '60px 24px 30px' }}>
            <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
              <style>{`
                .kf-image-grid {
                  display: grid;
                  grid-template-columns: repeat(4, 1fr);
                  gap: 22px;
                }
                @media (max-width: 1080px) {
                  .kf-image-grid {
                    grid-template-columns: repeat(2, 1fr);
                    gap: 18px;
                  }
                }
                @media (max-width: 600px) {
                  .kf-image-grid {
                    grid-template-columns: 1fr;
                    gap: 16px;
                  }
                }
              `}</style>

              {/* Header with Title, Decorative Dots, Subtitle */}
              <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                <h2 style={{
                  fontSize: 'clamp(2.2rem, 3.8vw, 2.75rem)',
                  fontWeight: 800,
                  color: '#0f172a',
                  margin: '0 0 10px',
                  letterSpacing: '-0.02em'
                }}>
                  Key <span style={{ color: '#0284c7' }}>Features</span>
                </h2>

                {/* Decorative 7 Pastel Dots (As shown in uploaded image) */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  margin: '12px 0 14px'
                }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#93c5fd' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#c4b5fd' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f9a8d4' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fde047' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#86efac' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fdba74' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#5eead4' }} />
                </div>

                <p style={{
                  fontSize: '1.05rem',
                  color: '#64748b',
                  margin: 0,
                  fontWeight: 400
                }}>
                  Everything you need to manage your business efficiently
                </p>
              </div>

              {/* 2x4 Pastel Feature Cards Grid */}
              <div className="kf-image-grid">
                {displayedFeatures.map((feature, idx) => {
                  const theme = KEY_FEATURE_THEMES[idx % KEY_FEATURE_THEMES.length];
                  const stepNumber = String(idx + 1).padStart(2, '0');

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -6, boxShadow: '0 16px 30px -10px rgba(15, 23, 42, 0.08)' }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.05
                      }}
                      style={{
                        backgroundColor: theme.bg,
                        border: `1.5px solid ${theme.border}`,
                        borderRadius: '22px',
                        padding: '24px 22px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '168px',
                        position: 'relative',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      {/* Top Row: Icon Badge & Number */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%'
                      }}>
                        <div style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '13px',
                          backgroundColor: '#ffffff',
                          border: `1.5px solid ${theme.border}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                        }}>
                          {theme.icon(theme.accent)}
                        </div>

                        <span style={{
                          fontSize: '0.92rem',
                          fontWeight: 800,
                          color: theme.accent,
                          letterSpacing: '0.5px'
                        }}>
                          {stepNumber}
                        </span>
                      </div>

                      {/* Content: Title & Accent Dash / Barcode */}
                      <div style={{ marginTop: '22px' }}>
                        <h3 style={{
                          fontSize: '1.05rem',
                          fontWeight: 700,
                          color: '#1e293b',
                          lineHeight: 1.35,
                          margin: '0 0 12px 0'
                        }}>
                          {feature}
                        </h3>

                        {/* Accent Dash Bar */}
                        <div style={{
                          width: '28px',
                          height: '3.5px',
                          borderRadius: '999px',
                          backgroundColor: theme.dash
                        }} />

                        {/* Card 08 Authentic Barcode SVG */}
                        {(theme.hasBarcode || feature.toLowerCase().includes('barcode')) && (
                          <div style={{ marginTop: '10px' }}>
                            <svg width="56" height="18" viewBox="0 0 56 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect x="0" y="0" width="2.5" height="18" fill={theme.accent} />
                              <rect x="4.5" y="0" width="1.2" height="18" fill={theme.accent} />
                              <rect x="7.5" y="0" width="3.2" height="18" fill={theme.accent} />
                              <rect x="13" y="0" width="1.5" height="18" fill={theme.accent} />
                              <rect x="16.5" y="0" width="2.8" height="18" fill={theme.accent} />
                              <rect x="21" y="0" width="1.2" height="18" fill={theme.accent} />
                              <rect x="24" y="0" width="3.2" height="18" fill={theme.accent} />
                              <rect x="29" y="0" width="1.5" height="18" fill={theme.accent} />
                              <rect x="32.5" y="0" width="3.8" height="18" fill={theme.accent} />
                              <rect x="38" y="0" width="1.2" height="18" fill={theme.accent} />
                              <rect x="41" y="0" width="2.8" height="18" fill={theme.accent} />
                              <rect x="45.5" y="0" width="1.5" height="18" fill={theme.accent} />
                              <rect x="48.5" y="0" width="3.2" height="18" fill={theme.accent} />
                              <rect x="53.5" y="0" width="2" height="18" fill={theme.accent} />
                            </svg>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })()}

      {/* BENEFITS SECTION - Hanging Clothesline Hangtags (Matching Mockup) */}
      {product.benefits && product.benefits.length > 0 && (() => {
        const BENEFIT_THEMES = [
          { bg: '#f0f9ff', border: '#bae6fd', accent: '#0284c7' }, // 01 Blue
          { bg: '#fbf9ff', border: '#ede9fe', accent: '#7c3aed' }, // 02 Purple
          { bg: '#fffdf0', border: '#fef9c3', accent: '#ca8a04' }, // 03 Amber
          { bg: '#f2fcf5', border: '#dcfce7', accent: '#16a34a' }, // 04 Green
          { bg: '#fdf4f8', border: '#fce7f3', accent: '#db2777' }, // 05 Pink
          { bg: '#f2fcf9', border: '#ccfbf1', accent: '#0d9488' }, // 06 Teal
          { bg: '#fff8f2', border: '#ffedd5', accent: '#ea580c' }, // 07 Orange
          { bg: '#f5f3ff', border: '#ddd6fe', accent: '#6366f1' }  // 08 Indigo
        ];

        return (
          <section id="benefits" style={{ padding: '10px 24px 70px', backgroundColor: '#ffffff' }}>
            <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
              <style>{`
                .benefits-tags-track {
                  display: flex;
                  align-items: stretch;
                  justify-content: space-between;
                  gap: 12px;
                  position: relative;
                  z-index: 1;
                }
                .benefits-tag-col {
                  flex: 1 1 0px;
                  min-width: 110px;
                  max-width: 155px;
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                }
                .benefits-tag-card {
                  width: 100%;
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
                  border-radius: 18px;
                  padding: 13px 10px 13px 10px;
                  min-height: 245px;
                  box-shadow: 0 4px 12px -2px rgba(0, 0, 0, 0.04);
                  transition: transform 0.25s ease, box-shadow 0.25s ease;
                  cursor: pointer;
                }
                .benefits-tag-card:hover {
                  transform: translateY(-6px) scale(1.02);
                  box-shadow: 0 14px 26px -6px rgba(0, 0, 0, 0.1);
                }
                @media (max-width: 1100px) {
                  .benefits-tags-track {
                    overflow-x: auto;
                    padding-bottom: 16px;
                    justify-content: flex-start !important;
                    scrollbar-width: thin;
                  }
                  .benefits-tag-col {
                    flex: 0 0 135px !important;
                    min-width: 135px !important;
                  }
                }
              `}</style>

              {/* Title & Decorative Dots with tighter vertical spacing */}
              <div style={{ textAlign: 'center', marginBottom: '22px' }}>
                <h2 style={{
                  fontSize: 'clamp(2.1rem, 3.6vw, 2.6rem)',
                  fontWeight: 800,
                  color: '#0f172a',
                  margin: '0 0 4px',
                  letterSpacing: '-0.02em'
                }}>
                  Bene<span style={{ color: '#0284c7' }}>fits</span>
                </h2>

                {/* 4 Pastel Dots matching mockup */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  margin: '6px 0 8px'
                }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#93c5fd' }} />
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#fde047' }} />
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#86efac' }} />
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#c4b5fd' }} />
                </div>

                <p style={{
                  fontSize: '0.98rem',
                  color: '#64748b',
                  margin: '0 0 2px',
                  fontWeight: 500
                }}>
                  Why choose {product.name}
                </p>
                <p style={{
                  fontSize: '0.80rem',
                  color: '#94a3b8',
                  margin: 0
                }}>
                  Hover or click a tag to see related features
                </p>
              </div>

              {/* Soft Light-Blue Frame with Hanging Rail Rod */}
              <div style={{
                backgroundColor: '#f0f9ff',
                border: '1.5px solid #bae6fd',
                borderRadius: '26px',
                padding: '24px 18px 24px 18px',
                position: 'relative',
                boxShadow: '0 4px 20px -5px rgba(2, 132, 199, 0.05)',
                overflow: 'hidden'
              }}>
                {/* Horizontal Blue Rod / Clothesline Rail */}
                <div style={{
                  position: 'absolute',
                  top: '32px',
                  left: '20px',
                  right: '20px',
                  height: '3.5px',
                  backgroundColor: '#0284c7',
                  borderRadius: '2px',
                  zIndex: 0
                }} />

                {/* Hanging Hangtags Row */}
                <div className="benefits-tags-track">
                  {product.benefits.map((benefit, idx) => {
                    const theme = BENEFIT_THEMES[idx % BENEFIT_THEMES.length];
                    const stepNum = String(idx + 1).padStart(2, '0');

                    return (
                      <motion.div
                        key={idx}
                        className="benefits-tag-col"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                      >
                        {/* Hanging Ring & Loop Connector */}
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          marginBottom: '4px',
                          zIndex: 2
                        }}>
                          {/* Circular Ring on the rail */}
                          <div style={{
                            width: '13px',
                            height: '13px',
                            borderRadius: '50%',
                            border: '2.5px solid #0284c7',
                            backgroundColor: '#ffffff',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                          }} />
                          {/* Vertical String down to eyelet */}
                          <div style={{
                            width: '1.5px',
                            height: '10px',
                            backgroundColor: '#0284c7'
                          }} />
                        </div>

                        {/* Hangtag Card */}
                        <div
                          className="benefits-tag-card"
                          style={{
                            backgroundColor: theme.bg,
                            border: `1.5px solid ${theme.border}`
                          }}
                        >
                          <div>
                            {/* Eyelet Punch Hole Cutout */}
                            <div style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              backgroundColor: '#e2e8f0',
                              border: '1px solid #cbd5e1',
                              margin: '0 auto 8px auto'
                            }} />

                            {/* Badge: Circle Checkmark + BENEFIT XX */}
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '5px',
                              marginBottom: '12px'
                            }}>
                              <span style={{
                                width: '15px',
                                height: '15px',
                                borderRadius: '50%',
                                backgroundColor: theme.accent,
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '9px',
                                fontWeight: 900
                              }}>
                                ✓
                              </span>
                              <span style={{
                                fontSize: '0.64rem',
                                fontWeight: 800,
                                color: theme.accent,
                                letterSpacing: '0.4px',
                                whiteSpace: 'nowrap'
                              }}>
                                BENEFIT {stepNum}
                              </span>
                            </div>

                            {/* Benefit Description */}
                            <p style={{
                              fontSize: '0.80rem',
                              fontWeight: 600,
                              lineHeight: 1.35,
                              color: '#1e293b',
                              textAlign: 'left',
                              margin: 0
                            }}>
                              {benefit}
                            </p>
                          </div>

                          {/* Bottom Authentic Barcode Vector */}
                          <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            paddingTop: '16px'
                          }}>
                            <svg width="44" height="16" viewBox="0 0 44 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect x="0" y="0" width="2" height="16" fill={theme.accent} />
                              <rect x="3.5" y="0" width="1" height="16" fill={theme.accent} />
                              <rect x="6" y="0" width="2.5" height="16" fill={theme.accent} />
                              <rect x="10.5" y="0" width="1.2" height="16" fill={theme.accent} />
                              <rect x="13" y="0" width="2" height="16" fill={theme.accent} />
                              <rect x="16.5" y="0" width="1" height="16" fill={theme.accent} />
                              <rect x="19" y="0" width="2.5" height="16" fill={theme.accent} />
                              <rect x="23" y="0" width="1.2" height="16" fill={theme.accent} />
                              <rect x="25.5" y="0" width="3" height="16" fill={theme.accent} />
                              <rect x="30" y="0" width="1" height="16" fill={theme.accent} />
                              <rect x="32.5" y="0" width="2.2" height="16" fill={theme.accent} />
                              <rect x="36" y="0" width="1.2" height="16" fill={theme.accent} />
                              <rect x="38.5" y="0" width="2.5" height="16" fill={theme.accent} />
                              <rect x="42.5" y="0" width="1.5" height="16" fill={theme.accent} />
                            </svg>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* DETAILED MODULES SECTION - Master-Detail Interactive Split View (Matching Mockup) */}
      {product.detailedModules && product.detailedModules.length > 0 && (() => {
        const totalModules = product.detailedModules.length;
        const totalFeatures = product.detailedModules.reduce((acc, m) => acc + (m.items ? m.items.length : 0), 0);

        // Normalize modules
        const parsedModules = product.detailedModules.map((mod, idx) => {
          const match = mod.title.match(/Module\s*([A-Za-z0-9]+)\s*:\s*(.*)/i);
          const letter = match ? match[1].toUpperCase() : String.fromCharCode(65 + idx);
          const cleanTitle = match ? match[2].trim() : mod.title.trim();
          return {
            letter,
            cleanTitle,
            items: mod.items || []
          };
        });

        const activeModule = parsedModules[activeModuleIdx] || parsedModules[0];

        // Themes for letters
        const LETTER_THEMES = {
          A: { badgeBg: '#0284c7', badgeColor: '#ffffff', inactiveBg: '#e0f2fe', inactiveColor: '#0284c7', icon: 'billing' },
          B: { badgeBg: '#16a34a', badgeColor: '#ffffff', inactiveBg: '#dcfce7', inactiveColor: '#16a34a', icon: 'purchase' },
          C: { badgeBg: '#9333ea', badgeColor: '#ffffff', inactiveBg: '#f3e8ff', inactiveColor: '#9333ea', icon: 'barcode' },
          D: { badgeBg: '#ea580c', badgeColor: '#ffffff', inactiveBg: '#ffedd5', inactiveColor: '#ea580c', icon: 'accounting' },
          E: { badgeBg: '#0d9488', badgeColor: '#ffffff', inactiveBg: '#ccfbf1', inactiveColor: '#0d9488', icon: 'manufacturing' },
          G: { badgeBg: '#e11d48', badgeColor: '#ffffff', inactiveBg: '#ffe4e6', inactiveColor: '#e11d48', icon: 'mobile' }
        };

        const renderModuleIcon = (type) => {
          if (type === 'billing') {
            return (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            );
          }
          if (type === 'purchase') {
            return (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            );
          }
          if (type === 'barcode') {
            return (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>
              </svg>
            );
          }
          if (type === 'accounting') {
            return (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>
              </svg>
            );
          }
          if (type === 'manufacturing') {
            return (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
              </svg>
            );
          }
          if (type === 'mobile') {
            return (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>
              </svg>
            );
          }
          return (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          );
        };

        const activeTheme = LETTER_THEMES[activeModule.letter] || {
          badgeBg: '#0284c7',
          badgeColor: '#ffffff',
          inactiveBg: '#e0f2fe',
          inactiveColor: '#0284c7',
          icon: 'general'
        };

        return (
          <section id="modules" style={{ backgroundColor: '#ffffff', padding: '50px 24px 90px' }}>
            <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
              <style>{`
                .detailed-modules-split {
                  display: flex;
                  align-items: flex-start;
                  gap: 24px;
                }
                .detailed-modules-nav {
                  width: 290px;
                  flex-shrink: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                }
                .detailed-modules-nav-btn {
                  width: 100%;
                  display: flex;
                  align-items: center;
                  gap: 14px;
                  padding: 14px 18px;
                  border-radius: 16px;
                  background-color: #ffffff;
                  border: 1.5px solid #eef2f6;
                  cursor: pointer;
                  text-align: left;
                  transition: all 0.2s ease;
                }
                .detailed-modules-nav-btn:hover {
                  border-color: #bae6fd;
                  transform: translateX(3px);
                }
                .detailed-modules-nav-btn.active {
                  border-color: #0284c7;
                  box-shadow: 0 8px 24px -4px rgba(2, 132, 199, 0.16);
                  background-color: #ffffff;
                }
                .detailed-modules-content {
                  flex: 1;
                  min-width: 0;
                  background: #ffffff;
                  border: 1.5px solid #e0f2fe;
                  border-radius: 28px;
                  box-shadow: 0 10px 32px -6px rgba(2, 132, 199, 0.07);
                  overflow: hidden;
                }
                .detailed-modules-items-grid {
                  display: grid;
                  grid-template-columns: repeat(3, 1fr);
                  gap: 14px;
                  padding: 26px 26px 30px;
                }
                @media (max-width: 1024px) {
                  .detailed-modules-split {
                    flex-direction: column;
                  }
                  .detailed-modules-nav {
                    width: 100%;
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                  }
                  .detailed-modules-items-grid {
                    grid-template-columns: repeat(2, 1fr);
                  }
                }
                @media (max-width: 640px) {
                  .detailed-modules-nav {
                    grid-template-columns: 1fr;
                  }
                  .detailed-modules-items-grid {
                    grid-template-columns: 1fr;
                    padding: 18px 16px 22px;
                  }
                }
              `}</style>

              {/* Section Header: Title & KPI Counters */}
              <div style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '20px',
                marginBottom: '36px'
              }}>
                <div>
                  <div style={{
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    letterSpacing: '1px',
                    color: '#0284c7',
                    textTransform: 'uppercase',
                    marginBottom: '8px'
                  }}>
                    {product.name ? `${product.name.split(' ')[0]} ERP` : 'GARMENT ERP'}
                  </div>

                  <h2 style={{
                    fontSize: 'clamp(2.1rem, 3.8vw, 2.7rem)',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: '0 0 8px',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2
                  }}>
                    Detailed <span style={{ color: '#0284c7' }}>Modules</span>
                  </h2>

                  <p style={{
                    fontSize: '1.02rem',
                    color: '#64748b',
                    margin: 0
                  }}>
                    A comprehensive breakdown of all available modules
                  </p>
                </div>

                {/* Top Right KPI Badges */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  {/* Total Modules */}
                  <div style={{
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '10px 24px',
                    textAlign: 'center',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)'
                  }}>
                    <div style={{
                      fontSize: '1.6rem',
                      fontWeight: 800,
                      color: '#0284c7',
                      lineHeight: 1
                    }}>
                      {totalModules}
                    </div>
                    <div style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: '#64748b',
                      marginTop: '4px'
                    }}>
                      Modules
                    </div>
                  </div>

                  {/* Total Features */}
                  <div style={{
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '10px 24px',
                    textAlign: 'center',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)'
                  }}>
                    <div style={{
                      fontSize: '1.6rem',
                      fontWeight: 800,
                      color: '#0284c7',
                      lineHeight: 1
                    }}>
                      {totalFeatures}
                    </div>
                    <div style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: '#64748b',
                      marginTop: '4px'
                    }}>
                      Features
                    </div>
                  </div>
                </div>
              </div>

              {/* Master-Detail Split Layout */}
              <div className="detailed-modules-split">
                {/* LEFT NAVIGATION TABS */}
                <div className="detailed-modules-nav">
                  {parsedModules.map((mod, idx) => {
                    const isActive = activeModuleIdx === idx;
                    const theme = LETTER_THEMES[mod.letter] || {
                      badgeBg: '#0284c7',
                      badgeColor: '#ffffff',
                      inactiveBg: '#e0f2fe',
                      inactiveColor: '#0284c7'
                    };

                    return (
                      <button
                        key={idx}
                        className={`detailed-modules-nav-btn ${isActive ? 'active' : ''}`}
                        onClick={() => setActiveModuleIdx(idx)}
                      >
                        {/* Letter Badge (A, B, C...) */}
                        <div style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '11px',
                          backgroundColor: isActive ? theme.badgeBg : theme.inactiveBg,
                          color: isActive ? theme.badgeColor : theme.inactiveColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.98rem',
                          fontWeight: 800,
                          flexShrink: 0,
                          transition: 'all 0.2s ease'
                        }}>
                          {mod.letter}
                        </div>

                        {/* Module Info */}
                        <div style={{ overflow: 'hidden' }}>
                          <div style={{
                            fontSize: '0.92rem',
                            fontWeight: 700,
                            color: isActive ? '#0f172a' : '#334155',
                            lineHeight: 1.3,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {mod.cleanTitle}
                          </div>
                          <div style={{
                            fontSize: '0.74rem',
                            fontWeight: 600,
                            color: '#64748b',
                            marginTop: '2px'
                          }}>
                            {mod.items.length} {mod.items.length === 1 ? 'feature' : 'features'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* RIGHT DETAIL CARD */}
                <div className="detailed-modules-content">
                  {/* Top Bar inside Right Card */}
                  <div style={{
                    backgroundColor: '#f0f9ff',
                    padding: '22px 26px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                    borderBottom: '1.5px solid #e0f2fe'
                  }}>
                    {/* Far-Right Faint Watermark Letter */}
                    <div style={{
                      position: 'absolute',
                      right: '25px',
                      top: '-15px',
                      fontSize: '110px',
                      fontWeight: 900,
                      color: '#bae6fd',
                      opacity: 0.45,
                      lineHeight: 1,
                      userSelect: 'none',
                      pointerEvents: 'none',
                      zIndex: 0,
                      fontFamily: "'Inter', sans-serif"
                    }}>
                      {activeModule.letter}
                    </div>

                    {/* Left Icon + Title Block */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      position: 'relative',
                      zIndex: 1
                    }}>
                      {/* Dark Blue Squircle Icon */}
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '13px',
                        backgroundColor: '#0284c7',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px -2px rgba(2, 132, 199, 0.4)',
                        flexShrink: 0
                      }}>
                        {renderModuleIcon(activeTheme.icon)}
                      </div>

                      <div>
                        <div style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          color: '#0284c7',
                          letterSpacing: '0.8px',
                          textTransform: 'uppercase'
                        }}>
                          MODULE {activeModule.letter}
                        </div>
                        <h3 style={{
                          fontSize: '1.45rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          margin: 0,
                          lineHeight: 1.2
                        }}>
                          {activeModule.cleanTitle}
                        </h3>
                      </div>
                    </div>

                    {/* Right Features Pill Badge */}
                    <div style={{
                      position: 'relative',
                      zIndex: 1,
                      padding: '6px 14px',
                      borderRadius: '20px',
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #e0f2fe',
                      color: '#0284c7',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                    }}>
                      {activeModule.items.length} {activeModule.items.length === 1 ? 'feature' : 'features'}
                    </div>
                  </div>

                  {/* Body Features Grid (3 Columns) */}
                  <motion.div
                    key={activeModuleIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="detailed-modules-items-grid"
                  >
                    {activeModule.items.map((item, idx) => {
                      const itemNum = String(idx + 1).padStart(2, '0');
                      return (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '14px',
                            backgroundColor: '#f8fafc',
                            border: '1.5px solid #e2e8f0',
                            transition: 'all 0.2s ease',
                            cursor: 'default'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#ffffff';
                            e.currentTarget.style.borderColor = '#0284c7';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 14px -3px rgba(2, 132, 199, 0.12)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#f8fafc';
                            e.currentTarget.style.borderColor = '#e2e8f0';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                        >
                          <span style={{
                            fontSize: '0.84rem',
                            fontWeight: 800,
                            color: '#0284c7',
                            flexShrink: 0
                          }}>
                            {itemNum}
                          </span>
                          <span style={{
                            fontSize: '0.88rem',
                            fontWeight: 700,
                            color: '#1e293b',
                            lineHeight: 1.3
                          }}>
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* FALLBACK ADDITIONAL FEATURES GRID FOR OTHER PRODUCTS */}
      {(!product.keyFeatures || product.keyFeatures.length === 0) && (
        <section id="features" style={{ backgroundColor: 'var(--surface-alt)', padding: '100px 24px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '16px' }}>More capabilities included</h2>
              <p style={{ fontSize: '1.15rem', color: 'var(--text-medium)' }}>A full spectrum of features to power {product.name}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {richModules.slice(5).map((mod, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 4) * 0.1 }}
                  style={{ background: 'var(--surface)', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '16px' }}>{mod.icon}</div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>{mod.title}</h4>
                  <p style={{ color: 'var(--text-medium)', fontSize: '0.95rem', lineHeight: '1.6' }}>{mod.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA SECTION - Light Sky-Blue Style (Matching Mockup Card 1 - Compact Height, Wider Width) */}
      <section style={{ padding: '16px 20px 20px', backgroundColor: '#ffffff' }}>
        <div style={{
          maxWidth: '1360px',
          margin: '0 auto',
          background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)',
          border: '1.5px solid #bae6fd',
          borderRadius: '24px',
          padding: '26px 32px 22px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 28px -6px rgba(2, 132, 199, 0.08)'
        }}>
          {/* Subtle Concentric Rings Watermark (Right) */}
          <svg
            style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '320px',
              height: '320px',
              pointerEvents: 'none',
              opacity: 0.45
            }}
            viewBox="0 0 320 320"
            fill="none"
          >
            <circle cx="240" cy="80" r="70" stroke="#bae6fd" strokeWidth="1.5" />
            <circle cx="240" cy="80" r="120" stroke="#bae6fd" strokeWidth="1.5" />
            <circle cx="240" cy="80" r="170" stroke="#bae6fd" strokeWidth="1.5" />
            <circle cx="240" cy="80" r="220" stroke="#bae6fd" strokeWidth="1.5" />
          </svg>

          {/* Subtle Concentric Rings Watermark (Left) */}
          <svg
            style={{
              position: 'absolute',
              bottom: '-60px',
              left: '-60px',
              width: '280px',
              height: '280px',
              pointerEvents: 'none',
              opacity: 0.35
            }}
            viewBox="0 0 280 280"
            fill="none"
          >
            <circle cx="70" cy="210" r="70" stroke="#bae6fd" strokeWidth="1.5" />
            <circle cx="70" cy="210" r="130" stroke="#bae6fd" strokeWidth="1.5" />
            <circle cx="70" cy="210" r="190" stroke="#bae6fd" strokeWidth="1.5" />
          </svg>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Pill Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 14px',
              borderRadius: '50px',
              background: '#ffffff',
              border: '1px solid #bae6fd',
              color: '#0284c7',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.8px',
              textTransform: 'uppercase',
              marginBottom: '10px',
              boxShadow: '0 2px 6px rgba(2, 132, 199, 0.05)'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0284c7' }} />
              <span>TRUSTED BY {product.clients || 35}+ COMPANIES</span>
            </div>

            {/* Title */}
            <h2 style={{
              fontSize: 'clamp(1.75rem, 2.7vw, 2.25rem)',
              fontWeight: 800,
              color: '#0f172a',
              margin: '0 0 8px',
              letterSpacing: '-0.02em',
              lineHeight: 1.2
            }}>
              Ready to transform <span style={{ color: '#0284c7' }}>your business?</span>
            </h2>

            {/* Subtitle */}
            <p style={{
              fontSize: '0.96rem',
              color: '#64748b',
              maxWidth: '820px',
              margin: '0 auto 18px',
              lineHeight: 1.45
            }}>
              Join {product.clients || 35}+ companies using {product.name} to scale operations, reduce costs, and increase profitability.
            </p>

            {/* Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <button
                onClick={() => navigate('/contact')}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '10px',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
                  transition: 'transform 0.2s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span>Get Started Now</span>
                <span>→</span>
              </button>

              <button
                onClick={() => navigate('/contact')}
                style={{
                  background: '#ffffff',
                  color: '#1e293b',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  border: '1.5px solid #cbd5e1',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#0284c7';
                  e.currentTarget.style.color = '#0284c7';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#cbd5e1';
                  e.currentTarget.style.color = '#1e293b';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Talk to an Expert
              </button>
            </div>

            {/* Bottom 3 Feature Pills */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              {['Scale operations', 'Reduce costs', 'Increase profitability'].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 14px',
                    borderRadius: '50px',
                    background: '#ffffff',
                    border: '1px solid #bae6fd',
                    color: '#334155',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    boxShadow: '0 1px 3px rgba(2, 132, 199, 0.04)'
                  }}
                >
                  <span style={{ color: '#0284c7', fontWeight: 800 }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
