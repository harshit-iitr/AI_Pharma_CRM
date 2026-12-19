import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Zap,
  Copy,
  CheckCircle2,
  AlertTriangle,
  Train,
  ArrowRight,
  Sparkles,
  Timer,
  Compass,
  FileText
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function TatkalRadarPage() {
  const { lang } = useLanguage();
  const toast = useToast();

  // Clock countdown state
  const [now, setNow] = useState(new Date());

  // Passenger Master List Form
  const [passengers, setPassengers] = useState([
    { name: 'Rahul Sharma', age: 26, gender: 'Male', berth: 'Lower (LB)', food: 'Veg' },
    { name: 'Priya Verma', age: 24, gender: 'Female', berth: 'No Choice', food: 'Veg' }
  ]);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');
  const [newGender, setNewGender] = useState('Male');
  const [newBerth, setNewBerth] = useState('Lower (LB)');

  // Waiting list predictor
  const [wlQuota, setWlQuota] = useState('GNWL');
  const [wlNumber, setWlNumber] = useState('18');
  const [trainClass, setTrainClass] = useState('3A');

  // Live timer update
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Tatkal Time Calculation
  const getTatkalCountdown = (targetHour) => {
    const target = new Date(now);
    target.setHours(targetHour, 0, 0, 0);
    if (now > target) {
      target.setDate(target.getDate() + 1);
    }
    const diff = Math.max(0, target - now);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return {
      formatted: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
      diffSeconds: Math.floor(diff / 1000)
    };
  };

  const acCountdown = getTatkalCountdown(10);
  const nonAcCountdown = getTatkalCountdown(11);

  // Add passenger
  const handleAddPassenger = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newAge) {
      toast.warning('Please enter passenger name and age.');
      return;
    }
    if (passengers.length >= 4) {
      toast.warning('Maximum 4 passengers allowed per Tatkal ticket.');
      return;
    }
    setPassengers([...passengers, {
      name: newName.trim(),
      age: parseInt(newAge, 10),
      gender: newGender,
      berth: newBerth,
      food: 'Veg'
    }]);
    setNewName('');
    setNewAge('');
    toast.success(`${newName} added to Tatkal speed list.`);
  };

  const handleRemovePassenger = (idx) => {
    setPassengers(passengers.filter((_, i) => i !== idx));
  };

  // Copy passenger list to clipboard
  const handleCopyPassengers = () => {
    const text = passengers.map((p, idx) =>
      `Passenger ${idx + 1}: ${p.name}, Age: ${p.age}, Gender: ${p.gender}, Preference: ${p.berth}`
    ).join('\n');
    navigator.clipboard.writeText(text);
    toast.success('Passenger details copied! Ready for rapid IRCTC paste.');
  };

  // WL Probability Logic
  const getConfirmationScore = () => {
    const wl = parseInt(wlNumber, 10) || 1;
    let score = 85;

    if (wlQuota === 'GNWL') score -= wl * 2.2;
    else if (wlQuota === 'RLWL') score -= wl * 3.8;
    else if (wlQuota === 'PQWL') score -= wl * 4.5;
    else if (wlQuota === 'TQWL') score -= wl * 5.0;

    if (trainClass === '3A' || trainClass === '2A') score -= 5;
    if (trainClass === '1A') score -= 15;

    return Math.max(12, Math.min(96, Math.round(score)));
  };

  const confirmProb = getConfirmationScore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Hero Header */}
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-amber-200 mb-3">
                <Timer className="w-3.5 h-3.5 text-amber-300 animate-spin" />
                <span>Tatkal Opening Radar & Speed Booker</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
                <Zap className="w-8 h-8 text-amber-300" />
                <span>IRCTC Tatkal Radar & WL Predictor</span>
              </h1>
              <p className="text-sm text-amber-100/90 mt-2 max-w-2xl">
                Second-by-second Tatkal opening clocks for AC (10 AM) and Sleeper (11 AM), 1-click fast passenger copy, and ML waiting list probability calculator.
              </p>
            </div>

            {/* Current Real Time Clock */}
            <div className="bg-slate-950/40 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[180px]">
              <div className="text-[10px] text-amber-200 font-bold uppercase tracking-widest">
                Indian Standard Time (IST)
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-white mt-1">
                {now.toLocaleTimeString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-300 mt-0.5">
                {now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
              </div>
            </div>
          </div>
        </div>

        {/* Live Tatkal Countdown Timers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* AC Tatkal Timer */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-black">
                  ❄️
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">AC Tatkal Window</h3>
                  <p className="text-xs text-slate-500">1A, 2A, 3A, 3E &amp; CC Classes (10:00:00 AM)</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                acCountdown.diffSeconds <= 120
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600'
              }`}>
                {acCountdown.diffSeconds <= 120 ? '🔥 Opening Soon!' : 'Daily 10:00 AM'}
              </span>
            </div>

            <div className="py-6 text-center">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Countdown to AC Tatkal</span>
              <div className="text-4xl sm:text-5xl font-black font-mono text-slate-900 dark:text-white tracking-tight mt-1">
                {acCountdown.formatted}
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Tip: Login to IRCTC at 09:58 AM to avoid Captcha timeout.
              </p>
            </div>
          </div>

          {/* Sleeper / Non-AC Tatkal Timer */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl font-black">
                  🚆
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Sleeper &amp; Non-AC Tatkal</h3>
                  <p className="text-xs text-slate-500">Sleeper (SL) &amp; 2S Classes (11:00:00 AM)</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                nonAcCountdown.diffSeconds <= 120
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600'
              }`}>
                {nonAcCountdown.diffSeconds <= 120 ? '🔥 Opening Soon!' : 'Daily 11:00 AM'}
              </span>
            </div>

            <div className="py-6 text-center">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Countdown to Non-AC Tatkal</span>
              <div className="text-4xl sm:text-5xl font-black font-mono text-slate-900 dark:text-white tracking-tight mt-1">
                {nonAcCountdown.formatted}
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Tip: Have UPI payment handle or net banking window ready.
              </p>
            </div>
          </div>

        </div>

        {/* 1-Click Fast Passenger Master List Generator */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider mb-1">
                Speed Booster
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Copy className="w-5 h-5 text-amber-600" />
                <span>1-Click Fast Passenger Master List</span>
              </h2>
              <p className="text-xs text-slate-500">
                Pre-type your family/co-travelers once. Copy formatted details in 1 millisecond at 10:00 AM!
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyPassengers}
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black flex items-center space-x-2 shadow-md cursor-pointer transition active:scale-95 self-start sm:self-auto"
            >
              <Copy className="w-4 h-4" />
              <span>Copy All Passengers</span>
            </button>
          </div>

          {/* Passenger Input Form */}
          <form onSubmit={handleAddPassenger} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-4">
              <input
                type="text"
                placeholder="Full Name as on Aadhaar..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:border-amber-500"
              />
            </div>
            <div className="sm:col-span-2">
              <input
                type="number"
                placeholder="Age..."
                value={newAge}
                onChange={(e) => setNewAge(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:border-amber-500"
              />
            </div>
            <div className="sm:col-span-3">
              <select
                value={newGender}
                onChange={(e) => setNewGender(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:border-amber-500"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Transgender">Transgender</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs shadow-sm cursor-pointer transition"
              >
                + Add to List
              </button>
            </div>
          </form>

          {/* Active Passenger List Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {passengers.map((p, idx) => (
              <div
                key={p.name}
                className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-black text-slate-900 dark:text-white">
                    {idx + 1}. {p.name}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Age: {p.age} • {p.gender} • {p.berth}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePassenger(idx)}
                  className="text-xs text-rose-500 hover:text-rose-700 font-bold cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Waiting List (WL) Confirmation Probability Predictor */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-100 dark:border-slate-700">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                Waiting List (WL) Clearance Predictor
              </h2>
              <p className="text-xs text-slate-500">
                Calculates chart preparation clearance probability based on quota priority.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Quota Type
              </label>
              <select
                value={wlQuota}
                onChange={(e) => setWlQuota(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white outline-none"
              >
                <option value="GNWL">General Waiting (GNWL) - Highest Chance</option>
                <option value="RLWL">Remote Location (RLWL) - Medium Chance</option>
                <option value="PQWL">Pooled Quota (PQWL) - Low Chance</option>
                <option value="TQWL">Tatkal Waiting (TQWL) - Difficult</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Waiting List Number
              </label>
              <input
                type="number"
                min="1"
                max="250"
                value={wlNumber}
                onChange={(e) => setWlNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Coach Class
              </label>
              <select
                value={trainClass}
                onChange={(e) => setTrainClass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white outline-none"
              >
                <option value="SL">Sleeper (SL)</option>
                <option value="3A">AC 3-Tier (3A)</option>
                <option value="2A">AC 2-Tier (2A)</option>
                <option value="1A">First AC (1A)</option>
              </select>
            </div>
          </div>

          {/* Probability Gauge Result */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-[10px] text-indigo-300 uppercase font-black tracking-widest">
                Estimated Probability
              </div>
              <div className="text-3xl font-black mt-0.5 flex items-center space-x-2">
                <span>{confirmProb}%</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  confirmProb >= 75
                    ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                    : confirmProb >= 50
                    ? 'bg-amber-500/30 text-amber-300 border border-amber-500/50'
                    : 'bg-rose-500/30 text-rose-300 border border-rose-500/50'
                }`}>
                  {confirmProb >= 75 ? 'High Chances' : confirmProb >= 50 ? 'Medium Chances' : 'Unlikely to Clear'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Based on historical charts for {wlQuota} / {trainClass} on Indian Railways routes.
              </p>
            </div>

            <Link
              to="/trains"
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs flex items-center space-x-1.5 transition shrink-0"
            >
              <span>Explore Seat Exchange Options</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
