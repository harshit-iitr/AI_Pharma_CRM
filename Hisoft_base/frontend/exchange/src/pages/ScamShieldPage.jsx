import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Search, 
  CheckCircle2, 
  XCircle, 
  PhoneCall, 
  Share2, 
  HelpCircle, 
  FileWarning, 
  Plus, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

const KNOWN_FLAGGED_DATABASE = [
  {
    target: '9811100000',
    type: 'phone',
    status: 'fraud',
    reportsCount: 14,
    reportedReason: 'Fake Army Officer scam: Demands ₹3,000 gate pass token before flat visit in Bengaluru.',
    city: 'Bengaluru / Pune',
    flagDate: '2026-11-15'
  },
  {
    target: 'advance.token@upi',
    type: 'upi',
    status: 'fraud',
    reportsCount: 9,
    reportedReason: 'Sends fake QR code to scan and steals bank balance under pretext of refund.',
    city: 'Delhi-NCR',
    flagDate: '2026-11-12'
  },
  {
    target: '9845011223',
    type: 'phone',
    status: 'safe',
    reportsCount: 0,
    reportedReason: 'Verified Property Host on Unified Sharing. 100% ID Aadhaar verified, 0 complaints.',
    city: 'Bengaluru',
    flagDate: '2026-11-19'
  }
];

