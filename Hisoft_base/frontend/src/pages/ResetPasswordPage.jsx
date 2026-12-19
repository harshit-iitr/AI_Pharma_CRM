import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';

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

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');

  const [form, setForm] = useState({ password: '', password_confirmation: '' });
  const [focused, setFocused] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.password || !form.password_confirmation) {
      setError('Please fill in both password fields.'); return;
    }
    if (form.password !== form.password_confirmation) {
      setError('Passwords do not match.'); return;
    }

    setError(''); setLoading(true); setSuccess('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email, token, password: form.password, password_confirmation: form.password_confirmation })
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        setSuccess(data.message || 'Password reset successfully.');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        let errorMessage = data.message || 'Failed to reset password.';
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

  if (!token || !email) {
    return (
      <div style={{ padding: '50px', textAlign: 'center', fontFamily: 'sans-serif' }}>
        <h2>Invalid Reset Link</h2>
        <p>Your password reset link is missing or malformed.</p>
        <button onClick={() => navigate('/login')} style={{ padding: '10px 20px', cursor: 'pointer' }}>Go to Login</button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: 'calc(100vh - 110px)', fontFamily: '"Inter","Segoe UI",sans-serif', overflow: 'hidden', background: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} style={{ width: '100%', maxWidth: '420px', position: 'relative' }}>
          
          <div style={{ marginBottom: 28, textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.9rem', color: '#0f172a', margin: '0 0 10px', lineHeight: 1.2, fontWeight: 500 }}>
              Reset Password
            </h1>
            <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0, fontWeight: 500 }}>
              Enter your new password below.
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13 }}>
                ⚠️ {error}
              </motion.div>
            )}
            {success && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                style={{ background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13 }}>
                ✓ {success} Redirecting to login...
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <Field id="password" Icon={Lock} label="New Password" placeholder="Enter new password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} focused={focused} setFocused={setFocused} />
            <Field id="password_confirmation" Icon={Lock} label="Confirm Password" placeholder="Re-enter new password" type="password" value={form.password_confirmation} onChange={e => setForm({ ...form, password_confirmation: e.target.value })} focused={focused} setFocused={setFocused} />

            <button type="submit" disabled={loading}
              style={{ marginTop: 8, width: '100%', height: '48px', background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: 'inherit', transition: 'background-color .2s' }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.background = '#1e40af'; }}
              onMouseOut={e => { if (!loading) e.currentTarget.style.background = '#1d4ed8'; }}
            >
              {loading
                ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .65s linear infinite', display: 'inline-block' }} /> Resetting…</>
                : <span>Reset Password</span>}
            </button>
          </form>

        </motion.div>
      </div>
    </div>
  );
}
