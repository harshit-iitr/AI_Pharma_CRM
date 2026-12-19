import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function Integrations() {
  const [integrations, setIntegrations] = useState([
    { id: 'aws', name: 'Amazon Web Services', desc: 'Sync cloud infrastructure billing and instances.', icon: '☁️', color: '#ff9900', connected: false },
    { id: 'slack', name: 'Slack Workspace', desc: 'Get real-time channel notifications for tasks.', icon: '💬', color: '#e51670', connected: true },
    { id: 'gdrive', name: 'Google Drive', desc: 'Attach cloud documents directly to projects.', icon: '📂', color: '#1ea362', connected: false },
    { id: 'sap', name: 'SAP Finance', desc: 'Enterprise data sync for advanced accounting.', icon: '📊', color: '#008bca', connected: false },
    { id: 'github', name: 'GitHub Repos', desc: 'Track commits against Kanban board items.', icon: '🐙', color: '#333333', connected: true }
  ]);

  const toggleConnect = (id) => {
    setIntegrations(integrations.map(int => 
      int.id === id ? { ...int, connected: !int.connected } : int
    ));
    const int = integrations.find(i => i.id === id);
    if (!int.connected) {
      toast.success(`${int.name} connected successfully!`);
    } else {
      toast.error(`${int.name} disconnected.`);
    }
  };

  return (
    <div className="ms-erp-panel" style={{ padding: '24px', minHeight: 'calc(100vh - 120px)' }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ margin: 0, color: 'var(--text-dark)', fontSize: '1.75rem' }}>App Marketplace & Integrations</h2>
        <p style={{ margin: '8px 0 0 0', color: 'var(--text-light)', fontSize: '1rem' }}>Connect HiSoft Enterprise ERP with your favorite external tools to supercharge your workflow.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {integrations.map(app => (
          <div key={app.id} style={{ 
            background: 'var(--surface-color)', 
            border: `1px solid ${app.connected ? app.color : 'var(--border-color)'}`, 
            borderRadius: '12px', 
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: app.connected ? `0 4px 12px ${app.color}20` : '0 1px 3px rgba(0,0,0,0.05)',
            transition: 'all 0.2s ease'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${app.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                {app.icon}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-dark)' }}>{app.name}</h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: app.connected ? '#10b981' : '#94a3b8' }}>
                  {app.connected ? '● CONNECTED' : '○ DISCONNECTED'}
                </span>
              </div>
            </div>
            
            <p style={{ margin: '0 0 24px 0', fontSize: '0.9rem', color: 'var(--text-light)', flex: 1, lineHeight: '1.5' }}>
              {app.desc}
            </p>
            
            <button 
              onClick={() => toggleConnect(app.id)}
              style={{ 
                background: app.connected ? '#fee2e2' : app.color, 
                color: app.connected ? '#ef4444' : '#fff', 
                border: 'none', 
                padding: '10px', 
                borderRadius: '8px', 
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
            >
              {app.connected ? 'Disconnect' : 'Connect Integration'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
