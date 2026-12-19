import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  Info,
  Footprints,
  Compass
} from 'lucide-react';

/**
 * 2D Interactive Coach Bay Seating Map Component
 * Realistic representation of standard Indian Railways 3AC / Sleeper Cabin Bay
 */
export default function CoachSeatingMap({
  currentBerth,
  desiredBerth,
  onSelectCurrent,
  onSelectDesired,
  coachName = 'B2'
}) {
  // Mode: 'hold' (selecting seat I currently have) or 'want' (selecting seat I desire)
  const [activeSelectMode, setActiveSelectMode] = useState('want');

  const berthsData = [
    // Main Cabin (Left / Top)
    { id: 1, type: 'Lower', code: 'LB', name: 'Lower Berth', bay: 'Cabin', isWindow: true },
    { id: 2, type: 'Middle', code: 'MB', name: 'Middle Berth', bay: 'Cabin', isWindow: false },
    { id: 3, type: 'Upper', code: 'UB', name: 'Upper Berth', bay: 'Cabin', isWindow: false },
    { id: 4, type: 'Lower', code: 'LB', name: 'Lower Berth (Opposite)', bay: 'Cabin', isWindow: true },
    { id: 5, type: 'Middle', code: 'MB', name: 'Middle Berth (Opposite)', bay: 'Cabin', isWindow: false },
    { id: 6, type: 'Upper', code: 'UB', name: 'Upper Berth (Opposite)', bay: 'Cabin', isWindow: false },
    // Side Cabin (Right / Bottom)
    { id: 7, type: 'Side Lower', code: 'SL', name: 'Side Lower', bay: 'Side', isWindow: true },
    { id: 8, type: 'Side Upper', code: 'SU', name: 'Side Upper', bay: 'Side', isWindow: true },
  ];

  const handleBerthClick = (berthType) => {
    if (activeSelectMode === 'hold') {
      onSelectCurrent(berthType);
      // Auto-toggle to 'want' if they match
      if (desiredBerth === berthType) {
        onSelectDesired(berthType === 'Lower' ? 'Upper' : 'Lower');
      }
      setActiveSelectMode('want');
    } else {
      onSelectDesired(berthType);
      // Auto-toggle to 'hold' if they match
      if (currentBerth === berthType) {
        onSelectCurrent(berthType === 'Lower' ? 'Upper' : 'Lower');
      }
    }
  };

  const renderBerthCard = (item) => {
    const isHold = currentBerth === item.type;
    const isWant = desiredBerth === item.type;

    let borderClass = 'border-slate-200 bg-white hover:border-slate-300';
    let textClass = 'text-slate-800';

    if (isHold && isWant) {
      borderClass = 'border-amber-500 bg-amber-50 ring-2 ring-amber-400';
      textClass = 'text-amber-900';
    } else if (isHold) {
      borderClass = 'border-slate-900 bg-slate-900 text-white shadow-sm ring-2 ring-slate-800';
      textClass = 'text-white';
    } else if (isWant) {
      borderClass = 'border-emerald-600 bg-emerald-500 text-white shadow-sm ring-2 ring-emerald-400';
      textClass = 'text-white';
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleBerthClick(item.type)}
        className={`relative p-2.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${borderClass}`}
      >
        <div className="flex items-center justify-between w-full mb-1">
          <span className={`text-[10px] font-black uppercase tracking-wider ${isHold || isWant ? 'text-white/80' : 'text-slate-400'}`}>
            #{item.id} • {item.code}
          </span>
          {item.isWindow && (
            <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
              isHold || isWant ? 'bg-white/20 text-white' : 'bg-sky-50 text-sky-700 border border-sky-100'
            }`}>
              Window 🪟
            </span>
          )}
        </div>

        <div className={`font-black text-xs leading-tight ${textClass}`}>
          {item.name}
        </div>

        {/* Status Badges */}
        <div className="mt-2 flex flex-wrap gap-1">
          {isHold && (
            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-white text-slate-950 inline-flex items-center space-x-1 shadow-2xs">
              <Check className="w-2.5 h-2.5 text-slate-950" />
              <span>You Hold</span>
            </span>
          )}
          {isWant && (
            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-white text-emerald-950 inline-flex items-center space-x-1 shadow-2xs">
              <Sparkles className="w-2.5 h-2.5 text-emerald-700" />
              <span>You Want</span>
            </span>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-3">
      {/* Selection Control Pill: What are you assigning? */}
      <div className="p-2 bg-slate-100 rounded-2xl flex items-center justify-between gap-2 border border-slate-200/80">
        <span className="text-[11px] font-bold text-slate-600 pl-2">
          Click any seat on map to assign:
        </span>
        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={() => setActiveSelectMode('hold')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center space-x-1.5 ${
              activeSelectMode === 'hold'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-slate-300"></span>
            <span>Assign: Seat You Hold ({currentBerth})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSelectMode('want')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center space-x-1.5 ${
              activeSelectMode === 'want'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
            <span>Assign: Seat You Want ({desiredBerth})</span>
          </button>
        </div>
      </div>

      {/* Visual Coach Diagram Frame */}
      <div className="relative p-4 rounded-3xl bg-slate-50 border-2 border-slate-200 shadow-inner overflow-hidden">
        
        {/* Coach Header Indicator */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 text-slate-500 text-xs">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded-md bg-slate-800 text-white font-mono font-bold text-[10px]">
              Coach {coachName}
            </span>
            <span className="text-[11px] font-bold text-slate-700">
              Indian Railways 3AC / Sleeper Standard Bay Layout
            </span>
          </div>
          <div className="flex items-center space-x-3 text-[10px] font-bold">
            <span className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900 inline-block"></span>
              <span>Your Berth</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
              <span>Desired Berth</span>
            </span>
          </div>
        </div>

        {/* 2D Grid: Left 6 Berths (Main Cabin) + Passage + Right 2 Berths (Side Berths) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
          
          {/* Main Cabin: 6 Berths (cols 1-7) */}
          <div className="md:col-span-7 bg-white/80 p-3 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400">
              <span>Main Cabin (6 Berths)</span>
              <span>Window Side 🪟</span>
            </div>

            {/* Row 1: Berths 1, 2, 3 */}
            <div className="grid grid-cols-3 gap-2">
              {renderBerthCard(berthsData[0])}
              {renderBerthCard(berthsData[1])}
              {renderBerthCard(berthsData[2])}
            </div>

            {/* Cabin Center Table Divider */}
            <div className="py-0.5 flex items-center justify-center">
              <div className="w-full h-1 bg-slate-100 rounded-full border-t border-b border-slate-200/60 flex items-center justify-center">
                <span className="bg-slate-200 text-[9px] font-bold text-slate-600 px-2 py-0.2 rounded-full uppercase tracking-wider">
                  Cabin Table / Footrest
                </span>
              </div>
            </div>

            {/* Row 2: Berths 4, 5, 6 */}
            <div className="grid grid-cols-3 gap-2">
              {renderBerthCard(berthsData[3])}
              {renderBerthCard(berthsData[4])}
              {renderBerthCard(berthsData[5])}
            </div>
          </div>

          {/* Middle Walking Aisle (Passage) (cols 8-9) */}
          <div className="md:col-span-2 bg-slate-200/60 rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center p-2 text-center text-slate-400">
            <Footprints className="w-4 h-4 mb-1 text-slate-400" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest rotate-0 md:-rotate-90 whitespace-nowrap">
              Walking Aisle
            </span>
          </div>

          {/* Side Berths: 2 Berths (cols 10-12) */}
          <div className="md:col-span-3 bg-white/80 p-3 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400">
              <span>Side Corridor</span>
              <span>Window 🪟</span>
            </div>

            <div className="grid grid-cols-1 gap-2 flex-1">
              {renderBerthCard(berthsData[6])}
              {renderBerthCard(berthsData[7])}
            </div>
          </div>

        </div>

        {/* Bottom Helper Note */}
        <div className="mt-3 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] text-slate-500">
          <div className="flex items-center space-x-1">
            <Info className="w-3.5 h-3.5 text-sky-600" />
            <span>Lower &amp; Side Lower berths are strictly window seats on Indian Railways.</span>
          </div>
          <span className="font-mono text-slate-400">
            Selected: <strong className="text-slate-900">{currentBerth}</strong> ➔ Want: <strong className="text-emerald-700">{desiredBerth}</strong>
          </span>
        </div>

      </div>
    </div>
  );
}
