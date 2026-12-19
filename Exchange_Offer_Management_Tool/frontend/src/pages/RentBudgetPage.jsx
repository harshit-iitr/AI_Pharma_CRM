import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  Calculator,
  PieChart,
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CITY_LOCALITIES = {
  Bengaluru: [
    { name: 'BTM Layout & Tavarekere', avgRent: '₹9,000 - ₹14,000', type: '1RK / Shared 2BHK', vibe: 'Students & Startup Freshers' },
    { name: 'Electronic City Phase 1 & 2', avgRent: '₹8,500 - ₹13,000', type: '1BHK / Gated PG', vibe: 'Infosys & Wipro Techies' },
    { name: 'Marathahalli & Kundalahalli', avgRent: '₹10,000 - ₹15,000', type: 'Private Room in 3BHK', vibe: 'Outer Ring Road IT Hubs' },
    { name: 'HSR Layout (Sectors 1, 2, 7)', avgRent: '₹14,000 - ₹22,000', type: 'Premium Studio / Flatshare', vibe: 'Startup Founders & High-end Cafes' }
  ],
  'Delhi-NCR': [
    { name: 'Noida Sector 62 & 59', avgRent: '₹8,000 - ₹12,500', type: '1BHK / High-Rise PG', vibe: 'Metro Connected Tech Park' },
    { name: 'Laxmi Nagar & Preet Vihar', avgRent: '₹7,500 - ₹11,000', type: '1RK / Budget Flatshare', vibe: 'Students & Working Youth' },
    { name: 'Gurgaon Sector 48 & Sohna Rd', avgRent: '₹12,000 - ₹18,000', type: 'Private Room in High-rise', vibe: 'Cyber City & Golf Course Access' }
  ],
  Mumbai: [
    { name: 'Navi Mumbai (Vashi / Kopar Khairane)', avgRent: '₹10,000 - ₹16,000', type: '1BHK / Shared Flat', vibe: 'Clean Local Train Commute' },
    { name: 'Thane West (Ghodbunder Road)', avgRent: '₹9,000 - ₹14,000', type: 'Gated Society Flatshare', vibe: 'Peaceful & Green Living' },
    { name: 'Kandivali & Malad West', avgRent: '₹13,000 - ₹19,000', type: 'Shared 2BHK Near Metro', vibe: 'Mindspace IT Hub Access' }
  ],
  Pune: [
    { name: 'Hinjewadi Phase 1 & 2', avgRent: '₹7,500 - ₹12,000', type: '1BHK / Executive PG', vibe: 'Rajiv Gandhi Infotech Park' },
    { name: 'Wakad & Pimple Saudagar', avgRent: '₹9,000 - ₹14,500', type: 'Private Room in 2BHK', vibe: 'Cafes & Highway Proximity' },
    { name: 'Viman Nagar & Kharadi', avgRent: '₹11,000 - ₹17,000', type: 'Studio / Modern Gated Stay', vibe: 'EON IT Park & Nightlife' }
  ]
};

export default function RentBudgetPage() {
  const { lang } = useLanguage();

  const [monthlySalary, setMonthlySalary] = useState(45000);
  const [selectedCity, setSelectedCity] = useState('Bengaluru');

  // 50/30/20 Standard Financial Rules
  const maxSafeRent = Math.round(monthlySalary * 0.30); // 30% max rent
  const foodGroceries = Math.round(monthlySalary * 0.20); // 20% living essentials
  const discretionary = Math.round(monthlySalary * 0.25); // 25% personal / commute
  const recommendedSavings = Math.round(monthlySalary * 0.25); // 25% savings & emergency

  const localities = CITY_LOCALITIES[selectedCity] || CITY_LOCALITIES.Bengaluru;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Hero Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-emerald-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>50/30/20 Relocation Budgeter</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Wallet className="w-8 h-8 text-emerald-300" />
              <span>Tier-1 City Rent & Salary Budget Planner</span>
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 mt-1 max-w-xl">
              Calculate safe rent thresholds, grocery costs, savings projections, and ideal neighborhoods for your in-hand salary.
            </p>
          </div>

          <div className="bg-slate-950/30 p-4 rounded-2xl border border-white/20 text-center min-w-[200px]">
            <div className="text-[10px] text-emerald-200 font-bold uppercase tracking-wider">
              Recommended Max Rent (30%)
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-white mt-0.5">
              ₹{maxSafeRent.toLocaleString('en-IN')}
            </div>
            <div className="text-[10px] text-slate-300">per month (stay within this limit)</div>
          </div>
        </div>

        {/* Input Interactive Controls */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Salary Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Monthly In-Hand Salary
                </label>
                <span className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">
                  ₹{monthlySalary.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="15000"
                max="250000"
                step="2500"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
                <span>₹15k (Intern)</span>
                <span>₹50k (Mid)</span>
                <span>₹1.2L (Senior)</span>
                <span>₹2.5L+</span>
              </div>
            </div>

            {/* Target City Selector */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-2">
                Relocation / Work City
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Bengaluru', 'Delhi-NCR', 'Mumbai', 'Pune'].map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      selectedCity === city
                        ? 'bg-emerald-600 text-white shadow-sm font-black'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* 4-Pillar Budget Breakdown Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
            
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400">
                Safe Rent &amp; Maintenance (30%)
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
                ₹{maxSafeRent.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Room / PG rent &amp; electricity bill</div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800">
              <div className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-400">
                Food &amp; Groceries (20%)
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
                ₹{foodGroceries.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Cook salary, Blinkit &amp; dining</div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <div className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400">
                Commute &amp; Leisure (25%)
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
                ₹{discretionary.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Metro, Uber pass &amp; weekend outings</div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
              <div className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400">
                Investments &amp; SIP (25%)
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
                ₹{recommendedSavings.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Mutual funds &amp; emergency buffer</div>
            </div>

          </div>
        </div>

        {/* Recommended Neighborhoods Matching Your Budget */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Recommended Localities in {selectedCity} (Under ₹{maxSafeRent.toLocaleString('en-IN')})</span>
              </h3>
              <p className="text-xs text-slate-500">
                Handpicked areas offering verified flatshares and PGs within your safe rent threshold.
              </p>
            </div>

            <Link
              to="/rooms"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center space-x-1.5 transition shadow-sm shrink-0"
            >
              <span>Browse All Rooms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {localities.map((loc) => (
              <div
                key={loc.name}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex flex-col justify-between space-y-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 dark:text-white">{loc.name}</span>
                    <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400 font-mono">
                      {loc.avgRent}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 font-semibold">
                    Typical Format: {loc.type}
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-700">
                  Vibe: {loc.vibe}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
