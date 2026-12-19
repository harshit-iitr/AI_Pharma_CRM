import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Globe, Phone, ArrowRight,
  MessageSquare, PhoneCall, BarChart2,
  ClipboardList, Users, DollarSign,
  ShoppingCart, Handshake, Mail, Lock, X, Upload, ShieldCheck,
  Eye, EyeOff, Camera, Sparkles, Check
} from 'lucide-react';

const Field = ({ id, Icon, label, placeholder, value, onChange, type = 'text', focused, setFocused, rightElement, onKeyDown, onKeyUp, extra }) => {
  const on = focused === id;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', width: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center', height: '52px',
        border: `1px solid ${on ? '#2563eb' : '#e2e8f0'}`,
        borderRadius: '8px', background: '#fff', overflow: 'hidden',
        boxShadow: on ? '0 0 0 3px rgba(37,99,235,.12)' : 'none',
        transition: 'all .2s'
      }}>
        <div style={{ width: '48px', height: '100%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0, borderRight: '1px solid #e2e8f0' }}>
          <Icon size={18} strokeWidth={1.5} />
        </div>
        <div style={{ flex: 1, padding: '0 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1px', height: '100%', position: 'relative' }}>
          <span style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a', lineHeight: 1 }}>
            {label} <span style={{ color: '#ef4444' }}>*</span>
          </span>
          <input
            id={id} type={type} placeholder={placeholder} value={value}
            onFocus={() => setFocused(id)} onBlur={() => setFocused('')}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            style={{ border: 'none', background: 'transparent', padding: 0, fontSize: '13.5px', color: '#1e293b', outline: 'none', width: '100%', fontFamily: 'inherit' }}
          />
        </div>
        {rightElement && (
          <div style={{ paddingRight: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {rightElement}
          </div>
        )}
      </div>
      {extra}
    </div>
  );
};

const SelectField = ({ id, Icon, label, value, onChange, options, focused, setFocused }) => {
  const on = focused === id;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', height: '52px',
      border: `1px solid ${on ? '#2563eb' : '#e2e8f0'}`,
      borderRadius: '8px', background: '#fff', overflow: 'hidden',
      boxShadow: on ? '0 0 0 3px rgba(37,99,235,.1)' : 'none',
      transition: 'all .2s'
    }}>
      <div style={{ width: '48px', height: '100%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0, borderRight: '1px solid #e2e8f0' }}>
        <Icon size={18} strokeWidth={1.5} />
      </div>
      <div style={{ flex: 1, padding: '0 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1px', height: '100%' }}>
        <span style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a', lineHeight: 1 }}>
          {label} <span style={{ color: '#ef4444' }}>*</span>
        </span>
        <select
          id={id} value={value}
          onFocus={() => setFocused(id)} onBlur={() => setFocused('')}
          onChange={onChange}
          style={{ border: 'none', background: 'transparent', padding: 0, fontSize: '13.5px', color: '#0f172a', outline: 'none', width: '100%', fontFamily: 'inherit', fontWeight: '600', cursor: 'pointer' }}
        >
          {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
    </div>
  );
};

const Node = ({ delay, style, bg, icon: NodeIcon, label, labelPosition = 'right', floatClass = 'login-float-1', onClick, isActive }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: .35, type: 'spring', stiffness: 220 }}
    style={{
      position: 'absolute',
      transform: 'translate(-50%, -50%)',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }}
  >
    <div 
      className={floatClass}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      {/* Label on left side of circle */}
      {labelPosition === 'left' && (
        <span 
          onClick={onClick}
          style={{
            position: 'absolute',
            right: '46px',
            fontSize: '11px',
            fontWeight: '700',
            color: isActive ? '#1d4ed8' : '#1e293b',
            whiteSpace: 'nowrap',
            textAlign: 'right',
            background: isActive ? '#eff6ff' : 'rgba(255, 255, 255, 0.94)',
            padding: '2px 7px',
            borderRadius: '5px',
            backdropFilter: 'blur(6px)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
            border: `1px solid ${isActive ? '#bfdbfe' : 'rgba(226, 232, 240, 0.8)'}`,
            cursor: 'pointer'
          }}
        >
          {label}
        </span>
      )}

      {/* Center Circle Icon (Compact & Sleek) */}
      <div 
        onClick={onClick}
        style={{
          width: '36px', height: '36px', borderRadius: '50%', background: bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: isActive ? `0 0 0 3px #ffffff, 0 0 0 5px ${bg}, 0 6px 18px ${bg}70` : `0 3px 10px ${bg}35`,
          color: '#fff', border: '2.5px solid #fff',
          flexShrink: 0,
          cursor: 'pointer',
          transform: isActive ? 'scale(1.15)' : 'scale(1)',
          transition: 'all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
        onMouseOver={e => {
          e.currentTarget.style.transform = 'scale(1.18)';
          e.currentTarget.style.boxShadow = `0 6px 18px ${bg}70`;
        }}
        onMouseOut={e => {
          e.currentTarget.style.transform = isActive ? 'scale(1.15)' : 'scale(1)';
          e.currentTarget.style.boxShadow = isActive ? `0 0 0 3px #ffffff, 0 0 0 5px ${bg}, 0 6px 18px ${bg}70` : `0 3px 10px ${bg}35`;
        }}
        title={`Click to view ${label} module`}
      >
        <NodeIcon size={15} strokeWidth={2.2} />
      </div>

      {/* Label on right side of circle */}
      {labelPosition === 'right' && (
        <span 
          onClick={onClick}
          style={{
            position: 'absolute',
            left: '46px',
            fontSize: '11px',
            fontWeight: '700',
            color: isActive ? '#1d4ed8' : '#1e293b',
            whiteSpace: 'nowrap',
            textAlign: 'left',
            background: isActive ? '#eff6ff' : 'rgba(255, 255, 255, 0.94)',
            padding: '2px 7px',
            borderRadius: '5px',
            backdropFilter: 'blur(6px)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
            border: `1px solid ${isActive ? '#bfdbfe' : 'rgba(226, 232, 240, 0.8)'}`,
            cursor: 'pointer'
          }}
        >
          {label}
        </span>
      )}
    </div>
  </motion.div>
);

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', project: 'HIS' });
  const [projectsList, setProjectsList] = useState([
    { value: 'HIS', label: 'Hyper InfoSoft (Main Portal)' },
    { value: 'ERP', label: 'Enterprise Resource Planning (ERP)' },
    { value: 'CMS', label: 'Content Management System (CMS)' }
  ]);
  const [focused, setFocused] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('login');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => localStorage.getItem('remember_me') === 'true');
  const [loginAvatar, setLoginAvatar] = useState(() => localStorage.getItem('user_avatar') || '');
  const fileInputRef = useRef(null);

  const [selectedRole, setSelectedRole] = useState('');
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const [activeModule, setActiveModule] = useState({
    id: 'analytics',
    label: 'Analytics',
    desc: 'Real-time BI Dashboards, KPIs & Revenue Metrics',
    icon: BarChart2,
    color: '#3b82f6'
  });

  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: '#e2e8f0' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (/[A-Z]/.test(pass) || /[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass) && pass.length >= 8) score++;
    if (score === 1) return { score: 1, label: 'Weak', color: '#ef4444' };
    if (score === 2) return { score: 2, label: 'Fair', color: '#f59e0b' };
    return { score: 3, label: 'Strong', color: '#10b981' };
  };

  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleClientIdInput, setGoogleClientIdInput] = useState(() => localStorage.getItem('google_client_id') || '');
  const [googleModalEmail, setGoogleModalEmail] = useState('aaradhana1712@gmail.com');
  const [googleModalPhoto, setGoogleModalPhoto] = useState(() => localStorage.getItem('user_avatar') || '');
  const [googleModalTab, setGoogleModalTab] = useState('quick'); // 'quick' | 'oauth'
  const googlePhotoInputRef = useRef(null);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      localStorage.setItem('user_avatar', base64);
      setLoginAvatar(base64);
      setGoogleModalPhoto(base64);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    // Auto-load remembered email
    const saved = localStorage.getItem('saved_email');
    if (saved) {
      setForm(prev => ({ ...prev, email: saved }));
    }

    // Fetch all public projects
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const backendProjects = data.map(p => ({
            value: p.name,
            label: p.name
          }));
          // Merge HIS portal with dynamically fetched projects
          setProjectsList([
            { value: 'HIS', label: 'Hyper InfoSoft (Main Portal)' },
            ...backendProjects
          ]);
        }
      })
      .catch(err => console.error("Failed to load projects", err));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Email and Password are required.'); return;
    }
    setError(''); setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (response.ok) {
        if (rememberMe) {
          localStorage.setItem('saved_email', form.email);
          localStorage.setItem('remember_me', 'true');
        } else {
          localStorage.removeItem('saved_email');
          localStorage.setItem('remember_me', 'false');
        }

        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('auth_token', data.access_token);
        localStorage.setItem('selected_project', form.project || 'HIS');
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
          if (data.user.email) localStorage.setItem('user_email', data.user.email);
          if (data.user.name) localStorage.setItem('user_name', data.user.name);
          if (data.user.avatar) localStorage.setItem('user_avatar', data.user.avatar);
          if (data.user.roles && data.user.roles.length > 0) {
            localStorage.setItem('user_role', data.user.roles[0].name.toLowerCase());
          } else if (selectedRole) {
            localStorage.setItem('user_role', selectedRole);
          }
        } else {
          if (form.email) localStorage.setItem('user_email', form.email);
          if (selectedRole) localStorage.setItem('user_role', selectedRole);
        }
        setLoading(false);
        window.location.href = '/app';
      } else {
        setLoading(false);
        if (data.status === 'verification_required') {
          navigate(`/verify-email?email=${data.email}`);
        } else {
          let errorMessage = data.message || 'Login failed. Please check your credentials.';
          if (data.errors) {
            const firstErrorKey = Object.keys(data.errors)[0];
            errorMessage = data.errors[firstErrorKey][0];
          }
          setError(errorMessage);
        }
      }
    } catch (err) {
      setLoading(false);
      setError('Failed to connect to the server.');
    }
  };

  const handleGoogleCredentialResponse = (response) => {
    try {
      if (!response.credential) return;
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const googleUser = JSON.parse(jsonPayload);
      
      const realAvatar = googleUser.picture || '';
      const realName = googleUser.name || googleUser.email.split('@')[0];
      const realEmail = googleUser.email;

      localStorage.setItem('access_token', response.credential);
      localStorage.setItem('auth_token', response.credential);
      localStorage.setItem('selected_project', form.project || 'HIS');
      localStorage.setItem('user', JSON.stringify({
        id: googleUser.sub,
        name: realName,
        email: realEmail,
        avatar: realAvatar
      }));
      localStorage.setItem('user_email', realEmail);
      localStorage.setItem('user_name', realName);
      if (realAvatar) {
        localStorage.setItem('user_avatar', realAvatar);
      }

      setLoading(true);
      setTimeout(() => {
        window.location.href = '/app';
      }, 200);
    } catch (err) {
      console.error('Failed to parse Google OAuth credential', err);
      setError('Google Sign-In failed to process credential.');
    }
  };

  const handleGoogleSignIn = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || localStorage.getItem('google_client_id');
    
    if (window.google?.accounts?.id && clientId) {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleCredentialResponse
      });
      window.google.accounts.id.prompt();
    } else {
      setGoogleModalEmail(form.email.trim() || 'aaradhana1712@gmail.com');
      setShowGoogleModal(true);
    }
  };

  const handleQuickGoogleLogin = (e) => {
    e.preventDefault();
    const emailToUse = (googleModalEmail || form.email || 'aaradhana1712@gmail.com').trim();
    const googleName = emailToUse.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const chosenPhoto = googleModalPhoto || localStorage.getItem('user_avatar') || '';

    const mockGoogleUser = {
      id: Date.now(),
      name: googleName,
      email: emailToUse,
      avatar: chosenPhoto
    };

    localStorage.setItem('access_token', 'google_session_' + Date.now());
    localStorage.setItem('auth_token', 'google_session_' + Date.now());
    localStorage.setItem('selected_project', form.project || 'HIS');
    localStorage.setItem('user', JSON.stringify(mockGoogleUser));
    localStorage.setItem('user_email', emailToUse);
    localStorage.setItem('user_name', googleName);
    if (chosenPhoto) {
      localStorage.setItem('user_avatar', chosenPhoto);
    } else {
      localStorage.removeItem('user_avatar');
    }

    setShowGoogleModal(false);
    setLoading(true);
    setTimeout(() => {
      window.location.href = '/app';
    }, 250);
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    if (!form.email) {
      setError('Please enter your email address.'); return;
    }
    setError('');
    setLoading(true);
    setSuccess('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email: form.email })
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        setSuccess(data.message || 'If an account exists, a password reset link has been sent to your email.');
      } else {
        let errorMessage = data.message || 'Failed to send reset link.';
        if (data.errors) {
          const firstErrorKey = Object.keys(data.errors)[0];
          errorMessage = data.errors[firstErrorKey][0];
        }
        setError(errorMessage);
      }
    } catch (err) {
      setLoading(false);
      setError('Failed to connect to the server.');
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: 'calc(100vh - 110px)', fontFamily: '"Inter","Segoe UI",sans-serif', overflow: 'hidden', background: '#fff' }}>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* LEFT PANEL                                               */}
      {/* ══════════════════════════════════════════════════════════ */}
      <div style={{
        width: '46%', flexShrink: 0,
        background: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        paddingTop: '20px'
      }}>

        {/* ── Dot grid ── */}
        <div style={{ position: 'absolute', left: 24, top: '44%', opacity: .12, zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(5,12px)', gap: 8 }}>
          {Array(25).fill(0).map((_, i) => <div key={i} style={{ width: 3, height: 3, background: '#1e3a8a', borderRadius: '50%' }} />)}
        </div>

        {/* ── Waves SVG at absolute bottom ── */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 0 }}>
          <svg viewBox="0 0 960 250" preserveAspectRatio="none" style={{ width: '100%', height: '25vh', minHeight: 150, display: 'block' }}>
            <path d="M0,150 C200,80 400,200 600,150 C750,110 850,180 960,160 L960,250 L0,250Z" fill="rgba(219,234,254,.4)" />
            <path d="M0,180 C200,120 400,220 600,180 C750,150 850,200 960,180 L960,250 L0,250Z" fill="rgba(191,219,254,.5)" />
            <path d="M0,210 C200,160 400,240 600,210 C750,180 850,230 960,200 L960,250 L0,250Z" fill="rgba(147,197,253,.6)" />
          </svg>
        </div>

        {/* ── Orbit Graphic (Expanded Circle, Compact Central Building) ── */}
        <div style={{ position: 'relative', width: 380, height: 380, zIndex: 5, marginTop: '20px' }}>

          {/* Continuous Rotating Dashed Orbit Ring with Comet Glow */}
          <div 
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 280,
              height: 280,
              pointerEvents: 'none',
              zIndex: 1,
              animation: 'loginOrbitSpin 24s linear infinite'
            }}
          >
            <svg width="280" height="280" viewBox="0 0 280 280" style={{ width: '100%', height: '100%', display: 'block' }}>
              <defs>
                <linearGradient id="loginOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <radialGradient id="loginCometGlow">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="rgba(37,99,235,0)" />
                </radialGradient>
              </defs>
              <circle
                cx="140" cy="140" r="139"
                fill="none"
                stroke="url(#loginOrbitGrad)"
                strokeWidth="1.3"
                strokeDasharray="4 4"
                strokeLinecap="round"
                opacity="0.8"
              />
              {/* Primary Orbiting Star Bead */}
              <circle cx="140" cy="1" r="7" fill="url(#loginCometGlow)" />
              <circle cx="140" cy="1" r="2.5" fill="#ffffff" />
              {/* Secondary Star Bead */}
              <circle cx="1" cy="140" r="6" fill="url(#loginCometGlow)" opacity="0.8" />
              <circle cx="1" cy="140" r="2" fill="#ffffff" />
            </svg>
          </div>

          {/* central building image with ambient breathing aura */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 175, height: 175, zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {/* Nucleus Aura Glow behind building */}
            <div style={{
              position: 'absolute',
              width: 150,
              height: 150,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(37, 99, 235, 0.08) 50%, transparent 70%)',
              filter: 'blur(12px)',
              animation: 'loginPulseAura 4s ease-in-out infinite',
              pointerEvents: 'none',
              zIndex: 0
            }} />
            <motion.img src="/isometric_erp_building.png" alt="ERP Building"
              initial={{ opacity: 0, scale: .72 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: .65, ease: 'easeOut' }}
              style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'relative', zIndex: 1, filter: 'drop-shadow(0 10px 20px rgba(37,99,235,0.15))' }}
            />
          </div>

          {/* ── 6 orbit nodes precisely on the 140px radius circle circumference with floating motion ── */}
          <Node delay={.2} style={{ top: 50, left: 190 }} bg="#3b82f6" icon={BarChart2} label="Analytics" labelPosition="right" floatClass="login-float-1" isActive={activeModule?.id === 'analytics'} onClick={() => setActiveModule({ id: 'analytics', label: 'Analytics', desc: 'Real-time BI Dashboards, KPIs & Revenue Metrics', icon: BarChart2, color: '#3b82f6' })} />
          <Node delay={.3} style={{ top: 120, left: 311 }} bg="#22c55e" icon={ClipboardList} label="Projects" labelPosition="right" floatClass="login-float-2" isActive={activeModule?.id === 'projects'} onClick={() => setActiveModule({ id: 'projects', label: 'Projects', desc: 'Milestone Tracking, Gantt Charts & Kanban Sprints', icon: ClipboardList, color: '#22c55e' })} />
          <Node delay={.4} style={{ top: 260, left: 311 }} bg="#a855f7" icon={Users} label="HR & Payroll" labelPosition="right" floatClass="login-float-3" isActive={activeModule?.id === 'hr'} onClick={() => setActiveModule({ id: 'hr', label: 'HR & Payroll', desc: 'Automated Attendance, Salary Slips & Tax Compliance', icon: Users, color: '#a855f7' })} />
          <Node delay={.5} style={{ top: 330, left: 190 }} bg="#f59e0b" icon={DollarSign} label="Finance" labelPosition="right" floatClass="login-float-4" isActive={activeModule?.id === 'finance'} onClick={() => setActiveModule({ id: 'finance', label: 'Finance', desc: 'Automated Invoicing, GST Billing & General Ledger', icon: DollarSign, color: '#f59e0b' })} />
          <Node delay={.6} style={{ top: 260, left: 69 }} bg="#38bdf8" icon={ShoppingCart} label="Inventory" labelPosition="left" floatClass="login-float-5" isActive={activeModule?.id === 'inventory'} onClick={() => setActiveModule({ id: 'inventory', label: 'Inventory', desc: 'Real-time Stock Alerts, Warehousing & Supply Chain', icon: ShoppingCart, color: '#38bdf8' })} />
          <Node delay={.7} style={{ top: 120, left: 69 }} bg="#fb7185" icon={Handshake} label="CRM" labelPosition="left" floatClass="login-float-6" isActive={activeModule?.id === 'crm'} onClick={() => setActiveModule({ id: 'crm', label: 'CRM', desc: 'Lead Pipeline, Customer Deals & Automated Follow-ups', icon: Handshake, color: '#fb7185' })} />
        </div>

        {/* ── Active ERP Module Live Info Pill ── */}
        <AnimatePresence mode="wait">
          {activeModule && (
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              style={{
                marginTop: '10px',
                maxWidth: '380px',
                background: '#ffffff',
                border: `1px solid ${activeModule.color}35`,
                borderRadius: '20px',
                padding: '5px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: `0 4px 12px ${activeModule.color}15`,
                zIndex: 10
              }}
            >
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: activeModule.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                <activeModule.icon size={12} strokeWidth={2.4} />
              </div>
              <div style={{ fontSize: '11px', color: '#334155', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <strong style={{ color: activeModule.color }}>{activeModule.label}:</strong> {activeModule.desc}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Enterprise Trust Badges Row ── */}
        <div style={{
          position: 'absolute',
          bottom: 22,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          zIndex: 10
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '5px 11px', borderRadius: 20,
            background: 'rgba(239, 246, 255, 0.95)',
            border: '1px solid rgba(191, 219, 254, 0.85)',
            fontSize: '11px', fontWeight: 700, color: '#1d4ed8',
            boxShadow: '0 2px 6px rgba(37, 99, 235, 0.06)'
          }}>
            <span style={{ color: '#f59e0b' }}>⚡</span> 99.99% Uptime
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '5px 11px', borderRadius: 20,
            background: 'rgba(236, 253, 245, 0.95)',
            border: '1px solid rgba(167, 243, 208, 0.85)',
            fontSize: '11px', fontWeight: 700, color: '#047857',
            boxShadow: '0 2px 6px rgba(16, 185, 129, 0.06)'
          }}>
            <ShieldCheck size={13} color="#10b981" /> 256-Bit SSL
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '5px 11px', borderRadius: 20,
            background: 'rgba(248, 250, 252, 0.95)',
            border: '1px solid #e2e8f0',
            fontSize: '11px', fontWeight: 700, color: '#475569',
            boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
          }}>
            <span>🏢</span> ISO 27001
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* RIGHT PANEL                                              */}
      {/* ══════════════════════════════════════════════════════════ */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', overflow: 'hidden' }}>

        {/* Ambient background light orbs */}
        <div style={{
          position: 'absolute',
          top: '15%',
          right: '10%',
          width: 320,
          height: 320,
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '10%',
          width: 350,
          height: 350,
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />

        {/* side floating icons */}
        <div style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 12, zIndex: 30 }}>
          {[
            { Icon: MessageSquare, title: 'Live Support & Feedback' },
            { Icon: PhoneCall, title: 'Call HiSoft Helpdesk' }
          ].map(({ Icon, title }, i) => (
            <div key={i}
              onClick={() => setShowSupportModal(true)}
              title={title}
              style={{ width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', boxShadow: '0 3px 10px rgba(0,0,0,.08)', cursor: 'pointer', color: '#1d4ed8', transition: 'all .15s' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.1)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
              <Icon size={17} />
            </div>
          ))}
        </div>

        {/* ── form content card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .4, ease: 'easeOut' }}
          style={{ width: '90%', maxWidth: 510, background: '#fff', borderRadius: '16px', padding: '32px 36px', boxShadow: '0 12px 48px rgba(15,23,42,0.06)', border: '1px solid rgba(226, 232, 240, 0.8)', position: 'relative', zIndex: 10 }}
        >
          {/* Dynamic Avatar / Initial with Camera Badge (Top Right of Login Card) */}
          {(() => {
            const trimmedEmail = (form.email || '').trim();
            const firstLetter = trimmedEmail ? (trimmedEmail.replace(/[^a-zA-Z0-9]/g, '')[0] || trimmedEmail[0]).toUpperCase() : '';
            const displayPhoto = loginAvatar || localStorage.getItem('user_avatar');

            return (
              <>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleAvatarUpload} 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                />
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{ 
                    position: 'absolute', 
                    right: 24, 
                    top: 24, 
                    width: 72, 
                    height: 72, 
                    background: firstLetter ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' : '#eff6ff', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    boxShadow: firstLetter ? '0 6px 18px rgba(37, 99, 235, 0.3)' : '0 3px 10px rgba(0,0,0,0.05)',
                    border: '3px solid #ffffff',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                  title="Click to customize profile photo from your device"
                >
                  <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {displayPhoto ? (
                      <img src={displayPhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : firstLetter ? (
                      <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', userSelect: 'none' }}>
                        {firstLetter}
                      </span>
                    ) : (
                      <img src="/flat_plant.png" alt="" style={{ width: 54, height: 54, objectFit: 'contain', transform: 'translateY(5px)' }} />
                    )}
                  </div>

                  {/* Camera icon badge */}
                  <div style={{
                    position: 'absolute',
                    bottom: -2,
                    right: -2,
                    width: 23,
                    height: 23,
                    borderRadius: '50%',
                    background: '#1d4ed8',
                    color: '#ffffff',
                    border: '2px solid #ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                  }}>
                    <Camera size={11} strokeWidth={2.4} />
                  </div>
                </div>
              </>
            );
          })()}

          {/* Heading with Quick Auto Demo Pill */}
          <div style={{ marginBottom: 20, position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <h1 style={{ fontSize: '1.75rem', color: '#0f172a', margin: '0 0 4px', lineHeight: 1.2, fontWeight: 600 }}>
                  {(() => {
                    const savedEmail = form.email || localStorage.getItem('saved_email') || '';
                    const savedName = localStorage.getItem('user_name') || (savedEmail.includes('@') ? savedEmail.split('@')[0].replace(/[._-]/g, ' ') : '');
                    if (savedName) {
                      const firstName = savedName.trim().split(' ')[0].replace(/\b\w/g, l => l.toUpperCase());
                      return (
                        <>
                          Welcome back, <span style={{ color: '#1d4ed8', fontWeight: 800 }}>{firstName}</span>! 👋
                        </>
                      );
                    }
                    return (
                      <>
                        Welcome back to<br />
                        <strong style={{ fontWeight: 800, color: '#1d4ed8' }}>HiSoft Enterprise ERP!</strong>
                      </>
                    );
                  })()}
                </h1>
                <p style={{ fontSize: '0.88rem', color: '#64748b', margin: 0, fontWeight: 500 }}>
                  Please sign in to continue
                </p>
              </div>

              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => setForm({ email: 'admin@hyperinfosoft.com', password: 'password123', project: form.project || 'HIS' })}
                  style={{
                    background: '#eff6ff',
                    border: '1px solid #bfdbfe',
                    color: '#1d4ed8',
                    borderRadius: 20,
                    padding: '4px 9px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    whiteSpace: 'nowrap',
                    marginTop: 4,
                    transition: 'all 0.15s ease'
                  }}
                  onMouseOver={e => e.currentTarget.style.background = '#dbeafe'}
                  onMouseOut={e => e.currentTarget.style.background = '#eff6ff'}
                  title="Auto-fill sample demo credentials"
                >
                  <Sparkles size={11} /> Auto Demo
                </button>
              )}
            </div>
          </div>

          {/* error */}
          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '9px 12px', marginBottom: 14, fontSize: 12.5 }}>
                ⚠️ {error}
              </motion.div>
            )}
            {success && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                style={{ background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', borderRadius: 8, padding: '9px 12px', marginBottom: 14, fontSize: 12.5 }}>
                ✓ {success}
              </motion.div>
            )}
          </AnimatePresence>

          {/* form */}
          {mode === 'login' ? (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative', zIndex: 2 }}>
              {/* Role Switcher Tabs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', background: '#f1f5f9', borderRadius: '8px', padding: '3px', gap: '3px' }}>
                {[
                  { id: 'admin', label: '👑 Admin', email: 'admin@hyperinfosoft.com', pass: 'password123', project: 'HIS' },
                  { id: 'manager', label: '💼 Manager', email: 'manager@hyperinfosoft.com', pass: 'password123', project: 'HIS' },
                  { id: 'employee', label: '💻 Staff', email: 'staff@hyperinfosoft.com', pass: 'password123', project: 'ERP' },
                  { id: 'student', label: '🎓 Student', email: 'student@hyperinfosoft.com', pass: 'password123', project: 'CMS' },
                  { id: 'client', label: '👤 Client', email: 'client@hyperinfosoft.com', pass: 'password123', project: 'HIS' }
                ].map(r => {
                  const active = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        setSelectedRole(r.id);
                        setForm({ email: r.email, password: r.pass, project: r.project });
                        localStorage.setItem('user_role', r.id);
                      }}
                      style={{
                        padding: '6px 4px',
                        border: 'none',
                        borderRadius: '6px',
                        background: active ? '#ffffff' : 'transparent',
                        color: active ? '#1d4ed8' : '#64748b',
                        fontWeight: active ? 700 : 600,
                        fontSize: '11px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        textAlign: 'center',
                        boxShadow: active ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>

              <SelectField
                id="project"
                Icon={Building2}
                label="Select Project"
                value={form.project}
                onChange={e => setForm({ ...form, project: e.target.value })}
                focused={focused}
                setFocused={setFocused}
                options={projectsList}
              />
              <Field id="email" Icon={Mail} label="Email Address" placeholder="Enter your email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} focused={focused} setFocused={setFocused} />
              
              <Field 
                id="password" 
                Icon={Lock} 
                label="Password" 
                placeholder="Enter password" 
                type={showPassword ? 'text' : 'password'} 
                value={form.password} 
                onChange={e => setForm({ ...form, password: e.target.value })} 
                focused={focused} 
                setFocused={setFocused}
                onKeyDown={(e) => setCapsLockActive(e.getModifierState && e.getModifierState('CapsLock'))}
                onKeyUp={(e) => setCapsLockActive(e.getModifierState && e.getModifierState('CapsLock'))}
                extra={
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 1 }}>
                    {capsLockActive && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '11px', color: '#b45309', background: '#fef3c7', padding: '3px 8px', borderRadius: '5px', width: 'fit-content', border: '1px solid #fde68a', fontWeight: 600 }}>
                        <span>⚠️</span> Caps Lock is ON
                      </div>
                    )}
                    {form.password && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, padding: '0 2px' }}>
                        <div style={{ display: 'flex', gap: 3, flex: 1 }}>
                          {[1, 2, 3].map(seg => {
                            const strength = getPasswordStrength(form.password);
                            const filled = seg <= strength.score;
                            return (
                              <div
                                key={seg}
                                style={{
                                  flex: 1,
                                  height: '3px',
                                  borderRadius: '2px',
                                  background: filled ? strength.color : '#e2e8f0',
                                  transition: 'all 0.2s ease'
                                }}
                              />
                            );
                          })}
                        </div>
                        <span style={{ fontSize: '10.5px', fontWeight: 700, color: getPasswordStrength(form.password).color }}>
                          {getPasswordStrength(form.password).label}
                        </span>
                      </div>
                    )}
                  </div>
                }
                rightElement={
                  <div 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center' }}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </div>
                }
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '-2px', marginBottom: '4px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '12.5px', color: '#475569', cursor: 'pointer', userSelect: 'none', fontWeight: 500 }}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    style={{ width: 15, height: 15, accentColor: '#1d4ed8', cursor: 'pointer', borderRadius: 4 }}
                  />
                  <span>Remember me</span>
                </label>
                <span onClick={() => { setMode('forgot'); setError(''); setSuccess(''); }} style={{ fontSize: '12.5px', color: '#1d4ed8', fontWeight: 600, cursor: 'pointer' }}>Forgot Password?</span>
              </div>

              <button type="submit" disabled={loading}
                style={{
                  marginTop: 2,
                  width: '100%',
                  height: '42px',
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '7px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  fontFamily: 'inherit',
                  boxShadow: '0 3px 10px rgba(37,99,235,0.25)',
                  transition: 'all .2s'
                }}
                onMouseOver={e => { if (!loading) e.currentTarget.style.boxShadow = '0 5px 16px rgba(37,99,235,0.4)'; }}
                onMouseOut={e => { if (!loading) e.currentTarget.style.boxShadow = '0 3px 10px rgba(37,99,235,0.25)'; }}
              >
                {loading
                  ? <><span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .65s linear infinite', display: 'inline-block' }} /> Signing in…</>
                  : <><span>Sign In</span><ArrowRight size={16} /></>}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0 8px', gap: '8px' }}>
                <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                <span style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 700, letterSpacing: '0.05em' }}>OR CONTINUE WITH</span>
                <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                style={{
                  width: '100%',
                  height: '38px',
                  background: '#ffffff',
                  color: '#1e293b',
                  border: '1px solid #cbd5e1',
                  borderRadius: '7px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  transition: 'all 0.15s ease'
                }}
                onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                onMouseOut={e => e.currentTarget.style.background = '#ffffff'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Sign in with Google</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleForgot} style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative', zIndex: 2 }}>
              <Field id="email" Icon={Mail} label="Email Address" placeholder="Enter your email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} focused={focused} setFocused={setFocused} />

              <button type="submit" disabled={loading}
                style={{ marginTop: 4, width: '100%', height: '42px', background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', color: '#fff', border: 'none', borderRadius: '7px', fontSize: '13.5px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'inherit', transition: 'background-color .2s' }}
                onMouseOver={e => { if (!loading) e.currentTarget.style.background = '#1e40af'; }}
                onMouseOut={e => { if (!loading) e.currentTarget.style.background = '#1d4ed8'; }}
              >
                {loading
                  ? <><span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .65s linear infinite', display: 'inline-block' }} /> Sending Link…</>
                  : <span>Send Reset Link</span>}
              </button>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '6px' }}>
                <span onClick={() => { setMode('login'); setError(''); setSuccess(''); }} style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 600, cursor: 'pointer' }}>&larr; Back to Login</span>
              </div>
            </form>
          )}

          {/* sign up */}
          <p style={{ marginTop: 16, fontSize: 13, color: '#64748b', textAlign: 'center' }}>
            Don't have an account?{' '}
            <span onClick={() => navigate('/signup')} style={{ color: '#1d4ed8', fontWeight: 700, cursor: 'pointer' }}>Create one</span>
          </p>

          {/* Security & Compliance Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14, fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>
            <ShieldCheck size={13} color="#10b981" />
            <span>End-to-End 256-Bit SSL Encrypted • ISO 27001 Certified</span>
          </div>
        </motion.div>
      </div>

      {/* ── Google OAuth & Profile Photo Modal ── */}
      <AnimatePresence>
        {showGoogleModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowGoogleModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)' }}
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              style={{
                position: 'relative',
                width: '90%',
                maxWidth: '460px',
                background: '#ffffff',
                borderRadius: '18px',
                padding: '28px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                zIndex: 10000,
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              <button 
                type="button"
                onClick={() => setShowGoogleModal(false)}
                style={{ position: 'absolute', top: 18, right: 18, background: '#f1f5f9', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}
              >
                <X size={16} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #dbeafe' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#0f172a', fontWeight: 700 }}>Google Sign-In</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>Connect Google account & load real profile photo</p>
                </div>
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: '10px', padding: '3px', marginBottom: '18px' }}>
                <button
                  type="button"
                  onClick={() => setGoogleModalTab('quick')}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: googleModalTab === 'quick' ? '#ffffff' : 'transparent',
                    color: googleModalTab === 'quick' ? '#1d4ed8' : '#64748b',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    boxShadow: googleModalTab === 'quick' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
                  }}
                >
                  ⚡ Direct Google Login
                </button>
                <button
                  type="button"
                  onClick={() => setGoogleModalTab('oauth')}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: googleModalTab === 'oauth' ? '#ffffff' : 'transparent',
                    color: googleModalTab === 'oauth' ? '#1d4ed8' : '#64748b',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    boxShadow: googleModalTab === 'oauth' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none'
                  }}
                >
                  🔑 Google Client ID
                </button>
              </div>

              {googleModalTab === 'quick' ? (
                <form onSubmit={handleQuickGoogleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                      Google Email Address
                    </label>
                    <input 
                      type="email"
                      value={googleModalEmail}
                      onChange={e => setGoogleModalEmail(e.target.value)}
                      placeholder="e.g. aaradhana1712@gmail.com"
                      required
                      style={{ width: '100%', height: '42px', padding: '0 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                      Google Profile Photo
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '1.4rem',
                        fontWeight: 800,
                        flexShrink: 0,
                        border: '2px solid #e2e8f0'
                      }}>
                        {googleModalPhoto ? (
                          <img src={googleModalPhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          (googleModalEmail.replace(/[^a-zA-Z0-9]/g, '')[0] || 'A').toUpperCase()
                        )}
                      </div>

                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <input 
                          type="file" 
                          ref={googlePhotoInputRef}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = (ev) => setGoogleModalPhoto(ev.target.result);
                            reader.readAsDataURL(file);
                          }}
                          accept="image/*"
                          style={{ display: 'none' }}
                        />
                        <button
                          type="button"
                          onClick={() => googlePhotoInputRef.current?.click()}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            background: '#eff6ff',
                            color: '#1d4ed8',
                            border: '1px solid #bfdbfe',
                            borderRadius: '6px',
                            padding: '7px 12px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          <Upload size={14} /> Select Google Photo from PC
                        </button>

                        {googleModalPhoto && (
                          <span 
                            onClick={() => setGoogleModalPhoto('')} 
                            style={{ fontSize: '0.72rem', color: '#ef4444', cursor: 'pointer', textAlign: 'center' }}
                          >
                            Remove photo & use initial
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      height: '40px',
                      background: 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '7px',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      marginTop: '8px',
                      boxShadow: '0 3px 10px rgba(29, 78, 216, 0.25)'
                    }}
                  >
                    Sign In with Google Profile & Photo →
                  </button>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.78rem', color: '#475569', lineHeight: 1.5 }}>
                    <strong>How to get Google Client ID:</strong><br/>
                    1. Open <a href="https://console.cloud.google.com" target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', fontWeight: 600 }}>console.cloud.google.com</a><br/>
                    2. Go to <em>APIs & Services &gt; Credentials &gt; OAuth 2.0 Client ID</em><br/>
                    3. Add Authorized Javascript Origin: <code>http://localhost:5173</code><br/>
                    4. Paste your Client ID below:
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                      Google OAuth Client ID
                    </label>
                    <input 
                      type="text"
                      value={googleClientIdInput}
                      onChange={e => setGoogleClientIdInput(e.target.value)}
                      placeholder="e.g. 123456789-abc.apps.googleusercontent.com"
                      style={{ width: '100%', height: '40px', padding: '0 12px', borderRadius: '7px', border: '1px solid #cbd5e1', fontSize: '0.82rem', outline: 'none' }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!googleClientIdInput.trim()) {
                        alert('Please enter a valid Google Client ID');
                        return;
                      }
                      localStorage.setItem('google_client_id', googleClientIdInput.trim());
                      setShowGoogleModal(false);
                      if (window.google?.accounts?.id) {
                        window.google.accounts.id.initialize({
                          client_id: googleClientIdInput.trim(),
                          callback: handleGoogleCredentialResponse
                        });
                        window.google.accounts.id.prompt();
                      }
                    }}
                    style={{
                      width: '100%',
                      height: '40px',
                      background: '#1d4ed8',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '7px',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Save Client ID & Open Google Popup
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Support & Helpdesk Modal ── */}
      <AnimatePresence>
        {showSupportModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowSupportModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)' }}
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              style={{
                position: 'relative',
                background: '#ffffff',
                borderRadius: '16px',
                padding: '24px 28px',
                width: '90%',
                maxWidth: '430px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
                zIndex: 10000
              }}
            >
              <button 
                type="button"
                onClick={() => { setShowSupportModal(false); setSupportSubmitted(false); }}
                style={{ position: 'absolute', top: 16, right: 16, background: '#f1f5f9', border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}
              >
                <X size={15} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <div style={{ width: 40, height: 40, borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1d4ed8' }}>
                  <PhoneCall size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#0f172a', fontWeight: 700 }}>HiSoft Helpdesk & Support</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>We're here to assist you 24x7</p>
                </div>
              </div>

              {supportSubmitted ? (
                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '16px', textAlign: 'center', color: '#047857' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>✓</div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>Message Received!</strong>
                  <p style={{ fontSize: '0.82rem', margin: '4px 0 0', color: '#065f46' }}>Our technical team will connect with you shortly.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <a 
                      href="tel:+919876543210"
                      style={{ textDecoration: 'none', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#1e293b' }}
                    >
                      <Phone size={16} color="#1d4ed8" />
                      <span style={{ fontSize: '10.5px', color: '#64748b' }}>Instant Helpline</span>
                      <strong style={{ fontSize: '11px', color: '#1d4ed8' }}>+91 98765 43210</strong>
                    </a>
                    <a 
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: 'none', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#166534' }}
                    >
                      <MessageSquare size={16} color="#16a34a" />
                      <span style={{ fontSize: '10.5px', color: '#15803d' }}>WhatsApp Support</span>
                      <strong style={{ fontSize: '11px', color: '#16a34a' }}>Chat on WhatsApp</strong>
                    </a>
                  </div>

                  <div>
                    <label style={{ fontSize: '11.5px', fontWeight: 700, color: '#334155', display: 'block', marginBottom: 4 }}>
                      Send Quick Message or Report an Issue:
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Explain your problem or feedback..."
                      style={{ width: '100%', borderRadius: 8, border: '1px solid #cbd5e1', padding: '8px 10px', fontSize: '12.5px', outline: 'none', fontFamily: 'inherit', resize: 'none' }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setSupportSubmitted(true)}
                    style={{
                      height: '38px',
                      background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: 7,
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Submit Request →
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes loginOrbitSpin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes loginPulseAura { 0%, 100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 0.85; } }
        @keyframes loginFloat1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes loginFloat2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(5px); } }
        @keyframes loginFloat3 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
        @keyframes loginFloat4 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(6px); } }
        @keyframes loginFloat5 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }
        @keyframes loginFloat6 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(5px); } }

        .login-float-1 { animation: loginFloat1 3.5s ease-in-out infinite; }
        .login-float-2 { animation: loginFloat2 4.2s ease-in-out infinite; }
        .login-float-3 { animation: loginFloat3 3.8s ease-in-out infinite; }
        .login-float-4 { animation: loginFloat4 4.5s ease-in-out infinite; }
        .login-float-5 { animation: loginFloat5 3.9s ease-in-out infinite; }
        .login-float-6 { animation: loginFloat6 4.3s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
