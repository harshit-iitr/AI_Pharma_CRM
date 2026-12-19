import React from 'react';
import { Train, Sparkles } from 'lucide-react';

export default function TrainLiveTracker({ trainNumber = '12951', coach = 'B4' }) {
  const stations = [
    { name: 'Bhopal Junction (BPL)', time: '14:20', halt: '5 mins', status: 'Departed', passed: true },
    { name: 'Jhansi Junction (VGLB)', time: '17:45', halt: '10 mins', status: 'Next Halt (ETA 38m)', passed: false, isOptimalSwap: true },
    { name: 'Gwalior Junction (GWL)', time: '19:10', halt: '2 mins', status: 'Upcoming', passed: false },
    { name: 'Agra Cantt (AGC)', time: '20:55', halt: '5 mins', status: 'Upcoming', passed: false },
    { name: 'New Delhi (NDLS)', time: '23:30', halt: 'Destination', status: 'Terminal', passed: false },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-slate-800 card-shadow p-6 space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md shrink-0">
            <Train className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-sky-600 dark:text-sky-400 block">
              NTES Live Tracking Simulation
            </span>
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Live Running Status & Optimal Swap Station
            </h3>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs flex items-center space-x-1.5 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Running On Time</span>
        </span>
      </div>

      {/* Optimal Swap Station Callout */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-300 dark:border-amber-800/80 flex items-start space-x-3 text-xs">
        <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <strong className="text-amber-950 dark:text-amber-200 block font-black">
            Recommended Swap Window: Jhansi Junction (Platform 2)
          </strong>
          <p className="text-amber-800 dark:text-amber-300 text-[11px] leading-relaxed">
            Train {trainNumber} halts for <strong>10 minutes</strong> at Jhansi Jn. This provides sufficient time to move luggage between coach {coach} and your co-passenger's coach without rushing.
          </p>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="space-y-3 pt-1">
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
          Upcoming Station Halts
        </span>
        <div className="relative pl-6 space-y-4 border-l-2 border-slate-200 dark:border-slate-800 ml-2">
          {stations.map((st, i) => (
            <div key={i} className="relative group">
              {/* Dot indicator */}
              <span
                className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 ${
                  st.passed
                    ? 'bg-emerald-500'
                    : st.isOptimalSwap
                    ? 'bg-amber-500 ring-4 ring-amber-200 dark:ring-amber-900'
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <strong className={`font-black ${st.isOptimalSwap ? 'text-amber-600 dark:text-amber-400 text-sm' : 'text-slate-800 dark:text-slate-200'}`}>
                      {st.name}
                    </strong>
                    {st.isOptimalSwap && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-100 text-amber-900 uppercase">
                        Best For Swap
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400 text-[11px] block">
                    Scheduled Time: {st.time} • Halt: {st.halt}
                  </span>
                </div>

                <span
                  className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg self-start sm:self-auto ${
                    st.passed
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : st.isOptimalSwap
                      ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 animate-pulse'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                  }`}
                >
                  {st.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
