import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Search, Shield, Ban, CheckCircle } from 'lucide-react';
import api from '../../api/axios';
import { notify } from '../../utils/notify';

const AVAILABLE_ROLES = [
  { slug: 'guest', label: 'Guest (Read Only)' },
  { slug: 'user', label: 'User' },
  { slug: 'verified_user', label: 'Verified User' },
  { slug: 'property_owner', label: 'Property Owner' },
  { slug: 'moderator', label: 'Moderator' },
  { slug: 'support_agent', label: 'Support Agent' },
  { slug: 'admin', label: 'Administrator' },
  { slug: 'super_admin', label: 'Super Admin' },
];

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users', { params: { search } });
      setUsers(res.data.data || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusChange = async (userId, nextStatus, role) => {
    try {
      await api.patch(`/admin/users/${userId}/status`, { status: nextStatus, role });
      notify.success('User status updated.');
      fetchUsers();
    } catch (err) {
      notify.error('Failed to update user.');
    }
  };

  const handleRoleChange = async (user, nextRole) => {
    try {
      await api.patch(`/admin/users/${user.id}/status`, {
        status: user.status,
        role: nextRole,
      });
      notify.success(`Role updated to ${nextRole}.`);
      fetchUsers();
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to update user role.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">User Management</h1>
          <p className="text-xs text-slate-500">Manage member privileges, roles, and account status.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/roles"
            className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 text-xs font-bold inline-flex items-center space-x-1.5"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Role Permissions</span>
          </Link>
          <form onSubmit={(e) => { e.preventDefault(); fetchUsers(); }} className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-amber-500 bg-white"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">City</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50">
                  <td className="p-4">
                    <div className="font-extrabold text-slate-800">{u.name}</div>
                    <div className="text-slate-400 text-[11px]">{u.email}</div>
                  </td>
                  <td className="p-4">
                    <select
                      value={u.role || 'user'}
                      onChange={(e) => handleRoleChange(u, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 text-xs outline-none focus:border-sky-500 cursor-pointer"
                    >
                      {AVAILABLE_ROLES.map((r) => (
                        <option key={r.slug} value={r.slug}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4">{u.profile?.city || '—'}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                      u.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {u.status === 'active' ? (
                      <button
                        onClick={() => handleStatusChange(u.id, 'suspended')}
                        className="px-3 py-1 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-[11px]"
                      >
                        Suspend
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStatusChange(u.id, 'active')}
                        className="px-3 py-1 rounded-lg border border-emerald-200 text-emerald-600 hover:bg-emerald-50 font-bold text-[11px]"
                      >
                        Activate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
