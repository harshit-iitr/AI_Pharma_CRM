import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle, 
  Sliders, 
  Train, 
  ShieldCheck, 
  Mail,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import api from '../../api/axios';

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  // Grouped system settings
  const [formData, setFormData] = useState({
    // Platform
    app_name: 'Unified Sharing Marketplace',
    support_email: 'support@sharingmarketplace.com',
    allow_new_registrations: 'true',
    maintenance_mode: 'false',
    // Train Exchange
    train_exchange_enabled: 'true',
    train_exchange_disclaimer: 'Indian Railways rules require mutual physical presence and compliance with the Railways Act, 1989. The platform provides discovery and mutual matching only without fee for train exchange.',
    max_active_train_offers_per_user: '3',
    // Safety & Accommodations
    auto_approve_listings: 'true',
    require_phone_verification: 'true',
    max_photos_per_listing: '8',
  });

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/settings');
      const settingsList = res.data.settings || [];
      const loaded = {};
      settingsList.forEach((s) => {
        loaded[s.key] = s.value;
      });
      setFormData((prev) => ({ ...prev, ...loaded }));
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleToggle = (key) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key] === 'true' ? 'false' : 'true',
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    const payload = Object.entries(formData).map(([key, value]) => ({
      key,
      value: String(value),
    }));

    try {
      await api.put('/admin/settings', { settings: payload });
      setStatusMsg({ type: 'success', text: 'System settings successfully saved and applied to SQL Server.' });
      setTimeout(() => setStatusMsg(null), 5000);
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update system settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              <Sliders className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Platform Settings</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Global operational controls, compliance disclaimers, and marketplace engine parameters.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={fetchSettings}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Reload</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving || loading}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-2 transition disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Configuration'}</span>
          </button>
        </div>
      </div>

      {/* Status Alert */}
      {statusMsg && (
        <div
          className={`p-4 rounded-2xl border text-xs font-semibold flex items-center space-x-2.5 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-3xl p-16 border border-sky-100 card-shadow text-center text-slate-400 text-xs">
          <RefreshCw className="w-6 h-6 text-sky-500 animate-spin mx-auto mb-2" />
          Reading system parameters from database...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {/* Section 1: General Platform */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 card-shadow space-y-5">
            <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-100">
              <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                <Settings className="w-4 h-4" />
              </div>
              <h2 className="font-extrabold text-sm text-slate-800">General Platform Configuration</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Application Name
                </label>
                <input
                  type="text"
                  value={formData.app_name || ''}
                  onChange={(e) => handleChange('app_name', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Official Support Contact Email
                </label>
                <input
                  type="email"
                  value={formData.support_email || ''}
                  onChange={(e) => handleChange('support_email', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <span className="font-bold text-xs text-slate-800 block">Allow New User Registrations</span>
                  <span className="text-[11px] text-slate-400">Permit new public signups on the marketplace</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle('allow_new_registrations')}
                  className="text-2xl text-sky-600 focus:outline-none"
                >
                  {formData.allow_new_registrations === 'true' ? (
                    <ToggleRight className="w-8 h-8 text-sky-600" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-slate-400" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <span className="font-bold text-xs text-slate-800 block">Maintenance Mode</span>
                  <span className="text-[11px] text-slate-400">Temporarily freeze write operations</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle('maintenance_mode')}
                  className="text-2xl text-sky-600 focus:outline-none"
                >
                  {formData.maintenance_mode === 'true' ? (
                    <ToggleRight className="w-8 h-8 text-rose-600" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-slate-400" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Train Seat Exchange & Railway Compliance */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 card-shadow space-y-5">
            <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-100">
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Train className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm text-slate-800">Train Seat Exchange & Compliance</h2>
                <span className="text-[11px] text-slate-400">Indian Railways Act, 1989 Regulatory Guardrails</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mandatory Railway Compliance Disclaimer Text
                </label>
                <textarea
                  rows={3}
                  value={formData.train_exchange_disclaimer || ''}
                  onChange={(e) => handleChange('train_exchange_disclaimer', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Displayed on all train seat exchange creation cards, modals, and detail pages.
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Max Active Train Offers Per User
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={formData.max_active_train_offers_per_user || '3'}
                    onChange={(e) => handleChange('max_active_train_offers_per_user', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div>
                    <span className="font-bold text-xs text-slate-800 block">Train Seat Module Active</span>
                    <span className="text-[11px] text-slate-400">Enable peer-to-peer berth exchange</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle('train_exchange_enabled')}
                    className="text-2xl text-sky-600 focus:outline-none"
                  >
                    {formData.train_exchange_enabled === 'true' ? (
                      <ToggleRight className="w-8 h-8 text-sky-600" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-slate-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Safety & Listing Governance */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 card-shadow space-y-5">
            <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-100">
              <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm text-slate-800">Safety & Listing Governance</h2>
                <span className="text-[11px] text-slate-400">Accommodation and Roommate Quality Standards</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <span className="font-bold text-xs text-slate-800 block">Auto-Approve New Listings</span>
                  <span className="text-[11px] text-slate-400">New listings go active immediately without admin triage</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle('auto_approve_listings')}
                  className="text-2xl text-sky-600 focus:outline-none"
                >
                  {formData.auto_approve_listings === 'true' ? (
                    <ToggleRight className="w-8 h-8 text-sky-600" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-slate-400" />
                  )}
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Max Uploaded Photos per Property
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={formData.max_photos_per_listing || '8'}
                  onChange={(e) => handleChange('max_photos_per_listing', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-extrabold text-sm shadow-lg shadow-blue-500/20 flex items-center space-x-2 transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving System Changes...' : 'Save All Settings'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