export default function ScamShieldPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  // 5-Question Risk Meter
  const [quizAnswers, setQuizAnswers] = useState({
    gatePassFee: false,
    armyOfficerId: false,
    refuseVideoCall: false,
    tooCheapRent: false,
    reverseQrCode: false
  });

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportData, setReportData] = useState({
    targetNumber: '',
    scamType: 'Gate Pass / Visiting Fee Scam',
    city: 'Bengaluru',
    description: ''
  });
  const [reportedSuccess, setReportedSuccess] = useState(false);

  const handleScan = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setScanning(false);
      const clean = searchQuery.trim().toLowerCase().replace(/[^a-z0-9@.]/g, '');
      const match = KNOWN_FLAGGED_DATABASE.find(item => item.target.toLowerCase() === clean);

      if (match) {
        setScanResult(match);
      } else {
        // Unknown / Clean status with guidance
        setScanResult({
          target: searchQuery,
          status: 'unknown_clean',
          reportsCount: 0,
          reportedReason: 'No previous complaints or cyber fraud flags detected for this number.',
          city: 'Across India',
          flagDate: 'Checked Today'
        });
      }
    }, 800);
  };

  const handleAnswerChange = (key) => {
    setQuizAnswers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const riskCount = Object.values(quizAnswers).filter(Boolean).length;

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportData.targetNumber) return;
    setReportedSuccess(true);
    setTimeout(() => {
      setShowReportModal(false);
      setReportedSuccess(false);
      setReportData({
        targetNumber: '',
        scamType: 'Gate Pass / Visiting Fee Scam',
        city: 'Bengaluru',
        description: ''
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-700 via-red-700 to-amber-700 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-rose-200 text-xs font-bold mb-4">
              <ShieldAlert className="w-4 h-4 text-rose-300" />
              <span>National Rental Scam &amp; Cyber Fraud Protection</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Landlord &amp; Broker Scam Shield
            </h1>
            <p className="mt-2 text-sm sm:text-base text-rose-100 leading-relaxed">
              Don't lose your hard-earned security deposit to fake army officers or token scams! Scan phone numbers &amp; UPI IDs, test deals with our 30-second fraud risk meter, and report cyber fraudsters.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowReportModal(true)}
                className="px-5 py-3 rounded-2xl bg-white text-rose-800 hover:bg-rose-50 font-black text-xs shadow-lg flex items-center space-x-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-rose-600" />
                <span>Report Suspicious Broker / Number</span>
              </button>
              <a
                href="tel:1930"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <PhoneCall className="w-4 h-4 text-amber-300" />
                <span>National Cyber Crime: Dial 1930</span>
              </a>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <ShieldAlert className="w-96 h-96" />
          </div>
        </div>

        {/* 1. Phone & UPI Instant Fraud Scanner */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <Search className="w-5 h-5 text-rose-600" />
              <span>Instant Landlord Phone / UPI ID Fraud Scanner</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Enter the landlord or broker's 10-digit mobile number or UPI handle before paying any advance token money.
            </p>
          </div>

          <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <input
              type="text"
              placeholder="e.g. 9811100000 or advance.token@upi"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold outline-none focus:border-rose-500 text-slate-800 dark:text-white"
            />
            <button
              type="submit"
              disabled={scanning}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs shadow-md shadow-rose-500/25 transition disabled:opacity-50 cursor-pointer shrink-0"
            >
              {scanning ? 'Verifying with Database...' : 'Scan for Fraud Flags'}
            </button>
          </form>

          {/* Quick Demo Scan Chips */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-bold">Try Demo:</span>
            <button
              type="button"
              onClick={() => { setSearchQuery('9811100000'); }}
              className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 font-bold text-[11px] border border-rose-200 dark:border-rose-800 cursor-pointer"
            >
              Known Fraud: 9811100000
            </button>
            <button
              type="button"
              onClick={() => { setSearchQuery('9845011223'); }}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-bold text-[11px] border border-emerald-200 dark:border-emerald-800 cursor-pointer"
            >
              Verified Safe: 9845011223
            </button>
          </div>

          {/* Scan Results Card */}
          {scanResult && (
            <div className={`p-6 rounded-2xl border transition animate-in fade-in zoom-in-95 space-y-3 ${
              scanResult.status === 'fraud'
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                : scanResult.status === 'safe'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 text-sky-900 dark:text-sky-200'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {scanResult.status === 'fraud' ? (
                    <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  )}
                  <span className="text-base font-black">
                    {scanResult.status === 'fraud'
                      ? '⚠️ HIGH RISK FRAUD ALERT — DO NOT TRANSFER MONEY'
                      : scanResult.status === 'safe'
                      ? '✓ 100% VERIFIED SAFE OWNER'
                      : '✓ NO CYBER FRAUD COMPLAINTS FOUND'}
                  </span>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/60 dark:bg-slate-800">
                  {scanResult.target}
                </span>
              </div>

              <p className="text-xs leading-relaxed font-medium">
                {scanResult.reportedReason}
              </p>

              <div className="pt-2 border-t border-current/10 flex flex-wrap gap-4 text-[11px] font-bold">
                <span>Total Fraud Reports: {scanResult.reportsCount}</span>
                <span>Active Region: {scanResult.city}</span>
                <span>Verification Time: {scanResult.flagDate}</span>
              </div>
            </div>
          )}
        </div>

        {/* 2. Interactive 30-Second Scam Risk Meter */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-bold mb-2">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <span>Deal Evaluation Checklist</span>
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                30-Second Scam Risk Meter: Is Your Deal Legitimate?
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tick any suspicious behavior you encountered with the landlord or agent:
              </p>
            </div>

            {/* Risk Gauge Badge */}
            <div className={`px-5 py-3 rounded-2xl flex flex-col items-center justify-center font-black shrink-0 ${
              riskCount === 0 
                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                : riskCount <= 2
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
            }`}>
              <span className="text-[10px] uppercase tracking-wider">Current Risk Level</span>
              <span className="text-xl">
                {riskCount === 0 ? '🟢 100% Safe Deal' : riskCount <= 2 ? '🟡 Moderate Caution' : '🔴 99% CONFIRMED SCAM'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
            
            <label className="flex items-start space-x-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 cursor-pointer transition">
              <input
                type="checkbox"
                checked={quizAnswers.gatePassFee}
                onChange={() => handleAnswerChange('gatePassFee')}
                className="w-4 h-4 text-rose-600 rounded mt-0.5 shrink-0"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  1. Asking for Gate Pass / Visiting Fee beforehand?
                </span>
                <span className="text-slate-500 text-[11px]">
                  Real owners NEVER charge money just to view a flat. Any demand for ₹1,000–₹3,000 "gate pass" is 100% fraud.
                </span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 cursor-pointer transition">
              <input
                type="checkbox"
                checked={quizAnswers.armyOfficerId}
                onChange={() => handleAnswerChange('armyOfficerId')}
                className="w-4 h-4 text-rose-600 rounded mt-0.5 shrink-0"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  2. Sent an Indian Army / Defence / CRPF ID card on WhatsApp?
                </span>
                <span className="text-slate-500 text-[11px]">
                  Classic cyber gang trick. Real army officers never send their military identity cards to strangers on WhatsApp.
                </span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 cursor-pointer transition">
              <input
                type="checkbox"
                checked={quizAnswers.refuseVideoCall}
                onChange={() => handleAnswerChange('refuseVideoCall')}
                className="w-4 h-4 text-rose-600 rounded mt-0.5 shrink-0"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  3. Refusing physical in-person meeting or live video call?
                </span>
                <span className="text-slate-500 text-[11px]">
                  They claim they are currently posted in another city (Kashmir/Assam) and will courier keys after deposit.
                </span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 cursor-pointer transition">
              <input
                type="checkbox"
                checked={quizAnswers.tooCheapRent}
                onChange={() => handleAnswerChange('tooCheapRent')}
                className="w-4 h-4 text-rose-600 rounded mt-0.5 shrink-0"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  4. Rent is unrealistically cheap for the prime location?
                </span>
                <span className="text-slate-500 text-[11px]">
                  e.g. Luxurious 2BHK in Indiranagar/Koramangala for just ₹10,000 to lure desperate tenants into paying advance.
                </span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 cursor-pointer transition md:col-span-2">
              <input
                type="checkbox"
                checked={quizAnswers.reverseQrCode}
                onChange={() => handleAnswerChange('reverseQrCode')}
                className="w-4 h-4 text-rose-600 rounded mt-0.5 shrink-0"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  5. Sent a QR code claiming "Scan this to receive your token refund"?
                </span>
                <span className="text-slate-500 text-[11px]">
                  Scanning a QR code ALWAYS sends money out of your bank account, it NEVER receives money!
                </span>
              </div>
            </label>

          </div>
        </div>

        {/* 3. Golden Rules of Scam-Free Renting */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
          <h2 className="text-lg font-black flex items-center space-x-2 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <span>3 Golden Rules to Never Get Scammed in India</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <span className="text-emerald-400 font-black">Rule 1: Never Pay Advance</span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Never transfer ₹1 before physically walking inside the flat, checking keys, and speaking face-to-face with the owner.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <span className="text-emerald-400 font-black">Rule 2: Demand Rental Deed</span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Always generate our <Link to="/agreement" className="text-sky-400 underline">E-Signed Rental Agreement</Link> before remitting security deposits.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
              <span className="text-emerald-400 font-black">Rule 3: Audit Room Inventory</span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Execute our <Link to="/room-inventory" className="text-sky-400 underline">Room Inventory Checklist</Link> so landlords cannot deduct fraudulent move-out repair charges.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Report Scammer Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <FileWarning className="w-5 h-5 text-rose-600" />
                <span>Report Scammer / Fraudulent Broker</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {reportedSuccess ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-base font-black text-slate-900 dark:text-white">Fraud Report Logged!</h4>
                <p className="text-xs text-slate-500">Thank you for protecting fellow flatmates and tenants from cyber fraud.</p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Scammer Phone Number / UPI ID
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9811100000 or fake.token@upi"
                    value={reportData.targetNumber}
                    onChange={(e) => setReportData({ ...reportData, targetNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Scam Type</label>
                    <select
                      value={reportData.scamType}
                      onChange={(e) => setReportData({ ...reportData, scamType: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                    >
                      <option value="Gate Pass / Visiting Fee Scam">Gate Pass / Visiting Fee</option>
                      <option value="Fake Army Officer ID">Fake Army Officer ID</option>
                      <option value="Deposit Theft / No Keys">Deposit Theft / No Keys</option>
                      <option value="Reverse QR Code Scam">Reverse QR Code Scam</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">City</label>
                    <select
                      value={reportData.city}
                      onChange={(e) => setReportData({ ...reportData, city: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                    >
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Pune">Pune</option>
                      <option value="Delhi-NCR">Delhi-NCR</option>
                      <option value="Mumbai">Mumbai</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Incident Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Describe how they tried to demand advance token money..."
                    value={reportData.description}
                    onChange={(e) => setReportData({ ...reportData, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>

                <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black shadow-md cursor-pointer"
                  >
                    Submit Fraud Report
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
