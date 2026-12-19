import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { User, Lock, Mail, Shield, Smartphone } from 'lucide-react';

export default function Settings() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/user`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setName(data.name || '');
      })
      .catch(err => console.error(err));
  }, []);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (newPassword && newPassword !== newPasswordConfirm) {
      toast.error('New passwords do not match');
      return;
    }

    setLoading(true);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`
      },
      body: JSON.stringify({
        name,
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirmation: newPasswordConfirm
      })
    })
      .then(res => res.json().then(data => ({ status: res.status, data })))
      .then(({ status, data }) => {
        setLoading(false);
        if (status >= 400) {
          toast.error(data.message || 'Failed to update profile');
        } else {
          toast.success('Profile updated successfully');
          setCurrentPassword('');
          setNewPassword('');
          setNewPasswordConfirm('');
          setUser(data.user);
        }
      })
      .catch(err => {
        setLoading(false);
        console.error(err);
        toast.error('An error occurred');
      });
  };

  if (!user) return <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading settings...</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
      
      {/* Side Navigation */}
      <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px', color: '#0f172a' }}>Settings</h3>
        
        <button 
          onClick={() => setActiveTab('profile')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'profile' ? '#eff6ff' : 'transparent', color: activeTab === 'profile' ? '#2563eb' : '#64748b', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left' }}
        >
          <User size={18} /> My Profile
        </button>
        <button 
          onClick={() => setActiveTab('security')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'security' ? '#eff6ff' : 'transparent', color: activeTab === 'security' ? '#2563eb' : '#64748b', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left' }}
        >
          <Lock size={18} /> Security & Password
        </button>
        <button 
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: 'transparent', color: '#94a3b8', fontWeight: 600, cursor: 'not-allowed', textAlign: 'left' }}
        >
          <Shield size={18} /> 2FA (Coming Soon)
        </button>
      </div>

      {/* Content Area */}
      <div style={{ flex: 1 }}>
        <div className="premium-card">
          <form onSubmit={handleUpdateProfile}>
            
            {activeTab === 'profile' && (
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>Profile Information</h4>
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>Update your account's profile information and email address.</p>
                
                <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#4f46e5', fontWeight: 'bold' }}>
                    {name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <button type="button" style={{ background: '#fff', border: '1px solid #cbd5e1', padding: '8px 16px', borderRadius: '8px', fontWeight: 600, color: '#334155', cursor: 'pointer', marginBottom: '8px' }}>Change Avatar</button>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}>JPG, GIF or PNG. Max size of 800K</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: '#334155' }}>Full Name</label>
                    <input type="text" className="premium-input" value={name} onChange={e => setName(e.target.value)} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: '#334155' }}>Email Address</label>
                    <input type="email" className="premium-input" value={user.email} disabled style={{ backgroundColor: '#f1f5f9', color: '#94a3b8', cursor: 'not-allowed' }} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>Update Password</h4>
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>Ensure your account is using a long, random password to stay secure.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: '#334155' }}>Current Password</label>
                    <input type="password" className="premium-input" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Leave blank if not changing" />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: '#334155' }}>New Password</label>
                    <input type="password" className="premium-input" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="New Password" />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: '#334155' }}>Confirm New Password</label>
                    <input type="password" className="premium-input" value={newPasswordConfirm} onChange={e => setNewPasswordConfirm(e.target.value)} placeholder="Confirm Password" />
                  </div>
                </div>
              </div>
            )}

            <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                type="submit" 
                disabled={loading}
                style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
            
          </form>
        </div>
      </div>

    </div>
  );
}
