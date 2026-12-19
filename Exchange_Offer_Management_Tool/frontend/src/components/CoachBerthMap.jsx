import React from 'react';
import { Armchair, Sparkles, Check, Info } from 'lucide-react';

export default function CoachBerthMap({ selectedBerth, onSelectBerth }) {
  const berthTypes = [
    {
      id: 'Lower',
      name: 'Lower Berth (LB)',
      code: 'LB',
      desc: 'Comfortable day seating & ground access. Preferred by seniors & families.',
      color: 'from-emerald-500 to-teal-600',
      tag: 'Highest Demand',
      icon: '🛏️',
    },
    {
      id: 'Side Lower',
      name: 'Side Lower (SL)',
      code: 'SL',
      desc: 'Dedicated single window view & private side aisle table.',
      color: 'from-sky-500 to-blue-600',
      tag: 'Window View',
      icon: '🪟',
    },
    {
      id: 'Middle',
      name: 'Middle Berth (MB)',
      code: 'MB',
      desc: 'Foldable mid-level berth. Good privacy during sleep hours.',
      color: 'from-amber-500 to-orange-600',
      tag: 'Foldable',
      icon: '🛌',
    },
    {
      id: 'Upper',
      name: 'Upper Berth (UB)',
      code: 'UB',
      desc: 'All-day sleep freedom & zero disturbance from aisle movement.',
      color: 'from-indigo-500 to-purple-600',
      tag: 'Undisturbed',
      icon: '🪜',
    },
    {
      id: 'Side Upper',
      name: 'Side Upper (SU)',
      code: 'SU',
      desc: 'Elevated side berth with personal reading light and luggage rack.',
      color: 'from-purple-500 to-pink-600',
      tag: 'Luggage Near',
      icon: '🌟',
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-5 border border-[#bae6fd] hisoft-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-slate-100 gap-2">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0284c7] flex items-center justify-center font-bold">
            <Armchair className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-black text-sm text-slate-900 tracking-tight">
              Interactive Indian Railways Berth Layout Map
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">
              Click a berth type below to immediately filter passengers holding or seeking that seat.
            </span>
          </div>
        </div>

        {selectedBerth && (
          <button
            onClick={() => onSelectBerth('')}
            className="text-xs font-bold text-[#0284c7] hover:underline self-start sm:self-auto"
          >
            Clear Filter (Show All)
          </button>
        )}
      </div>

      {/* Visual Coach Compartment Representation */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {berthTypes.map((berth) => {
          const isSelected = selectedBerth === berth.id;
          return (
            <button
              key={berth.id}
              type="button"
              onClick={() => onSelectBerth(isSelected ? '' : berth.id)}
              className={`p-3.5 rounded-2xl text-left border transition-all duration-200 relative flex flex-col justify-between ${
                isSelected
                  ? 'border-[#0284c7] bg-gradient-to-b from-[#f0f9ff] to-[#e0f2fe]/60 ring-2 ring-[#0284c7]/20 shadow-md -translate-y-0.5'
                  : 'border-slate-200/80 bg-slate-50/50 hover:bg-[#f0f9ff]/50 hover:border-[#bae6fd]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl">{berth.icon}</span>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-[#0284c7] text-white' : 'bg-slate-200/70 text-slate-700'
                  }`}>
                    {berth.code}
                  </span>
                </div>
                <h4 className="font-extrabold text-xs text-slate-900 leading-tight">
                  {berth.name}
                </h4>
                <p className="text-[10px] text-slate-500 line-clamp-2 mt-1 leading-snug">
                  {berth.desc}
                </p>
              </div>

              <div className="pt-2.5 mt-2 border-t border-slate-200/40 flex items-center justify-between">
                <span className="text-[9px] font-bold text-[#0284c7] uppercase tracking-wider">
                  {berth.tag}
                </span>
                {isSelected && (
                  <div className="w-4 h-4 rounded-full bg-[#0284c7] text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
