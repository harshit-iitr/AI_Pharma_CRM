import React, { useState, useEffect } from 'react';
import { Mail, Briefcase, Calendar, Search, Loader2, MessageSquare, User, X } from 'lucide-react';

export default function LeadsManagement() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('access_token');
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      const response = await fetch(`${baseUrl}/admin/inquiries`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch inquiries');
      
      const data = await response.json();
      setInquiries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredInquiries = inquiries.filter(i => {
    const isInternship = i.subject?.toLowerCase().includes('internship');
    if (activeFilter === 'internship' && !isInternship) return false;
    if (activeFilter === 'contact' && isInternship) return false;

    return (
      i.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
      i.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.company?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div style={{ padding: '24px', background: '#fff', borderRadius: '12px', minHeight: 'calc(100vh - 160px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-dark)' }}>Inquiries & Leads</h2>
          <p style={{ margin: '4px 0 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Manage website contact submissions & student internship applications.
          </p>
        </div>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-light)' }} />
          <input 
            type="text" 
            placeholder="Search inquiries or interns..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', 
              border: '1px solid var(--border-color)', outline: 'none' 
            }}
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {[
          { id: 'all', label: `All Leads (${inquiries.length})` },
          { id: 'internship', label: `🎓 Internship Applications (${inquiries.filter(i => i.subject?.toLowerCase().includes('internship')).length})` },
          { id: 'contact', label: `💬 Website Inquiries (${inquiries.filter(i => !i.subject?.toLowerCase().includes('internship')).length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            style={{
              padding: '7px 16px',
              borderRadius: '20px',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              border: activeFilter === tab.id ? '1.5px solid #0284c7' : '1px solid var(--border-color)',
              background: activeFilter === tab.id ? '#e0f2fe' : '#ffffff',
              color: activeFilter === tab.id ? '#0284c7' : 'var(--text-medium)',
              transition: 'all 0.15s ease'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
          <Loader2 className="animate-spin" size={32} color="var(--primary)" />
        </div>
      ) : error ? (
        <div style={{ padding: '16px', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px' }}>
          {error}
        </div>
      ) : (
        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--bg-light)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-medium)' }}>DATE</th>
                <th style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-medium)' }}>CONTACT</th>
                <th style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-medium)' }}>SUBJECT</th>
                <th style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-medium)' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-light)' }}>
                    No inquiries found.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map(inquiry => (
                  <tr key={inquiry.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'all 0.2s' }}>
                    <td style={{ padding: '16px', color: 'var(--text-medium)', fontSize: '0.9rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Calendar size={14} />
                        {new Date(inquiry.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>{inquiry.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', display: 'flex', gap: '12px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={12} /> {inquiry.email}</span>
                        {inquiry.company && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Briefcase size={12} /> {inquiry.company}</span>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '16px', color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                      {inquiry.subject?.toLowerCase().includes('internship') ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{
                            background: '#e0f2fe',
                            color: '#0284c7',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '12px'
                          }}>
                            🎓 INTERNSHIP
                          </span>
                          <span style={{ fontWeight: 600 }}>{inquiry.subject}</span>
                        </div>
                      ) : (
                        inquiry.subject
                      )}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <button 
                        onClick={() => setSelectedInquiry(inquiry)}
                        style={{ 
                          padding: '6px 12px', background: 'var(--primary-10)', color: 'var(--primary)', 
                          border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 500, fontSize: '0.85rem'
                        }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selectedInquiry && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'rgba(0,0,0,0.5)', zIndex: 1000, 
          display: 'flex', alignItems: 'center', justifyContent: 'center' 
        }} onClick={() => setSelectedInquiry(null)}>
          <div style={{ 
            background: '#fff', width: '100%', maxWidth: '600px', borderRadius: '16px', 
            overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' 
          }} onClick={e => e.stopPropagation()}>
            <div style={{ 
              padding: '24px', borderBottom: '1px solid var(--border-color)', 
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: 'var(--bg-light)'
            }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ background: 'var(--primary)', color: '#fff', padding: '8px', borderRadius: '8px', display: 'flex' }}>
                  <MessageSquare size={20} />
                </span>
                Inquiry Details
              </h3>
              <button onClick={() => setSelectedInquiry(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                <X size={24} color="var(--text-light)" />
              </button>
            </div>
            
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '4px' }}>Name</div>
                  <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={16} color="var(--text-medium)" /> {selectedInquiry.name}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '4px' }}>Email</div>
                  <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={16} color="var(--text-medium)" /> {selectedInquiry.email}
                  </div>
                </div>
                {selectedInquiry.company && (
                  <div style={{ gridColumn: '1 / -1' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '4px' }}>Company</div>
                    <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Briefcase size={16} color="var(--text-medium)" /> {selectedInquiry.company}
                    </div>
                  </div>
                )}
              </div>
              
              <div style={{ background: 'var(--bg-light)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px', color: 'var(--text-dark)' }}>
                  Subject: {selectedInquiry.subject}
                </div>
                <div style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-medium)', whiteSpace: 'pre-wrap' }}>
                  {selectedInquiry.message}
                </div>
              </div>
            </div>
            
            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setSelectedInquiry(null)}
                style={{ padding: '10px 20px', border: '1px solid var(--border-color)', background: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
              >
                Close
              </button>
              <a 
                href={`https://wa.me/?text=Hello%20${encodeURIComponent(selectedInquiry.name)},%20thank%20you%20for%20contacting%20HyperInfoSoft%20regarding%20${encodeURIComponent(selectedInquiry.subject || 'ERP Solutions')}.%20How%20can%20we%20assist%20you%20today?`}
                target="_blank"
                rel="noreferrer"
                style={{ 
                  padding: '10px 18px', background: '#22c55e', color: '#fff', 
                  borderRadius: '8px', textDecoration: 'none', fontWeight: 600, display: 'inline-flex',
                  alignItems: 'center', gap: '6px'
                }}
              >
                Connect on WhatsApp
              </a>
              <a 
                href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject}`}
                style={{ 
                  padding: '10px 20px', background: 'var(--primary)', color: '#fff', 
                  borderRadius: '8px', textDecoration: 'none', fontWeight: 600, display: 'inline-block' 
                }}
              >
                Reply via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
