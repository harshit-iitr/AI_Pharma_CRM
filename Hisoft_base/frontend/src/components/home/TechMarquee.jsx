import React from 'react';
import { motion } from 'framer-motion';
import { Database, Layout, Server, Cloud, Shield, Zap, Globe, Smartphone, Monitor, Cpu } from 'lucide-react';

const TECH_STACK = [
  { name: 'React', icon: <Monitor size={24} color="#61dafb" /> },
  { name: 'Laravel', icon: <Server size={24} color="#ff2d20" /> },
  { name: 'Node.js', icon: <Globe size={24} color="#339933" /> },
  { name: 'AWS Cloud', icon: <Cloud size={24} color="#ff9900" /> },
  { name: 'Docker', icon: <Database size={24} color="#2496ed" /> },
  { name: 'CyberSecurity', icon: <Shield size={24} color="#10b981" /> },
  { name: 'Edge Functions', icon: <Zap size={24} color="#f59e0b" /> },
  { name: 'Mobile SDK', icon: <Smartphone size={24} color="#8b5cf6" /> },
  { name: 'AI Models', icon: <Cpu size={24} color="#ec4899" /> },
];

export default function TechMarquee() {
  return (
    <div className="ms-tech-marquee-wrapper" style={{ 
      overflow: 'hidden', 
      padding: '40px 0', 
      background: 'rgba(255, 255, 255, 0.02)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="ms-marquee-fade-left" style={{
        position: 'absolute', left: 0, top: 0, width: '15%', height: '100%',
        background: 'linear-gradient(to right, var(--bg-primary) 0%, transparent 100%)', zIndex: 2
      }}/>
      
      <motion.div
        className="ms-marquee-track"
        style={{ display: 'flex', gap: '3rem', whiteSpace: 'nowrap' }}
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {/* Render the array twice to create an infinite loop effect */}
        {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '12px 24px', borderRadius: '100px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            color: 'var(--text-light)', fontWeight: 600
          }}>
            {tech.icon}
            <span>{tech.name}</span>
          </div>
        ))}
      </motion.div>

      <div className="ms-marquee-fade-right" style={{
        position: 'absolute', right: 0, top: 0, width: '15%', height: '100%',
        background: 'linear-gradient(to left, var(--bg-primary) 0%, transparent 100%)', zIndex: 2
      }}/>
    </div>
  );
}
