import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Train,
  IndianRupee,
  Save,
  RefreshCw,
  ShieldCheck,
  Share2,
  CheckCircle2,
  AlertCircle,
  Sliders,
  Users,
  PhoneCall,
  Lock,
  FileText,
  Send,
  Printer,
  ToggleLeft,
  ToggleRight,
  Clock,
  CreditCard,
  Megaphone
} from 'lucide-react';
import api from '../../api/axios';

export default function AdminTrainPricingPage() {
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [savingConfig, setSavingConfig] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Pricing Form State
  const [formData, setFormData] = useState({
    registration_fee: 10,
    ac_exchange_fee_percent: 3,
    sleeper_exchange_fee_percent: 5,
    tte_commission_flat: 50,
    rpf_staff_fee: 20,
    exchange_price_options: '50,100,200,300,400,500,750,1000',
    pnr_role_mode: 'all',
    liability_disclaimer_text: 'We are not responsible for anything. It is totally your responsibility.',
    train_exchange_enabled: 'true',
    request_expiry_minutes: 30,
    admin_upi_id: 'railwayswap@upi',
    support_helpline_phone: '139 (Railway Helpline) / +91 98765 43210',
    live_announcement_banner: '',
  });

  // TTE Chart State (Phase 2)
  const [tteLoading, setTteLoading] = useState(true);
  const [tteData, setTteData] = useState(null);
  const [trainFilter, setTrainFilter] = useState('');
  const [shareSuccess, setShareSuccess] = useState(false);

  // Fetch Pricing Settings
  const fetchConfig = async () => {
    setLoadingConfig(true);
    setErrorMessage(null);
    try {
      const res = await api.get('/train-pricing/config');
      if (res.data?.config) {
        const c = res.data.config;
        setFormData({
          registration_fee: c.registration_fee ?? 10,
          ac_exchange_fee_percent: c.ac_exchange_fee_percent ?? 3,
          sleeper_exchange_fee_percent: c.sleeper_exchange_fee_percent ?? 5,
          tte_commission_flat: c.tte_commission_flat ?? 50,
          rpf_staff_fee: c.rpf_staff_fee ?? 20,
          exchange_price_options: Array.isArray(c.exchange_price_options)
            ? c.exchange_price_options.join(',')
            : (c.exchange_price_options || '50,100,200,300,400,500,750,1000'),
          pnr_role_mode: c.pnr_role_mode || 'all',
          liability_disclaimer_text: c.liability_disclaimer_text || 'We are not responsible for anything. It is totally your responsibility.',
          train_exchange_enabled: c.train_exchange_enabled ?? 'true',
          request_expiry_minutes: c.request_expiry_minutes ?? 30,
          admin_upi_id: c.admin_upi_id || 'railwayswap@upi',
          support_helpline_phone: c.support_helpline_phone || '139 (Railway Helpline) / +91 98765 43210',
          live_announcement_banner: c.live_announcement_banner || '',
        });
      }
    } catch (err) {
      console.error('Failed to load pricing config:', err);
      setErrorMessage('Failed to fetch pricing configuration from server.');
    } finally {
      setLoadingConfig(false);
    }
  };

  // Fetch TTE Chart
  const fetchTteChart = async (trainNum = trainFilter) => {
    setTteLoading(true);
    try {
      const params = {};
      if (trainNum) params.train_number = trainNum;
      const res = await api.get('/admin/train-tte-chart', { params });
      setTteData(res.data);
    } catch (err) {
      console.error('Failed to load TTE chart:', err);
    } finally {
      setTteLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
    fetchTteChart();
  }, []);

  const handleConfigSubmit = async (e) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
    setSavingConfig(true);
    setErrorMessage(null);
    setSaveSuccess(false);

    try {
      await api.post('/admin/train-pricing', formData);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3500);
      fetchTteChart(); // Refresh chart with updated commission rates
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to update pricing rules.');
    } finally {
      setSavingConfig(false);
    }
  };

  // Generate WhatsApp / Phone Share message for TTE
  const handleShareWithTte = (rosterItem) => {
    const text = encodeURIComponent(
      `🚆 *IRCTC Voluntary Seat Exchange Coordination Chart*\n` +
      `*Train:* ${rosterItem.train_number} - ${rosterItem.train_name}\n` +
      `*Date:* ${rosterItem.journey_date}\n` +
      `*Exchange Segment:* ${rosterItem.exchange_segment.from} ➔ ${rosterItem.exchange_segment.to}\n` +
      `*Passenger A (Holder):* ${rosterItem.passenger_holder.name} (Coach ${rosterItem.passenger_holder.coach}, ${rosterItem.passenger_holder.berth}) [PNR: ${rosterItem.passenger_holder.pnr}]\n` +
      `*Passenger B (Requester):* ${rosterItem.passenger_requester ? `${rosterItem.passenger_requester.name} (Coach ${rosterItem.passenger_requester.coach}, ${rosterItem.passenger_requester.berth}) [PNR: ${rosterItem.passenger_requester.pnr}]` : 'Awaiting mutual lock'}\n` +
      `*Coach Relation:* ${rosterItem.coach_relation}\n` +
      `*Exchange Priority:* ${rosterItem.priority}\n` +
      `*TTE Commission Share:* ₹${rosterItem.tte_commission} (Credit on approval)\n` +
      `*RPF Staff Coordination:* ₹${rosterItem.rpf_coordination_fee}\n\n` +
      `_Automated coordination chart by Unified Sharing Marketplace._`
    );

    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner / Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black mb-2">
            <Sliders className="w-3.5 h-3.5 text-emerald-700" />
            <span>Admin Controller Form &bull; Phase 1 &amp; Phase 2</span>
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            Train Seat Exchange Pricing Controller &amp; TTE Roster
          </h1>
          <p className="text-xs text-slate-500">
            Configure dynamic registration fees, AC/Sleeper percentage commissions, fixed exchange prices, PNR verification role rules, and Phase 2 TTE/RPF charts.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            type="button"
            onClick={() => { fetchConfig(); fetchTteChart(); }}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center space-x-1.5 hover:bg-slate-50 shadow-xs transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingConfig || tteLoading ? 'animate-spin' : ''}`} />
            <span>Refresh All</span>
          </button>
          <button
            type="button"
            onClick={handleConfigSubmit}
            disabled={savingConfig}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center space-x-2 shadow-md shadow-amber-500/20 transition cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{savingConfig ? 'Saving Settings...' : 'Save Controller Settings'}</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Pricing rules, platform switches, PNR role settings, and liability disclaimer successfully updated in SQL Server!</span>
        </div>
      )}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>
              {errorMessage.includes('Unauthenticated')
                ? 'Your login session has expired. Please sign in again to save settings.'
                : errorMessage}
            </span>
          </div>
          {errorMessage.includes('Unauthenticated') && (
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shrink-0 text-center shadow-xs transition"
            >
              Sign In Again
            </Link>
          )}
        </div>
      )}

      {/* MASTER SYSTEM CONTROLS CARD */}
      <div className="p-5 rounded-3xl bg-slate-900 text-white shadow-lg space-y-4 border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white tracking-tight">
                Master Platform Controls &amp; Emergency Override
              </h3>
              <p className="text-[11px] text-slate-400">
                Instant switches for platform availability, payment UPI, and live passenger alerts.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            ACTIVE SYSTEM
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {/* 1. Train Exchange Feature Switch */}
          <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-white block">Seat Exchange Feature</span>
              <span className="text-[10px] text-slate-400">
                {formData.train_exchange_enabled === 'true' ? 'Online & accepting swaps' : 'Temporarily suspended'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, train_exchange_enabled: formData.train_exchange_enabled === 'true' ? 'false' : 'true' })}
              className="focus:outline-none"
            >
              {formData.train_exchange_enabled === 'true' ? (
                <ToggleRight className="w-8 h-8 text-emerald-400" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-slate-500" />
              )}
            </button>
          </div>

          {/* 2. Auto Expiry Minutes */}
          <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700/80 space-y-1.5">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Request Auto-Timeout</span>
            </div>
            <select
              value={formData.request_expiry_minutes}
              onChange={(e) => setFormData({ ...formData, request_expiry_minutes: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-600 text-xs font-bold text-amber-300 outline-none"
            >
              <option value="15">15 Minutes (Express)</option>
              <option value="30">30 Minutes (Standard)</option>
              <option value="60">60 Minutes (Long Journey)</option>
              <option value="120">120 Minutes (Overnight)</option>
            </select>
          </div>

          {/* 3. Admin UPI ID */}
          <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700/80 space-y-1.5">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
              <CreditCard className="w-3.5 h-3.5 text-sky-400" />
              <span>Platform Fee UPI VPA</span>
            </div>
            <input
              type="text"
              value={formData.admin_upi_id}
              onChange={(e) => setFormData({ ...formData, admin_upi_id: e.target.value })}
              placeholder="admin@upi"
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-600 text-xs font-mono font-bold text-sky-300 outline-none"
            />
          </div>

          {/* 4. Support Helpline */}
          <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700/80 space-y-1.5">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>Support Helpline</span>
            </div>
            <input
              type="text"
              value={formData.support_helpline_phone}
              onChange={(e) => setFormData({ ...formData, support_helpline_phone: e.target.value })}
              placeholder="139 / +91 9876543210"
              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-600 text-xs font-bold text-emerald-300 outline-none"
            />
          </div>
        </div>

        {/* Broadcast Announcement Banner */}
        <div className="pt-1">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-300 mb-1.5">
            <Megaphone className="w-3.5 h-3.5 text-amber-400" />
            <span>Live Passenger Announcement Banner (Displayed at top of passenger website)</span>
          </div>
          <input
            type="text"
            value={formData.live_announcement_banner}
            onChange={(e) => setFormData({ ...formData, live_announcement_banner: e.target.value })}
            placeholder="e.g. Festival Rush Notice: Please verify PNR and obtain TTE sign before swap."
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 font-medium outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* SECTION 1: Dynamic Pricing & Commission Controller Form */}
      <div className="bg-white rounded-3xl border border-sky-100 p-6 card-shadow space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shadow-xs">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-slate-800 tracking-tight">
                Live Pricing, Commission &amp; Role-Based Controls
              </h2>
              <p className="text-[11px] text-slate-400">
                All values here immediately apply to the user seat exchange workflow and calculations.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-800 px-2.5 py-1 rounded-full border border-amber-200">
            SYSTEM_SETTINGS (SQL Server)
          </span>
        </div>

        <form onSubmit={handleConfigSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Registration Fee */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-600 block">
                Registration Fee (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  required
                  value={formData.registration_fee}
                  onChange={(e) => setFormData({ ...formData, registration_fee: e.target.value })}
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold outline-none focus:border-amber-500"
                />
              </div>
              <p className="text-[10px] text-slate-500">
                Mandatory entry fee charged for booking/listing seat swaps (Default: ₹10).
              </p>
            </div>

            {/* AC Exchange Fee Percent */}
            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-sky-800 block">
                AC Coach Exchange Fee (%)
              </label>
              <div className="relative">
                <span className="absolute right-3.5 top-2.5 text-xs font-bold text-slate-400">%</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  required
                  value={formData.ac_exchange_fee_percent}
                  onChange={(e) => setFormData({ ...formData, ac_exchange_fee_percent: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-sky-200 text-xs font-bold outline-none focus:border-sky-500"
                />
              </div>
              <p className="text-[10px] text-sky-700 font-medium">
                Commission charged on 1AC, 2AC, 3AC, 3E, and CC swaps (Default: 3%).
              </p>
            </div>

            {/* Sleeper Exchange Fee Percent */}
            <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-indigo-800 block">
                Sleeper Coach Exchange Fee (%)
              </label>
              <div className="relative">
                <span className="absolute right-3.5 top-2.5 text-xs font-bold text-slate-400">%</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  required
                  value={formData.sleeper_exchange_fee_percent}
                  onChange={(e) => setFormData({ ...formData, sleeper_exchange_fee_percent: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-indigo-200 text-xs font-bold outline-none focus:border-indigo-500"
                />
              </div>
              <p className="text-[10px] text-indigo-700 font-medium">
                Commission charged on Sleeper (SL) and 2S non-AC swaps (Default: 5%).
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* TTE Commission (Phase 2) */}
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-emerald-800 block">
                TTE Commission per Swap (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  step="1"
                  min="0"
                  required
                  value={formData.tte_commission_flat}
                  onChange={(e) => setFormData({ ...formData, tte_commission_flat: e.target.value })}
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold outline-none focus:border-emerald-500"
                />
              </div>
              <p className="text-[10px] text-emerald-700 font-medium">
                Phase 2: Flat commission given to on-duty TTE to take him in confidence (Default: ₹50).
              </p>
            </div>

            {/* RPF Staff Fee */}
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-purple-800 block">
                RPF Staff Coordination Pool (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  step="1"
                  min="0"
                  required
                  value={formData.rpf_staff_fee}
                  onChange={(e) => setFormData({ ...formData, rpf_staff_fee: e.target.value })}
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-purple-200 text-xs font-bold outline-none focus:border-purple-500"
                />
              </div>
              <p className="text-[10px] text-purple-700 font-medium">
                Railway Protection Force (RPF) coordination fee per exchange (Default: ₹20).
              </p>
            </div>

            {/* PNR Role Mode */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-600 block">
                PNR Verification Role Mode
              </label>
              <select
                value={formData.pnr_role_mode}
                onChange={(e) => setFormData({ ...formData, pnr_role_mode: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold outline-none focus:border-amber-500"
              >
                <option value="all">All Passengers (Allow Standard + Demo PNRs)</option>
                <option value="verified_only">Strict (ID-Verified Users Only)</option>
                <option value="admin_override">Admin Override Only (Manual Review)</option>
              </select>
              <p className="text-[10px] text-slate-500">
                Controls whether all users or only Aadhaar/Govt-verified users can confirm PNR.
              </p>
            </div>
          </div>

          {/* Fixed Price Options */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-700">
                Fixed Exchange Price Options for Passengers (₹ Comma-Separated)
              </label>
              <span className="text-[10px] text-slate-400 font-bold">
                Passengers choose one of these amounts to earn/pay
              </span>
            </div>
            <input
              type="text"
              required
              value={formData.exchange_price_options}
              onChange={(e) => setFormData({ ...formData, exchange_price_options: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold outline-none focus:border-amber-500"
              placeholder="50,100,200,300,400,500,750,1000"
            />
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] font-bold text-slate-400">Live Preview Pills:</span>
              {formData.exchange_price_options.split(',').map((val, idx) => {
                const trimmed = val.trim();
                if (!trimmed) return null;
                return (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-200"
                  >
                    ₹{trimmed}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Strict Liability Disclaimer */}
          <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200/80 space-y-2">
            <div className="flex items-center space-x-1.5 text-rose-800 font-black text-xs uppercase tracking-wider">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>Mandatory Passenger Liability Disclaimer</span>
            </div>
            <textarea
              rows={2}
              required
              value={formData.liability_disclaimer_text}
              onChange={(e) => setFormData({ ...formData, liability_disclaimer_text: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-rose-200 text-xs font-semibold outline-none focus:border-rose-500"
            />
            <p className="text-[10px] text-rose-600 font-medium">
              * Must clearly state: &quot;We are not responsible for anything. It is totally your responsibility.&quot; This is shown on all swap creation &amp; confirmation modals.
            </p>
          </div>

          {/* Form Submit */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="submit"
              disabled={savingConfig}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-md transition flex items-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{savingConfig ? 'Saving Settings...' : 'Save Controller Settings'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* SECTION 2: Phase 2 - TTE Seat Exchange Chart & Staff Commission Sharing */}
      <div className="bg-white rounded-3xl border border-sky-100 p-6 card-shadow space-y-6">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-xs">
              <Train className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-black text-slate-800 tracking-tight">
                  Phase 2: TTE Seat Exchange Chart &amp; Commission Sharing
                </h2>
                <span className="text-[9px] uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black">
                  On-Duty TTE Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Share live passenger exchange roster with the Travelling Ticket Examiner (TTE) on phone with ₹{formData.tte_commission_flat} commission to take him in confidence for smooth operations.
              </p>
            </div>
          </div>

          {/* Train search filter & Quick links */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/tte-portal"
              target="_blank"
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-xs flex items-center space-x-1.5 shadow-xs transition"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Open TTE Portal ➔</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center space-x-1 shadow-xs transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Chart</span>
            </button>

            <input
              type="text"
              placeholder="Search Train (e.g. 12951)..."
              value={trainFilter}
              onChange={(e) => setTrainFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold outline-none focus:border-emerald-500 w-36 sm:w-44"
            />
            <button
              onClick={() => fetchTteChart(trainFilter)}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
            >
              Filter
            </button>
          </div>
        </div>

        {/* Commission Metrics Cards */}
        {tteData?.commission_summary && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Total Listed Swaps</span>
              <span className="text-xl font-black text-slate-800">{tteData.total_swaps}</span>
            </div>
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100">
              <span className="text-[10px] font-black uppercase text-sky-600 block mb-0.5">Agreed &amp; Blocked Swaps</span>
              <span className="text-xl font-black text-sky-800">{tteData.agreed_swaps}</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
              <span className="text-[10px] font-black uppercase text-emerald-600 block mb-0.5">TTE Commission Pool (₹50/swap)</span>
              <span className="text-xl font-black text-emerald-800">₹{tteData.commission_summary.total_tte_commission}</span>
            </div>
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100">
              <span className="text-[10px] font-black uppercase text-purple-600 block mb-0.5">RPF Staff Pool (₹20/swap)</span>
              <span className="text-xl font-black text-purple-800">₹{tteData.commission_summary.total_rpf_fee}</span>
            </div>
          </div>
        )}

        {shareSuccess && (
          <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1.5 animate-pulse">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>TTE Chart WhatsApp dispatch launched! Roster details copied to clipboard.</span>
          </div>
        )}

        {/* Live Roster Table */}
        <div className="border border-slate-200/80 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
                <tr>
                  <th className="p-3.5">Train &amp; Sub-Leg Segment</th>
                  <th className="p-3.5">Passenger A (Holder)</th>
                  <th className="p-3.5">Passenger B (Requester)</th>
                  <th className="p-3.5">Coach Relation &amp; Priority</th>
                  <th className="p-3.5">Exchange Price &amp; TTE Cut</th>
                  <th className="p-3.5">Status &amp; Lock</th>
                  <th className="p-3.5 text-right">TTE Phone Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tteLoading ? (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-slate-400">
                      Loading live TTE seat exchange roster...
                    </td>
                  </tr>
                ) : !tteData?.roster || tteData.roster.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-slate-400">
                      No active train swaps found for TTE roster.
                    </td>
                  </tr>
                ) : (
                  tteData.roster.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition">

                      {/* Train & Sub-Leg Segment */}
                      <td className="p-3.5">
                        <div className="flex items-center space-x-1.5">
                          <span className="font-black text-slate-900 bg-sky-50 px-2 py-0.5 rounded text-[11px]">
                            {item.train_number}
                          </span>
                          <span className="font-bold text-slate-800 truncate max-w-[120px]">{item.train_name}</span>
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 mt-1">
                          <span className="text-slate-400">Segment:</span> {item.exchange_segment.from} ➔ {item.exchange_segment.to}
                        </div>
                        <div className="text-[10px] text-slate-400">Date: {item.journey_date}</div>
                      </td>

                      {/* Passenger A (Holder) */}
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{item.passenger_holder.name}</div>
                        <div className="text-[11px] font-mono text-slate-600">
                          Coach <strong className="text-sky-700">{item.passenger_holder.coach}</strong> / {item.passenger_holder.berth}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          PNR: {item.passenger_holder.pnr}
                        </div>
                      </td>

                      {/* Passenger B (Requester) */}
                      <td className="p-3.5">
                        {item.passenger_requester ? (
                          <>
                            <div className="font-bold text-slate-900">{item.passenger_requester.name}</div>
                            <div className="text-[11px] font-mono text-slate-600">
                              Coach <strong className="text-emerald-700">{item.passenger_requester.coach}</strong> / {item.passenger_requester.berth}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400">
                              PNR: {item.passenger_requester.pnr}
                            </div>
                          </>
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">Open for Request</span>
                        )}
                      </td>

                      {/* Coach Relation & Priority */}
                      <td className="p-3.5">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase mb-1 ${item.coach_relation === 'Same Coach'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                          }`}>
                          {item.coach_relation}
                        </span>
                        <div>
                          <span className={`inline-block text-[10px] font-bold px-1.5 py-0.2 rounded ${item.priority === 'Urgent'
                            ? 'bg-rose-100 text-rose-800'
                            : item.priority === 'High'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-slate-100 text-slate-700'
                            }`}>
                            {item.priority} Priority
                          </span>
                        </div>
                      </td>

                      {/* Exchange Price & TTE Cut */}
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">
                          ₹{item.exchange_price || 0}
                        </div>
                        <div className="text-[10px] text-emerald-700 font-bold">
                          TTE Cut: ₹{item.tte_commission}
                        </div>
                        <div className="text-[10px] text-purple-700 font-medium">
                          RPF: ₹{item.rpf_coordination_fee}
                        </div>
                      </td>

                      {/* Status & Name Lock */}
                      <td className="p-3.5">
                        <div className="flex items-center space-x-1 mb-1">
                          {item.is_name_blocked ? (
                            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-black">
                              <Lock className="w-3 h-3" />
                              <span>Names Blocked</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                              {item.status.toUpperCase()}
                            </span>
                          )}
                        </div>
                        {item.internal_comment && (
                          <div className="text-[10px] text-slate-500 italic max-w-[140px] truncate" title={item.internal_comment}>
                            &quot;{item.internal_comment}&quot;
                          </div>
                        )}
                      </td>

                      {/* Action: Share with TTE on Phone */}
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleShareWithTte(item)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center space-x-1 shadow-xs transition cursor-pointer"
                          title="Share coordination roster with TTE on phone via WhatsApp"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Share with TT</span>
                        </button>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

