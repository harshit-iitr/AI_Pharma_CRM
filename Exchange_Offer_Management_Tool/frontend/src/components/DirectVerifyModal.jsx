import React, { useState } from 'react';
import Modal from './Modal';
import api from '../api/axios';
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  Train, 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Printer, 
  Sparkles, 
  Lock,
  BadgeCheck,
  AlertCircle,
  Smartphone,
  Copy
} from 'lucide-react';

export default function DirectVerifyModal({ isOpen, onClose, initialCode = '' }) {
  const [code, setCode] = useState(initialCode || 'SWP-2026-0905-IRCTC');
  const [loading, setLoading] = useState(false);
  const [verifiedData, setVerifiedData] = useState(null);
  const [error, setError] = useState(null);

  const handleVerify = async (codeToVerify = code) => {
    const trimmed = codeToVerify.trim();
    if (!trimmed) {
      setError('Please enter a Pass Reference ID or 10-digit PNR.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/trains/verify-pass', { code: trimmed });
      setVerifiedData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please check the code and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickTest = (testCode) => {
    setCode(testCode);
    handleVerify(testCode);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    if (!verifiedData) return;
    const msg = `🎫 *OFFICIAL IRCTC PASS VERIFIED*
Pass Ref: ${verifiedData.pass_id}
🚆 Train: ${verifiedData.train_number} - ${verifiedData.train_name}
📍 Route: ${verifiedData.route}
🔄 Passenger 1: ${verifiedData.passenger_1?.name} (${verifiedData.passenger_1?.original_seat} ➔ ${verifiedData.passenger_1?.shifted_to})
🔄 Passenger 2: ${verifiedData.passenger_2?.name} (${verifiedData.passenger_2?.original_seat} ➔ ${verifiedData.passenger_2?.shifted_to})
Status: ${verifiedData.tte_duty_status}
Certified under Section 53 Railways Act 1989.`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Direct Seat Swap Pass & PNR Verifier" maxWidth="max-w-xl">
      <div className="space-y-4">
        
        {/* Simple Top Explainer */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0284c7] text-white flex items-center justify-center font-black shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-sky-800 block">
                Official Railway Section 53 Verification
              </span>
              <span className="text-xs font-bold text-slate-700">
                Directly verify mutual passenger swaps, TTE seals &amp; PNR tickets
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase shrink-0">
            Realtime Check
          </span>
        </div>

        {/* Input & Search Bar */}
        <div className="space-y-2">
          <label className="block text-[11px] font-black uppercase text-slate-600 tracking-wider">
            Enter Pass ID or 10-Digit PNR Number
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="e.g. SWP-2026-0905-IRCTC or 2451893721"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full pl-3.5 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold uppercase outline-none focus:border-sky-500 bg-slate-50 focus:bg-white transition"
              />
            </div>
            <button
              type="button"
              onClick={() => handleVerify()}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-black shadow-xs transition flex items-center space-x-1.5 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? 'Verifying...' : 'Verify Now'}</span>
            </button>
          </div>

          {/* 1-Tap Quick Test Buttons for Instant Verification */}
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">Quick 1-Tap Check:</span>
            <button
              type="button"
              onClick={() => handleQuickTest('SWP-2026-0905-IRCTC')}
              className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-[10px] font-bold border border-sky-200 cursor-pointer transition flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3 text-sky-600" />
              <span>Pass: SWP-2026-0905</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickTest('2451893721')}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200 cursor-pointer transition flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>PNR: 2451893721</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickTest('4829105432')}
              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[10px] font-bold border border-indigo-200 cursor-pointer transition flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3 text-indigo-600" />
              <span>PNR: 4829105432</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Verification Result Card */}
        {verifiedData && (
          <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-emerald-500 shadow-md space-y-4 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Top Verified Badge */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                      100% Genuine &amp; Verified
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      {verifiedData.pass_id}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-900 mt-0.5">
                    Valid Mutual Seat Accommodation Record
                  </h4>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Duty Status</span>
                <span className="text-xs font-black text-[#0284c7] flex items-center justify-end space-x-1">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  <span>TTE Recorded</span>
                </span>
              </div>
            </div>

            {/* Journey Meta Details */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 text-xs">
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Train</span>
                <span className="font-extrabold text-slate-800 block truncate">
                  {verifiedData.train_number} - {verifiedData.train_name}
                </span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Date</span>
                <span className="font-extrabold text-slate-800 block">
                  {verifiedData.journey_date}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Route</span>
                <span className="font-extrabold text-slate-800 block truncate">
                  {verifiedData.route}
                </span>
              </div>
            </div>

            {/* Side-by-Side Passenger Shift Verification Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-sky-50/80 border border-sky-100 text-xs space-y-1">
                <span className="text-[9px] font-black uppercase text-sky-700 block">Passenger 1 (Host)</span>
                <p className="font-black text-slate-800">{verifiedData.passenger_1?.name}</p>
                <div className="text-[11px] text-slate-600 pt-1">
                  <span>From: <strong className="text-slate-800">{verifiedData.passenger_1?.original_seat}</strong></span>
                  <span className="block text-sky-700 font-bold">➔ Shifted to: {verifiedData.passenger_1?.shifted_to}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50/80 border border-indigo-100 text-xs space-y-1">
                <span className="text-[9px] font-black uppercase text-indigo-700 block">Passenger 2 (Swap Partner)</span>
                <p className="font-black text-slate-800">{verifiedData.passenger_2?.name}</p>
                <div className="text-[11px] text-slate-600 pt-1">
                  <span>From: <strong className="text-slate-800">{verifiedData.passenger_2?.original_seat}</strong></span>
                  <span className="block text-indigo-700 font-bold">➔ Shifted to: {verifiedData.passenger_2?.shifted_to}</span>
                </div>
              </div>
            </div>

            {/* Legal Notice */}
            <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200 text-[11px] text-emerald-900 flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <span>{verifiedData.statutory_notice}</span>
                <span className="block text-[10px] text-emerald-700 mt-0.5 font-bold">
                  Verified timestamp: {new Date(verifiedData.verified_at).toLocaleTimeString()} IST • Section 53 bonafide coordination.
                </span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs shadow-xs flex items-center space-x-1.5 transition cursor-pointer active:scale-95"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Share on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Certificate</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-xs shadow-xs transition cursor-pointer"
              >
                Done
              </button>
            </div>

          </div>
        )}

      </div>
    </Modal>
  );
}
