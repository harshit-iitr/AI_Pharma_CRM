import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, ArrowRight, RefreshCcw, MailCheck } from 'lucide-react';

export default function EmailVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    const params = new URLSearchParams(location.search);
    const emailParam = params.get('email');
    if (emailParam) {
      setEmail(emailParam);
    } else {
      navigate('/login'); // Redirect to login if no email is provided
    }
  }, [location, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP.');
      return;
    }
    
    setError(''); 
    setSuccess('');
    setLoading(true);
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email, otp })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSuccess('Email verified successfully! Redirecting...');
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('auth_token', data.access_token);
        window.location.href = '/app';
      } else {
        setLoading(false);
        setError(data.message || 'Invalid or expired OTP.');
      }
    } catch (err) {
      setLoading(false);
      setError('Failed to connect to the server.');
    }
  };

  const resendOtp = async () => {
    if (resending) return;
    setError('');
    setSuccess('');
    setResending(true);
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/resend-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSuccess('A new OTP has been sent to your email.');
      } else {
        setError(data.message || 'Failed to resend OTP.');
      }
    } catch (err) {
      setError('Failed to connect to the server.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: 'calc(100vh - 110px)', fontFamily: '"Inter","Segoe UI",sans-serif', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '20px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{ width: '100%', maxWidth: 480, background: '#fff', borderRadius: '16px', padding: '40px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', position: 'relative' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ width: '64px', height: '64px', background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1d4ed8', margin: '0 auto 20px auto' }}>
            <MailCheck size={32} />
          </div>
          <h1 style={{ fontSize: '1.75rem', color: '#0f172a', margin: '0 0 10px', fontWeight: 700 }}>
            Check your email
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
            We've sent a 6-digit verification code to <br />
            <strong style={{ color: '#1e293b' }}>{email}</strong>
          </p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '12px 16px', marginBottom: 20, fontSize: 13.5 }}>
              ⚠️ {error}
            </motion.div>
          )}
          {success && (
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: 8, padding: '12px 16px', marginBottom: 20, fontSize: 13.5 }}>
              ✅ {success}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', height: '64px', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', overflow: 'hidden' }}>
            <div style={{ width: '60px', height: '100%', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', borderRight: '1px solid #e2e8f0' }}>
              <KeyRound size={22} />
            </div>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
              style={{ flex: 1, border: 'none', background: 'transparent', padding: '0 20px', fontSize: '18px', color: '#0f172a', outline: 'none', letterSpacing: '4px', fontFamily: 'monospace', fontWeight: 600 }}
            />
          </div>

          <button type="submit" disabled={loading || otp.length !== 6}
            style={{ width: '100%', height: '52px', background: (loading || otp.length !== 6) ? '#94a3b8' : '#1d4ed8', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: (loading || otp.length !== 6) ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transition: 'all .2s' }}
          >
            {loading ? 'Verifying...' : <>Verify Email <ArrowRight size={18} /></>}
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <p style={{ fontSize: '14px', color: '#64748b' }}>
            Didn't receive the code?{' '}
            <button onClick={resendOtp} disabled={resending} style={{ background: 'none', border: 'none', color: '#1d4ed8', fontWeight: 600, cursor: resending ? 'not-allowed' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', padding: 0 }}>
              {resending ? 'Sending...' : <><RefreshCcw size={14} /> Resend</>}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
