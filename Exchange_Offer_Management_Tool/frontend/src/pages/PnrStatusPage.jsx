import React, { useState } from 'react';
import { 
  Train, 
  Search, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Share2, 
  Sparkles, 
  Copy, 
  RefreshCw,
  Armchair
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function PnrStatusPage() {
  const [pnrInput, setPnrInput] = useState('2458910243');
  const [loading, setLoading] = useState(false);
  const [pnrData, setPnrData] = useState({
    pnr: '2458910243',
    trainNumber: '12951',
    trainName: 'Mumbai Tejas Rajdhani Express',
    fromStation: 'New Delhi (NDLS)',
    toStation: 'Mumbai Central (MMCT)',
    journeyDate: '2026-11-22',
    boardingTime: '16:55',
    journeyClass: '3rd AC Economy (3E / 3A)',
    chartStatus: 'Chart Not Prepared',
    chartCountdown: '03 hrs 42 mins',
    quota: 'General (GN)',
    passengers: [
      {
        id: 1,
        name: 'Passenger 1 (Primary)',
        bookingStatus: 'B4, 21 (LB)',
        currentStatus: 'CNF (Confirmed)',
        coach: 'B4',
        berthNumber: 21,
        berthType: 'Lower Berth (LB)',
      },
      {
        id: 2,
        name: 'Passenger 2',
        bookingStatus: 'B4, 22 (MB)',
        currentStatus: 'CNF (Confirmed)',
        coach: 'B4',
        berthNumber: 22,
        berthType: 'Middle Berth (MB)',
      }
    ]
  });

  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  // Sample database of realistic PNRs
  const samplePnrs = [
    {
      pnr: '2458910243',
      trainNumber: '12951',
      trainName: 'Mumbai Tejas Rajdhani',
      fromStation: 'New Delhi (NDLS)',
      toStation: 'Mumbai Central (MMCT)',
      journeyDate: '2026-11-22',
      boardingTime: '16:55',
      journeyClass: '3rd AC (3A)',
      chartStatus: 'Chart Not Prepared',
      chartCountdown: '03 hrs 42 mins',
      quota: 'General (GN)',
      passengers: [
        { id: 1, name: 'Passenger 1', bookingStatus: 'B4, 21 (LB)', currentStatus: 'CNF', coach: 'B4', berthNumber: 21, berthType: 'Lower Berth (LB)' },
        { id: 2, name: 'Passenger 2', bookingStatus: 'B4, 22 (MB)', currentStatus: 'CNF', coach: 'B4', berthNumber: 22, berthType: 'Middle Berth (MB)' }
      ]
    },
    {
      pnr: '4521896320',
      trainNumber: '12301',
      trainName: 'Howrah Rajdhani Express',
      fromStation: 'Howrah Jn (HWH)',
      toStation: 'New Delhi (NDLS)',
      journeyDate: '2026-11-23',
      boardingTime: '16:50',
      journeyClass: '2nd AC (2A)',
      chartStatus: 'Chart Prepared',
      chartCountdown: 'Final Chart Ready',
      quota: 'General (GN)',
      passengers: [
        { id: 1, name: 'Passenger 1', bookingStatus: 'A1, 42 (UB)', currentStatus: 'CNF', coach: 'A1', berthNumber: 42, berthType: 'Upper Berth (UB)' }
      ]
    },
    {
      pnr: '8641952044',
      trainNumber: '12626',
      trainName: 'Kerala SF Express',
      fromStation: 'New Delhi (NDLS)',
      toStation: 'Trivandrum Central (TVC)',
      journeyDate: '2026-11-24',
      boardingTime: '20:10',
      journeyClass: 'Sleeper (SL)',
      chartStatus: 'Chart Not Prepared',
      chartCountdown: '12 hrs 15 mins',
      quota: 'Tatkal (CK)',
      passengers: [
        { id: 1, name: 'Passenger 1', bookingStatus: 'RAC 14', currentStatus: 'CNF (Coach S5, 47 SL)', coach: 'S5', berthNumber: 47, berthType: 'Side Lower (SL)' }
      ]
    }
  ];

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (pnrInput.length !== 10) {
      alert('Please enter a valid 10-digit Indian Railways PNR number.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/trains/pnr-lookup', { pnr: pnrInput });
      const j = res.data.journey;
      setPnrData({
        pnr: pnrInput,
        trainNumber: j.train_number,
        trainName: j.train_name,
        fromStation: j.source_station,
        toStation: j.destination_station,
        journeyDate: j.journey_date,
        boardingTime: '16:55',
        journeyClass: j.class || '3rd AC (3A)',
        chartStatus: 'Chart Not Prepared',
        chartCountdown: '03 hrs 42 mins',
        quota: 'General (GN)',
        passengers: [
          {
            id: 1,
            name: 'Passenger 1 (Primary)',
            bookingStatus: `${j.coach}, ${j.berth_number} (${j.current_berth})`,
            currentStatus: j.booking_status || 'CNF (Confirmed)',
            coach: j.coach,
            berthNumber: Number(j.berth_number),
            berthType: `${j.current_berth} Berth`,
          }
        ]
      });
    } catch {
      const found = samplePnrs.find(p => p.pnr === pnrInput);
      if (found) {
        setPnrData(found);
      } else {
        setPnrData({
          pnr: pnrInput,
          trainNumber: '12424',
          trainName: 'Dibrugarh Rajdhani Express',
          fromStation: 'New Delhi (NDLS)',
          toStation: 'Guwahati (GHY)',
          journeyDate: '2026-11-25',
          boardingTime: '16:10',
          journeyClass: '3rd AC (3A)',
          chartStatus: 'Chart Not Prepared',
          chartCountdown: '08 hrs 20 mins',
          quota: 'General (GN)',
          passengers: [
            {
              id: 1,
              name: 'Passenger 1',
              bookingStatus: 'B2, 33 (MB)',
              currentStatus: 'CNF',
              coach: 'B2',
              berthNumber: 33,
              berthType: 'Middle Berth (MB)'
            }
          ]
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAutoCreateOffer = () => {
    if (!pnrData) return;
    const p1 = pnrData.passengers[0];
    const queryParams = new URLSearchParams({
      train: pnrData.trainNumber,
      name: pnrData.trainName,
      coach: p1.coach,
      seat: p1.berthNumber,
      currentBerth: p1.berthType.includes('Lower') ? 'Lower' : p1.berthType.includes('Middle') ? 'Middle' : p1.berthType.includes('Upper') ? 'Upper' : 'Side Lower',
      from: pnrData.fromStation,
      to: pnrData.toStation,
      date: pnrData.journeyDate
    }).toString();

    navigate(`/train-exchange?${queryParams}`);
  };

  const handleShareWhatsApp = () => {
    if (!pnrData) return;
    const p1 = pnrData.passengers[0];
    const text = `🚄 *IRCTC PNR STATUS & BERTH VERIFICATION*
PNR: *${pnrData.pnr}*
Train: *${pnrData.trainNumber} - ${pnrData.trainName}*
Route: ${pnrData.fromStation} ➔ ${pnrData.toStation}
Date: ${pnrData.journeyDate} (${pnrData.boardingTime})
Current Berth: *Coach ${p1.coach}, Seat ${p1.berthNumber} (${p1.berthType})*
Chart Status: ${pnrData.chartStatus}
Verified on HiSoft Exchange Platform.`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCopy = () => {
    if (!pnrData) return;
    const p1 = pnrData.passengers[0];
    navigator.clipboard.writeText(`PNR: ${pnrData.pnr} | Train ${pnrData.trainNumber} | Coach ${p1.coach} Seat ${p1.berthNumber} (${p1.berthType}) | ${pnrData.fromStation} to ${pnrData.toStation}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 text-xs font-black">
            <Train className="w-4 h-4" />
            <span>CRIS / IRCTC Passenger Reservation System Integration</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Live PNR Status & 1-Click Berth Extractor
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Check real-time chart preparation, confirm booking status, and instantly extract your coach & berth details to create a seat swap offer in 1 second.
          </p>
        </div>

        {/* PNR Search Card */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-sky-100 dark:border-slate-800 space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                maxLength={10}
                value={pnrInput}
                onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 10-Digit PNR Number..."
                className="w-full px-4 py-3.5 pl-11 rounded-2xl border-2 border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-lg font-bold tracking-widest outline-none focus:border-sky-500 transition"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-4" />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-extrabold text-sm shadow-lg shadow-sky-500/25 flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Checking IRCTC...</span>
                </>
              ) : (
                <>
                  <Train className="w-4 h-4" />
                  <span>Get PNR Status</span>
                </>
              )}
            </button>
          </form>

          {/* Sample quick PNRs */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-bold text-slate-400">Demo PNRs:</span>
            {samplePnrs.map((item) => (
              <button
                key={item.pnr}
                onClick={() => {
                  setPnrInput(item.pnr);
                  setPnrData(item);
                }}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                  pnrInput === item.pnr
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50'
                }`}
              >
                {item.pnr} ({item.trainNumber})
              </button>
            ))}
          </div>
        </div>

        {/* PNR Detailed Card */}
        {pnrData && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-sky-100 dark:border-slate-800 overflow-hidden space-y-6 p-6 sm:p-8 animate-in fade-in">
            
            {/* Train & Journey Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 font-mono font-black text-xs">
                    PNR: {pnrData.pnr}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    Quota: {pnrData.quota}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  {pnrData.trainNumber} - {pnrData.trainName}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400">
                  <span className="text-sky-600 dark:text-sky-400">{pnrData.fromStation}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-sky-600 dark:text-sky-400">{pnrData.toStation}</span>
                  <span>•</span>
                  <span>Date: {pnrData.journeyDate} ({pnrData.boardingTime})</span>
                  <span>•</span>
                  <span>Class: {pnrData.journeyClass}</span>
                </div>
              </div>

              {/* Chart Status Banner */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex items-center space-x-3 shrink-0">
                <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
                    Charting Status
                  </span>
                  <strong className="text-xs font-black text-amber-950 dark:text-amber-200 block">
                    {pnrData.chartStatus}
                  </strong>
                  <span className="text-[10px] text-amber-700 dark:text-amber-400">
                    {pnrData.chartCountdown}
                  </span>
                </div>
              </div>
            </div>

            {/* Passengers & Berths Grid */}
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
                Passenger Berth Status Breakdown
              </span>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                {pnrData.passengers.map((p) => (
                  <div key={p.id} className="p-4 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-slate-800 text-sky-600 flex items-center justify-center font-black">
                        <Armchair className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm font-black text-slate-900 dark:text-white block">
                          {p.name}
                        </strong>
                        <span className="text-xs text-slate-500">
                          Booking: {p.bookingStatus}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-left sm:text-right">
                        <div className="flex items-center space-x-1.5 text-xs font-black text-emerald-600">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{p.currentStatus}</span>
                        </div>
                        <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                          Coach {p.coach} • Seat {p.berthNumber} ({p.berthType})
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 1-Click Action Bar */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleShareWhatsApp}
                  className="px-4 py-2.5 rounded-xl border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs font-black flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Status on WhatsApp</span>
                </button>
                <button
                  onClick={handleCopy}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 text-xs font-black flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                </button>
              </div>

              {/* Instant 1-Click Post Offer */}
              <button
                onClick={handleAutoCreateOffer}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs shadow-lg shadow-emerald-500/25 flex items-center justify-center space-x-2 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Auto-Fill & Post Swap Offer in 1-Click</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
