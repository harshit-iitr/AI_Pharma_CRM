import React, { useState, useEffect } from 'react';
import {
  Ticket,
  Clock,
  AlertTriangle,
  MapPin,
  Share2,
  Navigation,
  Train,
  CheckCircle2,
  ShieldAlert,
  RotateCcw
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function PlatformTicketPage() {
  const { addToast } = useToast();

  const [station, setStation] = useState('NDLS');
  const [platformNumber, setPlatformNumber] = useState('4');
  const [ticketPrice] = useState(10);
  const [bookingTime, setBookingTime] = useState(Date.now());
  const [remainingSeconds, setRemainingSeconds] = useState(120 * 60); // 120 mins = 7200 seconds
  const [isRunning, setIsRunning] = useState(true);

  // Stations Gate Guide Database
  const stationGuides = {
    NDLS: {
      name: 'New Delhi Railway Station (NDLS)',
      totalPlatforms: 16,
      gates: [
        { side: 'Paharganj Side (West)', pfCovered: 'Platform 1 to 8', features: 'Direct Yellow Line Metro, Prepaid Taxi, Gate 1 & 2' },
        { side: 'Ajmeri Gate Side (East)', pfCovered: 'Platform 9 to 16', features: 'Airport Express Metro, Multi-level Car Parking, Gate 3 & 4' }
      ],
      escalatorFob: 'Middle Foot Overbridge (FOB 2) has ramps and escalators on all platforms.'
    },
    CSMT: {
      name: 'Chhatrapati Shivaji Maharaj Terminus (CSMT), Mumbai',
      totalPlatforms: 18,
      gates: [
        { side: 'Main Heritage Concourse', pfCovered: 'Platform 1 to 7 (Suburban Local)', features: 'Suburban train entry, Taxi Stand' },
        { side: 'P. D\'Mello Road Entry', pfCovered: 'Platform 8 to 18 (Long Distance Mail/Express)', features: 'Direct drop-off for outstation trains, Prepaid Auto/Cab' }
      ],
      escalatorFob: 'South FOB connects suburban platforms to mail express concourse.'
    },
    HWH: {
      name: 'Howrah Junction (HWH), Kolkata',
      totalPlatforms: 23,
      gates: [
        { side: 'Old Complex (Terminal 1)', pfCovered: 'Platform 1 to 15', features: 'Eastern Railway mail/express, Ferry ghat entry' },
        { side: 'New Complex (Terminal 2 - Passenger Lounge)', pfCovered: 'Platform 16 to 23', features: 'South Eastern Railway (SE) & Rajdhani/Vande Bharat' }
      ],
      escalatorFob: 'Subway connects directly to Howrah Metro Underground Station.'
    },
    SBC: {
      name: 'KSR Bengaluru City Junction (SBC), Majestic',
      totalPlatforms: 10,
      gates: [
        { side: 'Main Entrance (Majestic Side)', pfCovered: 'Platform 1 to 7', features: 'Opposite BMTC & KSRTC bus station, Namma Metro FOB link' },
        { side: 'Back Entry (Okalipuram Side)', pfCovered: 'Platform 8 to 10', features: 'Less traffic, direct pick-up & 24hr auto stand' }
      ],
      escalatorFob: 'Main overhead walkway connects platform 1 directly to platform 10.'
    },
    PUNE: {
      name: 'Pune Junction (PUNE)',
      totalPlatforms: 6,
      gates: [
        { side: 'Main Station Road (Camp Side)', pfCovered: 'Platform 1 to 3', features: 'Main PRS counter, VIP Lounge, prepaid auto counter' },
        { side: 'Raja Bahadur Mill Road Entry', pfCovered: 'Platform 4 to 6', features: 'Direct vehicle drop, faster access to Daund/Solapur trains' }
      ],
      escalatorFob: 'Skywalk connecting all 6 platforms equipped with dual lifts for senior citizens.'
    }
  };

  useEffect(() => {
    let interval = null;
    if (isRunning && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => prev - 1);
      }, 1000);
    } else if (remainingSeconds === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, remainingSeconds]);

  const handleResetTimer = () => {
    setBookingTime(Date.now());
    setRemainingSeconds(120 * 60);
    setIsRunning(true);
    addToast('Platform ticket timer restarted for 120 minutes!', 'info');
  };

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const progressPercent = Math.max(0, (remainingSeconds / (120 * 60)) * 100);

  const getStatusColor = () => {
    if (remainingSeconds > 45 * 60) return 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';
    if (remainingSeconds > 15 * 60) return 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/40 bg-rose-500/10 animate-pulse';
  };

  const handleSharePassenger = () => {
    const text = `🚂 I have entered ${stationGuides[station].name} to receive you!
My location: Platform No. ${platformNumber}.
My ₹10 Platform Ticket valid for next ${minutes} mins.
Gate Entry: ${stationGuides[station].gates[0].side}.
See you at the coach!`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Ticket className="w-4 h-4 text-cyan-400" />
            Rule 138 Indian Railways Act Compliant
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
            Platform Ticket 2-Hour Timer & Gate Guide
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            ₹10 IRCTC platform tickets expire in exactly 2 hours (120 minutes). Track live countdown, avoid ₹250+ TTE penalties, and locate the right station entry gate for arriving trains.
          </p>
        </div>

        {/* 2-Column: Live Countdown Clock & Station Selector */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left: 120-Min Circular Timer Card */}
          <div className="md:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-center shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Validity Clock</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor()}`}>
                {remainingSeconds > 15 * 60 ? 'Active' : remainingSeconds > 0 ? 'Expiring Soon' : 'EXPIRED'}
              </span>
            </div>

            {/* Huge Digital Timer */}
            <div className="py-4 space-y-2">
              <div className="text-5xl sm:text-6xl font-mono font-extrabold tracking-tight text-white">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
              <p className="text-xs text-slate-400">
                {remainingSeconds > 0 ? 'Remaining out of 120 minutes validity' : 'Validity expired! Please renew or exit station.'}
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800 overflow-hidden mt-4">
                <div
                  className={`h-full transition-all duration-1000 ${
                    remainingSeconds > 45 * 60
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                      : remainingSeconds > 15 * 60
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                      : 'bg-gradient-to-r from-rose-500 to-red-600'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Ticket Snapshot */}
            <div className="bg-slate-950/80 rounded-2xl p-4 text-xs space-y-2 border border-slate-800/80 text-left">
              <div className="flex justify-between text-slate-400">
                <span>Standard Fare:</span>
                <span className="font-bold text-white">₹{ticketPrice}.00</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Waiting Platform:</span>
                <span className="font-bold text-cyan-400">Platform {platformNumber}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Station:</span>
                <span className="font-bold text-white">{station}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleSharePassenger}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/40 transition-all"
              >
                <Share2 className="w-4 h-4" /> Share Live Location to Arriving Train
              </button>
              <button
                onClick={handleResetTimer}
                className="w-full bg-slate-800/80 hover:bg-slate-800 text-slate-300 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset New Ticket (120 Mins)
              </button>
            </div>
          </div>

          {/* Right: Station Entry Gates & Platform Navigation Guide */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Station Selector Bar */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="w-full sm:w-2/3">
                  <label className="text-xs text-slate-400 block mb-1">Select Major Railway Station</label>
                  <select
                    value={station}
                    onChange={(e) => setStation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-semibold focus:outline-none focus:border-cyan-500"
                  >
                    <option value="NDLS">New Delhi (NDLS) - 16 Platforms</option>
                    <option value="CSMT">Mumbai CSMT - 18 Platforms</option>
                    <option value="HWH">Kolkata Howrah (HWH) - 23 Platforms</option>
                    <option value="SBC">Bengaluru Majestic (SBC) - 10 Platforms</option>
                    <option value="PUNE">Pune Junction (PUNE) - 6 Platforms</option>
                  </select>
                </div>

                <div className="w-full sm:w-1/3">
                  <label className="text-xs text-slate-400 block mb-1">Arrival Platform</label>
                  <input
                    type="number"
                    min="1"
                    max={stationGuides[station].totalPlatforms}
                    value={platformNumber}
                    onChange={(e) => setPlatformNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-semibold focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Gate Directory Cards */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Navigation className="w-4 h-4 text-cyan-400" />
                Station Entry Gates & Parking Sides ({stationGuides[station].name})
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stationGuides[station].gates.map((g, idx) => (
                  <div key={idx} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">{g.side}</span>
                    <p className="text-xs font-semibold text-white">Serves: {g.pfCovered}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{g.features}</p>
                  </div>
                ))}
              </div>

              {/* Escalator & Accessibility Note */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">FOB & Ramps: </strong>
                  {stationGuides[station].escalatorFob}
                </div>
              </div>
            </div>

            {/* Indian Railways Rule 138 Warning */}
            <div className="bg-amber-950/30 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-200">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">Section 138 Railway Act Fine Notice: </strong>
                Remaining on railway platforms without a valid journey ticket or after 2-hour platform ticket expiry incurs a mandatory penalty of <strong>₹250 plus the lowest single fare</strong>. Always keep your digital timer running!
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
