import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Globe, Phone, ArrowRight,
  MessageSquare, PhoneCall, BarChart2,
  ClipboardList, Users, DollarSign,
  ShoppingCart, Handshake, Megaphone, X, ChevronDown
} from 'lucide-react';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ orgName: '', portalName: '', contact: '' });
  const [focused, setFocused] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!form.orgName || !form.portalName || !form.contact) {
      setError('All fields are required.'); return;
    }
    setError(''); setLoading(true);
    setTimeout(() => { setLoading(false); navigate('/onboarding'); }, 1400);
  };

  /* ── Form field ─────────────────────────────────────────────── */
  const Field = ({ id, Icon, label, placeholder, value, onChange, type = 'text' }) => {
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

  /* ── Orbit node ──────────────────────────────────────────────── */
  const Node = ({ delay, style, bg, icon: NodeIcon, label, labelRight }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: .35, type: 'spring', stiffness: 220 }}
      style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: '12px', ...style }}
    >
      {!labelRight && <span style={{ fontSize: '12px', fontWeight: '500', color: '#1e293b', whiteSpace: 'nowrap' }}>{label}</span>}
      <div style={{
        width: '46px', height: '46px', borderRadius: '50%', background: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 14px rgba(0,0,0,.08)', color: '#fff', border: '3px solid #fff'
      }}>
        <NodeIcon size={18} />
      </div>
      {labelRight && <span style={{ fontSize: '12px', fontWeight: '500', color: '#1e293b', whiteSpace: 'nowrap' }}>{label}</span>}
    </motion.div>
  );

  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div style={{ display: 'flex', width: '100%', height: 'calc(100vh - 110px)', fontFamily: '"Inter","Segoe UI",sans-serif', overflow: 'hidden', background: '#fff' }}>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* LEFT PANEL                                               */}
      {/* ══════════════════════════════════════════════════════════ */}
      <div style={{
        width: '46%', flexShrink: 0,
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2eaf4 100%)',
        position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        paddingTop: '20px'
      }}>

        {/* ── Dot grid ── */}
        <div style={{ position: 'absolute', left: 24, top: '44%', opacity: .1, zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(5,12px)', gap: 8 }}>
          {Array(25).fill(0).map((_,i)=><div key={i} style={{ width: 3, height: 3, background: '#1e3a8a', borderRadius: '50%' }}/>)}
        </div>

        {/* ── Waves SVG at absolute bottom ── */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 0 }}>
          <svg viewBox="0 0 960 250" preserveAspectRatio="none" style={{ width: '100%', height: '25vh', minHeight: 150, display: 'block' }}>
            <path d="M0,150 C200,80 400,200 600,150 C750,110 850,180 960,160 L960,250 L0,250Z" fill="rgba(219,234,254,.4)"/>
            <path d="M0,180 C200,120 400,220 600,180 C750,150 850,200 960,180 L960,250 L0,250Z" fill="rgba(191,219,254,.5)"/>
            <path d="M0,210 C200,160 400,240 600,210 C750,180 850,230 960,200 L960,250 L0,250Z" fill="rgba(147,197,253,.6)"/>
          </svg>
        </div>

        {/* ── Title text ── */}
        <div style={{ textAlign: 'center', zIndex: 10, marginBottom: '20px' }}>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
            <img src="/logo.png" alt="Hyper InfoSoft" style={{ height: '50px', objectFit: 'contain' }} />
          </motion.div>
        </div>

        {/* ── Orbit Graphic ── */}
        <div style={{ position: 'relative', width: 280, height: 280, zIndex: 5, marginTop: '10px' }}>

          {/* dashed orbit ring */}
          <div style={{ position: 'absolute', top: '10%', left: '10%', width: '80%', height: '80%', border: '1.5px dashed #94a3b8', borderRadius: '50%', zIndex: 1 }}/>

          {/* building image */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 220, height: 220, zIndex: 3, mixBlendMode: 'multiply', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.img src="/isometric_erp_building.png" alt="ERP Building"
              initial={{ opacity: 0, scale: .72 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: .65, ease: 'easeOut' }}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>

          {/* ── 6 orbit nodes ── */}
          <Node delay={.2} style={{ top: -5, left: 140, transform: 'translateX(-50%)' }} bg="#3b82f6" icon={BarChart2} label="Analytics" labelRight />
          <Node delay={.3} style={{ top: 60, right: -25 }} bg="#22c55e" icon={ClipboardList} label="Projects" labelRight />
          <Node delay={.4} style={{ bottom: 60, right: -30 }} bg="#a855f7" icon={Users} label="HR & Payroll" labelRight />
          <Node delay={.5} style={{ bottom: -5, left: 140, transform: 'translateX(-50%)' }} bg="#f59e0b" icon={DollarSign} label="Finance" labelRight />
          <Node delay={.6} style={{ bottom: 60, left: -25 }} bg="#38bdf8" icon={ShoppingCart} label="Inventory" />
          <Node delay={.7} style={{ top: 60, left: -20 }} bg="#fb7185" icon={Handshake} label="CRM" />
        </div>

        {/* ── Feedback button ── */}
        <div style={{ position: 'absolute', bottom: 20, left: 24, zIndex: 20, background: '#1e293b', color: '#fff', borderRadius: 8, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,.15)' }}>
          <MessageSquare size={16}/> Feedback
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
              <Icon size={22}/>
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
              Welcome to<br/>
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
            <Field id="orgName" Icon={Building2} label="Organization Name" placeholder="Enter your organization name" value={form.orgName} onChange={e => setForm({ ...form, orgName: e.target.value })} />
            <Field id="portalName" Icon={Globe} label="Portal Name" placeholder="Enter portal name" value={form.portalName} onChange={e => setForm({ ...form, portalName: e.target.value })} />
            <Field id="contact" Icon={Phone} label="Contact Number" placeholder="Enter contact number" type="tel" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />

            <button type="submit" disabled={loading}
              style={{ marginTop: 8, width: '100%', height: '48px', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: 'inherit', transition: 'background-color .2s' }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.background = '#1e40af'; }}
              onMouseOut={e => { if (!loading) e.currentTarget.style.background = '#1d4ed8'; }}
            >
              {loading
                ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .65s linear infinite', display: 'inline-block' }}/> Creating…</>
                : <><span>Create Account</span><ArrowRight size={18}/></>}
            </button>
          </form>

          {/* sign in */}
          <p style={{ marginTop: 20, fontSize: 13.5, color: '#64748b' }}>
            Already have an account?{' '}
            <span onClick={() => navigate('/app')} style={{ color: '#1d4ed8', fontWeight: 700, cursor: 'pointer' }}>Sign in</span>
          </p>
        </motion.div>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
