import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  Globe,
  Phone,
  ArrowRight,
  MessageSquare,
  PhoneCall,
  BarChart2,
  ClipboardList,
  Settings,
  Users,
  Briefcase
} from 'lucide-react';
import useAuthStore from '../../store/authStore';

export default function ProjectDetailView({ project, onBack }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ orgName: '', portalName: '', contactNumber: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.orgName || !formData.portalName || !formData.contactNumber) {
      setError('Please fill in all required fields.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/onboarding');
    }, 1500);
  };

  return (
    <div style={{
      display: 'flex',
      height: '100%', 
      width: '100%',
      fontFamily: '"Inter", "Segoe UI", sans-serif',
      backgroundColor: '#fff',
      overflow: 'hidden'
    }}>

      {/* ======================================================== */}
      {/* LEFT SIDE: Visual Brand Area */}
      {/* ======================================================== */}
      <div style={{
        flex: 1,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '60px',
        background: 'linear-gradient(135deg, #f0f7ff 0%, #e0f2fe 100%)', // Rich gradient
        overflow: 'hidden'
      }}>
        
        {/* Wavy background decoration (bottom) */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: 1 }}>
          <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: 'auto', marginBottom: '-5px' }}>
            <path fill="#2563eb" fillOpacity="1" d="M0,224L60,213.3C120,203,240,181,360,192C480,203,600,245,720,256C840,267,960,245,1080,218.7C1200,192,1320,160,1380,144L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
            <path fill="#1d4ed8" fillOpacity="1" d="M0,288L60,277.3C120,267,240,245,360,245.3C480,245,600,267,720,261.3C840,256,960,224,1080,208C1200,192,1320,192,1380,192L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
            <path fill="#0f172a" fillOpacity="1" d="M0,320L120,298.7C240,277,480,235,720,229.3C960,224,1200,256,1320,272L1440,288L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path>
          </svg>
        </div>
        
        {/* Dot patterns (far left) */}
        <div style={{ position: 'absolute', left: '10%', top: '45%', opacity: 0.15 }}>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 12px)', gap: '12px' }}>
              {Array.from({length: 25}).map((_,i) => <div key={i} style={{width:'4px',height:'4px',background:'#1e3a8a',borderRadius:'50%'}}/>)}
           </div>
        </div>

        {/* Text Area */}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 10, marginBottom: '20px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1e3a8a', margin: '0 0 12px 0', letterSpacing: '-0.5px' }}
          >
            HiSoft ENTERPRISE ERP
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: -5 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ fontSize: '1.15rem', color: '#475569', maxWidth: '420px', margin: '0 auto', lineHeight: '1.5' }}
          >
            Begin your journey with an all encompassing enterprise management suite
          </motion.p>
        </div>

        {/* 3D Graphic Area */}
        <div style={{ position: 'relative', width: '480px', height: '480px', zIndex: 10 }}>
          
          {/* Faint dashed orbit ring */}
          <div style={{ position: 'absolute', top: '10%', left: '10%', width: '80%', height: '80%', border: '2px dashed rgba(148, 163, 184, 0.4)', borderRadius: '50%', zIndex: 1 }} />

          {/* Glowing backdrop circle */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '320px', height: '320px', background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%', zIndex: 2 }} />

          {/* Generated 3D Building Image */}
          <motion.img 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            src="/isometric_erp_building.png" 
            alt="Enterprise ERP" 
            style={{ 
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: '280px', height: '280px', objectFit: 'contain', zIndex: 5,
              filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))'
            }} 
          />

          {/* Floating Nodes Orbiting the Building */}
          {/* Top Left Folder Node */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}
            style={{ position: 'absolute', top: '15%', left: '25%', width: '60px', height: '60px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', zIndex: 20 }}>
            <Briefcase size={26} color="#2563eb" />
          </motion.div>

          {/* Top Right Pie Chart Node */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            style={{ position: 'absolute', top: '35%', right: '8%', width: '60px', height: '60px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', zIndex: 20 }}>
            <BarChart2 size={26} color="#f59e0b" />
          </motion.div>

          {/* Middle Left Bar Chart Node */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.4 }}
            style={{ position: 'absolute', top: '45%', left: '2%', width: '60px', height: '60px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', zIndex: 20 }}>
            <BarChart2 size={26} color="#8b5cf6" />
          </motion.div>

          {/* Bottom Left Clipboard Node */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
            style={{ position: 'absolute', bottom: '25%', left: '15%', width: '60px', height: '60px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', zIndex: 20 }}>
            <ClipboardList size={26} color="#10b981" />
          </motion.div>
          
          {/* Bottom Right Gear Node */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.6 }}
            style={{ position: 'absolute', bottom: '28%', right: '15%', width: '60px', height: '60px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', zIndex: 20 }}>
            <Settings size={26} color="#a855f7" />
          </motion.div>

          {/* Bottom Center Users Node */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.7 }}
            style={{ position: 'absolute', bottom: '2%', left: '44%', width: '60px', height: '60px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', zIndex: 20 }}>
            <Users size={26} color="#1d4ed8" />
          </motion.div>
        </div>

        {/* Bottom Left Feedback Button (Dark Navy Background) */}
        <div style={{ position: 'absolute', bottom: '30px', left: '30px', backgroundColor: '#0f172a', color: '#fff', padding: '12px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', zIndex: 20, boxShadow: '0 8px 20px rgba(0,0,0,0.3)' }}>
          <MessageSquare size={18} />
          <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>Feedback</span>
        </div>
      </div>


      {/* ======================================================== */}
      {/* RIGHT SIDE: Registration Form */}
      {/* ======================================================== */}
      <div style={{
        flex: 1,
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 8%',
        position: 'relative',
        overflow: 'hidden'
      }}>
        
        {/* FAINT DASHBOARD WATERMARK BACKGROUND */}
        <div style={{ position: 'absolute', top: '5%', right: '-10%', width: '600px', height: 'auto', zIndex: 1, opacity: 0.4, pointerEvents: 'none' }}>
           <img src="/dashboard_illustration.png" alt="" style={{ width: '100%', objectFit: 'contain' }} />
        </div>

        {/* Floating Side Widgets */}
        <div style={{ position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 20 }}>
          <div style={{ width: '54px', height: '54px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', cursor: 'pointer', color: '#334155', transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <MessageSquare size={22} />
          </div>
          <div style={{ width: '54px', height: '54px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', cursor: 'pointer', color: '#334155', transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <PhoneCall size={22} />
          </div>
        </div>

        <div style={{ maxWidth: '500px', width: '100%', marginLeft: '20px', position: 'relative', zIndex: 10 }}>
          
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontSize: '2.8rem', color: '#1e3a8a', margin: '0 0 8px 0', fontWeight: '400', lineHeight: '1.2' }}>
              Welcome to <br />
              <span style={{ fontWeight: '700' }}>HiSoft Enterprise ERP!</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#64748b', margin: '0 0 20px 0' }}>
              We are glad you're joining us
            </p>
            {/* The small blue line below heading */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ height: '3px', width: '45px', backgroundColor: '#1d4ed8', borderRadius: '2px' }} />
              <div style={{ height: '3px', width: '8px', backgroundColor: '#60a5fa', borderRadius: '2px', marginLeft: '6px' }} />
            </div>
          </div>

          {error && (
            <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Field 1: Organization Name */}
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '8px', backgroundColor: '#fff', height: '64px', padding: '0 16px', transition: 'border-color 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1e3a8a', flexShrink: 0 }}>
                <Building2 size={22} strokeWidth={1.5} />
              </div>
              
              {/* Vertical Divider */}
              <div style={{ height: '36px', width: '1px', backgroundColor: '#e5e7eb', margin: '0 16px' }} />

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#1e3a8a', marginBottom: '2px' }}>
                  Organization Name<span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your organization name"
                  value={formData.orgName}
                  onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '14px', color: '#475569', padding: 0, width: '100%', background: 'transparent' }}
                />
              </div>
            </div>

            {/* Field 2: Portal Name */}
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '8px', backgroundColor: '#fff', height: '64px', padding: '0 16px', transition: 'border-color 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1e3a8a', flexShrink: 0 }}>
                <Globe size={22} strokeWidth={1.5} />
              </div>
              
              {/* Vertical Divider */}
              <div style={{ height: '36px', width: '1px', backgroundColor: '#e5e7eb', margin: '0 16px' }} />

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#1e3a8a', marginBottom: '2px' }}>
                  Portal Name<span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter portal name"
                  value={formData.portalName}
                  onChange={(e) => setFormData({ ...formData, portalName: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '14px', color: '#475569', padding: 0, width: '100%', background: 'transparent' }}
                />
              </div>
            </div>

            {/* Field 3: Contact Number */}
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '8px', backgroundColor: '#fff', height: '64px', padding: '0 16px', transition: 'border-color 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1e3a8a', flexShrink: 0 }}>
                <Phone size={22} strokeWidth={1.5} />
              </div>
              
              {/* Vertical Divider */}
              <div style={{ height: '36px', width: '1px', backgroundColor: '#e5e7eb', margin: '0 16px' }} />

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#1e3a8a', marginBottom: '2px' }}>
                  Contact Number<span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter contact number"
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '14px', color: '#475569', padding: 0, width: '100%', background: 'transparent' }}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                marginTop: '4px',
                padding: '16px',
                backgroundColor: '#1d4ed8', 
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: '100%',
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => { if(!isLoading) e.currentTarget.style.backgroundColor = '#1e3a8a'; }}
              onMouseOut={(e) => { if(!isLoading) e.currentTarget.style.backgroundColor = '#1d4ed8'; }}
            >
              {isLoading ? 'Creating...' : 'Create Account'}
              {!isLoading && <ArrowRight size={20} />}
            </button>
          </form>

          <p style={{ marginTop: '32px', fontSize: '0.95rem', color: '#64748b' }}>
            Already have an account? <span onClick={() => navigate('/app')} style={{ color: '#1d4ed8', fontWeight: '700', cursor: 'pointer' }}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
}
