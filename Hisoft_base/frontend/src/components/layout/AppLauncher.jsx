import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const UTILITY_APPS = [
  // Apps on Cloud
  { id: 'crm', category: 'Apps on Cloud', name: 'CRM Ready', desc: 'Customer Management', icon: '👥', path: '/utilities' },
  { id: 'transport', category: 'Apps on Cloud', name: 'Transport System', desc: 'Fleet & Tracking', icon: '🚚', path: '/utilities' },
  { id: 'fmcg', category: 'Apps on Cloud', name: 'FMCG System', desc: 'Supply & Sales', icon: '🛒', path: '/utilities' },
  { id: 'logistics', category: 'Apps on Cloud', name: 'Logistics System', desc: 'Courier & Freight', icon: '📦', path: '/utilities' },
  { id: 'hrms', category: 'Apps on Cloud', name: 'HRMS System', desc: 'Payroll & Leaves', icon: '👥', path: '/utilities' },
  { id: 'garment', category: 'Apps on Cloud', name: 'Garment System', desc: 'Apparel Mfg', icon: '👕', path: '/utilities' },
  { id: 'clinic', category: 'Apps on Cloud', name: 'Clinic System', desc: 'Doctor & Patient', icon: '⚕️', path: '/utilities' },
  { id: 'pharma', category: 'Apps on Cloud', name: 'Pharma System', desc: 'Medical Store', icon: '💊', path: '/utilities' },
  { id: 'marketing', category: 'Apps on Cloud', name: 'Marketing System', desc: 'Campaigns', icon: '📈', path: '/utilities' },

  // Utility Tools
  { id: 'envelope', category: 'Utility Tools', name: 'Envelope Print', desc: 'Automated Print', icon: '✉️', path: '/utilities' },
  { id: 'cheque', category: 'Utility Tools', name: 'Cheque Print', desc: 'Bank Cheques', icon: '🏦', path: '/utilities' },
  { id: 'os', category: 'Utility Tools', name: 'O/S Management', desc: 'Outstanding', icon: '🧾', path: '/utilities' },
  { id: 'gst', category: 'Utility Tools', name: 'GST Management', desc: 'Tax & Filing', icon: '📊', path: '/utilities' },
  { id: 'accounting', category: 'Utility Tools', name: 'Daily Accounting', desc: 'Ledger & Cash', icon: '💵', path: '/utilities' },
  { id: 'planner', category: 'Utility Tools', name: 'Planner / Schedule', desc: 'Events & Tasks', icon: '📅', path: '/utilities' },
  { id: 'budget', category: 'Utility Tools', name: 'Budget System', desc: 'Finance Plans', icon: '📉', path: '/utilities' },
  { id: 'time', category: 'Utility Tools', name: 'Time Management', desc: 'Employee Timesheet', icon: '⏱️', path: '/utilities' },
  { id: 'inventory', category: 'Utility Tools', name: 'Inventory System', desc: 'Stock Control', icon: '🏭', path: '/utilities' },
  { id: 'mis', category: 'Utility Tools', name: 'MIS Management', desc: 'Reports', icon: '📋', path: '/utilities' },
  { id: 'customer', category: 'Utility Tools', name: 'Customer System', desc: 'Directory', icon: '🤝', path: '/utilities' },
  { id: 'android', category: 'Utility Tools', name: 'Android System', desc: 'Mobile App', icon: '📱', path: '/utilities' },
];

