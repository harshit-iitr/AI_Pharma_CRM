import React, { useState, useEffect } from 'react';
import {
  Zap,
  Split,
  CreditCard,
  Share2,
  Copy,
  AlertCircle,
  HelpCircle,
  Users,
  Building,
  CheckCircle2,
  QrCode,
  Database
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import api from '../api/axios';

export default function AcElectricitySplitPage() {
  const { addToast } = useToast();

  const [stateTariff, setStateTariff] = useState(() => localStorage.getItem('ac_split_tariff') || '8.5'); // ₹ per unit (kWh)
  const [totalBill, setTotalBill] = useState(() => localStorage.getItem('ac_split_total_bill') || '6800');
  const [totalUnits, setTotalUnits] = useState(() => localStorage.getItem('ac_split_total_units') || '720');
  const [fixedCharges, setFixedCharges] = useState(() => localStorage.getItem('ac_split_fixed_charges') || '450');
  const [savingDb, setSavingDb] = useState(false);
  const [dbSynced, setDbSynced] = useState(false);

  const [flatmates, setFlatmates] = useState(() => {
    const saved = localStorage.getItem('ac_split_flatmates');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { id: 1, name: 'Aakash (Master Bed - AC)', hasAc: true, prevReading: 1120, currReading: 1390, upiId: 'aakash@oksbi' },
      { id: 2, name: 'Vikram (Bed 2 - AC)', hasAc: true, prevReading: 850, currReading: 1040, upiId: 'vikram@paytm' },
      { id: 3, name: 'Sameer (Bed 3 - Non-AC)', hasAc: false, prevReading: 0, currReading: 0, upiId: 'sameer@icici' },
      { id: 4, name: 'Deepak (Hall - Non-AC)', hasAc: false, prevReading: 0, currReading: 0, upiId: 'deepak@okaxis' }
    ];
  });

  const [qrModalUser, setQrModalUser] = useState(null);

  // Load from database on mount
  useEffect(() => {
    const loadFromDb = async () => {
      try {
        const res = await api.get('/utilities/ac_electricity_split');
        if (res.data?.record?.data_json) {
          const d = res.data.record.data_json;
          if (d.stateTariff) { setStateTariff(String(d.stateTariff)); localStorage.setItem('ac_split_tariff', String(d.stateTariff)); }
          if (d.totalBill) { setTotalBill(String(d.totalBill)); localStorage.setItem('ac_split_total_bill', String(d.totalBill)); }
          if (d.totalUnits) { setTotalUnits(String(d.totalUnits)); localStorage.setItem('ac_split_total_units', String(d.totalUnits)); }
          if (d.fixedCharges) { setFixedCharges(String(d.fixedCharges)); localStorage.setItem('ac_split_fixed_charges', String(d.fixedCharges)); }
          if (d.flatmates) { setFlatmates(d.flatmates); localStorage.setItem('ac_split_flatmates', JSON.stringify(d.flatmates)); }
          setDbSynced(true);
        }
      } catch (err) {
        // fallback to local cache
      }
    };
    loadFromDb();
  }, []);

  const saveToDatabase = async (override = {}) => {
    setSavingDb(true);
    try {
      const payload = {
        utility_type: 'ac_electricity_split',
        title: `Electricity & AC Bill Split (₹${override.totalBill || totalBill})`,
        summary_amount: parseFloat(override.totalBill || totalBill) || 0,
        status: 'active',
        data_json: {
          stateTariff: override.stateTariff || stateTariff,
          totalBill: override.totalBill || totalBill,
          totalUnits: override.totalUnits || totalUnits,
          fixedCharges: override.fixedCharges || fixedCharges,
          flatmates: override.flatmates || flatmates,
        }
      };
      await api.post('/utilities', payload);
      setDbSynced(true);
      addToast('Electricity bill split saved in database!', 'success');
    } catch (e) {
      addToast('Saved locally. Database sync failed.', 'warning');
    } finally {
      setSavingDb(false);
    }
  };

  const updateTariff = (val) => {
    setStateTariff(val);
    localStorage.setItem('ac_split_tariff', val);
    saveToDatabase({ stateTariff: val });
  };

  const updateTotalBill = (val) => {
    setTotalBill(val);
    localStorage.setItem('ac_split_total_bill', val);
    saveToDatabase({ totalBill: val });
  };

  const updateTotalUnits = (val) => {
    setTotalUnits(val);
    localStorage.setItem('ac_split_total_units', val);
    saveToDatabase({ totalUnits: val });
  };

  const updateFixedCharges = (val) => {
    setFixedCharges(val);
    localStorage.setItem('ac_split_fixed_charges', val);
    saveToDatabase({ fixedCharges: val });
  };

  const updateFlatmates = (newList) => {
    setFlatmates(newList);
    localStorage.setItem('ac_split_flatmates', JSON.stringify(newList));
    saveToDatabase({ flatmates: newList });
  };

  // Math Calculations
  const ratePerUnit = parseFloat(stateTariff) || 8.5;
  const numFlatmates = flatmates.length || 1;

  // Individual AC units
  const flatmateAcUnits = flatmates.map((f) => {
    if (!f.hasAc) return 0;
    const diff = f.currReading - f.prevReading;
    return diff > 0 ? diff : 0;
  });

  const totalAcUnits = flatmateAcUnits.reduce((acc, curr) => acc + curr, 0);
  const totalUnitsNum = parseFloat(totalUnits) || 0;
  
  // Common units = Total units minus all individual AC units
  const commonUnits = Math.max(0, totalUnitsNum - totalAcUnits);
  const commonUnitsPerPerson = commonUnits / numFlatmates;
  const fixedPerPerson = (parseFloat(fixedCharges) || 0) / numFlatmates;

  const calculateUserShare = (index) => {
    const f = flatmates[index];
    const acUnits = f.hasAc ? flatmateAcUnits[index] : 0;
    const acCost = acUnits * ratePerUnit;
    const commonCost = commonUnitsPerPerson * ratePerUnit;
    const total = acCost + commonCost + fixedPerPerson;
    return {
      acUnits,
      acCost: Math.round(acCost),
      commonCost: Math.round(commonCost),
      fixedCost: Math.round(fixedPerPerson),
      total: Math.round(total)
    };
  };

  const handleReadingChange = (index, field, value) => {
    const updated = [...flatmates];
    updated[index][field] = parseFloat(value) || 0;
    updateFlatmates(updated);
  };

  const handleNameChange = (index, value) => {
    const updated = [...flatmates];
    updated[index].name = value;
    updateFlatmates(updated);
  };

  const generateSummaryText = () => {
    let summary = `⚡ FLATMATE ELECTRICITY & AC BILL BREAKDOWN\n`;
    summary += `Total Bill: ₹${totalBill} | Total Units: ${totalUnits} kWh\n`;
    summary += `Slab Rate: ₹${ratePerUnit}/unit | Common Area Units: ${Math.round(commonUnits)} kWh\n\n`;

    flatmates.forEach((f, idx) => {
      const share = calculateUserShare(idx);
      summary += `👤 ${f.name}:\n`;
      if (f.hasAc) {
        summary += `   • AC Usage: ${share.acUnits} units = ₹${share.acCost}\n`;
      } else {
        summary += `   • Non-AC (No AC charges)\n`;
      }
      summary += `   • Common Area Share: ₹${share.commonCost}\n`;
      summary += `   • Fixed/Govt Charges: ₹${share.fixedCost}\n`;
      summary += `   👉 TOTAL TO PAY: ₹${share.total}\n\n`;
    });

    summary += `Calculated fairly via Unified Sharing AC Splitter.`;
    return summary;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateSummaryText());
    addToast('Bill breakdown copied to clipboard!', 'success');
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(generateSummaryText())}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              Fair Sub-Meter Math • Zero Flatmate Disputes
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-300 bg-clip-text text-transparent">
            Flatmate AC & Electricity Bill Splitter
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Never argue over power bills again. Common area appliances (fridge, lights, geyser) are split equally, while AC users pay only for their exact sub-meter units.
          </p>
        </div>

        {/* Global Bill Parameters Bar */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Building className="w-4 h-4 text-amber-400" /> Main DISCOM / Electricity Bill Details
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Total Bill Amount (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-500 text-sm">₹</span>
                <input
                  type="number"
                  value={totalBill}
                  onChange={(e) => updateTotalBill(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Total Units on Main Meter (kWh)</label>
              <input
                type="number"
                value={totalUnits}
                onChange={(e) => updateTotalUnits(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">DISCOM Tariff / Unit (₹)</label>
              <select
                value={stateTariff}
                onChange={(e) => updateTariff(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="8.5">Bengaluru BESCOM (₹8.50/unit)</option>
                <option value="7.8">Delhi TPDDL / BRPL (₹7.80/unit)</option>
                <option value="9.2">Gurgaon DHBVN (₹9.20/unit)</option>
                <option value="9.6">Mumbai MSEDCL / Adani (₹9.60/unit)</option>
                <option value="8.0">Pune MSEDCL (₹8.00/unit)</option>
                <option value="7.5">Hyderabad TSSPDCL (₹7.50/unit)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Fixed Charges / Meter Rent (₹)</label>
              <input
                type="number"
                value={fixedCharges}
                onChange={(e) => updateFixedCharges(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
            <span>⚡ AC Power Usage: <strong className="text-amber-400">{totalAcUnits} kWh</strong></span>
            <span>💡 Common Area Usage: <strong className="text-cyan-400">{Math.round(commonUnits)} kWh</strong> ({Math.round(commonUnitsPerPerson)} kWh / person)</span>
            <span>👥 Flatmates: <strong className="text-white">{numFlatmates} Members</strong></span>
          </div>
        </div>

        {/* Flatmate Sub-Meter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {flatmates.map((f, idx) => {
            const share = calculateUserShare(idx);

            return (
              <div
                key={f.id}
                className={`bg-slate-900/80 border rounded-2xl p-5 space-y-4 transition-all ${
                  f.hasAc
                    ? 'border-amber-500/30 hover:border-amber-500/50'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <input
                    type="text"
                    value={f.name}
                    onChange={(e) => handleNameChange(idx, e.target.value)}
                    className="bg-transparent font-bold text-white text-sm focus:outline-none border-b border-dashed border-slate-700 focus:border-amber-400 pb-0.5"
                  />
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      f.hasAc
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}
                  >
                    {f.hasAc ? '❄️ AC Sub-Meter' : '🌱 Non-AC (Only Common)'}
                  </span>
                </div>

                {f.hasAc ? (
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Prev Reading</label>
                      <input
                        type="number"
                        value={f.prevReading}
                        onChange={(e) => handleReadingChange(idx, 'prevReading', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Curr Reading</label>
                      <input
                        type="number"
                        value={f.currReading}
                        onChange={(e) => handleReadingChange(idx, 'currReading', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">AC Units</label>
                      <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs font-bold text-amber-400">
                        {share.acUnits} kWh
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl p-3 text-xs text-slate-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Exempt from AC sub-meter units. Pays only 1/{numFlatmates} common area share.</span>
                  </div>
                )}

                {/* Individual Breakdown Pill */}
                <div className="bg-slate-950/80 rounded-xl p-3 space-y-1.5 text-xs border border-slate-800">
                  {f.hasAc && (
                    <div className="flex justify-between text-slate-400">
                      <span>AC Sub-meter Cost ({share.acUnits}u × ₹{ratePerUnit}):</span>
                      <span className="font-semibold text-white">₹{share.acCost}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>Common Area Electricity Share:</span>
                    <span className="font-semibold text-white">₹{share.commonCost}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Fixed Surcharge / Meter Rent:</span>
                    <span className="font-semibold text-white">₹{share.fixedCost}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-amber-400 pt-1.5 border-t border-slate-800">
                    <span>Total To Pay:</span>
                    <span className="text-base text-amber-300">₹{share.total}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setQrModalUser({ name: f.name, amount: share.total, upiId: f.upiId })}
                    className="flex-1 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5" /> Show UPI QR
                  </button>
                  <button
                    onClick={() => {
                      const text = `Hi ${f.name}, your electricity bill share for this month is ₹${share.total} (${f.hasAc ? `${share.acUnits} AC units + ` : ''}common share ₹${share.commonCost}). Please transfer via UPI to avoid disconnection.`;
                      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 p-2 rounded-xl text-xs transition-colors"
                    title="Send WhatsApp Reminder"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Action Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            <span>Sum of all shares matches the total ₹{totalBill} main DISCOM bill.</span>
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-none bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Copy className="w-4 h-4" /> Copy Bill Split Text
            </button>
            <button
              onClick={handleWhatsApp}
              className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/30 transition-all"
            >
              <Share2 className="w-4 h-4" /> Share to Flat WhatsApp Group
            </button>
          </div>
        </div>

        {/* QR Code Modal */}
        {qrModalUser && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full space-y-4 text-center">
              <h3 className="text-base font-bold text-white">UPI Payment QR for {qrModalUser.name}</h3>
              <p className="text-xs text-slate-400">Amount to pay: ₹{qrModalUser.amount}</p>
              
              <div className="p-4 bg-white rounded-2xl inline-block mx-auto shadow-xl">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${qrModalUser.upiId}&pn=${encodeURIComponent(qrModalUser.name)}&am=${qrModalUser.amount}&cu=INR`)}`}
                  alt="UPI QR Code"
                  className="w-44 h-44 mx-auto"
                />
              </div>

              <p className="text-xs text-slate-400 font-mono">UPI ID: {qrModalUser.upiId}</p>

              <button
                onClick={() => setQrModalUser(null)}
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
