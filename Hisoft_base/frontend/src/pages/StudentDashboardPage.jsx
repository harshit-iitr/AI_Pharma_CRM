import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, BookOpen, Download, FileText, Video, ExternalLink, 
  Search, Filter, CheckCircle2, Clock, Award, ShieldCheck, LogOut, 
  Sparkles, Layers, RefreshCw, FileCheck, AlertCircle, User, Building2
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function StudentDashboardPage() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('materials'); // 'materials' | 'application' | 'certification'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrackFilter, setSelectedTrackFilter] = useState('all');

  useEffect(() => {
    const token = localStorage.getItem('student_token');
    const storedUser = localStorage.getItem('student_user');
    const storedEnrollment = localStorage.getItem('student_enrollment');

    if (!token) {
      toast.error('Please login to access your Student Portal');
      navigate('/student/login');
      return;
    }

    if (storedUser) {
      try { setStudent(JSON.parse(storedUser)); } catch (e) {}
    }
    if (storedEnrollment) {
      try { 
        const parsed = JSON.parse(storedEnrollment);
        setEnrollment(parsed);
        if (parsed.track) {
          setSelectedTrackFilter(parsed.track);
        }
      } catch (e) {}
    }

    fetchDashboardData(token);
  }, []);

  const fetchDashboardData = async (token) => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/student/dashboard-data`, {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        const data = await res.json();
        if (data.student) setStudent(data.student);
        if (data.enrollment) {
          setEnrollment(data.enrollment);
          if (data.enrollment.track && selectedTrackFilter === 'all') {
            setSelectedTrackFilter(data.enrollment.track);
          }
        }
        if (data.materials) setMaterials(data.materials);
      } else if (res.status === 401) {
        localStorage.removeItem('student_token');
        navigate('/student/login');
      } else {
        // Fallback fetch public materials
        fetchPublicMaterials();
      }
    } catch (err) {
      fetchPublicMaterials();
    } finally {
      setLoading(false);
    }
  };

  const fetchPublicMaterials = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/internship/materials`);
      if (res.ok) {
        const data = await res.json();
        if (data.materials) setMaterials(data.materials);
      }
    } catch (e) {}
  };

  const handleLogout = () => {
    localStorage.removeItem('student_token');
    localStorage.removeItem('student_user');
    localStorage.removeItem('student_enrollment');
    toast.success('Logged out successfully');
    navigate('/student/login');
  };

  const filteredMaterials = materials.filter(m => {
    const titleMatch = (m.title || '').toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = (m.short_description || '').toLowerCase().includes(searchQuery.toLowerCase());
    const tagMatch = (m.tags || '').toLowerCase().includes(searchQuery.toLowerCase());
    const trackMatch = selectedTrackFilter === 'all' || (m.track || '').toLowerCase() === selectedTrackFilter.toLowerCase();
    return (titleMatch || descMatch || tagMatch) && trackMatch;
  });

  const availableTracks = Array.from(new Set(materials.map(m => m.track).filter(Boolean)));

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
      paddingBottom: '80px'
    }}>
      {/* ── Top Header / Student Navigation ── */}
      <header style={{
        background: '#0f172a',
        color: '#fff',
        borderBottom: '1px solid #1e293b',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '14px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <GraduationCap size={22} />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Student LMS Portal</span>
                <span style={{ fontSize: '0.68rem', background: '#0284c7', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                  ACTIVE ENROLLED
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Hyper InfoSoft Technologies Internship Program
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f8fafc' }}>
                {student?.name || 'Student'}
              </div>
              <div style={{ fontSize: '0.74rem', color: '#38bdf8' }}>
                ID: {enrollment?.enrollment_id || enrollment?.enrollmentId || 'HIS-STUDENT'}
              </div>
            </div>

            <button
              onClick={handleLogout}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#1e293b',
                color: '#e2e8f0',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#dc2626'}
              onMouseOut={e => e.currentTarget.style.background = '#1e293b'}
            >
              <LogOut size={15} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Dashboard Body ── */}
      <main style={{ maxWidth: '1280px', margin: '30px auto', padding: '0 20px' }}>
        
        {/* Student Welcome Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 50%, #0f172a 100%)',
          borderRadius: '20px',
          padding: '28px 32px',
          color: '#fff',
          boxShadow: '0 12px 30px rgba(2, 132, 199, 0.22)',
          marginBottom: '30px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          alignItems: 'center'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.18)',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '10px'
            }}>
              <Sparkles size={13} />
              <span>Personalized Learning Track</span>
            </div>

            <h1 style={{ fontSize: '1.8rem', fontWeight: 900, margin: '0 0 8px', letterSpacing: '-0.02em' }}>
              Welcome, {student?.name || 'Student'}! 👋
            </h1>

            <p style={{ fontSize: '0.94rem', color: '#e0f2fe', margin: 0, lineHeight: 1.5, maxWidth: '580px' }}>
              You are enrolled in the <strong>{enrollment?.track || 'Full-Stack Web & ERP'}</strong> track. Below are your official study materials, downloadable PDFs, and syllabus modules directly synced with our database.
            </p>
          </div>

          {/* Quick Info Badges */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
            background: 'rgba(255, 255, 255, 0.12)',
            borderRadius: '16px',
            padding: '18px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#bae6fd', textTransform: 'uppercase', fontWeight: 700 }}>
                Enrolled Track
              </div>
              <div style={{ fontSize: '0.94rem', fontWeight: 800, marginTop: '2px', color: '#ffffff' }}>
                {enrollment?.track || 'Web & ERP'}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: '#bae6fd', textTransform: 'uppercase', fontWeight: 700 }}>
                Status
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 800, marginTop: '2px', color: '#4ade80', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={14} />
                <span>{enrollment?.status || 'Active Enrolled'}</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: '#bae6fd', textTransform: 'uppercase', fontWeight: 700 }}>
                Enrollment ID
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: '2px', color: '#ffffff', fontFamily: 'monospace' }}>
                {enrollment?.enrollment_id || enrollment?.enrollmentId || 'HIS-ENR-2026'}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: '#bae6fd', textTransform: 'uppercase', fontWeight: 700 }}>
                Program Duration
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: '2px', color: '#ffffff' }}>
                {enrollment?.duration || '3 Months'}
              </div>
            </div>
          </div>
        </div>

        {/* ── Navigation Tabs ── */}
        <div style={{
          display: 'flex',
          gap: '10px',
          borderBottom: '2px solid #e2e8f0',
          paddingBottom: '14px',
          marginBottom: '24px'
        }}>
          <button
            type="button"
            onClick={() => setActiveTab('materials')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '10px',
              border: 'none',
              background: activeTab === 'materials' ? '#0284c7' : '#f1f5f9',
              color: activeTab === 'materials' ? '#ffffff' : '#64748b',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: activeTab === 'materials' ? '0 4px 12px rgba(2, 132, 199, 0.25)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            <BookOpen size={17} />
            <span>My Study Materials ({filteredMaterials.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('application')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '10px',
              border: 'none',
              background: activeTab === 'application' ? '#0284c7' : '#f1f5f9',
              color: activeTab === 'application' ? '#ffffff' : '#64748b',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: activeTab === 'application' ? '0 4px 12px rgba(2, 132, 199, 0.25)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            <FileText size={17} />
            <span>My Application &amp; Offer Letter</span>
          </button>
        </div>

        {/* ── TAB 1: STUDY MATERIALS ── */}
        {activeTab === 'materials' && (
          <div>
            {/* Search and Track Filter Bar */}
            <div style={{
              background: '#ffffff',
              borderRadius: '14px',
              padding: '14px 18px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              flexWrap: 'wrap'
            }}>
              {/* Search input */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '8px 14px',
                flex: '1 1 300px',
                maxWidth: '450px'
              }}>
                <Search size={16} color="#64748b" />
                <input
                  type="text"
                  placeholder="Search Python, Java, Docker, PDF notes..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.88rem',
                    color: '#0f172a',
                    width: '100%',
                    background: 'transparent'
                  }}
                />
              </div>

              {/* Track filter pills */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b' }}>Filter Track:</span>
                <button
                  type="button"
                  onClick={() => setSelectedTrackFilter('all')}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: selectedTrackFilter === 'all' ? '#0f172a' : '#f1f5f9',
                    color: selectedTrackFilter === 'all' ? '#ffffff' : '#64748b',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  All Tracks
                </button>
                {availableTracks.map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTrackFilter(t)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: selectedTrackFilter === t ? '#0284c7' : '#f1f5f9',
                      color: selectedTrackFilter === t ? '#ffffff' : '#64748b',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Materials Grid */}
            {filteredMaterials.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: '#ffffff',
                borderRadius: '16px',
                border: '1.5px dashed #cbd5e1'
              }}>
                <BookOpen size={48} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem', color: '#0f172a' }}>
                  No study materials found
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748b' }}>
                  Try changing your search term or select "All Tracks" above.
                </p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '20px'
              }}>
                {filteredMaterials.map((mat, idx) => {
                  const isPdf = (mat.resource_url || '').toLowerCase().includes('.pdf') || (mat.resource_type || '').toLowerCase().includes('pdf');

                  return (
                    <motion.div
                      key={mat.id || idx}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.04 }}
                      style={{
                        background: '#ffffff',
                        border: '1.5px solid #e2e8f0',
                        borderRadius: '16px',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.04)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseOver={e => {
                        e.currentTarget.style.borderColor = '#38bdf8';
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(2, 132, 199, 0.12)';
                      }}
                      onMouseOut={e => {
                        e.currentTarget.style.borderColor = '#e2e8f0';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.04)';
                      }}
                    >
                      <div>
                        {/* Track & Badge Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span style={{
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            background: '#e0f2fe',
                            color: '#0284c7',
                            padding: '3px 10px',
                            borderRadius: '6px',
                            textTransform: 'uppercase'
                          }}>
                            {mat.track || 'Technology'}
                          </span>

                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: isPdf ? '#fef2f2' : '#f0fdf4',
                            color: isPdf ? '#dc2626' : '#16a34a',
                            border: `1px solid ${isPdf ? '#fecaca' : '#bbf7d0'}`,
                            padding: '2px 8px',
                            borderRadius: '6px'
                          }}>
                            {isPdf ? '📄 PDF Document' : '🌐 Interactive Guide'}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 style={{
                          fontSize: '1.08rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          margin: '0 0 8px',
                          lineHeight: 1.35
                        }}>
                          {mat.title}
                        </h3>

                        {/* Description */}
                        <p style={{
                          fontSize: '0.84rem',
                          color: '#475569',
                          margin: '0 0 16px',
                          lineHeight: 1.5
                        }}>
                          {mat.short_description || mat.detailed_description || 'Complete official module documentation and practice exercises.'}
                        </p>
                      </div>

                      {/* Card Footer with Download / Open Button */}
                      <div>
                        {mat.tags && (
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                            {mat.tags.split(',').map((tag, tIdx) => (
                              <span key={tIdx} style={{
                                fontSize: '0.7rem',
                                color: '#64748b',
                                background: '#f1f5f9',
                                padding: '2px 7px',
                                borderRadius: '4px',
                                fontWeight: 600
                              }}>
                                #{tag.trim()}
                              </span>
                            ))}
                          </div>
                        )}

                        <a
                          href={mat.resource_url || '#'}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            width: '100%',
                            padding: '10px 16px',
                            borderRadius: '10px',
                            background: isPdf
                              ? 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
                              : 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: '0.86rem',
                            textDecoration: 'none',
                            boxShadow: isPdf
                              ? '0 3px 10px rgba(220, 38, 38, 0.28)'
                              : '0 3px 10px rgba(2, 132, 199, 0.28)',
                            boxSizing: 'border-box'
                          }}
                        >
                          {isPdf ? <Download size={16} /> : <ExternalLink size={16} />}
                          <span>{isPdf ? 'Read / Download PDF Document' : 'Open Resource / Masterclass'}</span>
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 2: MY APPLICATION DETAILS & OFFER LETTER ── */}
        {activeTab === 'application' && (
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            border: '1.5px solid #e2e8f0',
            padding: '30px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px', borderBottom: '1px solid #f1f5f9', paddingBottom: '18px' }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: '#e0f2fe',
                color: '#0284c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FileCheck size={26} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                  Official Internship Enrollment Status
                </h3>
                <p style={{ margin: '3px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                  Your registered details under Hyper InfoSoft Technologies Industrial Co-op
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px', marginBottom: '28px' }}>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Candidate Name</div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>{student?.name || 'Student'}</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Registered Email</div>
                <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#0284c7', marginTop: '4px' }}>{student?.email || 'N/A'}</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>College / University</div>
                <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>{enrollment?.college || 'Specified in Application'}</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Selected Track</div>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#0284c7', marginTop: '4px' }}>{enrollment?.track || 'Full-Stack Web & ERP'}</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Enrollment ID</div>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#0f172a', marginTop: '4px', fontFamily: 'monospace' }}>
                  {enrollment?.enrollment_id || enrollment?.enrollmentId || 'HIS-ENR-2026-ACTIVE'}
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Current Application Status</div>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#16a34a', marginTop: '4px' }}>
                  {enrollment?.status || 'Enrolled & Verified'}
                </div>
              </div>
            </div>

            {/* Print Offer Letter Action */}
            <div style={{
              background: '#f0f9ff',
              border: '1.5px solid #bae6fd',
              borderRadius: '14px',
              padding: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px'
            }}>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800, color: '#0369a1' }}>
                  Download Official Offer Letter (PDF)
                </h4>
                <p style={{ margin: 0, fontSize: '0.84rem', color: '#0284c7' }}>
                  Verified by Hyper InfoSoft Technologies (ISO 9001:2015 &amp; MSME Certified)
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '11px 22px',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  boxShadow: '0 3px 12px rgba(2, 132, 199, 0.3)'
                }}
              >
                <Download size={16} />
                <span>Print / Save Offer Letter</span>
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
