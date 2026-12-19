import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const SEARCH_DATA = [
  { title: "Garment ERP", path: "/industries/garment", type: "Industry Solution" },
  { title: "Pharma ERP", path: "/industries/pharmaceuticals", type: "Industry Solution" },
  { title: "Transport & Logistics", path: "/industries/transport-logistics", type: "Industry Solution" },
  { title: "Customer Stories", path: "/portfolio", type: "Page" },
  { title: "Cloud Solutions", path: "/services", type: "Service" },
  { title: "CRM Solutions", path: "/services/crm-development", type: "Service" },
  { title: "Enterprise ERP Suite", path: "/enterprise", type: "Product" },
  { title: "Contact Support", path: "/contact", type: "Page" },
  { title: "About Hyper InfoSoft", path: "/about", type: "Page" }
];

export default function GlobalSearch({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  }, [isOpen]);

  const results = query.length > 1 
    ? SEARCH_DATA.filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSelect = (path) => {
    navigate(path);
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.4)', zIndex: 10000, backdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{ 
              position: 'fixed', 
              top: '15%', 
              left: '50%', 
              transform: 'translateX(-50%)', 
              width: '90%', 
              maxWidth: '600px', 
              backgroundColor: '#fff', 
              borderRadius: '12px', 
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', 
              zIndex: 10001,
              overflow: 'hidden'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #e2e8f0' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input 
                ref={inputRef}
                type="text" 
                placeholder="Search products, services, or stories..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', padding: '8px 16px', fontSize: '1.1rem', color: '#0f172a' }}
              />
              <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {query.length > 1 ? (
                results.length > 0 ? (
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {results.map((item, idx) => (
                      <li 
                        key={idx} 
                        onClick={() => handleSelect(item.path)}
                        style={{ padding: '16px 24px', borderBottom: '1px solid #f1f5f9', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <span style={{ fontWeight: '500', color: '#0f172a' }}>{item.title}</span>
                        <span style={{ fontSize: '0.75rem', backgroundColor: '#e2e8f0', color: '#475569', padding: '4px 8px', borderRadius: '4px' }}>{item.type}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div style={{ padding: '32px', textAlign: 'center', color: '#64748b' }}>
                    No results found for "{query}"
                  </div>
                )
              ) : (
                <div style={{ padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
                  Start typing to search across the entire platform.
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
