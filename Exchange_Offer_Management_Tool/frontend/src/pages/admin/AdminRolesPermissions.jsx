import React, { useState, useEffect, useMemo } from 'react';
import {
  Shield,
  CheckCircle2,
  Save,
  Users,
  Lock,
  RefreshCw,
  CheckSquare,
  Square,
} from 'lucide-react';
import api from '../../api/axios';

const MODULE_LABELS = {
  listings: 'Rent Marketplace (Flats, Offices, Rooms & Chat)',
  train: 'Train Seat Exchange & TTE Portal',
  admin: 'Admin Dashboard & Settings',
  users: 'Users & Role Management',
  moderation: 'Listing Moderation & Reports',
  verification: 'ID Verifications',
  audit: 'Audit & Security Logs',
};

export default function AdminRolesPermissions() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [selectedPermIds, setSelectedPermIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const fetchMatrix = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/roles-permissions');
      const fetchedRoles = res.data.roles || [];
      setRoles(fetchedRoles);
      setPermissions(res.data.permissions || []);

      if (fetchedRoles.length > 0) {
        const target =
          fetchedRoles.find((r) => r.id === selectedRoleId) || fetchedRoles[0];
        setSelectedRoleId(target.id);
        setSelectedPermIds((target.permissions || []).map((p) => p.id));
      }
    } catch (err) {
      console.error('Failed to load roles matrix:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatrix();
  }, []);

  const selectedRole = useMemo(
    () => roles.find((r) => r.id === selectedRoleId) || null,
    [roles, selectedRoleId]
  );

  const permissionsByModule = useMemo(() => {
    const grouped = {};
    for (const perm of permissions) {
      const mod = perm.module || 'general';
      if (!grouped[mod]) grouped[mod] = [];
      grouped[mod].push(perm);
    }
    return grouped;
  }, [permissions]);

  const handleSelectRole = (role) => {
    setSelectedRoleId(role.id);
    setSelectedPermIds((role.permissions || []).map((p) => p.id));
    setStatusMessage(null);
  };

  const togglePermission = (permId) => {
    setSelectedPermIds((prev) =>
      prev.includes(permId) ? prev.filter((id) => id !== permId) : [...prev, permId]
    );
  };

  const toggleModuleAll = (modPerms) => {
    const modIds = modPerms.map((p) => p.id);
    const allSelected = modIds.every((id) => selectedPermIds.includes(id));
    if (allSelected) {
      setSelectedPermIds((prev) => prev.filter((id) => !modIds.includes(id)));
    } else {
      setSelectedPermIds((prev) => Array.from(new Set([...prev, ...modIds])));
    }
  };

  const handleSave = async () => {
    if (!selectedRole) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await api.put(`/admin/roles/${selectedRole.id}/permissions`, {
        permission_ids: selectedPermIds,
      });
      const updatedRole = res.data.role;
      setRoles((prev) =>
        prev.map((r) =>
          r.id === updatedRole.id ? { ...updatedRole, users_count: r.users_count } : r
        )
      );
      setSelectedPermIds((updatedRole.permissions || []).map((p) => p.id));
      setStatusMessage({
        type: 'success',
        text: `Saved ${updatedRole.permissions?.length || 0} permissions for ${updatedRole.name}.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save role permissions.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center space-x-2">
            <Shield className="w-6 h-6 text-amber-500" />
            <span>Roles &amp; Permissions (RBAC)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Define exactly which role can post Flat/Office ads, upload photos, exchange train seats, or moderate users.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchMatrix}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center space-x-1.5 self-start cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Matrix</span>
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl p-10 text-center text-xs font-bold text-slate-400 border border-sky-100">
          Loading roles &amp; permissions matrix...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Roles List */}
          <div className="lg:col-span-4 space-y-2.5">
            {roles.map((role) => {
              const active = role.id === selectedRoleId;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleSelectRole(role)}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                      : 'bg-white text-slate-800 border-sky-100 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-black text-sm">{role.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        active ? 'bg-amber-400 text-slate-950' : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      {role.permissions?.length || 0} / {permissions.length}
                    </span>
                  </div>
                  <p className={`text-[11px] line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {role.description || role.slug}
                  </p>
                  <div className={`mt-2 flex items-center space-x-2 text-[10px] font-bold ${active ? 'text-sky-300' : 'text-slate-400'}`}>
                    <Users className="w-3 h-3" />
                    <span>{role.users_count ?? 0} user(s)</span>
                    <span>•</span>
                    <span className="font-mono">{role.slug}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Permissions Checkboxes */}
          <div className="lg:col-span-8">
            {selectedRole && (
              <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-sky-600" />
                      <h2 className="text-lg font-black text-slate-900">
                        {selectedRole.name} Permissions
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {selectedPermIds.length} of {permissions.length} permissions enabled for <code className="font-mono text-sky-700">{selectedRole.slug}</code>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 text-white text-xs font-black inline-flex items-center space-x-1.5 shadow-md disabled:opacity-60 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : 'Save Role Permissions'}</span>
                  </button>
                </div>

                {statusMessage && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold flex items-center space-x-2 ${
                      statusMessage.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <div className="space-y-4">
                  {Object.entries(permissionsByModule).map(([mod, modPerms]) => {
                    const allChecked = modPerms.every((p) => selectedPermIds.includes(p.id));
                    return (
                      <div key={mod} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                            {MODULE_LABELS[mod] || mod}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleModuleAll(modPerms)}
                            className="text-[11px] font-bold text-sky-700 hover:text-sky-900 inline-flex items-center space-x-1 cursor-pointer"
                          >
                            {allChecked ? (
                              <>
                                <CheckSquare className="w-3.5 h-3.5" />
                                <span>Uncheck All</span>
                              </>
                            ) : (
                              <>
                                <Square className="w-3.5 h-3.5" />
                                <span>Select All</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {modPerms.map((perm) => {
                            const checked = selectedPermIds.includes(perm.id);
                            return (
                              <label
                                key={perm.id}
                                className={`flex items-start space-x-2.5 p-3 rounded-xl border transition cursor-pointer ${
                                  checked
                                    ? 'bg-white border-sky-400 shadow-2xs'
                                    : 'bg-white/60 border-slate-200 hover:border-slate-300'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => togglePermission(perm.id)}
                                  className="mt-0.5 rounded border-slate-300 text-sky-600"
                                />
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-slate-800 leading-snug">
                                    {perm.name}
                                  </div>
                                  <div className="text-[10px] font-mono text-slate-400 truncate">
                                    {perm.slug}
                                  </div>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
