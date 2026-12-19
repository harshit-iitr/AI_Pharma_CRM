import React, { useState } from 'react';
import { Train, ArrowLeftRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function InteractiveCoachGrid({ 
  coach = 'S4', 
  currentBerthType = 'Middle', 
  desiredBerthType = 'Lower',
  currentSeatNum = 42,
  targetSeatNum = 41
}) {
  const { t, lang } = useLanguage();
  const [activeBay, setActiveBay] = useState('all');
  const [selectedSeat, setSelectedSeat] = useState(currentSeatNum);

  // Helper to determine berth classification from 1 to 72
  const getBerthInfo = (seatNum) => {
    const mod = seatNum % 8;
    const bayNum = Math.ceil(seatNum / 8);
    let type = 'Lower';
    let code = 'LB';
    let isSide = false;
    let windowSide = false;

    switch (mod) {
      case 1:
      case 4:
        type = 'Lower';
        code = 'LB';
        windowSide = (mod === 1);
        break;
      case 2:
      case 5:
        type = 'Middle';
        code = 'MB';
        break;
      case 3:
      case 6:
        type = 'Upper';
        code = 'UB';
        break;
      case 7:
        type = 'Side Lower';
        code = 'SL';
        isSide = true;
        windowSide = true;
        break;
      case 0:
        type = 'Side Upper';
        code = 'SU';
        isSide = true;
        break;
      default:
        break;
    }

    return {
      seatNum,
      bayNum,
      type,
      code,
      isSide,
      windowSide,
    };
  };

  // Generate all 72 seats across 9 bays
  const bays = Array.from({ length: 9 }, (_, bayIdx) => {
    const bayNum = bayIdx + 1;
    const startSeat = bayIdx * 8 + 1;
    const seats = Array.from({ length: 8 }, (_, i) => getBerthInfo(startSeat + i));
    return { bayNum, seats };
  });

  const selectedSeatInfo = getBerthInfo(selectedSeat);

  const getSeatBadgeColor = (seatNum) => {
    if (seatNum === currentSeatNum) {
      return 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-400 font-black';
    }
    if (seatNum === targetSeatNum) {
      return 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-400 font-black';
    }
    const info = getBerthInfo(seatNum);
    if (info.type === desiredBerthType) {
      return 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800';
    }
    return 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700';
  };

  const bayDistance = Math.abs(getBerthInfo(currentSeatNum).bayNum - getBerthInfo(targetSeatNum).bayNum);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-slate-800 p-5 sm:p-6 card-shadow space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center font-black shadow-xs">
            <Train className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
              <span>{t('visualCoachMap')} - Coach {coach}</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                Standard 72-Berth Layout
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Inspect current seat and target swap berth proximity in coach plan
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded bg-emerald-600 border border-emerald-700 shadow-2xs inline-block" />
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              Current Seat #{currentSeatNum} ({currentBerthType})
            </span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded bg-blue-600 border border-blue-700 shadow-2xs inline-block" />
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              Target Seat #{targetSeatNum} ({desiredBerthType})
            </span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded bg-amber-200 border border-amber-300 shadow-2xs inline-block" />
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {desiredBerthType} (Desired)
            </span>
          </div>
        </div>
      </div>

      {/* Proximity Callout */}
      <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <ArrowLeftRight className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span className="font-bold text-slate-800 dark:text-slate-200">
            Berth Proximity:
          </span>
          <span className="font-extrabold text-sky-700 dark:text-sky-300">
            {bayDistance === 0 
              ? 'Same Bay (Direct Face-to-Face)'
              : `${bayDistance} Bay(s) apart (~${bayDistance * 2} meters)`}
          </span>
        </div>
        <span className="text-[11px] text-slate-500 font-semibold hidden sm:inline">
          Coach {coach} • Aisle passage width: 2.1 ft
        </span>
      </div>

      {/* Bay Selector Pills */}
      <div className="flex items-center space-x-1 overflow-x-auto pb-1 scrollbar-none text-xs">
        <button
          onClick={() => setActiveBay('all')}
          className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap cursor-pointer ${
            activeBay === 'all'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
          }`}
        >
          All 9 Bays
        </button>
        {bays.map((b) => (
          <button
            key={b.bayNum}
            onClick={() => setActiveBay(b.bayNum)}
            className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap cursor-pointer ${
              activeBay === b.bayNum
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {t('bay')} {b.bayNum} ({b.seats[0].seatNum}-{b.seats[7].seatNum})
          </button>
        ))}
      </div>

      {/* Grid Layout of Coach */}
      <div className="space-y-4">
        {bays
          .filter((b) => activeBay === 'all' || activeBay === b.bayNum)
          .map((b) => (
            <div
              key={b.bayNum}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  {t('bay')} {b.bayNum} (Berths {b.seats[0].seatNum} - {b.seats[7].seatNum})
                </span>
                <span className="text-[10px] text-slate-400">
                  {b.seats.some((s) => s.seatNum === currentSeatNum || s.seatNum === targetSeatNum) && (
                    <span className="font-extrabold text-emerald-600">★ Active Swap Bay</span>
                  )}
                </span>
              </div>

              {/* Bay compartments */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                {/* 6-seat Cabin Side (Columns 1-8) */}
                <div className="md:col-span-8 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex justify-between">
                    <span>Main Cabin (Facing Berths)</span>
                    <span>Window 🪟</span>
                  </div>
                  
                  {/* Row 1: LB, MB, UB */}
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {b.seats.slice(0, 3).map((seat) => (
                      <button
                        key={seat.seatNum}
                        onClick={() => setSelectedSeat(seat.seatNum)}
                        className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center ${getSeatBadgeColor(
                          seat.seatNum
                        )}`}
                      >
                        <span className="text-xs font-black">#{seat.seatNum}</span>
                        <span className="text-[10px] font-bold uppercase">{seat.code}</span>
                      </button>
                    ))}
                  </div>

                  {/* Row 2: LB, MB, UB */}
                  <div className="grid grid-cols-3 gap-2">
                    {b.seats.slice(3, 6).map((seat) => (
                      <button
                        key={seat.seatNum}
                        onClick={() => setSelectedSeat(seat.seatNum)}
                        className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center ${getSeatBadgeColor(
                          seat.seatNum
                        )}`}
                      >
                        <span className="text-xs font-black">#{seat.seatNum}</span>
                        <span className="text-[10px] font-bold uppercase">{seat.code}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Aisle Divider (Column 9-10) */}
                <div className="hidden md:flex md:col-span-1 items-center justify-center text-[10px] uppercase font-black text-slate-400 tracking-widest rotate-90">
                  Aisle
                </div>

                {/* 2-seat Side Berths (Column 10-12) */}
                <div className="md:col-span-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex justify-between">
                    <span>Side Aisle</span>
                    <span>Window 🪟</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                    {b.seats.slice(6, 8).map((seat) => (
                      <button
                        key={seat.seatNum}
                        onClick={() => setSelectedSeat(seat.seatNum)}
                        className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center ${getSeatBadgeColor(
                          seat.seatNum
                        )}`}
                      >
                        <span className="text-xs font-black">#{seat.seatNum}</span>
                        <span className="text-[10px] font-bold uppercase">{seat.code}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Selected Seat Inspector Banner */}
      {selectedSeatInfo && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-sky-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-base font-black text-amber-300">
              #{selectedSeatInfo.seatNum}
            </div>
            <div>
              <h4 className="text-xs font-extrabold flex items-center space-x-2">
                <span>{selectedSeatInfo.type} Berth</span>
                <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-sky-500/30 text-sky-200">
                  {t('bay')} {selectedSeatInfo.bayNum}
                </span>
                {selectedSeatInfo.windowSide && (
                  <span className="text-[10px] font-bold text-emerald-400">🪟 Window Side</span>
                )}
              </h4>
              <p className="text-[11px] text-slate-300 mt-0.5">
                {selectedSeatInfo.seatNum === currentSeatNum
                  ? 'Currently held by you.'
                  : selectedSeatInfo.seatNum === targetSeatNum
                  ? 'Confirmed seat of your mutual swap partner.'
                  : 'Regular coach passenger berth.'}
              </p>
            </div>
          </div>
          <div className="text-right text-[11px] text-slate-300">
            Coach {coach} • {coach.startsWith('B') ? 'AC 3-Tier' : 'Sleeper Class'}
          </div>
        </div>
      )}
    </div>
  );
}
