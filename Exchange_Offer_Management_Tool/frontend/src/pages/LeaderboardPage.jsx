import React, { useState } from 'react';
import { 
  Trophy, 
  Star, 
  ShieldCheck, 
  Sparkles
} from 'lucide-react';

export default function LeaderboardPage() {
  const [selectedCity, setSelectedCity] = useState('All-India');

  const cities = ['All-India', 'Delhi NCR', 'Bengaluru', 'Mumbai', 'Pune', 'Hyderabad'];

  const topSwappers = [
    {
      rank: 1,
      name: 'Aarav Sharma',
      city: 'Delhi NCR',
      karmaPoints: 1480,
      swapsCompleted: 24,
      seniorHelps: 9,
      rating: 4.98,
      verifiedAadhaar: true,
      badge: 'Golden Samaritan 🌟',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      avatarRing: 'ring-4 ring-amber-400',
      quote: 'Swapped my lower berth with an 82-year-old grandmother on Kalka Mail.'
    },
    {
      rank: 2,
      name: 'Priya Mukherjee',
      city: 'Bengaluru',
      karmaPoints: 1240,
      swapsCompleted: 19,
      seniorHelps: 7,
      rating: 4.95,
      verifiedAadhaar: true,
      badge: 'Compassion Champion 🎖️',
      badgeColor: 'bg-slate-200 text-slate-800 border-slate-300',
      avatarRing: 'ring-4 ring-slate-300',
      quote: 'Helped a medical patient travel comfortably to AIIMS Delhi.'
    },
    {
      rank: 3,
      name: 'Rohan Verma',
      city: 'Mumbai',
      karmaPoints: 1090,
      swapsCompleted: 16,
      seniorHelps: 5,
      rating: 4.92,
      verifiedAadhaar: true,
      badge: 'Trusted Co-liver 🛡️',
      badgeColor: 'bg-amber-200/60 text-amber-950 border-amber-400',
      avatarRing: 'ring-4 ring-amber-600',
      quote: 'Drafted 10+ fair roommate deeds on Whitefield flat sharing.'
    },
    {
      rank: 4,
      name: 'Dr. Vikram Reddy',
      city: 'Hyderabad',
      karmaPoints: 920,
      swapsCompleted: 14,
      seniorHelps: 6,
      rating: 4.90,
      verifiedAadhaar: true,
      badge: 'Silver Samaritan',
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
      quote: 'Regular traveller on Telangana Express.'
    },
    {
      rank: 5,
      name: 'Sneha Patel',
      city: 'Pune',
      karmaPoints: 840,
      swapsCompleted: 12,
      seniorHelps: 4,
      rating: 4.88,
      verifiedAadhaar: true,
      badge: 'Zero-Dispute Sharer',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      quote: 'Sharing flat and travel space with utmost transparency.'
    },
    {
      rank: 6,
      name: 'Mohit Kapoor',
      city: 'Delhi NCR',
      karmaPoints: 780,
      swapsCompleted: 11,
      seniorHelps: 3,
      rating: 4.85,
      verifiedAadhaar: true,
      badge: 'Prompt Swapper',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      quote: 'Instant responses on IRCTC berth exchange requests.'
    }
  ];

  const filteredSwappers = selectedCity === 'All-India' 
    ? topSwappers 
    : topSwappers.filter(s => s.city === selectedCity);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Hero Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-black">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>Community Karma & Kindness Recognition</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Swapper Hall of Fame & Karma Leaderboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Honoring travelers and roommates who uphold safety, assist senior citizens with lower berths, and make shared living seamless across India.
          </p>
        </div>

        {/* Top 3 Podium Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          
          {/* Rank 2 (Silver) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between order-2 md:order-1 card-shadow">
            <div className="text-center space-y-3">
              <span className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center font-black text-sm">
                #2
              </span>
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-slate-300 to-slate-400 text-slate-800 flex items-center justify-center text-2xl font-black mx-auto ring-4 ring-slate-200 dark:ring-slate-700 shadow-md">
                🥈
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {topSwappers[1].name}
                </h3>
                <span className="text-xs text-slate-400">{topSwappers[1].city}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 italic">
                "{topSwappers[1].quote}"
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs mt-4">
              <span className="font-bold text-slate-500">Karma Points:</span>
              <span className="font-black text-sky-600 text-base">{topSwappers[1].karmaPoints} pts</span>
            </div>
          </div>

          {/* Rank 1 (Gold - Elevated) */}
          <div className="bg-gradient-to-b from-amber-500/10 via-white to-white dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-900 rounded-3xl p-8 border-2 border-amber-300 dark:border-amber-700 flex flex-col justify-between order-1 md:order-2 card-shadow relative -translate-y-2">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-[11px] font-black uppercase tracking-wider shadow-md">
              👑 National Champion
            </div>

            <div className="text-center space-y-3 pt-2">
              <span className="w-9 h-9 rounded-full bg-amber-100 text-amber-900 inline-flex items-center justify-center font-black text-base">
                #1
              </span>
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-400 to-amber-500 text-white flex items-center justify-center text-3xl font-black mx-auto ring-4 ring-amber-300 shadow-xl">
                🥇
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {topSwappers[0].name}
                </h3>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{topSwappers[0].city}</span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 italic font-medium">
                "{topSwappers[0].quote}"
              </div>
            </div>

            <div className="pt-4 border-t border-amber-100 dark:border-amber-900/40 flex items-center justify-between text-xs mt-4">
              <span className="font-extrabold text-amber-800 dark:text-amber-300">Total Karma Points:</span>
              <span className="font-black text-amber-600 text-xl">{topSwappers[0].karmaPoints} pts</span>
            </div>
          </div>

          {/* Rank 3 (Bronze) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between order-3 card-shadow">
            <div className="text-center space-y-3">
              <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-900 inline-flex items-center justify-center font-black text-sm">
                #3
              </span>
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 to-orange-700 text-white flex items-center justify-center text-2xl font-black mx-auto ring-4 ring-amber-500 shadow-md">
                🥉
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {topSwappers[2].name}
                </h3>
                <span className="text-xs text-slate-400">{topSwappers[2].city}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 italic">
                "{topSwappers[2].quote}"
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs mt-4">
              <span className="font-bold text-slate-500">Karma Points:</span>
              <span className="font-black text-sky-600 text-base">{topSwappers[2].karmaPoints} pts</span>
            </div>
          </div>

        </div>

        {/* City Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2 rounded-full text-xs font-black transition cursor-pointer ${
                selectedCity === city
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Karma Rankings: {selectedCity}
            </h3>
            <span className="text-xs font-bold text-slate-400">
              Updated Live Every 24 Hours
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 font-black uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-6">Rank</th>
                  <th className="py-3 px-6">Swapper</th>
                  <th className="py-3 px-6">City</th>
                  <th className="py-3 px-6">Swaps Done</th>
                  <th className="py-3 px-6">Senior Citizen Swaps</th>
                  <th className="py-3 px-6">Rating</th>
                  <th className="py-3 px-6 text-right">Karma Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredSwappers.map((swapper) => (
                  <tr key={swapper.rank} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <td className="py-4 px-6 font-black text-slate-900 dark:text-white">
                      #{swapper.rank}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <strong className="font-black text-slate-900 dark:text-white">
                          {swapper.name}
                        </strong>
                        {swapper.verifiedAadhaar && (
                          <ShieldCheck className="w-4 h-4 text-sky-500" title="DigiLocker / Aadhaar Verified" />
                        )}
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${swapper.badgeColor}`}>
                          {swapper.badge}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-500">{swapper.city}</td>
                    <td className="py-4 px-6 font-bold text-slate-700 dark:text-slate-300">{swapper.swapsCompleted}</td>
                    <td className="py-4 px-6 text-emerald-600 font-bold">❤️ {swapper.seniorHelps} Swaps</td>
                    <td className="py-4 px-6">
                      <span className="flex items-center space-x-1 font-bold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{swapper.rating}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-black text-sky-600 text-sm">
                      {swapper.karmaPoints} pts
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How to Earn Points Guide */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 border border-sky-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-sky-500" />
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              How to Earn Community Karma Points
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-emerald-600 font-black text-base">+50 pts</span>
              <strong className="block text-slate-800 dark:text-slate-200">Senior Citizen / Medical Swap</strong>
              <p className="text-[11px] text-slate-500">Giving up a lower berth for an elderly passenger.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-sky-600 font-black text-base">+30 pts</span>
              <strong className="block text-slate-800 dark:text-slate-200">Safe Parcel Delivery</strong>
              <p className="text-[11px] text-slate-500">Completing an OTP-verified baggage share.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-purple-600 font-black text-base">+25 pts</span>
              <strong className="block text-slate-800 dark:text-slate-200">DigiLocker / Aadhaar Verification</strong>
              <p className="text-[11px] text-slate-500">Completing official KYC identity badge.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-amber-600 font-black text-base">+15 pts</span>
              <strong className="block text-slate-800 dark:text-slate-200">5-Star Swapper Review</strong>
              <p className="text-[11px] text-slate-500">Receiving positive feedback after successful exchange.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
