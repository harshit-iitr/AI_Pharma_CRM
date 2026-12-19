import React, { useState, useEffect } from 'react';
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Users,
  CreditCard,
  Share2,
  Copy,
  DollarSign,
  AlertCircle,
  QrCode,
  Sparkles,
  Database,
  Save
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import api from '../api/axios';

export default function MaidTrackerPage() {
  const { addToast } = useToast();

  const [maidName, setMaidName] = useState(() => localStorage.getItem('maid_tracker_name') || 'Sunita Didi');
  const [role, setRole] = useState(() => localStorage.getItem('maid_tracker_role') || 'Cook & Cleaning');
  const [monthlySalary, setMonthlySalary] = useState(() => localStorage.getItem('maid_tracker_salary') || '4500');
  const [allowedLeaves, setAllowedLeaves] = useState(() => localStorage.getItem('maid_tracker_leaves') || '2');
  const [totalDaysInMonth] = useState(30);
  const [savingDb, setSavingDb] = useState(false);
  const [dbSynced, setDbSynced] = useState(false);

  // Flatmates list
  const [flatmates, setFlatmates] = useState(() => {
    const saved = localStorage.getItem('maid_tracker_flatmates');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { id: 1, name: 'Aakash' },
      { id: 2, name: 'Vikram' },
      { id: 3, name: 'Sameer' },
      { id: 4, name: 'Deepak' }
    ];
  });

  const [maidUpi, setMaidUpi] = useState(() => localStorage.getItem('maid_tracker_upi') || 'sunita@paytm');
  const [showQr, setShowQr] = useState(false);

  // 30 days status: 'P' = Present, 'A' = Absent, 'H' = Half-day
  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('maid_tracker_attendance');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    const initial = {};
    for (let i = 1; i <= 30; i++) {
      if (i === 12 || i === 24) initial[i] = 'A'; // 2 sample absents
      else initial[i] = 'P';
    }
    return initial;
  });

  // Load from database on mount
  useEffect(() => {
    const loadFromDb = async () => {
      try {
        const res = await api.get('/utilities/maid_tracker');
        if (res.data?.record?.data_json) {
          const d = res.data.record.data_json;
          if (d.maidName) { setMaidName(d.maidName); localStorage.setItem('maid_tracker_name', d.maidName); }
          if (d.role) { setRole(d.role); localStorage.setItem('maid_tracker_role', d.role); }
          if (d.monthlySalary) { setMonthlySalary(String(d.monthlySalary)); localStorage.setItem('maid_tracker_salary', String(d.monthlySalary)); }
          if (d.allowedLeaves) { setAllowedLeaves(String(d.allowedLeaves)); localStorage.setItem('maid_tracker_leaves', String(d.allowedLeaves)); }
          if (d.flatmates) { setFlatmates(d.flatmates); localStorage.setItem('maid_tracker_flatmates', JSON.stringify(d.flatmates)); }
          if (d.maidUpi) { setMaidUpi(d.maidUpi); localStorage.setItem('maid_tracker_upi', d.maidUpi); }
          if (d.attendance) { setAttendance(d.attendance); localStorage.setItem('maid_tracker_attendance', JSON.stringify(d.attendance)); }
          setDbSynced(true);
        }
      } catch (err) {
        // use local cache if offline
      }
    };
    loadFromDb();
  }, []);

  const saveToDatabase = async (override = {}) => {
    setSavingDb(true);
    try {
      const payload = {
        utility_type: 'maid_tracker',
        title: `${override.maidName || maidName} Attendance & Salary`,
        summary_amount: parseFloat(override.monthlySalary || monthlySalary) || 0,
        status: 'active',
        data_json: {
          maidName: override.maidName || maidName,
          role: override.role || role,
          monthlySalary: override.monthlySalary || monthlySalary,
          allowedLeaves: override.allowedLeaves || allowedLeaves,
          flatmates: override.flatmates || flatmates,
          maidUpi: override.maidUpi || maidUpi,
          attendance: override.attendance || attendance,
        }
      };
      await api.post('/utilities', payload);
      setDbSynced(true);
      addToast('Data successfully saved in Database!', 'success');
    } catch (e) {
      addToast('Saved locally. Database sync failed.', 'warning');
    } finally {
      setSavingDb(false);
    }
  };

  const toggleDay = (day) => {
    const current = attendance[day] || 'P';
    const next = current === 'P' ? 'A' : current === 'A' ? 'H' : 'P';
    const updated = { ...attendance, [day]: next };
    setAttendance(updated);
    localStorage.setItem('maid_tracker_attendance', JSON.stringify(updated));
    saveToDatabase({ attendance: updated });
  };

  const handleMaidNameChange = (val) => {
    setMaidName(val);
    localStorage.setItem('maid_tracker_name', val);
  };

  const handleRoleChange = (val) => {
    setRole(val);
    localStorage.setItem('maid_tracker_role', val);
  };

  const handleSalaryChange = (val) => {
    setMonthlySalary(val);
    localStorage.setItem('maid_tracker_salary', val);
  };

  const handleLeavesChange = (val) => {
    setAllowedLeaves(val);
    localStorage.setItem('maid_tracker_leaves', val);
  };

  // Math Calculations
  const salaryNum = parseFloat(monthlySalary) || 0;
  const allowedLeavesNum = parseInt(allowedLeaves) || 0;
  const perDayRate = salaryNum / totalDaysInMonth;

  let absentCount = 0;
  let halfDayCount = 0;
  let presentCount = 0;

  for (let i = 1; i <= 30; i++) {
    const status = attendance[i] || 'P';
    if (status === 'A') absentCount++;
    else if (status === 'H') halfDayCount += 0.5;
    else presentCount++;
  }

  const effectiveLeaves = absentCount + halfDayCount;
  const extraLeaves = Math.max(0, effectiveLeaves - allowedLeavesNum);
  const deduction = Math.round(extraLeaves * perDayRate);
  const finalSalary = Math.max(0, Math.round(salaryNum - deduction));
  const numFlatmates = flatmates.length || 1;
  const perPersonShare = Math.round(finalSalary / numFlatmates);

  const generateSalarySlip = () => {
    let slip = `🧹 MONTHLY MAID & COOK ATTENDANCE SLIP\n`;
    slip += `Helper: ${maidName} (${role})\n`;
    slip += `Base Monthly Salary: ₹${salaryNum}\n`;
    slip += `Days Present: ${presentCount} | Days Absent: ${absentCount} (Half-days: ${halfDayCount * 2})\n`;
    slip += `Allowed Leaves: ${allowedLeavesNum} days | Extra Leaves: ${extraLeaves} days\n`;
    slip += `Deduction: -₹${deduction}\n`;
    slip += `👉 NET PAYABLE SALARY: ₹${finalSalary}\n\n`;
    slip += `👥 Roommate Division (${numFlatmates} members):\n`;
    flatmates.forEach((f) => {
      slip += `   • ${f.name}: ₹${perPersonShare}\n`;
    });
    slip += `\nPlease pay directly to Maid UPI: ${maidUpi}\nCalculated via Unified Sharing Maid Tracker.`;
    return slip;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateSalarySlip());
    addToast('Maid attendance & salary slip copied!', 'success');
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(generateSalarySlip())}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-semibold uppercase tracking-wider">
              <Calendar className="w-4 h-4 text-violet-400" />
              Transparent Diary • Zero Month-End Arguments
            </div>
            <button
              type="button"
              onClick={() => saveToDatabase()}
              disabled={savingDb}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold hover:bg-emerald-500/30 transition shadow-xs"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{savingDb ? 'Saving to Database...' : dbSynced ? '✓ Stored in Database' : 'Save to Database'}</span>
            </button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            Maid & Cook Attendance Salary Tracker
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Track daily attendance for your flat's cook, cleaner, or maid. Automatic deduction calculation for unapproved leaves and equal per-roommate salary split with instant UPI QR.
          </p>
        </div>

        {/* Global Settings & Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <label className="text-xs text-slate-400 block mb-1">Helper Name & Role</label>
            <input
              type="text"
              value={maidName}
              onChange={(e) => handleMaidNameChange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-sm text-white font-bold focus:outline-none focus:border-violet-500"
            />
            <input
              type="text"
              value={role}
              onChange={(e) => handleRoleChange(e.target.value)}
              placeholder="Role (e.g. Cook & Dusting)"
              className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-3 py-1 text-xs text-slate-400 mt-2 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <label className="text-xs text-slate-400 block mb-1">Fixed Monthly Salary (₹)</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-slate-500 text-sm">₹</span>
              <input
                type="number"
                value={monthlySalary}
                onChange={(e) => handleSalaryChange(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-sm text-white font-bold focus:outline-none focus:border-violet-500"
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">Rate: ₹{Math.round(perDayRate)} / day</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
            <label className="text-xs text-slate-400 block mb-1">Paid Allowed Leaves</label>
            <input
              type="number"
              value={allowedLeaves}
              onChange={(e) => handleLeavesChange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-sm text-white font-bold focus:outline-none focus:border-violet-500"
            />
            <p className="text-xs text-violet-400 mt-2">No pay cut for up to {allowedLeaves} days</p>
          </div>

          <div className="bg-gradient-to-br from-violet-950/40 to-slate-900 border border-violet-500/30 rounded-2xl p-4 flex flex-col justify-between">
            <span className="text-xs text-slate-400">Net Payable Salary:</span>
            <div className="text-2xl font-bold text-violet-300">₹{finalSalary}</div>
            <div className="text-xs text-emerald-400 font-medium">
              ₹{perPersonShare} / roommate ({numFlatmates} members)
            </div>
          </div>
        </div>

        {/* 30-Day Attendance Grid */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-violet-400" />
                Monthly Attendance Grid (Click Day to Toggle)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Click any day circle to cycle: Present (Green) ➔ Absent (Red) ➔ Half-Day (Yellow)
              </p>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Present ({presentCount})
              </span>
              <span className="flex items-center gap-1 text-rose-400">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Absent ({absentCount})
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Half-day ({halfDayCount * 2})
              </span>
            </div>
          </div>

          {/* 30 Days Circles */}
          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3">
            {Array.from({ length: 30 }, (_, idx) => idx + 1).map((day) => {
              const status = attendance[day] || 'P';
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-center select-none ${
                    status === 'P'
                      ? 'bg-emerald-500/10 border-emerald-500/40 hover:bg-emerald-500/20 text-emerald-300'
                      : status === 'A'
                      ? 'bg-rose-500/10 border-rose-500/40 hover:bg-rose-500/20 text-rose-300'
                      : 'bg-amber-500/10 border-amber-500/40 hover:bg-amber-500/20 text-amber-300'
                  }`}
                >
                  <span className="text-xs text-slate-400 font-mono">Day {day}</span>
                  <span className="text-sm font-extrabold mt-1">
                    {status === 'P' ? '✅' : status === 'A' ? '❌' : '⏳'}
                  </span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider mt-0.5">
                    {status === 'P' ? 'Present' : status === 'A' ? 'Absent' : 'Half'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Summary Calculation Ribbon */}
          <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="space-y-1 text-slate-300">
              <p>
                <strong>Calculation:</strong> Base ₹{salaryNum} - ({extraLeaves} extra leaves × ₹{Math.round(perDayRate)}/day) = <strong>₹{finalSalary}</strong>
              </p>
              <p className="text-slate-400">
                {extraLeaves > 0
                  ? `Deduction applied for ${extraLeaves} days beyond the ${allowedLeavesNum} allowed paid leaves.`
                  : `Full salary credited. No deduction since total leaves (${effectiveLeaves}) are within the ${allowedLeavesNum} allowed limit.`}
              </p>
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowQr(true)}
                className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-violet-950/40"
              >
                <QrCode className="w-3.5 h-3.5" /> Show Maid UPI QR
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-emerald-950/40"
              >
                <Share2 className="w-3.5 h-3.5" /> WhatsApp to Flatmates
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                title="Copy Text"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* UPI QR Modal */}
        {showQr && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full space-y-4 text-center">
              <h3 className="text-base font-bold text-white">UPI Payment QR for {maidName}</h3>
              <p className="text-xs text-slate-400">Total Net Amount: ₹{finalSalary} (or ₹{perPersonShare}/roommate)</p>
              
              <div className="p-4 bg-white rounded-2xl inline-block mx-auto shadow-xl">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${maidUpi}&pn=${encodeURIComponent(maidName)}&am=${finalSalary}&cu=INR`)}`}
                  alt="UPI QR Code"
                  className="w-44 h-44 mx-auto"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 block">Maid UPI ID</label>
                <input
                  type="text"
                  value={maidUpi}
                  onChange={(e) => setMaidUpi(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white text-center font-mono focus:outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowQr(false)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold py-2 rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
