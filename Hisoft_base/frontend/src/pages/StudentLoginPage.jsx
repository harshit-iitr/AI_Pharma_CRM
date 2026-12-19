import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, Mail, Lock, User, BookOpen, 
  ArrowRight, CheckCircle2, AlertCircle, Sparkles, Building2, Phone
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function StudentLoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  // Register form
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    college: '',
    track: 'Full-Stack Web & ERP'
  });

  const TRACKS = [
    'Full-Stack Web & ERP',
    'Python',
    'Java',
    'Cloud & DevOps',
    'AI & Machine Learning'
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      setError('Please enter both email and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/student/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(loginForm)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('student_token', data.token);
        localStorage.setItem('student_user', JSON.stringify(data.student));
        if (data.enrollment) {
          localStorage.setItem('student_enrollment', JSON.stringify(data.enrollment));
        }
        toast.success(`Welcome back, ${data.student.name || 'Student'}!`);
        navigate('/student/dashboard');
      } else {
        const msg = data.message || (data.errors ? Object.values(data.errors)[0][0] : 'Login failed');
        setError(msg);
        toast.error(msg);
      }
    } catch (err) {
      setError('Connection failed. Please ensure the backend server is running.');
      toast.error('Connection failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      setError('Please fill all required fields.');
      return;
    }

    if (registerForm.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/student/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(registerForm)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('student_token', data.token);
        localStorage.setItem('student_user', JSON.stringify(data.student));
        if (data.enrollment) {
          localStorage.setItem('student_enrollment', JSON.stringify(data.enrollment));
        }
        toast.success('Registration successful! Welcome to your Student Portal.');
        navigate('/student/dashboard');
      } else {
        const msg = data.message || (data.errors ? Object.values(data.errors)[0][0] : 'Registration failed');
        setError(msg);
        toast.error(msg);
      }
    } catch (err) {
      setError('Connection failed. Please ensure the backend server is running.');
      toast.error('Connection failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #091e3a 0%, #102a45 50%, #001224 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
      position: 'relative'
    }}>
      {/* Decorative ambient background */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '15%',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(2, 132, 199, 0.25) 0%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '15%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(14, 165, 233, 0.18) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '24px',
          boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.1)',
          padding: '36px 32px',
          position: 'relative',
          zIndex: 1
        }}
      >
        {/* Brand & Portal Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            color: '#fff',
            boxShadow: '0 8px 20px rgba(2, 132, 199, 0.35)',
            marginBottom: '16px'
          }}>
            <GraduationCap size={32} />
          </div>

          <h2 style={{
            fontSize: '1.65rem',
            fontWeight: 800,
            color: '#0f172a',
            margin: '0 0 6px',
            letterSpacing: '-0.02em'
          }}>
            Student Learning Portal
          </h2>
          <p style={{
            fontSize: '0.88rem',
            color: '#64748b',
            margin: 0,
            lineHeight: 1.5
          }}>
            Access verified study materials, lecture notes, video masterclasses, and track progress
          </p>
        </div>

        {/* Tab Toggle: Student Login vs Register */}
        <div style={{
          display: 'flex',
          background: '#f1f5f9',
          borderRadius: '12px',
          padding: '4px',
          marginBottom: '24px'
        }}>
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '9px',
              border: 'none',
              background: mode === 'login' ? '#ffffff' : 'transparent',
              color: mode === 'login' ? '#0284c7' : '#64748b',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: mode === 'login' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            Student Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '9px',
              border: 'none',
              background: mode === 'register' ? '#ffffff' : 'transparent',
              color: mode === 'register' ? '#0284c7' : '#64748b',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: mode === 'register' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            New Student Registration
          </button>
        </div>

        {/* Error notification */}
        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            borderRadius: '10px',
            padding: '10px 14px',
            fontSize: '0.84rem',
            marginBottom: '20px'
          }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {/* MODE 1: LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                STUDENT EMAIL ADDRESS *
              </label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                border: '1.5px solid #cbd5e1',
                borderRadius: '10px',
                padding: '10px 14px',
                background: '#fff'
              }}>
                <Mail size={18} color="#94a3b8" />
                <input
                  type="email"
                  required
                  placeholder="e.g. rahul.sharma@gmail.com"
                  value={loginForm.email}
                  onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                  style={{
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.9rem',
                    color: '#0f172a',
                    width: '100%',
                    background: 'transparent'
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                PASSWORD *
              </label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                border: '1.5px solid #cbd5e1',
                borderRadius: '10px',
                padding: '10px 14px',
                background: '#fff'
              }}>
                <Lock size={18} color="#94a3b8" />
                <input
                  type="password"
                  required
                  placeholder="Enter your student password"
                  value={loginForm.password}
                  onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                  style={{
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.9rem',
                    color: '#0f172a',
                    width: '100%',
                    background: 'transparent'
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 20px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 15px rgba(2, 132, 199, 0.35)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{loading ? 'Signing In...' : 'Sign In to Student Portal'}</span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* MODE 2: REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                FULL NAME *
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '9px 12px', background: '#fff' }}>
                <User size={16} color="#94a3b8" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={registerForm.name}
                  onChange={e => setRegisterForm({ ...registerForm, name: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '0.88rem', color: '#0f172a', width: '100%', background: 'transparent' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                EMAIL ADDRESS *
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '9px 12px', background: '#fff' }}>
                <Mail size={16} color="#94a3b8" />
                <input
                  type="email"
                  required
                  placeholder="e.g. rahul@example.com"
                  value={registerForm.email}
                  onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '0.88rem', color: '#0f172a', width: '100%', background: 'transparent' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                  PASSWORD *
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '9px 10px', background: '#fff' }}>
                  <Lock size={16} color="#94a3b8" />
                  <input
                    type="password"
                    required
                    placeholder="Min 6 chars"
                    value={registerForm.password}
                    onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })}
                    style={{ border: 'none', outline: 'none', fontSize: '0.85rem', color: '#0f172a', width: '100%', background: 'transparent' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                  WHATSAPP / PHONE
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '9px 10px', background: '#fff' }}>
                  <Phone size={16} color="#94a3b8" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={registerForm.phone}
                    onChange={e => setRegisterForm({ ...registerForm, phone: e.target.value })}
                    style={{ border: 'none', outline: 'none', fontSize: '0.85rem', color: '#0f172a', width: '100%', background: 'transparent' }}
                  />
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                SELECT SPECIALIZATION TRACK *
              </label>
              <select
                value={registerForm.track}
                onChange={e => setRegisterForm({ ...registerForm, track: e.target.value })}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: '#0f172a',
                  background: '#fff',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {TRACKS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>
                COLLEGE / UNIVERSITY NAME
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid #cbd5e1', borderRadius: '10px', padding: '9px 12px', background: '#fff' }}>
                <Building2 size={16} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="e.g. IIT Roorkee / Delhi University"
                  value={registerForm.college}
                  onChange={e => setRegisterForm({ ...registerForm, college: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '0.88rem', color: '#0f172a', width: '100%', background: 'transparent' }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 20px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 15px rgba(22, 163, 74, 0.35)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{loading ? 'Creating Account...' : 'Complete Student Registration'}</span>
              <CheckCircle2 size={18} />
            </button>
          </form>
        )}

        {/* Footer info & Company Links */}
        <div style={{
          marginTop: '24px',
          paddingTop: '18px',
          borderTop: '1px solid #f1f5f9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.8rem',
          color: '#64748b'
        }}>
          <Link to="/internship" style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 600 }}>
            ← Back to Internship Page
          </Link>
          <Link to="/admin" style={{ color: '#64748b', textDecoration: 'none', fontWeight: 600 }}>
            Company Admin Portal →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
