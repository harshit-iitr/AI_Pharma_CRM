import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, 
  Sparkles, CheckCircle2, Building2, LogOut, Globe, 
  ExternalLink, Users, BookOpen, GraduationCap, MessageSquare, LayoutDashboard, Layers
} from 'lucide-react';
import toast from 'react-hot-toast';
import InternshipApplications from '../components/dashboard/InternshipApplications.jsx';
import TrainingManagement from '../components/dashboard/TrainingManagement.jsx';
import LeadsManagement from '../components/dashboard/LeadsManagement.jsx';

export default function AdminPortalPage() {
  const navigate = useNavigate();
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [adminActiveTab, setAdminActiveTab] = useState('internships');

  const [loginForm, setLoginForm] = useState({
    email: 'admin@hyperinfosoft.com',
    password: 'admin123',
    project: 'HIS'
  });

  useEffect(() => {
    checkAdminAuth();
  }, []);

  const checkAdminAuth = () => {
    const token = localStorage.getItem('access_token');
    const storedUser = localStorage.getItem('admin_user_data');
    if (token) {
      setIsAdminLoggedIn(true);
      if (storedUser) {
        try { setAdminUser(JSON.parse(storedUser)); } catch (e) {}
      }
    } else {
      setIsAdminLoggedIn(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      setError('Please provide admin email and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(loginForm)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('admin_user_data', JSON.stringify(data.user));
        setIsAdminLoggedIn(true);
        setAdminUser(data.user);
        toast.success(`Welcome to Admin Portal, ${data.user?.name || 'Administrator'}!`);
      } else {
        const msg = data.message || (data.errors ? Object.values(data.errors)[0][0] : 'Admin login failed');
        setError(msg);
        toast.error(msg);
      }
    } catch (err) {
      setError('Failed to connect to backend server.');
      toast.error('Connection failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('admin_user_data');
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    toast.success('Admin logged out successfully');
  };

  // If not logged in as Admin, show clean Corporate Admin Login
  if (!isAdminLoggedIn) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0b192c 0%, #1e3e62 50%, #000000 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 20px',
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif"
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          style={{
            maxWidth: '460px',
            width: '100%',
            background: '#ffffff',
            borderRadius: '24px',
            padding: '36px 32px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
            position: 'relative'
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(2, 132, 199, 0.35)',
              marginBottom: '14px'
            }}>
              <ShieldCheck size={30} />
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
              Company Admin Portal
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#64748b', margin: 0 }}>
              Hyper InfoSoft Technologies • Internal Management Suite
            </p>
          </div>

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
              marginBottom: '18px'
            }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                ADMIN USERNAME / EMAIL *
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
                  placeholder="admin@hyperinfosoft.com"
                  value={loginForm.email}
                  onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '0.9rem', color: '#0f172a', width: '100%' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                MASTER PASSWORD *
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
                  placeholder="Enter administrator password"
                  value={loginForm.password}
                  onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                  style={{ border: 'none', outline: 'none', fontSize: '0.9rem', color: '#0f172a', width: '100%' }}
                />
              </div>
            </div>

            {/* Quick prefill helper */}
            <div style={{
              background: '#f0f9ff',
              border: '1px solid #bae6fd',
              borderRadius: '8px',
              padding: '8px 12px',
              fontSize: '0.76rem',
              color: '#0369a1',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span>Default Admin: <strong>admin@hyperinfosoft.com</strong></span>
              <button
                type="button"
                onClick={() => setLoginForm({ email: 'admin@hyperinfosoft.com', password: 'admin123', project: 'HIS' })}
                style={{ background: 'none', border: 'none', color: '#0284c7', fontWeight: 800, cursor: 'pointer', textDecoration: 'underline' }}
              >
                Auto-Fill
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: '6px',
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
                boxShadow: '0 4px 15px rgba(2, 132, 199, 0.35)'
              }}
            >
              <span>{loading ? 'Authenticating Admin...' : 'Sign In as Administrator'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{
            marginTop: '22px',
            paddingTop: '16px',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem'
          }}>
            <Link to="/" style={{ color: '#64748b', textDecoration: 'none', fontWeight: 600 }}>
              ← Return to Main Site
            </Link>
            <Link to="/student/login" style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 600 }}>
              Student Portal →
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // When Logged In as Admin: Render full Enterprise Admin Panel
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif"
    }}>
      {/* Admin Top Bar */}
      <div style={{
        background: '#0f172a',
        color: '#fff',
        borderBottom: '1px solid #1e293b',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '12px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: '#0284c7',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Enterprise Admin Workspace</span>
                <span style={{ fontSize: '0.66rem', background: '#16a34a', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                  SECURE MODE
                </span>
              </div>
              <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                Logged in as <strong>{adminUser?.email || 'admin@hyperinfosoft.com'}</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link
              to="/app"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: '#ffffff',
                fontSize: '0.8rem',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.3)'
              }}
            >
              <LayoutDashboard size={15} />
              <span>Launch ERP Suite ↗</span>
            </Link>

            <Link
              to="/"
              target="_blank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#1e293b',
                color: '#e2e8f0',
                fontSize: '0.8rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              <Globe size={15} />
              <span>View Website</span>
            </Link>

            <button
              onClick={handleAdminLogout}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '8px',
                border: '1px solid #dc2626',
                background: 'rgba(220, 38, 38, 0.1)',
                color: '#f87171',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Admin Navigation Module Tabs */}
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          {[
            { id: 'internships', label: 'Internship Desk', icon: <Building2 size={16} /> },
            { id: 'training', label: 'Training & Courses Desk', icon: <GraduationCap size={16} /> },
            { id: 'leads', label: 'Client Inquiries & Leads', icon: <Mail size={16} /> },
          ].map(tab => {
            const isActive = adminActiveTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAdminActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 18px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: isActive ? '3px solid #38bdf8' : '3px solid transparent',
                  color: isActive ? '#38bdf8' : '#94a3b8',
                  fontSize: '0.86rem',
                  fontWeight: isActive ? 800 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Active Admin Management Suite */}
      <div style={{ maxWidth: '1440px', margin: '24px auto', padding: '0 20px' }}>
        {adminActiveTab === 'internships' && <InternshipApplications />}
        {adminActiveTab === 'training' && <TrainingManagement />}
        {adminActiveTab === 'leads' && <LeadsManagement />}
      </div>
    </div>
  );
}
