import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Globe, Phone, ArrowRight,
  MessageSquare, PhoneCall, BarChart2,
  ClipboardList, Users, DollarSign,
  ShoppingCart, Handshake, Megaphone, X, ChevronDown, User, Mail, Lock
} from 'lucide-react';

const SelectField = ({ id, Icon, label, value, onChange, options, focused, setFocused }) => {
  const on = focused === id;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', height: '60px',
      border: `1px solid ${on ? '#2563eb' : '#e2e8f0'}`,
      borderRadius: '8px', background: '#fff', overflow: 'hidden',
      boxShadow: on ? '0 0 0 3px rgba(37,99,235,.1)' : 'none',
      transition: 'all .2s'
    }}>
      <div style={{ width: '56px', height: '100%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0, borderRight: '1px solid #e2e8f0' }}>
        <Icon size={20} strokeWidth={1.5} />
      </div>
      <div style={{ flex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2px', height: '100%' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: '#0f172a', lineHeight: 1 }}>
          {label}
        </span>
        <select
          id={id} value={value}
          onFocus={() => setFocused(id)} onBlur={() => setFocused('')}
          onChange={onChange}
          style={{ border: 'none', background: 'transparent', padding: 0, fontSize: '14px', color: '#0f172a', outline: 'none', width: '100%', fontFamily: 'inherit', fontWeight: '600', cursor: 'pointer' }}
        >
          <option value="">-- No specific project --</option>
          {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
    </div>
  );
};

const Field = ({ id, Icon, label, placeholder, value, onChange, type = 'text', focused, setFocused }) => {
  const on = focused === id;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', height: '60px',
      border: `1px solid ${on ? '#2563eb' : '#e2e8f0'}`,
      borderRadius: '8px', background: '#fff', overflow: 'hidden',
      boxShadow: on ? '0 0 0 3px rgba(37,99,235,.1)' : 'none',
      transition: 'all .2s'
    }}>
      <div style={{ width: '56px', height: '100%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0, borderRight: '1px solid #e2e8f0' }}>
        <Icon size={20} strokeWidth={1.5} />
      </div>
      <div style={{ flex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2px', height: '100%' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: '#0f172a', lineHeight: 1 }}>
          {label} <span style={{ color: '#ef4444' }}>*</span>
        </span>
        <input
          id={id} type={type} placeholder={placeholder} value={value}
          onFocus={() => setFocused(id)} onBlur={() => setFocused('')}
          onChange={onChange}
          style={{ border: 'none', background: 'transparent', padding: 0, fontSize: '14px', color: '#64748b', outline: 'none', width: '100%', fontFamily: 'inherit' }}
        />
      </div>
    </div>
  );
};

const Node = ({ delay, style, bg, icon: NodeIcon, label, labelPosition = 'right' }) => (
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
    {/* Label on left side of circle */}
    {labelPosition === 'left' && (
      <span style={{
        position: 'absolute',
        right: '54px',
        fontSize: '13px',
        fontWeight: '600',
        color: '#1e293b',
        whiteSpace: 'nowrap',
        textAlign: 'right'
      }}>
        {label}
      </span>
    )}

    {/* Center Circle Icon */}
    <div style={{
      width: '46px', height: '46px', borderRadius: '50%', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 4px 14px rgba(0,0,0,.12)', color: '#fff', border: '3px solid #fff',
      flexShrink: 0
    }}>
      <NodeIcon size={18} />
    </div>

    {/* Label on right side of circle */}
    {labelPosition === 'right' && (
      <span style={{
        position: 'absolute',
        left: '54px',
        fontSize: '13px',
        fontWeight: '600',
        color: '#1e293b',
        whiteSpace: 'nowrap',
        textAlign: 'left'
      }}>
        {label}
      </span>
    )}
  </motion.div>
);

export default function SignupPage() {
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(window.location.search);
  const initialProject = searchParams.get('project') || '';

  const [form, setForm] = useState({ name: '', email: '', password: '', project: initialProject, company_name: '' });
  const [projectsList, setProjectsList] = useState([]);
  const [focused, setFocused] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const backendProjects = data.map(p => ({
            value: p.name,
            label: p.name
          }));
          setProjectsList(backendProjects);
        }
      })
      .catch(err => console.error("Failed to load projects", err));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required.'); return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.'); return;
    }
    setError(''); setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          password_confirmation: form.password,
          project: form.project,
          company_name: form.company_name
        })
      });

      const data = await response.json();

      if (response.ok) {
        setLoading(false);
        navigate(`/verify-email?email=${data.email}`);
      } else {
        setLoading(false);

        let errorMessage = data.message || 'Registration failed';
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

          {/* dashed orbit ring (280px) */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 280, height: 280, border: '1.5px dashed #cbd5e1', borderRadius: '50%', zIndex: 1
          }} />

          {/* central building image (compact: 165x165) */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 165, height: 165, zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <motion.img src="/isometric_erp_building.png" alt="ERP Building"
              initial={{ opacity: 0, scale: .72 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: .65, ease: 'easeOut' }}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>

          {/* ── 6 orbit nodes precisely on the 140px radius circle circumference ── */}
          <Node delay={.2} style={{ top: 50, left: 190 }} bg="#3b82f6" icon={BarChart2} label="Analytics" labelPosition="right" />
          <Node delay={.3} style={{ top: 120, left: 311 }} bg="#22c55e" icon={ClipboardList} label="Projects" labelPosition="right" />
          <Node delay={.4} style={{ top: 260, left: 311 }} bg="#a855f7" icon={Users} label="HR & Payroll" labelPosition="right" />
          <Node delay={.5} style={{ top: 330, left: 190 }} bg="#f59e0b" icon={DollarSign} label="Finance" labelPosition="right" />
          <Node delay={.6} style={{ top: 260, left: 69 }} bg="#38bdf8" icon={ShoppingCart} label="Inventory" labelPosition="left" />
          <Node delay={.7} style={{ top: 120, left: 69 }} bg="#fb7185" icon={Handshake} label="CRM" labelPosition="left" />
        </div>

        {/* ── Feedback button ── */}
        <div style={{ position: 'absolute', bottom: 20, left: 24, zIndex: 20, background: '#1e293b', color: '#fff', borderRadius: 8, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,.15)' }}>
          <MessageSquare size={16} /> Feedback
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* RIGHT PANEL                                              */}
      {/* ══════════════════════════════════════════════════════════ */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', overflow: 'hidden' }}>

        {/* side floating icons */}
        <div style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 16, zIndex: 30 }}>
          {[MessageSquare, PhoneCall].map((Icon, i) => (
            <div key={i}
              style={{ width: 50, height: 50, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,.08)', cursor: 'pointer', color: '#1d4ed8', transition: 'all .15s' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
              <Icon size={22} />
            </div>
          ))}
        </div>

        {/* ── form content card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .4, ease: 'easeOut' }}
          style={{ width: '90%', maxWidth: 520, background: '#fff', borderRadius: '16px', padding: '36px 40px', boxShadow: '0 10px 40px rgba(0,0,0,.04)', position: 'relative', zIndex: 10 }}
        >
          {/* Plant illustration (Top Right of Card) */}
          <div style={{ position: 'absolute', right: 24, top: 24, width: 100, height: 100, background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <img src="/flat_plant.png" alt="" style={{ width: 75, height: 75, objectFit: 'contain', transform: 'translateY(10px)' }} />
          </div>

          {/* heading */}
          <div style={{ marginBottom: 28, position: 'relative', zIndex: 2 }}>
            <h1 style={{ fontSize: '1.9rem', color: '#0f172a', margin: '0 0 10px', lineHeight: 1.2, fontWeight: 500 }}>
              Welcome to<br />
              <strong style={{ fontWeight: 800, color: '#1d4ed8' }}>HiSoft Enterprise ERP!</strong>
            </h1>
            <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0, fontWeight: 500 }}>
              We are glad you're joining us
            </p>
          </div>

          {/* error */}
          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13 }}>
                ⚠️ {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* form */}
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative', zIndex: 2 }}>
            <SelectField
              id="project"
              Icon={Building2}
              label="Select Project (Optional)"
              value={form.project}
              onChange={e => setForm({ ...form, project: e.target.value })}
              focused={focused}
              setFocused={setFocused}
              options={projectsList}
            />
            <Field id="name" Icon={User} label="Full Name" placeholder="Enter your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} focused={focused} setFocused={setFocused} />
            <Field id="email" Icon={Mail} type="email" label="Email Address" placeholder="Enter your email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} focused={focused} setFocused={setFocused} />
            <Field id="company_name" Icon={Building2} label="Company Name / Workspace (Optional)" placeholder="e.g. Tata Motors" value={form.company_name} onChange={e => setForm({ ...form, company_name: e.target.value })} focused={focused} setFocused={setFocused} />
            <Field id="password" Icon={Lock} type="password" label="Password" placeholder="Create a password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} focused={focused} setFocused={setFocused} />

            <button type="submit" disabled={loading}
              style={{ marginTop: 8, width: '100%', height: '48px', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: 'inherit', transition: 'background-color .2s' }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.background = '#1e40af'; }}
              onMouseOut={e => { if (!loading) e.currentTarget.style.background = '#1d4ed8'; }}
            >
              {loading
                ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .65s linear infinite', display: 'inline-block' }} /> Creating…</>
                : <><span>Create Account</span><ArrowRight size={18} /></>}
            </button>
          </form>

          {/* sign in */}
          <p style={{ marginTop: 20, fontSize: 13.5, color: '#64748b' }}>
            Already have an account?{' '}
            <span onClick={() => navigate('/login')} style={{ color: '#1d4ed8', fontWeight: 700, cursor: 'pointer' }}>Sign in</span>
          </p>
        </motion.div>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
