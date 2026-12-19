import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function ProjectManagement({ projects, loadProjects }) {
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);

  // App Permissions States
  const [showPermsModal, setShowPermsModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [permRole, setPermRole] = useState('editor');
  const [permissionsStr, setPermissionsStr] = useState('');
  const [loadingPerms, setLoadingPerms] = useState(false);

  const defaultProject = { 
    name: '', 
    description: '', 
    project_url: '', 
    category: '',
    image: '',
    status: 'Draft',
    visibility: 'Public',
    start_date: '',
    end_date: '',
    show_on_website: true,
    allowed_roles: [],
    allowed_users: {}
  };

  const [formData, setFormData] = useState(defaultProject);

  useEffect(() => {
    // Fetch Roles and Users for Access Control
    fetch(`${import.meta.env.VITE_API_BASE_URL}/roles`)
      .then(res => res.json())
      .then(data => setRoles(data))
      .catch(err => console.error(err));

    fetch(`${import.meta.env.VITE_API_BASE_URL}/users`)
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const openAddModal = () => {
    setFormData(defaultProject);
    setIsEditing(false);
    setShowModal(true);
  };

  const openEditModal = (project) => {
    let usersObj = {};
    if (project.users) {
      project.users.forEach(u => {
        usersObj[u.id] = { role: u.pivot ? u.pivot.role || 'member' : 'member' };
      });
    }

    setFormData({
      ...project,
      project_url: project.project_url || project.link || '',
      start_date: project.start_date || '',
      end_date: project.end_date || '',
      show_on_website: project.show_on_website !== undefined ? project.show_on_website : true,
      allowed_roles: project.roles ? project.roles.map(r => r.id) : [],
      allowed_users: usersObj
    });
    setIsEditing(true);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    const url = isEditing 
      ? `${import.meta.env.VITE_API_BASE_URL}/projects/${formData.name}`
      : `${import.meta.env.VITE_API_BASE_URL}/projects`;
      
    const method = isEditing ? 'PUT' : 'POST';

    fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save project');
        return res.json();
      })
      .then(() => {
        toast.success(`Project ${isEditing ? 'updated' : 'created'} successfully`);
        setShowModal(false);
        setFormData(defaultProject);
        loadProjects();
      })
      .catch(err => {
        console.error(err);
        toast.error('Error saving project');
      })
      .finally(() => setLoading(false));
  };

  const handleDelete = (projectName) => {
    if (confirm(`Are you sure you want to delete the project "${projectName}"? This will delete all its tasks and data forever.`)) {
      setLoading(true);
      fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${projectName}`, {
        method: 'DELETE'
      })
      .then(res => {
        if(res.ok) {
          toast.success('Project deleted successfully');
          loadProjects();
        } else {
          toast.error('Failed to delete project');
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Error deleting project');
      })
      .finally(() => {
        setLoading(false);
      });
    }
  };

  const openPermissionsModal = (project) => {
    setSelectedProject(project);
    setPermRole('editor');
    setShowPermsModal(true);
    fetchRolePermissions(project.id, 'editor');
  };

  const fetchRolePermissions = (projectId, role) => {
    setLoadingPerms(true);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${projectId}/role-permissions/${role}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setPermissionsStr(data.join(', '));
        } else {
          setPermissionsStr('');
        }
      })
      .catch(err => {
        console.error(err);
        setPermissionsStr('');
      })
      .finally(() => setLoadingPerms(false));
  };

  const handlePermRoleChange = (e) => {
    const role = e.target.value;
    setPermRole(role);
    if (selectedProject) {
      fetchRolePermissions(selectedProject.id, role);
    }
  };

  const handleSavePermissions = () => {
    if (!selectedProject) return;
    
    // Convert comma-separated string to array
    const permsArray = permissionsStr.split(',').map(s => s.trim()).filter(s => s !== '');

    setLoadingPerms(true);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects/${selectedProject.id}/role-permissions/${permRole}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ permissions: permsArray })
    })
    .then(res => res.json())
    .then(() => {
      toast.success('Permissions saved successfully');
      setShowPermsModal(false);
    })
    .catch(err => {
      console.error(err);
      toast.error('Failed to save permissions');
    })
    .finally(() => setLoadingPerms(false));
  };

  const handleRoleToggle = (roleId) => {
    setFormData(prev => ({
      ...prev,
      allowed_roles: prev.allowed_roles.includes(roleId)
        ? prev.allowed_roles.filter(id => id !== roleId)
        : [...prev.allowed_roles, roleId]
    }));
  };

  const handleUserToggle = (userId) => {
    setFormData(prev => {
      const updatedUsers = { ...prev.allowed_users };
      if (updatedUsers[userId]) {
        delete updatedUsers[userId];
      } else {
        updatedUsers[userId] = { role: 'member' };
      }
      return { ...prev, allowed_users: updatedUsers };
    });
  };

  const handleUserRoleChange = (userId, role) => {
    setFormData(prev => ({
      ...prev,
      allowed_users: {
        ...prev.allowed_users,
        [userId]: { role }
      }
    }));
  };

  return (
    <div className="ms-erp-datagrid-container">
      <div style={{ padding: '20px', background: '#fff', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0, color: '#333' }}>Manage Projects & Access</h2>
          <p style={{ margin: '5px 0 0', color: '#666', fontSize: '14px' }}>Control project details, status, visibility, and role-based access.</p>
        </div>
        <button 
          onClick={openAddModal}
          style={{ background: '#1d4ed8', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          + Add New Project
        </button>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', width: '800px', maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 20px 0', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              {isEditing ? 'Edit Project' : 'Add New Project'}
            </h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Left Column: Basic Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <h4 style={{ margin: 0, color: '#1d4ed8' }}>Basic Details</h4>
                <input type="text" placeholder="Project Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }} disabled={isEditing} />
                <input type="text" placeholder="Category (e.g. ERP, Mobile App)" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }} />
                <input type="url" placeholder="External Project Link (URL) - e.g. HiSoft Projects" value={formData.project_url} onChange={e => setFormData({...formData, project_url: e.target.value})} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }} />
                <input type="url" placeholder="Project Logo/Image URL" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }} />
                <textarea placeholder="Short Description" rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}></textarea>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '12px', color: '#666' }}>Start Date</label>
                    <input type="date" value={formData.start_date || ''} onChange={e => setFormData({...formData, start_date: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '12px', color: '#666' }}>End Date</label>
                    <input type="date" value={formData.end_date || ''} onChange={e => setFormData({...formData, end_date: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' }} />
                  </div>
                </div>
              </div>

              {/* Right Column: Access & Status */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <h4 style={{ margin: 0, color: '#1d4ed8' }}>Status & Access Control</h4>
                
                <div>
                  <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Project Status</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                    <option value="Draft">Draft</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Visibility</label>
                  <select value={formData.visibility} onChange={e => setFormData({...formData, visibility: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                    <option value="Public">Public (Everyone)</option>
                    <option value="Logged-in Users">Logged-in Users</option>
                    <option value="Specific Roles">Specific Roles</option>
                    <option value="Specific Users">Specific Users</option>
                    <option value="Private">Private</option>
                  </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: '#f8fafc', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                  <input type="checkbox" id="showWeb" checked={formData.show_on_website} onChange={e => setFormData({...formData, show_on_website: e.target.checked})} style={{ cursor: 'pointer' }} />
                  <label htmlFor="showWeb" style={{ cursor: 'pointer', fontWeight: '500' }}>Show on Public Website</label>
                </div>

                {formData.visibility === 'Specific Roles' && (
                  <div style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px', maxHeight: '150px', overflowY: 'auto' }}>
                    <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Allowed Roles:</label>
                    {roles.map(r => (
                      <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <input type="checkbox" id={`role-${r.id}`} checked={formData.allowed_roles.includes(r.id)} onChange={() => handleRoleToggle(r.id)} />
                        <label htmlFor={`role-${r.id}`}>{r.name}</label>
                      </div>
                    ))}
                  </div>
                )}

                {(formData.visibility === 'Specific Users' || formData.visibility === 'Private') && (
                  <div style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px', maxHeight: '150px', overflowY: 'auto' }}>
                    <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Allowed Users:</label>
                    {users.map(u => {
                      const isSelected = !!formData.allowed_users[u.id];
                      return (
                        <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <input type="checkbox" id={`user-${u.id}`} checked={isSelected} onChange={() => handleUserToggle(u.id)} />
                          <label htmlFor={`user-${u.id}`} style={{ flex: 1 }}>{u.name} ({u.email})</label>
                          {isSelected && (
                            <select 
                              value={formData.allowed_users[u.id].role} 
                              onChange={(e) => handleUserRoleChange(u.id, e.target.value)}
                              style={{ padding: '2px 4px', fontSize: '11px', borderRadius: '4px' }}
                            >
                              <option value="admin">Admin</option>
                              <option value="editor">Editor</option>
                              <option value="viewer">Viewer</option>
                              <option value="member">Member</option>
                              <option value="guest">Guest</option>
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>

              {/* Full Width Actions */}
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '15px', marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
                <button type="submit" disabled={loading} style={{ flex: 2, background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>{isEditing ? 'Update Project' : 'Save Project'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Permissions Modal */}
      {showPermsModal && selectedProject && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', width: '500px', maxWidth: '100%', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 10px 0' }}>Master Permissions Control</h3>
            <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#64748b' }}>Define what features roles can access inside <strong>{selectedProject.name}</strong>.</p>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Select Role</label>
              <select value={permRole} onChange={handlePermRoleChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
                <option value="member">Member</option>
                <option value="guest">Guest</option>
                <option value="client">Client</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Allowed Permissions (comma-separated)</label>
              <textarea 
                rows={4} 
                value={permissionsStr} 
                onChange={(e) => setPermissionsStr(e.target.value)}
                placeholder="e.g. view_posts, edit_posts, delete_users"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' }}
                disabled={loadingPerms}
              />
              <p style={{ fontSize: '11px', color: '#94a3b8', margin: '4px 0 0' }}>These exact permission keys will be sent to the external app during SSO.</p>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setShowPermsModal(false)} style={{ flex: 1, background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', padding: '10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
              <button onClick={handleSavePermissions} disabled={loadingPerms} style={{ flex: 1, background: '#8b5cf6', color: '#fff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                {loadingPerms ? 'Saving...' : 'Save Permissions'}
              </button>
            </div>
          </div>
        </div>
      )}

      <table className="ms-erp-datagrid">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Visibility</th>
            <th>Dates</th>
            <th>On Website</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(p => (
            <tr key={p.id}>
              <td className="ms-erp-td-primary" style={{ fontWeight: 'bold' }}>
                {p.name}
                <div style={{ fontSize: '11px', color: '#666', fontWeight: 'normal', marginTop: '4px' }}>
                  {p.project_url ? <a href={p.project_url} target="_blank" rel="noopener noreferrer" style={{ color: '#1d4ed8' }}>{p.project_url}</a> : 'No Link'}
                </div>
              </td>
              <td>
                <span style={{ 
                  padding: '4px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold',
                  background: p.status === 'Active' ? '#dcfce7' : p.status === 'Upcoming' ? '#fef08a' : '#f1f5f9',
                  color: p.status === 'Active' ? '#166534' : p.status === 'Upcoming' ? '#854d0e' : '#475569'
                }}>
                  {p.status || 'Draft'}
                </span>
              </td>
              <td>
                <span style={{ fontSize: '12px', color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {p.visibility === 'Public' ? '🌍' : p.visibility === 'Private' ? '🔒' : '👥'} {p.visibility}
                </span>
              </td>
              <td style={{ fontSize: '12px', color: '#475569' }}>
                <div>S: {p.start_date || '-'}</div>
                <div>E: {p.end_date || '-'}</div>
              </td>
              <td>
                {p.show_on_website ? <span style={{ color: '#10b981', fontWeight: 'bold' }}>Yes</span> : <span style={{ color: '#ef4444' }}>No</span>}
              </td>
              <td>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => openPermissionsModal(p)}
                    style={{ background: '#f3e8ff', color: '#7e22ce', border: '1px solid #e9d5ff', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                  >
                    Permissions
                  </button>
                  <button 
                    onClick={() => openEditModal(p)}
                    style={{ background: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(p.name)}
                    disabled={loading}
                    style={{ background: '#fee2e2', color: '#ef4444', border: '1px solid #fca5a5', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#999' }}>No projects found. Create a project to get started.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
