import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Luggage,
  Users,
  Search,
  CheckCircle2,
  AlertTriangle,
  Train,
  Share2,
  DollarSign,
  ShieldCheck,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

const STATION_RATES = {
  'New Delhi (NDLS)': {
    headLoad40kg: 100,
    twoWheelBarrow: 160,
    fourWheelTrolley: 260,
    wheelchairAssistance: 180,
    grade: 'Category A-1 Station'
  },
  'Mumbai Central (MMCT) / CSMT': {
    headLoad40kg: 110,
    twoWheelBarrow: 170,
    fourWheelTrolley: 280,
    wheelchairAssistance: 190,
    grade: 'Category A-1 Station'
  },
  'Howrah Jn (HWH)': {
    headLoad40kg: 90,
    twoWheelBarrow: 150,
    fourWheelTrolley: 240,
    wheelchairAssistance: 160,
    grade: 'Category A-1 Station'
  },
  'Bengaluru City (SBC) / SMVB': {
    headLoad40kg: 100,
    twoWheelBarrow: 160,
    fourWheelTrolley: 260,
    wheelchairAssistance: 180,
    grade: 'Category A-1 Station'
  },
  'Pune Junction (PUNE)': {
    headLoad40kg: 90,
    twoWheelBarrow: 140,
    fourWheelTrolley: 230,
    wheelchairAssistance: 160,
    grade: 'Category A Station'
  }
};

