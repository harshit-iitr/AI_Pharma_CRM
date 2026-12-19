import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Briefcase, Settings, ArrowRight, MessageSquare, Monitor, LayoutDashboard } from 'lucide-react';

export default function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Open on Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      // Close on Esc
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (path) => {
    setIsOpen(false);
    setSearch('');
    navigate(path);
  };

  const menuItems = [
    { name: 'Dashboard / ERP Login', path: '/app', icon: <LayoutDashboard size={18} />, category: 'Quick Links' },
    { name: 'Enterprise ERP Suite', path: '/enterprise', icon: <Briefcase size={18} />, category: 'Solutions' },
    { name: 'Industries We Serve', path: '/industries', icon: <Settings size={18} />, category: 'Solutions' },
    { name: 'Services & Custom Dev', path: '/services', icon: <Monitor size={18} />, category: 'Solutions' },
    { name: 'Contact Sales', path: '/contact', icon: <MessageSquare size={18} />, category: 'Support' },
  ];

  const filteredItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 999999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '10vh' }}>
          
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }}
          />

          {/* Modal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ 
              position: 'relative', width: '100%', maxWidth: '600px', background: '#fff', 
              borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              margin: '0 16px'
            }}
          >
            {/* Search Input */}
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #e2e8f0' }}>
              <Search size={22} color="#64748b" style={{ marginRight: '16px' }} />
              <input 
                type="text" 
                autoFocus
                placeholder="Search services, pages, or commands..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ 
                  flex: 1, border: 'none', outline: 'none', fontSize: '1.1rem', 
                  color: '#0f172a', background: 'transparent' 
                }}
              />
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px' }}>
                ESC
              </div>
            </div>

            {/* Results */}
            <div style={{ padding: '16px', maxHeight: '400px', overflowY: 'auto' }}>
              {filteredItems.length === 0 ? (
                <div style={{ padding: '32px', textAlign: 'center', color: '#64748b' }}>
                  No results found for "{search}"
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {filteredItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleNavigate(item.path)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        width: '100%', padding: '14px 16px', background: 'transparent',
                        border: 'none', borderRadius: '12px', cursor: 'pointer',
                        textAlign: 'left', transition: 'background 0.2s',
                        color: '#334155'
                      }}
                      onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                      onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ color: '#64748b', display: 'flex' }}>{item.icon}</div>
                        <div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0f172a' }}>{item.name}</div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>{item.category}</div>
                        </div>
                      </div>
                      <ArrowRight size={16} color="#cbd5e1" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
