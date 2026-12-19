import React, { useState } from 'react';
import { Lock, AlertTriangle, CheckCircle2, ShieldCheck, Mail, Smartphone, RefreshCw } from 'lucide-react';
import api from '../../api/axios';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, fetchProfile } from '../../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { notify } from '../../utils/notify';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Email verification state
  const [emailVerifying, setEmailVerifying] = useState(false);
  const [emailMsg, setEmailMsg] = useState(null);

  // MFA state
  const [mfaLoading, setMfaLoading] = useState(false);
  const [mfaEnabled, setMfaEnabled] = useState(user?.preferences?.mfa_enabled ?? false);
  const [mfaMsg, setMfaMsg] = useState(null);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await api.put('/profile/password', passwordForm);
      setSuccess(true);
      setPasswordForm({
        current_password: '',
        new_password: '',
        new_password_confirmation: '',
      });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = async () => {
    setEmailVerifying(true);
    try {
      const res = await api.post('/profile/email/verify');
      setEmailMsg(res.data.message);
      notify.success('Email verification updated.');
      dispatch(fetchProfile());
    } catch (err) {
      notify.error('Failed to verify email.');
    } finally {
      setEmailVerifying(false);
    }
  };

  const handleToggleMfa = async () => {
    setMfaLoading(true);
    try {
      const res = await api.post('/profile/mfa/toggle');
      setMfaEnabled(res.data.mfa_enabled);
      setMfaMsg(res.data.message);
      dispatch(fetchProfile());
      setTimeout(() => setMfaMsg(null), 3000);
    } catch (err) {
      notify.error('Failed to toggle MFA.');
    } finally {
      setMfaLoading(false);
    }
  };

  const handleDeactivate = async () => {
    if (!window.confirm('Are you sure you want to deactivate your account? You will be signed out.')) return;
    try {
      await api.delete('/profile');
      dispatch(logoutUser());
      navigate('/');
    } catch (err) {
      notify.error('Failed to deactivate account.');
    }
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">
          Account Security & Settings
        </h1>
        <p className="text-xs text-slate-500">
          Manage your login credentials, multi-factor authentication, email verification, and account status.
        </p>
      </div>

      {/* Email Verification Section */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2.5">
            <Mail className="w-5 h-5 text-sky-600" />
            <h2 className="text-base font-extrabold text-slate-800">Email Verification</h2>
          </div>
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
            user?.email_verified_at || emailMsg ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
          }`}>
            {user?.email_verified_at || emailMsg ? 'Verified' : 'Unverified'}
          </span>
        </div>

        <p className="text-xs text-slate-500">
          Registered email: <strong className="text-slate-800">{user?.email || 'N/A'}</strong>
        </p>

        {emailMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{emailMsg}</span>
          </div>
        )}

        {!user?.email_verified_at && !emailMsg && (
          <button
            onClick={handleVerifyEmail}
            disabled={emailVerifying}
            className="px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-bold text-xs flex items-center space-x-1.5 transition-colors disabled:opacity-50"
          >
            {emailVerifying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
            <span>Verify Email Now</span>
          </button>
        )}
      </div>

      {/* Multi-Factor Authentication (MFA) Section */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2.5">
            <Smartphone className="w-5 h-5 text-sky-600" />
            <h2 className="text-base font-extrabold text-slate-800">Multi-Factor Authentication (MFA)</h2>
          </div>
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
            mfaEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
          }`}>
            {mfaEnabled ? 'Active (Enabled)' : 'Disabled'}
          </span>
        </div>

        <p className="text-xs text-slate-500">
          Add an extra layer of defense to your sharing marketplace profile against unauthorized logins and session hijacks.
        </p>

        {mfaMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{mfaMsg}</span>
          </div>
        )}

        <button
          onClick={handleToggleMfa}
          disabled={mfaLoading}
          className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors flex items-center space-x-1.5 ${
            mfaEnabled
              ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
          }`}
        >
          {mfaLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
          <span>{mfaEnabled ? 'Disable Two-Factor Authentication' : 'Enable Two-Factor Authentication (MFA)'}</span>
        </button>
      </div>

      {/* Change Password Form */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 sm:p-8 space-y-6">
        <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-100">
          <Lock className="w-5 h-5 text-sky-600" />
          <h2 className="text-base font-extrabold text-slate-800">Change Account Password</h2>
        </div>

        {success && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Password updated successfully!</span>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Current Password *
            </label>
            <input
              type="password"
              required
              value={passwordForm.current_password}
              onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                New Password *
              </label>
              <input
                type="password"
                required
                placeholder="Min 8 chars"
                value={passwordForm.new_password}
                onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Confirm New Password *
              </label>
              <input
                type="password"
                required
                value={passwordForm.new_password_confirmation}
                onChange={(e) => setPasswordForm({ ...passwordForm, new_password_confirmation: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 text-white font-bold text-xs shadow-md shadow-sky-500/20"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>

      {/* Danger Zone: Deactivation */}
      <div className="bg-rose-50/50 rounded-3xl border border-rose-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-2 text-rose-700 font-extrabold text-sm">
          <AlertTriangle className="w-5 h-5" />
          <span>Danger Zone</span>
        </div>
        <p className="text-xs text-rose-900/80 leading-relaxed">
          Deactivating your account will pause your active listings, cancel pending enquiries, and sign you out of all sessions. You can contact support to reactivate your profile later.
        </p>
        <button
          onClick={handleDeactivate}
          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-colors"
        >
          Deactivate My Account
        </button>
      </div>

    </div>
  );
}