export default function CoolieRatePage() {
  const { lang } = useLanguage();
  const toast = useToast();

  const [selectedStation, setSelectedStation] = useState('New Delhi (NDLS)');
  const [bagCount, setBagCount] = useState(2);
  const [carrierType, setCarrierType] = useState('headLoad40kg');

  // Co-passenger pooling state
  const [poolingActive, setPoolingActive] = useState(false);
  const [partnerBags, setPartnerBags] = useState(2);
  const [trainNo, setTrainNo] = useState('12951');
  const [coachNo, setCoachNo] = useState('B3');

  const currentRateCard = STATION_RATES[selectedStation] || STATION_RATES['New Delhi (NDLS)'];
  const baseRate = currentRateCard[carrierType] || 100;

  // Split calculation
  const totalBags = bagCount + (poolingActive ? partnerBags : 0);
  const totalCost = poolingActive ? currentRateCard.fourWheelTrolley : baseRate;
  const myShare = poolingActive ? Math.round(totalCost / 2) : baseRate;
  const savings = poolingActive ? baseRate - myShare : 0;

  const handleSharePool = () => {
    const text = `🧳 *Station Luggage Trolley Pool*: Train ${trainNo} (Coach ${coachNo}) at ${selectedStation}!\nShare a 4-wheel porter trolley with me from Platform to Exit gate. Split ₹${totalCost} 50-50 (₹${myShare} each).\nJoin on Unified Sharing: ${window.location.origin}/coolie-rate`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Hero Header */}
        <div className="bg-gradient-to-r from-red-700 via-rose-700 to-amber-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-rose-200 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-300" />
              <span>Official Ministry of Railways Porter Tariffs</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Luggage className="w-8 h-8 text-rose-300" />
              <span>Railway Coolie Rate Card & Luggage Pool</span>
            </h1>
            <p className="text-xs sm:text-sm text-rose-100 mt-1 max-w-xl">
              Lookup authorized Indian Railways porter tariffs to avoid platform overcharging, and pool 4-wheel luggage trolleys with co-passengers to cut porter costs by 50%.
            </p>
          </div>

          <div className="bg-slate-950/30 p-4 rounded-2xl border border-white/20 text-center min-w-[200px]">
            <div className="text-[10px] text-rose-200 font-bold uppercase tracking-wider">
              Govt Authorized Headload Rate
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-white mt-0.5">
              ₹{currentRateCard.headLoad40kg}
            </div>
            <div className="text-[10px] text-slate-300">up to 40 kg per trip</div>
          </div>
        </div>

        {/* Station Selector & Tariff Table */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-rose-600" />
                <span>Station Wise Tariff Lookup</span>
              </h2>
              <p className="text-xs text-slate-500">Official Northern, Western &amp; Southern Railway board notifications.</p>
            </div>

            <div className="w-full sm:w-72">
              <select
                value={selectedStation}
                onChange={(e) => setSelectedStation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-rose-500"
              >
                {Object.keys(STATION_RATES).map((stn) => (
                  <option key={stn} value={stn}>{stn}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Rate Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            
            <div
              onClick={() => setCarrierType('headLoad40kg')}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                carrierType === 'headLoad40kg'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 ring-2 ring-rose-200 dark:ring-rose-800'
                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="text-[10px] font-black uppercase text-rose-600">Head Load (Up to 40kg)</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">₹{currentRateCard.headLoad40kg}</div>
              <div className="text-[10px] text-slate-500 mt-1">1 Coolie, 1-2 Suitcases/Bags</div>
            </div>

            <div
              onClick={() => setCarrierType('twoWheelBarrow')}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                carrierType === 'twoWheelBarrow'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 ring-2 ring-rose-200 dark:ring-rose-800'
                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="text-[10px] font-black uppercase text-amber-600">2-Wheel Barrow (120kg)</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">₹{currentRateCard.twoWheelBarrow}</div>
              <div className="text-[10px] text-slate-500 mt-1">Medium family luggage load</div>
            </div>

            <div
              onClick={() => setCarrierType('fourWheelTrolley')}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                carrierType === 'fourWheelTrolley'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 ring-2 ring-rose-200 dark:ring-rose-800'
                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="text-[10px] font-black uppercase text-purple-600">4-Wheel Trolley (Heavy)</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">₹{currentRateCard.fourWheelTrolley}</div>
              <div className="text-[10px] text-slate-500 mt-1">Ideal for Luggage Pooling</div>
            </div>

            <div
              onClick={() => setCarrierType('wheelchairAssistance')}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                carrierType === 'wheelchairAssistance'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 ring-2 ring-rose-200 dark:ring-rose-800'
                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="text-[10px] font-black uppercase text-sky-600">Wheelchair Assistance</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">₹{currentRateCard.wheelchairAssistance}</div>
              <div className="text-[10px] text-slate-500 mt-1">Senior Citizens &amp; Divyangjan</div>
            </div>

          </div>
        </div>

        {/* Co-Passenger 4-Wheel Trolley Pooling Box */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider mb-1">
                Cost Saver
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Users className="w-5 h-5 text-emerald-600" />
                <span>Luggage Trolley Share (Co-Passenger Pool)</span>
              </h2>
              <p className="text-xs text-slate-500">
                Arriving with heavy bags? Share a 4-wheel porter trolley with someone from your coach and split the fare!
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPoolingActive(!poolingActive)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                poolingActive
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {poolingActive ? '✓ Trolley Pool Active' : '+ Enable Trolley Pool'}
            </button>
          </div>

          {poolingActive && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Train Number</label>
                  <input
                    type="text"
                    value={trainNo}
                    onChange={(e) => setTrainNo(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Coach Number</label>
                  <input
                    type="text"
                    value={coachNo}
                    onChange={(e) => setCoachNo(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">My Baggage Pieces</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={bagCount}
                    onChange={(e) => setBagCount(parseInt(e.target.value, 10) || 1)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold"
                  />
                </div>
              </div>

              {/* Cost Split Summary Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-emerald-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] text-emerald-400 uppercase font-black tracking-widest">
                    Your Split Share
                  </div>
                  <div className="text-3xl font-black mt-0.5 font-mono text-emerald-300">
                    ₹{myShare} <span className="text-xs font-normal text-slate-300">(Total: ₹{totalCost})</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    You save ₹{savings > 0 ? savings : 50} compared to hiring a separate individual porter!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSharePool}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center space-x-1.5 transition shadow-sm cursor-pointer shrink-0"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Broadcast on Coach WhatsApp</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Porter Guidelines & Anti-Harassment Rules */}
        <div className="bg-amber-50 dark:bg-amber-950/30 rounded-3xl p-6 border border-amber-200 dark:border-amber-800">
          <h3 className="text-sm font-black text-amber-900 dark:text-amber-200 uppercase tracking-wider mb-2 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>Important Indian Railways Coolie Guidelines</span>
          </h3>
          <ul className="text-xs text-amber-900 dark:text-amber-200 space-y-1.5 list-disc pl-4">
            <li>Always check the coolie's official metal arm-badge (Billa number) before handing over luggage.</li>
            <li>No tips or baksheesh are legally required. Fixed tariff covers transport up to taxi stand, auto stand, or station gate.</li>
            <li>In case of overcharging or disputes, contact Railway Protection Force (RPF) on helpline <strong>139</strong>.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
