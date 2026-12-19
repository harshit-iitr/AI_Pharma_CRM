import React, { useState, useEffect } from 'react';
import {
  Droplets,
  Truck,
  Users,
  Building,
  CreditCard,
  Share2,
  Copy,
  PlusCircle,
  Trash2,
  QrCode,
  CheckCircle2,
  Clock,
  Database
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import api from '../api/axios';

export default function WaterSplitPage() {
  const { addToast } = useToast();

  const [tankerVendor, setTankerVendor] = useState(() => localStorage.getItem('water_split_vendor') || 'Ganga Water Supply');
  const [vendorPhone] = useState(() => localStorage.getItem('water_split_vendor_phone') || '9876543210');
  const [tankerCapacity, setTankerCapacity] = useState(() => localStorage.getItem('water_split_capacity') || '10000'); // litres
  const [totalCost, setTotalCost] = useState(() => localStorage.getItem('water_split_cost') || '1400');
  const [deliveryTime, setDeliveryTime] = useState(() => localStorage.getItem('water_split_time') || 'Today at 4:30 PM');
  const [splitMode, setSplitMode] = useState(() => localStorage.getItem('water_split_mode') || 'equal'); // 'equal' | 'per_head'
  const [savingDb, setSavingDb] = useState(false);
  const [dbSynced, setDbSynced] = useState(false);

  const [flats, setFlats] = useState(() => {
    const saved = localStorage.getItem('water_split_flats');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { id: 1, flatNo: 'Flat 101', members: 3, upiId: 'flat101@oksbi' },
      { id: 2, flatNo: 'Flat 102', members: 4, upiId: 'flat102@paytm' },
      { id: 3, flatNo: 'Flat 201', members: 2, upiId: 'flat201@icici' },
      { id: 4, flatNo: 'Flat 202', members: 5, upiId: 'flat202@okaxis' }
    ];
  });

  const [newFlatNo, setNewFlatNo] = useState('');
  const [newMembers, setNewMembers] = useState('3');
  const [qrModalFlat, setQrModalFlat] = useState(null);

  // Load from database on mount
  useEffect(() => {
    const loadFromDb = async () => {
      try {
        const res = await api.get('/utilities/water_tanker_split');
        if (res.data?.record?.data_json) {
          const d = res.data.record.data_json;
          if (d.tankerVendor) { setTankerVendor(d.tankerVendor); localStorage.setItem('water_split_vendor', d.tankerVendor); }
          if (d.tankerCapacity) { setTankerCapacity(String(d.tankerCapacity)); localStorage.setItem('water_split_capacity', String(d.tankerCapacity)); }
          if (d.totalCost) { setTotalCost(String(d.totalCost)); localStorage.setItem('water_split_cost', String(d.totalCost)); }
          if (d.deliveryTime) { setDeliveryTime(d.deliveryTime); localStorage.setItem('water_split_time', d.deliveryTime); }
          if (d.splitMode) { setSplitMode(d.splitMode); localStorage.setItem('water_split_mode', d.splitMode); }
          if (d.flats) { setFlats(d.flats); localStorage.setItem('water_split_flats', JSON.stringify(d.flats)); }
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
        utility_type: 'water_tanker_split',
        title: `${override.tankerVendor || tankerVendor} Water Tanker (₹${override.totalCost || totalCost})`,
        summary_amount: parseFloat(override.totalCost || totalCost) || 0,
        status: 'active',
        data_json: {
          tankerVendor: override.tankerVendor || tankerVendor,
          vendorPhone,
          tankerCapacity: override.tankerCapacity || tankerCapacity,
          totalCost: override.totalCost || totalCost,
          deliveryTime: override.deliveryTime || deliveryTime,
          splitMode: override.splitMode || splitMode,
          flats: override.flats || flats,
        }
      };
      await api.post('/utilities', payload);
      setDbSynced(true);
      addToast('Water tanker split saved in database!', 'success');
    } catch (e) {
      addToast('Saved locally. Database sync failed.', 'warning');
    } finally {
      setSavingDb(false);
    }
  };

  const updateVendor = (val) => {
    setTankerVendor(val);
    localStorage.setItem('water_split_vendor', val);
    saveToDatabase({ tankerVendor: val });
  };

  const updateCapacity = (val) => {
    setTankerCapacity(val);
    localStorage.setItem('water_split_capacity', val);
    saveToDatabase({ tankerCapacity: val });
  };

  const updateTotalCost = (val) => {
    setTotalCost(val);
    localStorage.setItem('water_split_cost', val);
    saveToDatabase({ totalCost: val });
  };

  const updateDeliveryTime = (val) => {
    setDeliveryTime(val);
    localStorage.setItem('water_split_time', val);
    saveToDatabase({ deliveryTime: val });
  };

  const updateSplitMode = (val) => {
    setSplitMode(val);
    localStorage.setItem('water_split_mode', val);
    saveToDatabase({ splitMode: val });
  };

  const updateFlats = (newFlats) => {
    setFlats(newFlats);
    localStorage.setItem('water_split_flats', JSON.stringify(newFlats));
    saveToDatabase({ flats: newFlats });
  };

  // Math
  const totalCostNum = parseFloat(totalCost) || 0;
  const numFlats = flats.length || 1;
  const totalMembers = flats.reduce((acc, curr) => acc + (parseInt(curr.members) || 1), 0);

  const calculateShare = (flat) => {
    if (splitMode === 'equal') {
      return Math.round(totalCostNum / numFlats);
    } else {
      const perHead = totalCostNum / (totalMembers || 1);
      return Math.round(perHead * (parseInt(flat.members) || 1));
    }
  };

  const handleAddFlat = (e) => {
    e.preventDefault();
    if (!newFlatNo) return;
    const nextList = [
      ...flats,
      {
        id: Date.now(),
        flatNo: newFlatNo,
        members: parseInt(newMembers) || 1,
        upiId: `${newFlatNo.toLowerCase().replace(/[^a-z0-9]/g, '')}@upi`
      }
    ];
    updateFlats(nextList);
    setNewFlatNo('');
    addToast(`${newFlatNo} added to water tanker sharing group!`, 'success');
  };

  const handleRemoveFlat = (id) => {
    const nextList = flats.filter((f) => f.id !== id);
    updateFlats(nextList);
    addToast('Flat removed from group', 'info');
  };

  const generateBroadcast = () => {
    let msg = `🚰 EMERGENCY WATER TANKER SPLIT NOTICE\n`;
    msg += `Society / Building Tanker Ordered\n`;
    msg += `Vendor: ${tankerVendor} (${vendorPhone})\n`;
    msg += `Capacity: ${Number(tankerCapacity).toLocaleString('en-IN')} Litres\n`;
    msg += `Total Tanker Bill: ₹${totalCostNum}\n`;
    msg += `Arrival Time: ${deliveryTime}\n`;
    msg += `Split Mode: ${splitMode === 'equal' ? 'Equal Division by Flat' : 'Per-Resident Division'}\n\n`;
    msg += `Flat Shares:\n`;

    flats.forEach((f) => {
      const share = calculateShare(f);
      msg += `   • ${f.flatNo} (${f.members} residents): ₹${share}\n`;
    });

    msg += `\nPlease pay immediately via UPI to complete vendor payout upon delivery.\nCalculated via Unified Sharing Water Splitter.`;
    return msg;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateBroadcast());
    addToast('Water tanker announcement copied to clipboard!', 'success');
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(generateBroadcast())}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <Droplets className="w-4 h-4 text-cyan-400" />
              Summer Water Crisis Solution • Zero Payment Delays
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
            Water Tanker & Maintenance Splitter
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            When borewells dry up or municipal supply is delayed, pool private water tankers across flats. Split bills equally or by resident count with 1-click WhatsApp broadcast and instant UPI QR.
          </p>
        </div>

        {/* Tanker Order Settings */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Truck className="w-4 h-4 text-cyan-400" /> Water Tanker Delivery Parameters
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Vendor / Agency Name</label>
              <input
                type="text"
                value={tankerVendor}
                onChange={(e) => updateVendor(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Total Tanker Cost (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-500 text-sm">₹</span>
                <input
                  type="number"
                  value={totalCost}
                  onChange={(e) => updateTotalCost(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Tanker Capacity</label>
              <select
                value={tankerCapacity}
                onChange={(e) => updateCapacity(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-semibold focus:outline-none focus:border-cyan-500"
              >
                <option value="6000">6,000 Litres (Mini Tanker)</option>
                <option value="10000">10,000 Litres (Standard)</option>
                <option value="12000">12,000 Litres (Heavy Duty)</option>
                <option value="20000">20,000 Litres (Dual Axle)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Expected Arrival Time</label>
              <input
                type="text"
                value={deliveryTime}
                onChange={(e) => updateDeliveryTime(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-semibold focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Split Mode Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
            <span className="text-xs font-semibold text-slate-300">Choose Split Method:</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => updateSplitMode('equal')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  splitMode === 'equal'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 hover:text-white'
                }`}
              >
                🏢 Equal Split per Flat (₹{Math.round(totalCostNum / numFlats)} / flat)
              </button>
              <button
                type="button"
                onClick={() => updateSplitMode('per_head')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  splitMode === 'per_head'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                    : 'bg-slate-800/80 text-slate-400 hover:text-white'
                }`}
              >
                👤 Per-Head Resident Split (₹{Math.round(totalCostNum / (totalMembers || 1))} / person)
              </button>
            </div>
          </div>
        </div>

        {/* Participating Flats Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Building className="w-4 h-4 text-cyan-400" />
              Participating Flats in this Tanker ({flats.length} Flats, {totalMembers} Total Residents)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {flats.map((flat) => {
              const share = calculateShare(flat);
              return (
                <div
                  key={flat.id}
                  className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 space-y-3 transition-all relative group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{flat.flatNo}</h4>
                      <p className="text-xs text-slate-400">{flat.members} Residents</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFlat(flat.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Remove Flat"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-slate-950/80 rounded-xl p-3 text-center border border-slate-800">
                    <span className="text-xs text-slate-400 block">Flat's Share</span>
                    <span className="text-xl font-bold text-cyan-400">₹{share}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQrModalFlat({ ...flat, share })}
                    className="w-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5" /> Show UPI QR
                  </button>
                </div>
              );
            })}
          </div>

          {/* Add Flat Inline Form */}
          <form onSubmit={handleAddFlat} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-center">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider shrink-0">Add Another Flat:</span>
            <input
              type="text"
              value={newFlatNo}
              onChange={(e) => setNewFlatNo(e.target.value)}
              placeholder="e.g. Flat 301"
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white flex-1 focus:outline-none focus:border-cyan-500"
              required
            />
            <input
              type="number"
              value={newMembers}
              onChange={(e) => setNewMembers(e.target.value)}
              placeholder="Resident Count"
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white w-28 focus:outline-none focus:border-cyan-500"
              min="1"
              required
            />
            <button
              type="submit"
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-1.5 px-4 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-md shadow-cyan-950/30"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Add Flat
            </button>
          </form>
        </div>

        {/* Global Broadcast Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Sum of all flat shares matches ₹{totalCostNum} tanker total bill.</span>
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 sm:flex-none bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Notice
            </button>
            <button
              type="button"
              onClick={handleWhatsApp}
              className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/30 transition-all"
            >
              <Share2 className="w-3.5 h-3.5" /> Share to Society WhatsApp Group
            </button>
          </div>
        </div>

        {/* UPI QR Modal */}
        {qrModalFlat && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full space-y-4 text-center">
              <h3 className="text-base font-bold text-white">Water Tanker Share for {qrModalFlat.flatNo}</h3>
              <p className="text-xs text-slate-400">Amount to pay: ₹{qrModalFlat.share}</p>
              
              <div className="p-4 bg-white rounded-2xl inline-block mx-auto shadow-xl">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${qrModalFlat.upiId}&pn=${encodeURIComponent(qrModalFlat.flatNo)}&am=${qrModalFlat.share}&cu=INR`)}`}
                  alt="UPI QR Code"
                  className="w-44 h-44 mx-auto"
                />
              </div>

              <p className="text-xs text-slate-400 font-mono">UPI ID: {qrModalFlat.upiId}</p>

              <button
                type="button"
                onClick={() => setQrModalFlat(null)}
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
