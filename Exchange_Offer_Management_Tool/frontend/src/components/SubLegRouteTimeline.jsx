import React from 'react';
import { Train, MapPin, ArrowRight } from 'lucide-react';

export default function SubLegRouteTimeline({
  source = 'Mumbai Central (MMCT)',
  destination = 'New Delhi (NDLS)',
  exchangeFrom = 'Surat (ST)',
  exchangeTo = 'Kota (KOTA)',
  compact = false
}) {
  const cleanStation = (st) => {
    if (!st) return '';
    return st.replace(/\s*\([^)]*\)/, '').trim();
  };

  const cleanSrc = cleanStation(source) || 'Origin';
  const cleanDst = cleanStation(destination) || 'Destination';
  const cleanFrom = cleanStation(exchangeFrom) || cleanSrc;
  const cleanTo = cleanStation(exchangeTo) || cleanDst;

  if (compact) {
    return (
      <div className="text-[11px] space-y-1.5">
        <div className="flex items-center justify-between text-[9px] text-slate-400 font-bold uppercase tracking-wider gap-2">
          <span className="truncate">Boarding: {cleanSrc}</span>
          <span className="truncate text-right">Final: {cleanDst}</span>
        </div>

        {/* Visual Progress Bar */}
        <div className="relative h-1.5 rounded-full bg-slate-200 overflow-hidden">
          <div 
            className="absolute top-0 bottom-0 bg-gradient-to-r from-[#0369a1] to-emerald-500 rounded-full"
            style={{ left: '22%', width: '56%' }}
          />
        </div>

        <div className="flex items-center justify-between text-xs font-bold text-slate-800 gap-2">
          <span className="flex items-center space-x-1 text-[#0369a1] truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0369a1] shrink-0" />
            <span className="truncate">{cleanFrom}</span>
          </span>
          <span className="text-[9px] text-slate-400 font-semibold shrink-0">Swap Segment</span>
          <span className="flex items-center space-x-1 text-emerald-700 truncate">
            <span className="truncate">{cleanTo}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50/70 to-blue-50/60 border border-sky-100 text-xs space-y-3">
      <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400 tracking-wider">
        <span className="flex items-center space-x-1">
          <Train className="w-3.5 h-3.5 text-sky-600" />
          <span>Sub-Leg Train Journey Visual Timeline</span>
        </span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black">
          Seat Exchanged on this Leg
        </span>
      </div>

      {/* 4-Point Journey Node Chain */}
      <div className="relative flex items-center justify-between px-2 pt-2 pb-1">
        
        {/* Background Grey Line */}
        <div className="absolute left-6 right-6 top-5 h-1 bg-slate-200 -z-0" />

        {/* Active Highlighted Swap Leg */}
        <div 
          className="absolute top-5 h-1 bg-gradient-to-r from-sky-500 to-emerald-500 -z-0"
          style={{ left: '33%', width: '34%' }}
        />

        {/* 1. Origin Station */}
        <div className="flex flex-col items-center text-center z-10 w-20">
          <div className="w-6 h-6 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-2xs">
            1
          </div>
          <span className="text-[9px] uppercase font-bold text-slate-400 mt-1">Origin</span>
          <span className="font-extrabold text-[11px] text-slate-800 truncate w-full">{cleanSrc}</span>
        </div>

        {/* 2. Swap Start Station */}
        <div className="flex flex-col items-center text-center z-10 w-24">
          <div className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs ring-4 ring-sky-100">
            🟢
          </div>
          <span className="text-[9px] uppercase font-bold text-sky-600 mt-1">Swap Starts</span>
          <span className="font-extrabold text-[11px] text-sky-900 truncate w-full">{cleanFrom}</span>
        </div>

        {/* 3. Swap End Station */}
        <div className="flex flex-col items-center text-center z-10 w-24">
          <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs ring-4 ring-emerald-100">
            🛑
          </div>
          <span className="text-[9px] uppercase font-bold text-emerald-600 mt-1">Swap Ends</span>
          <span className="font-extrabold text-[11px] text-emerald-900 truncate w-full">{cleanTo}</span>
        </div>

        {/* 4. Final Destination */}
        <div className="flex flex-col items-center text-center z-10 w-20">
          <div className="w-6 h-6 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-2xs">
            4
          </div>
          <span className="text-[9px] uppercase font-bold text-slate-400 mt-1">Destination</span>
          <span className="font-extrabold text-[11px] text-slate-800 truncate w-full">{cleanDst}</span>
        </div>

      </div>
    </div>
  );
}