export default function AppLauncher() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Prevent background body scrolling when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleAppClick = (path) => {
    navigate(path);
    setOpen(false);
    setSearchTerm('');
  };

  const filteredApps = UTILITY_APPS.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    app.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [...new Set(filteredApps.map(a => a.category))];

  return (
    <>
      {/* 4-dots / Waffle button (Visible ONLY on mobile & tablet) */}
      <button 
        className="d365-app-launcher"
        onClick={() => setOpen(true)}
        aria-label="HiSoft Ecosystem & Utilities"
        title="HiSoft Ecosystem"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <rect x="2.5" y="2.5" width="6" height="6" rx="1.5" />
          <rect x="11.5" y="2.5" width="6" height="6" rx="1.5" />
          <rect x="2.5" y="11.5" width="6" height="6" rx="1.5" />
          <rect x="11.5" y="11.5" width="6" height="6" rx="1.5" />
        </svg>
      </button>

      {/* Render drawer directly into document.body via Portal to escape header backdrop-filter constraints */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {open && (
            <>
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpen(false)}
                style={{ 
                  position: 'fixed', 
                  inset: 0, 
                  background: 'rgba(15, 23, 42, 0.55)', 
                  zIndex: 99998, 
                  backdropFilter: 'blur(4px)',
                  WebkitBackdropFilter: 'blur(4px)'
                }}
              />

              {/* Full Height Drawer Panel */}
              <motion.div 
                initial={{ x: '-100%' }} 
                animate={{ x: 0 }} 
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                style={{ 
                  position: 'fixed', 
                  top: 0, 
                  left: 0, 
                  bottom: 0, 
                  width: '88vw', 
                  maxWidth: '380px', 
                  height: '100%',
                  maxHeight: '100dvh',
                  background: '#ffffff', 
                  zIndex: 99999, 
                  display: 'flex', 
                  flexDirection: 'column',
                  boxShadow: '10px 0 35px rgba(0,0,0,0.18)',
                  boxSizing: 'border-box'
                }}
              >
                {/* Header */}
                <div style={{ 
                  padding: '16px 20px', 
                  background: '#ffffff', 
                  borderBottom: '1px solid #e2e8f0', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexShrink: 0 
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img 
                      src="/logo.png" 
                      alt="HiSoft" 
                      style={{ height: '26px', width: 'auto', objectFit: 'contain', display: 'block' }} 
                    />
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '800', color: '#0f172a', lineHeight: 1.2 }}>
                        HiSoft Ecosystem
                      </h3>
                      <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                        Modular Business Utilities
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setOpen(false)} 
                    style={{ 
                      background: '#f1f5f9', 
                      border: 'none', 
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer', 
                      color: '#475569',
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      lineHeight: 1
                    }}
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                {/* Search */}
                <div style={{ padding: '12px 20px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', flexShrink: 0 }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <svg 
                      style={{ position: 'absolute', left: '12px', color: '#94a3b8' }} 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input 
                      type="text" 
                      placeholder="Search utilities & apps..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ 
                        width: '100%', 
                        padding: '9px 12px 9px 36px', 
                        borderRadius: '8px', 
                        border: '1px solid #cbd5e1', 
                        fontSize: '0.88rem', 
                        outline: 'none',
                        background: '#ffffff',
                        color: '#0f172a'
                      }}
                    />
                    {searchTerm && (
                      <button 
                        onClick={() => setSearchTerm('')}
                        style={{ 
                          position: 'absolute', 
                          right: '10px', 
                          background: 'transparent', 
                          border: 'none', 
                          color: '#94a3b8', 
                          cursor: 'pointer', 
                          fontSize: '0.9rem' 
                        }}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {/* App List */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', WebkitOverflowScrolling: 'touch' }}>
                  {categories.length === 0 && (
                    <div style={{ textAlign: 'center', color: '#64748b', marginTop: '30px', fontSize: '0.9rem' }}>
                      No utilities found matching "{searchTerm}".
                    </div>
                  )}

                  {categories.map(cat => (
                    <div key={cat} style={{ marginBottom: '22px' }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between', 
                        marginBottom: '10px' 
                      }}>
                        <h4 style={{ 
                          fontSize: '0.74rem', 
                          textTransform: 'uppercase', 
                          letterSpacing: '0.8px', 
                          color: '#64748b', 
                          fontWeight: '700',
                          margin: 0
                        }}>
                          {cat}
                        </h4>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '600' }}>
                          {filteredApps.filter(a => a.category === cat).length} apps
                        </span>
                      </div>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                        {filteredApps.filter(a => a.category === cat).map(app => (
                          <div 
                            key={app.id} 
                            onClick={() => handleAppClick(app.path)}
                            style={{ 
                              background: '#f8fafc', 
                              padding: '12px 6px', 
                              borderRadius: '10px', 
                              border: '1px solid #e2e8f0', 
                              cursor: 'pointer', 
                              textAlign: 'center',
                              transition: 'all 0.15s ease', 
                              display: 'flex', 
                              flexDirection: 'column', 
                              alignItems: 'center', 
                              gap: '6px'
                            }}
                            onMouseOver={e => { 
                              e.currentTarget.style.borderColor = '#93c5fd'; 
                              e.currentTarget.style.background = '#ffffff';
                              e.currentTarget.style.boxShadow = '0 4px 10px rgba(37, 99, 235, 0.08)'; 
                            }}
                            onMouseOut={e => { 
                              e.currentTarget.style.borderColor = '#e2e8f0'; 
                              e.currentTarget.style.background = '#f8fafc';
                              e.currentTarget.style.boxShadow = 'none'; 
                            }}
                          >
                            <span style={{ fontSize: '1.6rem', lineHeight: 1 }}>{app.icon}</span>
                            <span style={{ 
                              fontSize: '0.72rem', 
                              fontWeight: '600', 
                              color: '#1e293b', 
                              lineHeight: 1.2,
                              textAlign: 'center',
                              wordBreak: 'break-word'
                            }}>
                              {app.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div style={{ padding: '14px 20px', background: '#ffffff', borderTop: '1px solid #e2e8f0', flexShrink: 0 }}>
                  <button 
                    onClick={() => handleAppClick('/utilities')} 
                    style={{ 
                      width: '100%',
                      padding: '10px 16px',
                      background: '#2563eb',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '0.88rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.background = '#1d4ed8'}
                    onMouseOut={e => e.currentTarget.style.background = '#2563eb'}
                  >
                    Explore All Modules →
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
