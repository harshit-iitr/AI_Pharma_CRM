import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function RolePermissions() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  
  const [selectedRole, setSelectedRole] = useState(null);
  
  useEffect(() => {
    fetchData();
  }, []);

  const DEFAULT_PERMISSIONS = [
    { id: 1, name: 'view_overview' },
    { id: 2, name: 'view_tasks' },
    { id: 3, name: 'manage_tasks' },
    { id: 4, name: 'view_timelogs' },
    { id: 5, name: 'manage_timelogs' },
    { id: 6, name: 'view_chat' },
    { id: 7, name: 'view_notebook' },
    { id: 8, name: 'view_projects' },
    { id: 9, name: 'manage_projects' },
    { id: 10, name: 'view_quotations' },
    { id: 11, name: 'manage_quotations' },
    { id: 12, name: 'view_roi' },
    { id: 13, name: 'view_licenses' },
    { id: 14, name: 'manage_licenses' },
    { id: 15, name: 'view_inventory' },
    { id: 16, name: 'manage_inventory' },
    { id: 17, name: 'view_internships' },
    { id: 18, name: 'manage_internships' },
    { id: 19, name: 'view_training' },
    { id: 20, name: 'manage_training' },
    { id: 21, name: 'view_leads' },
    { id: 22, name: 'manage_leads' },
    { id: 23, name: 'view_users' },
    { id: 24, name: 'manage_users' },
    { id: 25, name: 'view_roles' },
    { id: 26, name: 'manage_roles' },
    { id: 27, name: 'view_ecosystem' },
    { id: 28, name: 'manage_ecosystem' },
    { id: 29, name: 'view_settings' },
    { id: 30, name: 'manage_settings' }
  ];

  const DEFAULT_ROLES = [
    { id: 1, name: 'Admin', permissions: DEFAULT_PERMISSIONS },
    { id: 2, name: 'Manager', permissions: DEFAULT_PERMISSIONS.filter(p => !['view_licenses', 'manage_licenses', 'view_users', 'manage_users', 'view_roles', 'manage_roles', 'view_ecosystem', 'manage_ecosystem'].includes(p.name)) },
    { id: 3, name: 'Employee', permissions: DEFAULT_PERMISSIONS.filter(p => ['view_overview', 'view_tasks', 'manage_tasks', 'view_timelogs', 'manage_timelogs', 'view_chat', 'view_notebook', 'view_projects', 'view_settings'].includes(p.name)) },
    { id: 4, name: 'Student', permissions: DEFAULT_PERMISSIONS.filter(p => ['view_overview', 'view_internships', 'view_training', 'view_chat', 'view_notebook', 'view_settings'].includes(p.name)) },
    { id: 5, name: 'Client', permissions: DEFAULT_PERMISSIONS.filter(p => ['view_overview', 'view_quotations', 'view_chat', 'view_notebook', 'view_settings'].includes(p.name)) }
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const pRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/permissions`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
      });
      const pData = pRes.ok ? await pRes.json() : [];
      const finalPerms = Array.isArray(pData) && pData.length > 0 ? pData : DEFAULT_PERMISSIONS;
      setPermissions(finalPerms);

      const rRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/roles-with-permissions`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
      });
      const rData = rRes.ok ? await rRes.json() : [];
      const finalRoles = Array.isArray(rData) && rData.length > 0 ? rData : DEFAULT_ROLES;
      setRoles(finalRoles);
      
      if (!selectedRole && finalRoles.length > 0) {
        setSelectedRole(finalRoles[0]);
      }
    } catch (error) {
      console.warn("Using default standard roles and permissions:", error);
      setPermissions(DEFAULT_PERMISSIONS);
      setRoles(DEFAULT_ROLES);
      if (!selectedRole) setSelectedRole(DEFAULT_ROLES[0]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/roles-with-permissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        body: JSON.stringify({ name: newRoleName, permissions: [] })
      });
      
      if (res.ok) {
        toast.success("Role created successfully");
        setNewRoleName('');
        setShowRoleModal(false);
        fetchData();
      } else {
        toast.error("Failed to create role");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  const handleDeleteRole = async (roleId, roleName) => {
    if (roleName === 'Admin') {
      toast.error("Cannot delete Admin role");
      return;
    }
    
    if (confirm(`Are you sure you want to delete the ${roleName} role?`)) {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/roles-with-permissions/${roleId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
        });
        
        if (res.ok) {
          toast.success("Role deleted");
          if (selectedRole && selectedRole.id === roleId) setSelectedRole(null);
          fetchData();
        } else {
          toast.error("Failed to delete role");
        }
      } catch (err) {
        toast.error("An error occurred");
      }
    }
  };

  const handlePermissionToggle = (permissionName) => {
    if (!selectedRole) return;
    
    const hasPermission = selectedRole.permissions.some(p => p.name === permissionName);
    
    let newPermissions = [];
    if (hasPermission) {
      newPermissions = selectedRole.permissions.filter(p => p.name !== permissionName);
    } else {
      const pObj = permissions.find(p => p.name === permissionName);
      newPermissions = [...selectedRole.permissions, pObj];
    }
    
    setSelectedRole({ ...selectedRole, permissions: newPermissions });
  };

  const savePermissions = async () => {
    if (!selectedRole) return;
    
    try {
      const permNames = selectedRole.permissions.map(p => p.name);
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/roles-with-permissions/${selectedRole.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        body: JSON.stringify({ 
          name: selectedRole.name,
          permissions: permNames
        })
      });
      
      if (res.ok) {
        toast.success("Permissions saved successfully");
        fetchData();
      } else {
        toast.error("Failed to save permissions");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  if (loading && roles.length === 0) return <div style={{ padding: '24px' }}>Loading...</div>;

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: 'var(--text-dark)', fontSize: '24px', fontWeight: 'bold' }}>Roles & Permissions</h2>
          <p style={{ margin: '4px 0 0 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>
            Manage organizational roles and their granular access permissions.
          </p>
        </div>
        <button 
          onClick={() => setShowRoleModal(true)}
          style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 500 }}
        >
          + Create Role
        </button>
      </div>

      <div style={{ display: 'flex', gap: '24px', minHeight: '600px' }}>
        {/* Roles List */}
        <div style={{ width: '300px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '16px' }}>Roles</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, overflowY: 'auto' }}>
            {roles.map(role => (
              <div 
                key={role.id}
                onClick={() => setSelectedRole(role)}
                style={{ 
                  padding: '12px 16px', 
                  borderRadius: '8px', 
                  cursor: 'pointer',
                  background: selectedRole?.id === role.id ? '#eff6ff' : 'transparent',
                  border: selectedRole?.id === role.id ? '1px solid #bfdbfe' : '1px solid transparent',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontWeight: selectedRole?.id === role.id ? 600 : 400, color: selectedRole?.id === role.id ? '#1e40af' : '#334155' }}>
                  {role.name}
                </span>
                {role.name !== 'Admin' && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDeleteRole(role.id, role.name); }}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '12px', padding: '4px' }}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Grid */}
        <div style={{ flex: 1, background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}>
          {selectedRole ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>
                  Permissions for <span style={{ color: '#3b82f6' }}>{selectedRole.name}</span>
                </h3>
                <button 
                  onClick={savePermissions}
                  style={{ background: '#10b981', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                >
                  Save Permissions
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                {permissions.map(perm => {
                  const isChecked = selectedRole.permissions.some(p => p.name === perm.name);
                  const isSystemAdmin = selectedRole.name === 'Admin';
                  
                  return (
                    <label 
                      key={perm.id} 
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px', 
                        padding: '16px', 
                        border: '1px solid #e2e8f0', 
                        borderRadius: '8px',
                        cursor: isSystemAdmin ? 'not-allowed' : 'pointer',
                        background: isChecked ? '#f0fdf4' : 'transparent',
                        borderColor: isChecked ? '#86efac' : '#e2e8f0'
                      }}
                    >
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        onChange={() => handlePermissionToggle(perm.name)}
                        disabled={isSystemAdmin}
                        style={{ width: '18px', height: '18px', cursor: isSystemAdmin ? 'not-allowed' : 'pointer' }}
                      />
                      <span style={{ fontSize: '14px', fontWeight: 500, color: '#334155', textTransform: 'capitalize' }}>
                        {perm.name.replace('_', ' ')}
                      </span>
                    </label>
                  );
                })}
              </div>
              
              {selectedRole.name === 'Admin' && (
                <div style={{ marginTop: '24px', padding: '12px', background: '#fef3c7', color: '#92400e', borderRadius: '8px', fontSize: '14px' }}>
                  <strong>Note:</strong> The Admin role has all permissions by default and cannot be modified.
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
              Select a role from the left to manage its permissions.
            </div>
          )}
        </div>
      </div>

      {/* Create Role Modal */}
      {showRoleModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', width: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px' }}>Create New Role</h3>
            <form onSubmit={handleCreateRole}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Role Name</label>
                <input 
                  type="text" 
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder="e.g. HR Manager, Accountant"
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button type="button" onClick={() => setShowRoleModal(false)} style={{ background: 'transparent', border: '1px solid #cbd5e1', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>Create Role</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
