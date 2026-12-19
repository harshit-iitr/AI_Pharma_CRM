import React, { useState } from 'react';
import {
  Calculator,
  Copy,
  CheckCircle2,
  Printer,
  RotateCcw,
  ArrowRight,
  Smartphone,
  QrCode,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUtilityRecord } from '../hooks/useUtilityRecord';

export default function RentSplitCalculatorPage() {
  const [flatmatesCount, setFlatmatesCount] = useState(3);
  const [splitMode, setSplitMode] = useState('equal'); // 'equal' | 'room_size'

  // Expenses State
  const [baseRent, setBaseRent] = useState(30000);
  const [electricity, setElectricity] = useState(2500);
  const [wifi, setWifi] = useState(1000);
  const [maidCook, setMaidCook] = useState(4000);
  const [maintenance, setMaintenance] = useState(2000);
  const [groceries, setGroceries] = useState(0);

  // Custom room split percentages for 2 or 3 flatmates
  const [masterSharePercent, setMasterSharePercent] = useState(45);

  const [copiedSummary, setCopiedSummary] = useState(false);
  const [upiVpa, setUpiVpa] = useState('aarav@oksbi');
  const [upiModalShare, setUpiModalShare] = useState(null);

  const { saveUtility } = useUtilityRecord('rent_split', 'Flatmate Rent & Bills Split', (d) => {
    if (d.flatmatesCount) setFlatmatesCount(Number(d.flatmatesCount));
    if (d.splitMode) setSplitMode(d.splitMode);
    if (d.baseRent !== undefined) setBaseRent(Number(d.baseRent));
    if (d.electricity !== undefined) setElectricity(Number(d.electricity));
    if (d.wifi !== undefined) setWifi(Number(d.wifi));
    if (d.maidCook !== undefined) setMaidCook(Number(d.maidCook));
    if (d.maintenance !== undefined) setMaintenance(Number(d.maintenance));
    if (d.groceries !== undefined) setGroceries(Number(d.groceries));
    if (d.masterSharePercent !== undefined) setMasterSharePercent(Number(d.masterSharePercent));
    if (d.upiVpa) setUpiVpa(d.upiVpa);
  });

  // Computations
  const totalUtilities = Number(electricity || 0) + Number(wifi || 0) + Number(maidCook || 0) + Number(maintenance || 0) + Number(groceries || 0);
  const totalExpense = Number(baseRent || 0) + totalUtilities;
  const utilityPerPerson = Math.round(totalUtilities / (flatmatesCount || 1));

  // Calculate per person share based on mode
  const getFlatmateShares = () => {
    const list = [];
    if (splitMode === 'equal') {
      const equalRent = Math.round(baseRent / flatmatesCount);
      for (let i = 1; i <= flatmatesCount; i++) {
        list.push({
          id: i,
          title: `Flatmate ${i}`,
          room: i === 1 ? 'Master Bedroom (Primary)' : `Standard Room ${i}`,
          rentShare: equalRent,
          utilityShare: utilityPerPerson,
          total: equalRent + utilityPerPerson,
        });
      }
    } else {
      // Room size split: Flatmate 1 pays masterSharePercent, rest divide the remainder
      const masterRent = Math.round((baseRent * masterSharePercent) / 100);
      const remainingRent = baseRent - masterRent;
      const otherRent = Math.round(remainingRent / (flatmatesCount - 1));

      list.push({
        id: 1,
        title: 'Flatmate 1 (Master Bedroom)',
        room: 'Master Bed + Attached Bathroom',
        rentShare: masterRent,
        utilityShare: utilityPerPerson,
        total: masterRent + utilityPerPerson,
      });

      for (let i = 2; i <= flatmatesCount; i++) {
        list.push({
          id: i,
          title: `Flatmate ${i}`,
          room: `Standard Room (Shared Bath)`,
          rentShare: otherRent,
          utilityShare: utilityPerPerson,
          total: otherRent + utilityPerPerson,
        });
      }
    }
    return list;
  };

  const shares = getFlatmateShares();

  const handleCopyWhatsApp = () => {
    const month = new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' });
    let text = `🏠 *Roommate Rent & Utility Breakdown (${month})*\n`;
    text += `------------------------------------\n`;
    text += `💰 Base Rent: ₹${baseRent.toLocaleString('en-IN')}\n`;
    if (electricity > 0) text += `⚡ Electricity: ₹${electricity.toLocaleString('en-IN')}\n`;
    if (wifi > 0) text += `📶 Wi-Fi: ₹${wifi.toLocaleString('en-IN')}\n`;
    if (maidCook > 0) text += `🧹 Maid & Cook: ₹${maidCook.toLocaleString('en-IN')}\n`;
    if (maintenance > 0) text += `🏢 Maintenance: ₹${maintenance.toLocaleString('en-IN')}\n`;
    if (groceries > 0) text += `🛒 Shared Groceries: ₹${groceries.toLocaleString('en-IN')}\n`;
    text += `📊 *Total Expenses: ₹${totalExpense.toLocaleString('en-IN')}*\n\n`;
    text += `👥 *Per-Person Share:*\n`;
    shares.forEach((s) => {
      text += `• *${s.title}*: ₹${s.total.toLocaleString('en-IN')} (Rent: ₹${s.rentShare.toLocaleString('en-IN')} + Bills: ₹${s.utilityShare.toLocaleString('en-IN')})\n`;
    });
    text += `\n_Generated with HiSoft Rent Split Calculator_`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
    saveUtility({
      flatmatesCount, splitMode, baseRent, electricity, wifi, maidCook, maintenance, groceries, masterSharePercent, upiVpa,
    }, totalExpense, `Flatmate Rent Split (₹${totalExpense})`);
  };

  const handleDirectWhatsApp = () => {
    let text = `🏠 *FLATMATE RENT & BILL SPLIT SUMMARY*\n`;
    text += `📅 Month: ${new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}\n`;
    text += `👥 Total Flatmates: ${flatmatesCount}\n`;
    text += `💰 Total Expenses: ₹${totalExpense.toLocaleString('en-IN')}\n\n`;
    text += `*Expense Breakdown:*\n`;
    text += `• Base House Rent: ₹${baseRent.toLocaleString('en-IN')}\n`;
    if (electricity > 0) text += `• Electricity Bill: ₹${electricity.toLocaleString('en-IN')}\n`;
    if (wifi > 0) text += `• Wi-Fi Broadband: ₹${wifi.toLocaleString('en-IN')}\n`;
    if (maidCook > 0) text += `• Cook / Maid: ₹${maidCook.toLocaleString('en-IN')}\n`;
    if (maintenance > 0) text += `• Society Maintenance: ₹${maintenance.toLocaleString('en-IN')}\n`;
    if (groceries > 0) text += `• Common Supplies: ₹${groceries.toLocaleString('en-IN')}\n`;
    text += `\n*Individual Payment Shares:*\n`;
    shares.forEach((s) => {
      text += `• *${s.title}*: ₹${s.total.toLocaleString('en-IN')} (Rent: ₹${s.rentShare.toLocaleString('en-IN')} + Bills: ₹${s.utilityShare.toLocaleString('en-IN')})\n`;
    });
    text += `\n_Generated with HiSoft Rent Split Calculator_`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleReset = () => {
    setBaseRent(30000);
    setElectricity(2500);
    setWifi(1000);
    setMaidCook(4000);
    setMaintenance(2000);
    setGroceries(0);
    setFlatmatesCount(3);
    setSplitMode('equal');
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] dark:bg-[#0b1329] py-8 print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-2 flex items-center space-x-1.5 print:hidden">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 font-bold">Rent & Expense Calculator</span>
        </div>

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-sky-900 to-indigo-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 print:hidden">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 text-xs font-bold">
              <Calculator className="w-3.5 h-3.5" />
              <span>Smart Flatmate Financial Tool</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Roommate Rent & Utility Split Calculator
            </h1>
            <p className="text-xs sm:text-sm text-sky-200 leading-relaxed">
              Eliminate end-of-month flatmate arguments. Calculate fair room rents, shared electricity, Wi-Fi, and maid expenses with instant shareable WhatsApp summaries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleDirectWhatsApp}
              className="px-3.5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 font-black text-xs text-white shadow-md flex items-center space-x-1.5 transition cursor-pointer"
              title="Send bill breakdown directly to flatmates WhatsApp group"
            >
              <Smartphone className="w-4 h-4" />
              <span>WhatsApp Group</span>
            </button>

            <button
              onClick={handleCopyWhatsApp}
              className="px-3.5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 font-black text-xs text-white shadow-md flex items-center space-x-1.5 transition cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Text</span>
                </>
              )}
            </button>
            <button
              onClick={() => window.print()}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Inputs Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-sky-100 dark:border-sky-900 hisoft-card space-y-6">

            {/* Flatmates Count */}
            <div>
              <label className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider block mb-2 flex items-center justify-between">
                <span>Number of Flatmates Sharing Flat</span>
                <span className="text-sky-600 font-black text-sm">{flatmatesCount} People</span>
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFlatmatesCount(num)}
                    className={`py-2 rounded-xl text-xs font-black transition cursor-pointer border ${flatmatesCount === num
                      ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-sky-50'
                      }`}
                  >
                    {num} Flatmates
                  </button>
                ))}
              </div>
            </div>

            {/* Split Mode */}
            <div>
              <label className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider block mb-2">
                Rent Allocation Model
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSplitMode('equal')}
                  className={`p-3 rounded-2xl text-left border transition cursor-pointer ${splitMode === 'equal'
                    ? 'border-[#0284c7] bg-sky-50/70 dark:bg-slate-800 text-slate-900 dark:text-white ring-1 ring-[#0284c7]'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                >
                  <span className="font-extrabold text-xs block">Equal Rent Split</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">All flatmates pay identical rent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSplitMode('room_size')}
                  className={`p-3 rounded-2xl text-left border transition cursor-pointer ${splitMode === 'room_size'
                    ? 'border-[#0284c7] bg-sky-50/70 dark:bg-slate-800 text-slate-900 dark:text-white ring-1 ring-[#0284c7]'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                >
                  <span className="font-extrabold text-xs block">Master Bed Split</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Master bedroom occupant pays higher</span>
                </button>
              </div>

              {splitMode === 'room_size' && (
                <div className="mt-4 p-4 rounded-2xl bg-sky-50/50 dark:bg-slate-800/60 border border-sky-100 dark:border-sky-900 space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700 dark:text-slate-300">Master Bedroom Share:</span>
                    <span className="text-sky-600 font-black">{masterSharePercent}% of Rent</span>
                  </div>
                  <input
                    type="range"
                    min="35"
                    max="65"
                    value={masterSharePercent}
                    onChange={(e) => setMasterSharePercent(Number(e.target.value))}
                    className="w-full accent-[#0284c7] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>35% (Modest Premium)</span>
                    <span>50% (Half Rent)</span>
                    <span>65% (Executive Suite)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Base Rent Input */}
            <div>
              <label className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider block mb-1.5">
                Total Apartment Monthly Rent (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-sm">₹</span>
                <input
                  type="number"
                  min="0"
                  step="500"
                  value={baseRent}
                  onChange={(e) => setBaseRent(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm font-black outline-none focus:border-[#0284c7]"
                />
              </div>
            </div>

            {/* Utilities Breakdown */}
            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
                Monthly Shared Utilities & Bills (Divided Equally)
              </span>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1 block">
                    ⚡ Electricity (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={electricity}
                    onChange={(e) => setElectricity(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold outline-none focus:border-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1 block">
                    📶 Wi-Fi / Broadband (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={wifi}
                    onChange={(e) => setWifi(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold outline-none focus:border-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1 block">
                    🧹 Maid & Cook (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={maidCook}
                    onChange={(e) => setMaidCook(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold outline-none focus:border-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1 block">
                    🏢 Society Maintenance (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={maintenance}
                    onChange={(e) => setMaintenance(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold outline-none focus:border-[#0284c7]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Standard Defaults</span>
              </button>
            </div>

          </div>

          {/* Right Column: Live Output & Per-Person Matrix */}
          <div className="lg:col-span-5 space-y-6">

            {/* Total Expense Summary Card */}
            <div className="bg-gradient-to-tr from-[#0284c7] to-[#1a56db] text-white p-6 rounded-3xl shadow-lg space-y-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-sky-200 block">
                Total Monthly Flat Expense
              </span>
              <div className="text-3xl font-black">
                ₹{totalExpense.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-sky-200 block mt-0.5">
                  Base Rent: ₹{baseRent.toLocaleString('en-IN')} + Utilities: ₹{totalUtilities.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="pt-3 border-t border-sky-400/30 flex justify-between items-center text-xs">
                <span className="text-sky-100">Utility Share Per Person:</span>
                <span className="font-extrabold text-white">₹{utilityPerPerson.toLocaleString('en-IN')} / mo</span>
              </div>
            </div>

            {/* Per Flatmate Individual Shares */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-sky-900 p-6 space-y-4 hisoft-card">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-black text-sm text-slate-900 dark:text-white">Individual Contribution Matrix</h3>
                <span className="text-xs font-bold text-[#0284c7]">{flatmatesCount} Shares</span>
              </div>

              <div className="space-y-3">
                {shares.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-black text-xs text-slate-900 dark:text-white block">{s.title}</span>
                      <span className="text-[10px] text-slate-400 block">{s.room}</span>
                      <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">
                        Rent: ₹{s.rentShare.toLocaleString('en-IN')} • Bills: ₹{s.utilityShare.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="text-right space-y-1">
                      <span className="text-base font-black text-slate-900 dark:text-white block">
                        ₹{s.total.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setUpiModalShare(s)}
                        className="px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-slate-700 hover:bg-sky-200 text-sky-800 dark:text-sky-300 font-extrabold text-[10px] flex items-center space-x-1 cursor-pointer ml-auto"
                      >
                        <QrCode className="w-3 h-3 text-sky-600" />
                        <span>UPI Pay QR</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {copiedSummary ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSummary ? 'Copied to Clipboard!' : 'Copy WhatsApp Group Message'}</span>
                </button>
              </div>
            </div>

            {/* Quick Link to Find Verified Stays */}
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-slate-800/80 border border-sky-100 dark:border-sky-800 text-xs flex items-center justify-between print:hidden">
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200 block">Looking for rooms to split?</span>
                <span className="text-[11px] text-slate-500">Explore verified room sharing & PGs</span>
              </div>
              <Link
                to="/rooms"
                className="px-3 py-1.5 rounded-xl bg-[#0284c7] text-white font-bold text-[11px] flex items-center space-x-1"
              >
                <span>Browse</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

          </div>

        </div>

      </div>

      {/* UPI QR Payment Settlement Modal */}
      {upiModalShare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 p-6 space-y-4 text-center">
            <button
              onClick={() => setUpiModalShare(null)}
              className="absolute right-4 top-4 p-1 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-md">
              <QrCode className="w-5 h-5" />
            </div>

            <div>
              <span className="text-[10px] font-black uppercase text-sky-600 tracking-wider block">
                Instant UPI Settlement
              </span>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {upiModalShare.title} Share
              </h3>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                ₹{upiModalShare.total.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Payee UPI ID */}
            <div className="text-xs space-y-1">
              <label className="text-slate-500 font-bold block text-left text-[11px]">Payee UPI ID (Host / Primary):</label>
              <input
                type="text"
                value={upiVpa}
                onChange={(e) => setUpiVpa(e.target.value)}
                placeholder="e.g. flatmate@oksbi"
                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-center font-bold text-xs outline-none"
              />
            </div>

            {/* Dynamic QR Code */}
            <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-inner inline-block">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(`upi://pay?pa=${upiVpa}&pn=Roommate&am=${upiModalShare.total}&cu=INR`)}`}
                alt="UPI QR Code"
                className="w-40 h-40 object-contain mx-auto"
              />
            </div>

            <p className="text-[11px] text-slate-400">
              Scan with Google Pay, PhonePe, Paytm, or BHIM to settle in 5 seconds.
            </p>

            <a
              href={`upi://pay?pa=${upiVpa}&pn=Roommate&am=${upiModalShare.total}&cu=INR`}
              className="block w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs shadow-md"
            >
              Open UPI App on Mobile
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
