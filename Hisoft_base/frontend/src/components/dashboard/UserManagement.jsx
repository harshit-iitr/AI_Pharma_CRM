import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'Member' });
  const [loading, setLoading] = useState(false);
  
  const [cmsRoles, setCmsRoles] = useState([]);
  const [erpRoles, setErpRoles] = useState([]);
  const [travelRoles, setTravelRoles] = useState([]);
  const [kidsRoles, setKidsRoles] = useState([]);
  const [taxiRoles, setTaxiRoles] = useState([]);
  const [hisRoles, setHisRoles] = useState([]);

  useEffect(() => {
    fetchUsers();
    fetch(`${import.meta.env.VITE_API_BASE_URL}/roles`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => setHisRoles(data))
      .catch(err => console.error('Error fetching HIS roles:', err));

    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/app/cms/roles`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => setCmsRoles(data))
      .catch(err => console.error('Error fetching CMS roles:', err));

    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/app/erp/roles`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => setErpRoles(data))
      .catch(err => console.error('Error fetching ERP roles:', err));

    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/app/travel/roles`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => setTravelRoles(data))
      .catch(err => console.error('Error fetching Travel roles:', err));

    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/app/kidsstore/roles`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => setKidsRoles(data))
      .catch(err => console.error('Error fetching Kids Store roles:', err));

    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/app/taxi/roles`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => setTaxiRoles(data))
      .catch(err => console.error('Error fetching Taxi roles:', err));
  }, []);

  const fetchUsers = () => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/users`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load users');
      });
  };

  const handleRoleChange = (userId, newRole) => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/${userId}/assign-role`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}` 
      },
      body: JSON.stringify({ role: newRole })
    })
      .then(res => {
        if(res.ok) {
          toast.success(`Role updated to ${newRole}`);
          return res.json();
        }
        throw new Error('Failed to assign role');
      })
      .then(() => fetchUsers())
      .catch(err => {
        console.error(err);
        toast.error('Failed to update role');
      });
  };

  const handleAppRoleChange = (userId, newRole, appName) => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/users/${userId}/app/${appName}/assign-role`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}` 
      },
      body: JSON.stringify({ role: newRole })
    })
      .then(res => {
        if(res.ok) {
          toast.success(`${appName.toUpperCase()} Role updated to ${newRole}`);
        } else {
          throw new Error(`Failed to assign ${appName} role`);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error(`User may not exist in ${appName} or server error`);
      });
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}` 
      },
      body: JSON.stringify(newUser)
    })
      .then(res => res.json())
      .then(data => {
        setLoading(false);
        if(data.id) {
          toast.success('User added successfully');
          setShowAddModal(false);
          setNewUser({ name: '', email: '', password: '', role: 'Member' });
          fetchUsers();
        } else {
          toast.error(data.message || 'Failed to add user');
        }
      })
      .catch(err => {
        setLoading(false);
        toast.error('Server error');
      });
  };

  const handleDeleteUser = (id) => {
    if(confirm("Are you sure you want to remove this user?")) {
      fetch(`${import.meta.env.VITE_API_BASE_URL}/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
      })
      .then(() => {
        toast.success("User removed");
        fetchUsers();
      });
    }
  };

  const defaultRoles = ['Admin', 'Manager', 'Employee', 'Student', 'Client'];
  const availableRoles = hisRoles && hisRoles.length > 0 
    ? [...new Set([...hisRoles.map(r => r.name), ...defaultRoles])] 
    : defaultRoles;

  return (
    <div className="ms-erp-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: 'var(--text-dark)' }}>Staff & App Permissions Matrix</h2>
          <p style={{ margin: '4px 0 0 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>Manage users, HIS roles, and external App Roles (e.g. CMS).</p>
        </div>
        <button className="ms-btn-fluent ms-btn-fluent-primary" onClick={() => setShowAddModal(true)}>+ Add User</button>
      </div>

      <div style={{ overflowX: 'auto', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
        <table className="ms-erp-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>Employee</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>HIS Role</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>CMS Role</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>ERP Role</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>Travel Role</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>Kids Role</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600 }}>Taxi Role</th>
              <th style={{ padding: '16px', color: '#475569', fontWeight: 600, textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => {
              const currentRole = user.roles && user.roles.length > 0 ? user.roles[0].name : 'Member';
              // Capitalize first letter of role
              const displayRole = currentRole.charAt(0).toUpperCase() + currentRole.slice(1);
              
              return (
                <tr key={user.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#bfdbfe', color: '#1e40af', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: '#0f172a' }}>{user.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      value={availableRoles.includes(displayRole) ? displayRole : 'Member'}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      {availableRoles.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      onChange={(e) => handleAppRoleChange(user.id, e.target.value, 'cms')}
                      defaultValue=""
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      <option value="" disabled>Assign CMS Role...</option>
                      {cmsRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      onChange={(e) => handleAppRoleChange(user.id, e.target.value, 'erp')}
                      defaultValue=""
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      <option value="" disabled>Assign ERP Role...</option>
                      {erpRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      onChange={(e) => handleAppRoleChange(user.id, e.target.value, 'travel')}
                      defaultValue=""
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      <option value="" disabled>Assign Travel Role...</option>
                      {travelRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      onChange={(e) => handleAppRoleChange(user.id, e.target.value, 'kidsstore')}
                      defaultValue=""
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      <option value="" disabled>Assign Kids Role...</option>
                      {kidsRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      onChange={(e) => handleAppRoleChange(user.id, e.target.value, 'taxi')}
                      defaultValue=""
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}
                    >
                      <option value="" disabled>Assign Taxi Role...</option>
                      {taxiRoles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </td>

                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button onClick={() => handleDeleteUser(user.id)} style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>Remove</button>
                  </td>
                </tr>
              );
            })}
            {users.length === 0 && (
              <tr>
                <td colSpan={8} style={{ padding: '32px', textAlign: 'center', color: '#94a3b8' }}>
                  No users found or loading...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', width: '450px', maxWidth: '100%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ margin: '0 0 24px 0', color: '#0f172a' }}>Add New User</h3>
            <form onSubmit={handleAddUser} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Full Name</label>
                <input type="text" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
                <input type="email" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Password</label>
                <input type="password" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Initial Role</label>
                <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                  {availableRoles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="ms-btn-fluent" style={{ background: '#f1f5f9', color: '#475569', border: 'none' }}>Cancel</button>
                <button type="submit" disabled={loading} className="ms-btn-fluent ms-btn-fluent-primary">{loading ? 'Adding...' : 'Add User'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
