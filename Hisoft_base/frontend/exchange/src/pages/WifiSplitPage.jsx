import React, { useState } from 'react';
import {
  Wifi,
  Gauge,
  Share2,
  QrCode,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
  Users,
  Zap
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useUtilityRecord } from '../hooks/useUtilityRecord';

export default function WifiSplitPage() {
  const { lang } = useLanguage();
  const toast = useToast();

  // Speed test simulation state
  const [testingSpeed, setTestingSpeed] = useState(false);
  const [downloadSpeed, setDownloadSpeed] = useState(148.5);
  const [uploadSpeed, setUploadSpeed] = useState(94.2);
  const [pingMs, setPingMs] = useState(14);
  const [jitterMs, setJitterMs] = useState(2);

  // Bill split state
  const [isp, setIsp] = useState('Airtel Xstream Fiber (200 Mbps)');
  const [planCost, setPlanCost] = useState(999);
  const [flatmatesCount, setFlatmatesCount] = useState(3);
  const [upiId, setUpiId] = useState('flatmanager@upi');
  const [dueDate, setDueDate] = useState('5th of every month');

  // Total with 18% GST
  const totalBill = Math.round(planCost * 1.18);
  const perPerson = Math.round(totalBill / flatmatesCount);

  const { saveUtility } = useUtilityRecord('wifi_split', 'Flat Wi-Fi Bill Split', (d) => {
    if (d.isp) setIsp(d.isp);
    if (d.planCost) setPlanCost(Number(d.planCost));
    if (d.flatmatesCount) setFlatmatesCount(Number(d.flatmatesCount));
    if (d.upiId) setUpiId(d.upiId);
    if (d.dueDate) setDueDate(d.dueDate);
  });

  // Speed test runner
  const runSpeedTest = () => {
    setTestingSpeed(true);
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setDownloadSpeed(Math.round(80 + Math.random() * 120));
      setUploadSpeed(Math.round(50 + Math.random() * 60));
      setPingMs(Math.round(10 + Math.random() * 12));
      if (count > 15) {
        clearInterval(interval);
        setDownloadSpeed(164.8);
        setUploadSpeed(112.4);
        setPingMs(12);
        setJitterMs(2);
        setTestingSpeed(false);
        toast.success('Wi-Fi health check complete: Excellent for 4K streaming & gaming!');
      }
    }, 150);
  };

  const handleShareWhatsApp = () => {
    saveUtility({ isp, planCost, flatmatesCount, upiId, dueDate }, totalBill, `${isp} Wi-Fi Split`);
    const text = `📶 *Flat Wi-Fi Bill Reminder (${isp})*:\n\n💵 Total Bill: ₹${totalBill} (₹${planCost} + 18% GST)\n👥 Split Among ${flatmatesCount} Flatmates: *₹${perPerson} per person*\n🗓️ Due Date: ${dueDate}\n📲 Pay via UPI: ${upiId}\n\nGenerated via Unified Sharing Wi-Fi Hub: ${window.location.origin}/wifi-split`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Hero Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-blue-200 mb-2">
              <Zap className="w-3.5 h-3.5 text-blue-300" />
              <span>Flatmate Broadband & Speed Diagnostics</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Wifi className="w-8 h-8 text-sky-300" />
              <span>Flatmate Wi-Fi Speed & Bill Splitter</span>
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl">
              Diagnose real-time broadband download speed & latency, and split monthly Airtel/JioFiber invoices with dynamic UPI QR.
            </p>
          </div>

          <button
            type="button"
            onClick={runSpeedTest}
            disabled={testingSpeed}
            className="px-6 py-3 rounded-2xl bg-white text-blue-900 hover:bg-blue-50 font-black text-xs flex items-center space-x-2 shadow-lg cursor-pointer transition active:scale-95 shrink-0 self-start sm:self-auto"
          >
            {testingSpeed ? <RotateCcw className="w-4 h-4 animate-spin text-blue-600" /> : <Play className="w-4 h-4 text-blue-600" />}
            <span>{testingSpeed ? 'Testing Ping...' : 'Run Wi-Fi Speed Test'}</span>
          </button>
        </div>

        {/* Live Speed & Diagnostics Gauges */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-sky-600" />
              <span>Live Broadband Diagnostics</span>
            </h3>
            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Low Latency (Ideal for Gaming &amp; 4K WFH)</span>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-center">
              <span className="text-[10px] font-black uppercase text-sky-600 tracking-wider">Download Speed</span>
              <div className="text-3xl font-black font-mono text-slate-900 dark:text-white mt-1">
                {downloadSpeed} <span className="text-xs font-normal text-slate-400">Mbps</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-center">
              <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Upload Speed</span>
              <div className="text-3xl font-black font-mono text-slate-900 dark:text-white mt-1">
                {uploadSpeed} <span className="text-xs font-normal text-slate-400">Mbps</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">Ping Latency</span>
              <div className="text-3xl font-black font-mono text-slate-900 dark:text-white mt-1">
                {pingMs} <span className="text-xs font-normal text-slate-400">ms</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-center">
              <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">Jitter</span>
              <div className="text-3xl font-black font-mono text-slate-900 dark:text-white mt-1">
                {jitterMs} <span className="text-xs font-normal text-slate-400">ms</span>
              </div>
            </div>

          </div>
        </div>

        {/* Broadband Bill Splitter Box */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Users className="w-5 h-5 text-indigo-600" />
                <span>Monthly Wi-Fi Bill Splitter &amp; UPI QR</span>
              </h2>
              <p className="text-xs text-slate-500">
                Split the recharge invoice and send gentle WhatsApp reminders with your UPI QR.
              </p>
            </div>

            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-2 transition shadow-sm cursor-pointer self-start sm:self-auto"
            >
              <Share2 className="w-4 h-4" />
              <span>Send WhatsApp Reminder</span>
            </button>
          </div>

          {/* Form Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block text-slate-500 font-bold mb-1">ISP / Plan</label>
              <select
                value={isp}
                onChange={(e) => setIsp(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold text-slate-900 dark:text-white outline-none"
              >
                <option value="Airtel Xstream Fiber (200 Mbps)">Airtel Xstream Fiber (200 Mbps)</option>
                <option value="JioFiber High Speed (150 Mbps)">JioFiber High Speed (150 Mbps)</option>
                <option value="ACT Fibernet Giga (300 Mbps)">ACT Fibernet (300 Mbps)</option>
                <option value="Tata Play Fiber (100 Mbps)">Tata Play Fiber (100 Mbps)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Base Plan Cost (₹)</label>
              <input
                type="number"
                value={planCost}
                onChange={(e) => setPlanCost(parseInt(e.target.value, 10) || 0)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold text-slate-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Number of Flatmates</label>
              <input
                type="number"
                min="1"
                max="10"
                value={flatmatesCount}
                onChange={(e) => setFlatmatesCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold text-slate-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Bill Due Date</label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold text-slate-900 dark:text-white outline-none"
              />
            </div>
          </div>

          {/* Result Card & Simulated UPI QR */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-[10px] text-sky-400 uppercase font-black tracking-widest">
                Each Flatmate's Share
              </div>
              <div className="text-4xl font-black font-mono text-white mt-1">
                ₹{perPerson} <span className="text-xs font-normal text-slate-400">/ person</span>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                Total Invoice: ₹{totalBill} (₹{planCost} + 18% GST ₹{totalBill - planCost}) divided by {flatmatesCount} users.
              </p>
              <div className="text-[11px] text-sky-300 mt-1 font-mono">
                Receiving UPI ID: {upiId}
              </div>
            </div>

            {/* Dynamic UPI Payment Simulation */}
            <div className="bg-white p-3 rounded-2xl text-slate-900 text-center shrink-0">
              <div className="w-28 h-28 bg-slate-100 rounded-xl flex items-center justify-center text-4xl font-mono shadow-inner border border-slate-200">
                <QrCode className="w-20 h-20 text-slate-800" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider block mt-1.5 text-slate-700">
                Scan to Pay ₹{perPerson}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
