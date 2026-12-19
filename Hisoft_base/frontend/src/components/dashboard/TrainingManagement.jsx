import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Search, CheckCircle2, XCircle, Clock, 
  CreditCard, RefreshCw, AlertCircle, ExternalLink, 
  DollarSign, BookOpen, User, Phone, Mail, Award, Check
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function TrainingManagement() {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeSubTab, setActiveSubTab] = useState('enrollments'); // 'enrollments' | 'courses'
  const [actionLoading, setActionLoading] = useState(null);

  // Edit Course Modal state
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({ id: null, title: '', fee: '', original_fee: '', duration: '', category: '' });

  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

  useEffect(() => {
    fetchEnrollments();
    fetchCourses();
  }, []);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('access_token');
      const res = await fetch(`${baseUrl}/admin/training/enrollments`, {
        headers: {
          'Accept': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      const data = await res.json();
      if (data.success && data.enrollments) {
        setEnrollments(data.enrollments);
      } else {
        setEnrollments([]);
      }
    } catch (err) {
      console.error('Failed to load training enrollments:', err);
      toast.error('Could not load student admissions');
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await fetch(`${baseUrl}/training/courses`);
      const data = await res.json();
      if (data.success && data.courses) {
        setCourses(data.courses);
      }
    } catch (err) {
      console.error('Failed to load courses:', err);
    }
  };

  const handleUpdateStatus = async (id, paymentStatus, accessGranted) => {
    try {
      setActionLoading(id);
      const token = localStorage.getItem('access_token');
      const res = await fetch(`${baseUrl}/admin/training/enrollments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          payment_status: paymentStatus,
          access_granted: accessGranted,
          status: accessGranted ? 'Active' : 'Pending'
        })
      });

      const data = await res.json();
      if (data.success) {
        toast.success(accessGranted ? 'Fee verified! Course access granted to student.' : 'Enrollment status updated.');
        setEnrollments(prev => prev.map(e => e.id === id ? { ...e, payment_status: paymentStatus, access_granted: accessGranted } : e));
      } else {
        toast.error(data.message || 'Update failed');
      }
    } catch (err) {
      toast.error('Server error updating status');
    } finally {
      setActionLoading(null);
    }
  };

  const handleSaveCourseFee = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('access_token');
      const res = await fetch(`${baseUrl}/admin/training/courses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(courseForm)
      });

      const data = await res.json();
      if (data.success) {
        toast.success('Course pricing updated in database successfully!');
        setEditingCourse(null);
        fetchCourses();
      } else {
        toast.error(data.message || 'Failed to update course');
      }
    } catch (err) {
      toast.error('Failed to save course changes');
    }
  };

  const filteredEnrollments = enrollments.filter(item => {
    const s = search.toLowerCase();
    const matchSearch = (
      (item.full_name || '').toLowerCase().includes(s) ||
      (item.email || '').toLowerCase().includes(s) ||
      (item.phone || '').toLowerCase().includes(s) ||
      (item.enrollment_id || '').toLowerCase().includes(s) ||
      (item.course_title || '').toLowerCase().includes(s) ||
      (item.utr_number || '').toLowerCase().includes(s)
    );

    if (!matchSearch) return false;
    if (statusFilter === 'paid') return item.payment_status === 'paid';
    if (statusFilter === 'pending') return item.payment_status !== 'paid';
    return true;
  });

  return (
    <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
      {/* Sub Header & Control Tabs */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid #f1f5f9',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 34, height: 34, borderRadius: '8px', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <GraduationCap size={20} />
            </div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
              Professional Training & Course Desk
            </h2>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Verify student fee transactions (UPI / Bank UTR), grant course access & manage live batch prices.
          </p>
        </div>

        {/* View Switcher: Enrollments vs Course Pricing */}
        <div style={{ display: 'flex', gap: '8px', background: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
          <button
            type="button"
            onClick={() => setActiveSubTab('enrollments')}
            style={{
              padding: '6px 16px',
              border: 'none',
              borderRadius: '7px',
              background: activeSubTab === 'enrollments' ? '#ffffff' : 'transparent',
              color: activeSubTab === 'enrollments' ? '#0284c7' : '#64748b',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: activeSubTab === 'enrollments' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Admissions ({enrollments.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('courses')}
            style={{
              padding: '6px 16px',
              border: 'none',
              borderRadius: '7px',
              background: activeSubTab === 'courses' ? '#ffffff' : 'transparent',
              color: activeSubTab === 'courses' ? '#0284c7' : '#64748b',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: activeSubTab === 'courses' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.15s ease'
            }}
          >
            Courses & Fees ({courses.length})
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 1. STUDENT ADMISSIONS / ENROLLMENTS TABLE                */}
      {/* ======================================================== */}
      {activeSubTab === 'enrollments' && (
        <div style={{ padding: '24px' }}>
          {/* Filter Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '8px 14px',
              width: '100%',
              maxWidth: '380px'
            }}>
              <Search size={16} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search by student, email, phone, UTR..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', width: '100%', color: '#0f172a' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>Filter:</span>
              {[
                { id: 'all', label: 'All' },
                { id: 'pending', label: 'Payment Pending' },
                { id: 'paid', label: 'Verified & Paid' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: statusFilter === f.id ? '#0284c7' : '#e2e8f0',
                    background: statusFilter === f.id ? '#e0f2fe' : '#ffffff',
                    color: statusFilter === f.id ? '#0284c7' : '#475569',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {f.label}
                </button>
              ))}

              <button
                onClick={fetchEnrollments}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#475569',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  marginLeft: '8px'
                }}
                title="Refresh Table"
              >
                <RefreshCw size={14} /> Refresh
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: 700 }}>
                  <th style={{ padding: '14px 16px' }}>Student Info</th>
                  <th style={{ padding: '14px 16px' }}>Course Enrolled</th>
                  <th style={{ padding: '14px 16px' }}>Fee Amount</th>
                  <th style={{ padding: '14px 16px' }}>UTR / Reference</th>
                  <th style={{ padding: '14px 16px' }}>Status</th>
                  <th style={{ padding: '14px 16px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                      <RefreshCw size={24} className="spin" style={{ margin: '0 auto 8px', display: 'block', animation: 'spin 1s linear infinite' }} />
                      Loading training enrollments...
                    </td>
                  </tr>
                ) : filteredEnrollments.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                      No training admissions found matching the criteria.
                    </td>
                  </tr>
                ) : (
                  filteredEnrollments.map((enr) => {
                    const isPaid = enr.payment_status === 'paid';
                    const hasAccess = enr.access_granted;

                    return (
                      <tr key={enr.id} style={{ borderBottom: '1px solid #f1f5f9', background: '#fff' }}>
                        {/* Student Info */}
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.94rem' }}>
                            {enr.full_name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                            <Mail size={12} /> {enr.email}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                            <Phone size={12} /> {enr.phone}
                          </div>
                          {enr.college && (
                            <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '2px' }}>
                              🎓 {enr.college} ({enr.degree || 'Degree'})
                            </div>
                          )}
                        </td>

                        {/* Course Title */}
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            display: 'inline-block',
                            background: '#eff6ff',
                            color: '#0369a1',
                            fontWeight: 700,
                            padding: '4px 10px',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            border: '1px solid #bae6fd'
                          }}>
                            {enr.course_title || 'Full Stack Track'}
                          </span>
                          <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '4px' }}>
                            Ref: {enr.enrollment_id}
                          </div>
                        </td>

                        {/* Amount */}
                        <td style={{ padding: '14px 16px', fontWeight: 800, color: '#0f172a' }}>
                          ₹{enr.amount ? Number(enr.amount).toLocaleString('en-IN') : '0'}
                        </td>

                        {/* UTR / Transaction No */}
                        <td style={{ padding: '14px 16px' }}>
                          {enr.utr_number ? (
                            <div style={{
                              fontFamily: 'monospace',
                              fontWeight: 700,
                              color: '#0369a1',
                              background: '#f0f9ff',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              border: '1px solid #bae6fd',
                              display: 'inline-block',
                              fontSize: '0.82rem'
                            }}>
                              {enr.utr_number}
                            </div>
                          ) : (
                            <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontStyle: 'italic' }}>
                              Not submitted yet
                            </span>
                          )}
                        </td>

                        {/* Status */}
                        <td style={{ padding: '14px 16px' }}>
                          {isPaid ? (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              background: '#dcfce7',
                              color: '#15803d',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              padding: '3px 8px',
                              borderRadius: '9999px'
                            }}>
                              <CheckCircle2 size={13} /> Paid & Verified
                            </span>
                          ) : (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              background: '#fef3c7',
                              color: '#b45309',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              padding: '3px 8px',
                              borderRadius: '9999px'
                            }}>
                              <Clock size={13} /> Payment Pending
                            </span>
                          )}

                          {hasAccess && (
                            <div style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 700, marginTop: '3px' }}>
                              ✓ Access Unlocked
                            </div>
                          )}
                        </td>

                        {/* Actions */}
                        <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                            {!isPaid || !hasAccess ? (
                              <button
                                type="button"
                                disabled={actionLoading === enr.id}
                                onClick={() => handleUpdateStatus(enr.id, 'paid', true)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '6px 12px',
                                  background: '#16a34a',
                                  color: '#ffffff',
                                  border: 'none',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  cursor: 'pointer'
                                }}
                              >
                                <Check size={14} /> Verify & Unlock
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={actionLoading === enr.id}
                                onClick={() => handleUpdateStatus(enr.id, 'pending', false)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '6px 12px',
                                  background: '#fef2f2',
                                  color: '#dc2626',
                                  border: '1px solid #fecaca',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  cursor: 'pointer'
                                }}
                              >
                                Revoke Access
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. COURSE CATALOG & FEE MANAGEMENT                       */}
      {/* ======================================================== */}
      {activeSubTab === 'courses' && (
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {courses.map((course) => (
              <div
                key={course.id}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '22px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
                      {course.category || 'Engineering'}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
                      ⏱ {course.duration}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
                    {course.title}
                  </h3>

                  <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5, margin: '0 0 16px' }}>
                    {course.description}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.74rem', color: '#94a3b8', textDecoration: 'line-through', marginRight: '6px' }}>
                      ₹{course.original_fee ? Number(course.original_fee).toLocaleString('en-IN') : '9,999'}
                    </span>
                    <strong style={{ fontSize: '1.25rem', color: '#0284c7', fontWeight: 900 }}>
                      ₹{Number(course.fee).toLocaleString('en-IN')}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCourseForm({
                        id: course.id,
                        title: course.title,
                        fee: course.fee,
                        original_fee: course.original_fee || course.fee * 1.5,
                        duration: course.duration,
                        category: course.category
                      });
                      setEditingCourse(course);
                    }}
                    style={{
                      padding: '7px 14px',
                      background: '#f8fafc',
                      border: '1.5px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      cursor: 'pointer'
                    }}
                  >
                    Edit Pricing
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Edit Pricing Modal */}
          {editingCourse && (
            <div style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(4px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}>
              <div style={{
                background: '#ffffff',
                borderRadius: '20px',
                padding: '30px',
                maxWidth: '460px',
                width: '100%',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
              }}>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                  Update Course Pricing
                </h3>
                <p style={{ margin: '0 0 20px', fontSize: '0.84rem', color: '#64748b' }}>
                  Changes will instantly reflect on the public training admissions page.
                </p>

                <form onSubmit={handleSaveCourseFee} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      Course Title
                    </label>
                    <input
                      type="text"
                      required
                      value={courseForm.title}
                      onChange={e => setCourseForm({ ...courseForm, title: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Live Fee (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        value={courseForm.fee}
                        onChange={e => setCourseForm({ ...courseForm, fee: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Cut / Original Fee (₹)
                      </label>
                      <input
                        type="number"
                        value={courseForm.original_fee}
                        onChange={e => setCourseForm({ ...courseForm, original_fee: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                    <button
                      type="button"
                      onClick={() => setEditingCourse(null)}
                      style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      style={{ padding: '9px 18px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Save Pricing
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
