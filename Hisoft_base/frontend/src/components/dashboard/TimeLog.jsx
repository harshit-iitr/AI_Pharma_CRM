import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Clock, Plus, Calendar, FileText, CheckCircle2 } from 'lucide-react';

export default function TimeLog({ activeProject }) {
  const [logs, setLogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newEntry, setNewEntry] = useState({
    date: new Date().toISOString().split('T')[0],
    user: 'Current User',
    task: '',
    hours: '4.0',
    description: ''
  });

  useEffect(() => {
    if (activeProject) {
      const token = localStorage.getItem('access_token') || localStorage.getItem('auth_token');
      fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${activeProject}/time-logs`, {
        headers: {
          'Accept': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      })
        .then(res => res.json())
        .then(data => setLogs(Array.isArray(data) ? data : []))
        .catch(err => {
          console.error(err);
          setLogs([]);
        });
    }
  }, [activeProject]);

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!newEntry.task || !newEntry.hours) {
      toast.error('Please enter task and hours');
      return;
    }

    const created = {
      id: Date.now(),
      date: newEntry.date,
      user_id: newEntry.user,
      task_id: newEntry.task,
      hours: parseFloat(newEntry.hours),
      description: newEntry.description || 'Sprint development'
    };

    setLogs([created, ...logs]);
    setShowModal(false);
    setNewEntry({
      date: new Date().toISOString().split('T')[0],
      user: 'Current User',
      task: '',
      hours: '4.0',
      description: ''
    });
    toast.success(`${created.hours} hours logged successfully!`);

    // Backend sync
    const token = localStorage.getItem('access_token') || localStorage.getItem('auth_token');
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${activeProject}/time-logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      },
      body: JSON.stringify(created)
    }).catch(err => console.warn('Sync failed:', err));
  };

  const totalHours = logs.reduce((acc, l) => acc + (parseFloat(l.hours) || 0), 0);

  return (
    <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header with KPI & Quick Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff', padding: '18px 24px', borderRadius: '14px', border: '1px solid #e2e8f0', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, background: '#eff6ff', color: '#2563eb', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
              TIMESHEETS
            </span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Project: {activeProject}</span>
          </div>
          <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>Time Entries & Billable Hours</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '6px 14px', borderRadius: '8px', textAlign: 'right' }}>
            <span style={{ fontSize: '0.72rem', color: '#64748b', display: 'block' }}>Total Logged</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{totalHours} hrs</span>
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="ms-btn-fluent ms-btn-fluent-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', fontWeight: 600 }}
          >
            <Plus size={15} /> Log Hours
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="ms-erp-datagrid-container" style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table className="ms-erp-datagrid" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Date</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Team Member</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Task / Milestone</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Hours</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {logs.length > 0 ? (
              logs.map(log => (
                <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 16px', fontSize: '0.86rem', color: '#0f172a', fontWeight: 600 }}>{log.date}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.86rem', color: '#475569' }}>{log.user_id}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.86rem', color: '#2563eb', fontWeight: 600 }}>{log.task_id}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.86rem', fontWeight: 700, color: '#16a34a' }}>
                    <span style={{ background: '#dcfce7', padding: '2px 8px', borderRadius: '4px' }}>
                      {log.hours}h
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: '0.86rem', color: '#64748b' }}>{log.description}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '36px', color: '#94a3b8', fontSize: '0.9rem' }}>
                  No time entries found for {activeProject}. Click "+ Log Hours" above to record work.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Quick Log Modal */}
      {showModal && (
        <div 
          style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 110, padding: '20px' }}
          onClick={() => setShowModal(false)}
        >
          <div 
            style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', width: '100%', maxWidth: '440px', overflow: 'hidden' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ padding: '18px 22px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={18} color="#2563eb" />
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Log Working Hours</h3>
              </div>
              <button onClick={() => setShowModal(false)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1.2rem', color: '#94a3b8' }}>×</button>
            </div>

            <form onSubmit={handleAddLog} style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>Date</label>
                <input 
                  type="date"
                  value={newEntry.date}
                  onChange={e => setNewEntry({ ...newEntry, date: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>Task / Milestone Name</label>
                <input 
                  type="text"
                  placeholder="e.g. GST Invoicing Module Integration"
                  value={newEntry.task}
                  onChange={e => setNewEntry({ ...newEntry, task: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  required
                  autoFocus
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>Hours Spent</label>
                <input 
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="24"
                  placeholder="4.0"
                  value={newEntry.hours}
                  onChange={e => setNewEntry({ ...newEntry, hours: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>Description / Notes</label>
                <textarea 
                  rows={2}
                  placeholder="Summary of deliverables completed..."
                  value={newEntry.description}
                  onChange={e => setNewEntry({ ...newEntry, description: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', color: '#475569', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="ms-btn-fluent ms-btn-fluent-primary"
                  style={{ padding: '8px 20px', borderRadius: '8px', fontWeight: 700 }}
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
