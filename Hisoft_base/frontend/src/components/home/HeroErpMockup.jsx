import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, CheckCircle2, TrendingUp, ShieldCheck, Zap, 
  BarChart3, Box, Truck, Sparkles, Layers, Cpu 
} from 'lucide-react';

export default function HeroErpMockup() {
  const [activeTab, setActiveTab] = useState('garment');

  const tabs = [
    { id: 'garment', label: '👗 Garment ERP', color: '#0284c7' },
    { id: 'pharma', label: '💊 Pharma ERP', color: '#10b981' },
    { id: 'transport', label: '🚚 Transport ERP', color: '#f59e0b' },
    { id: 'retail', label: '🛒 Retail POS', color: '#8b5cf6' },
  ];

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '580px', margin: '0 auto' }}>
      
      {/* Ambient Glow behind the window */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '15%',
        right: '15%',
        bottom: '10%',
        background: 'radial-gradient(circle, rgba(2, 132, 199, 0.25) 0%, rgba(37, 99, 235, 0.15) 50%, transparent 80%)',
        filter: 'blur(45px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* Main Glassmorphism Window */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        background: 'rgba(15, 23, 42, 0.94)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        overflow: 'hidden',
        color: '#fff',
        fontFamily: 'Inter, sans-serif'
      }}>
        
        {/* macOS Window Titlebar */}
        <div style={{
          padding: '14px 18px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          background: 'rgba(255, 255, 255, 0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Traffic Lights */}
          <div style={{ display: 'flex', gap: '7px', alignItems: 'center' }}>
            <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444' }} />
            <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f59e0b' }} />
            <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#10b981' }} />
            <span style={{ marginLeft: '12px', fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
              HiSoft Cloud ERP v5.0 • Production Live
            </span>
          </div>

          {/* Live Ping Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 8px #10b981' }} />
            <span style={{ fontSize: '0.74rem', color: '#10b981', fontWeight: 700 }}>24ms Latency</span>
          </div>
        </div>

        {/* Interactive Industry Switcher Tabs */}
        <div style={{
          display: 'flex',
          padding: '8px 12px',
          background: 'rgba(0, 0, 0, 0.2)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          gap: '6px',
          overflowX: 'auto'
        }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '7px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  background: isActive ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                  color: isActive ? '#fff' : '#94a3b8',
                  fontSize: '0.78rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                  borderBottom: isActive ? `2px solid ${tab.color}` : '2px solid transparent'
                }}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Screen Content */}
        <div style={{ padding: '20px', minHeight: '260px' }}>
          <AnimatePresence mode="wait">
            
            {/* 1. GARMENT ERP SCREEN */}
            {activeTab === 'garment' && (
              <motion.div
                key="garment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>ACTIVE PRODUCTION</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8', marginTop: '2px' }}>1,480 Lots</div>
                    <div style={{ fontSize: '0.68rem', color: '#4ade80' }}>↑ 18% vs last week</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>FABRIC ACCURACY</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#4ade80', marginTop: '2px' }}>99.4%</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Zero roll leakage</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>BARCODES PRINTED</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#facc15', marginTop: '2px' }}>8,420</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Today's dispatch</div>
                  </div>
                </div>

                {/* Progress Pipeline */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#cbd5e1', marginBottom: '8px' }}>
                    <span>Lot #GRM-402 • Denim Jacket Stitching</span>
                    <span style={{ color: '#38bdf8', fontWeight: 700 }}>85% Done</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ width: '85%', height: '100%', background: 'linear-gradient(90deg, #0284c7, #38bdf8)', borderRadius: '99px' }} />
                  </div>
                </div>

                {/* Live Toast */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(2, 132, 199, 0.12)', padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(2, 132, 199, 0.2)' }}>
                  <CheckCircle2 size={14} color="#38bdf8" />
                  <span>Cutting table synchronized with export carton barcode scanning.</span>
                </div>
              </motion.div>
            )}

            {/* 2. PHARMA ERP SCREEN */}
            {activeTab === 'pharma' && (
              <motion.div
                key="pharma"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>BATCHES MONITORED</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#34d399', marginTop: '2px' }}>4,820</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Wholesale active</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>EXPIRY WRITE-OFF</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8', marginTop: '2px' }}>₹0.00</div>
                    <div style={{ fontSize: '0.68rem', color: '#34d399' }}>100% saved</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>COLD CHAIN SENSORS</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#34d399', marginTop: '2px' }}>3.8°C</div>
                    <div style={{ fontSize: '0.68rem', color: '#34d399' }}>● Optimal safe</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#cbd5e1', marginBottom: '8px' }}>
                    <span>Amoxicillin 500mg • Batch #BX-9024 (Exp: 2028)</span>
                    <span style={{ color: '#34d399', fontWeight: 700 }}>Compliant</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    GST E-Way bill verified with Drug License #20B/21B valid until 2029.
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(16, 185, 129, 0.12)', padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <CheckCircle2 size={14} color="#34d399" />
                  <span>Automated 90-day near-expiry distributor credit note alert sent.</span>
                </div>
              </motion.div>
            )}

            {/* 3. TRANSPORT ERP SCREEN */}
            {activeTab === 'transport' && (
              <motion.div
                key="transport"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>FLEET ON ROAD</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f59e0b', marginTop: '2px' }}>42 Trucks</div>
                    <div style={{ fontSize: '0.68rem', color: '#4ade80' }}>● Live GPS tracking</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>TODAY'S BILTY / LR</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8', marginTop: '2px' }}>186 LRs</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>45s avg generate</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>DIESEL & ADVANCE</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#facc15', marginTop: '2px' }}>96.2%</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Settled clean</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#cbd5e1', marginBottom: '4px' }}>
                    <span>Route: Indore Hub ➔ Mumbai JNPT Port</span>
                    <span style={{ color: '#f59e0b', fontWeight: 700 }}>In Transit</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    Truck MP-09-GH-8821 • Freight: ₹48,000 • Advance Settled
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(245, 158, 11, 0.12)', padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                  <CheckCircle2 size={14} color="#f59e0b" />
                  <span>Consignor SMS & WhatsApp PDF Delivery Proof (POD) delivered.</span>
                </div>
              </motion.div>
            )}

            {/* 4. RETAIL POS SCREEN */}
            {activeTab === 'retail' && (
              <motion.div
                key="retail"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>TODAY'S COUNTER SALE</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#c084fc', marginTop: '2px' }}>₹3,84,200</div>
                    <div style={{ fontSize: '0.68rem', color: '#4ade80' }}>6 billing terminals</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>SCAN SPEED</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8', marginTop: '2px' }}>0.4s</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Thermal auto-print</div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>UPI & CASH SYNC</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#4ade80', marginTop: '2px' }}>100%</div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Zero drawer mismatch</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#cbd5e1', marginBottom: '4px' }}>
                    <span>Bill #POS-889 • Items: 14 • Total: ₹4,290</span>
                    <span style={{ color: '#4ade80', fontWeight: 700 }}>PAID (UPI QR)</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    Multi-location warehouse stock decremented automatically.
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(192, 132, 252, 0.12)', padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(192, 132, 252, 0.2)' }}>
                  <CheckCircle2 size={14} color="#c084fc" />
                  <span>GST B2C E-Invoice QR code generated and printed automatically.</span>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Ribbon inside the window */}
        <div style={{
          padding: '10px 18px',
          background: 'rgba(255, 255, 255, 0.04)',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.72rem',
          color: '#94a3b8'
        }}>
          <span>⚡ Try clicking tabs above to preview modules</span>
          <span style={{ color: '#38bdf8', fontWeight: 600 }}>100% Offline &amp; Cloud Ready</span>
        </div>

      </div>

      {/* Floating Pill Badges */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-15px',
          right: '-20px',
          background: '#ffffff',
          color: '#0f172a',
          padding: '8px 14px',
          borderRadius: '99px',
          fontSize: '0.75rem',
          fontWeight: 700,
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          zIndex: 2
        }}
      >
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
        <span>GST &amp; E-Way Bill Ready</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          bottom: '-15px',
          left: '-20px',
          background: '#0284c7',
          color: '#ffffff',
          padding: '8px 14px',
          borderRadius: '99px',
          fontSize: '0.75rem',
          fontWeight: 700,
          boxShadow: '0 10px 25px rgba(2, 132, 199, 0.35)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          zIndex: 2
        }}
      >
        <ShieldCheck size={15} />
        <span>ISO 9001:2015 Certified</span>
      </motion.div>

    </div>
  );
}
