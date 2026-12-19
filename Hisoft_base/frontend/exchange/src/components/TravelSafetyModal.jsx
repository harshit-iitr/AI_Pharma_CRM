import React, { useState } from 'react';
import { 
  ShieldAlert, 
  PhoneCall, 
  Share2, 
  X, 
  Users, 
  Smartphone,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function TravelSafetyModal({ 
  isOpen, 
  onClose, 
  trainNumber = '12951', 
  trainName = 'Mumbai Tejas Rajdhani', 
  coach = 'B4', 
  currentStation = 'Arriving New Delhi (NDLS)',
  isWomenOnlyFilter = false,
  onToggleWomenOnly = () => {}
}) {
  const [sosSent, setSosSent] = useState(false);
  const [emergencyPhone, setEmergencyPhone] = useState('');

  if (!isOpen) return null;

  const handleSendSosWhatsApp = () => {
    setSosSent(true);
    const msg = `🚨 *EMERGENCY TRAVEL SAFETY BEACON* 🚨
I am on Train *${trainNumber} - ${trainName}*, Coach *${coach}*.
Current Position / Station: *${currentStation}*.
Timestamp: ${new Date().toLocaleTimeString()}
If I do not respond in 15 minutes, please alert Railway Police RPF helpline (Dial 139).`;
    
    const url = emergencyPhone.trim() 
      ? `https://api.whatsapp.com/send?phone=${emergencyPhone.replace(/\D/g, '')}&text=${encodeURIComponent(msg)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-rose-100 dark:border-rose-950/60 overflow-hidden space-y-5 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-red-600 text-white flex items-center justify-center shadow-md shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 block">
                Traveler Protection & SOS Beacon
              </span>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Safety Center & Emergency Hub
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                24x7 Security protocols for Train {trainNumber} ({trainName})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Women-Only Verified Swapper Mode */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 border border-pink-200 dark:border-pink-900/60 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-pink-600" />
              <strong className="text-xs font-black text-pink-900 dark:text-pink-200">
                Verified Women-Only Cabin Match
              </strong>
            </div>
            <p className="text-[11px] text-pink-700 dark:text-pink-300">
              Only exchange seat swap requests with government ID verified female co-passengers.
            </p>
          </div>
          <button
            onClick={onToggleWomenOnly}
            className={`px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer shrink-0 ${
              isWomenOnlyFilter
                ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30'
                : 'bg-white dark:bg-slate-800 text-pink-600 border border-pink-300 dark:border-pink-800'
            }`}
          >
            {isWomenOnlyFilter ? '✓ Active' : 'Enable'}
          </button>
        </div>

        {/* 1-Click Helplines */}
        <div className="space-y-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
            Official Indian Railways Security Helplines
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:139"
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-red-400 flex items-center justify-between group transition cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center font-black">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs font-black text-slate-900 dark:text-white block group-hover:text-red-600">
                    RPF Security: 139
                  </strong>
                  <span className="text-[10px] text-slate-500">24x7 Rail Madad Emergency</span>
                </div>
              </div>
              <span className="text-[10px] font-black text-red-600 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-full">
                DIAL
              </span>
            </a>

            <a
              href="tel:112"
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-sky-400 flex items-center justify-between group transition cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center font-black">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs font-black text-slate-900 dark:text-white block group-hover:text-sky-600">
                    National SOS: 112
                  </strong>
                  <span className="text-[10px] text-slate-500">All-India Police & Medical</span>
                </div>
              </div>
              <span className="text-[10px] font-black text-sky-600 bg-sky-50 dark:bg-sky-950/40 px-2 py-0.5 rounded-full">
                DIAL
              </span>
            </a>
          </div>
        </div>

        {/* Live SOS WhatsApp Beacon */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center space-x-2">
            <Share2 className="w-4 h-4 text-emerald-600" />
            <strong className="text-xs font-black text-slate-800 dark:text-slate-100">
              1-Click WhatsApp Live Emergency Beacon
            </strong>
          </div>
          <p className="text-[11px] text-slate-500">
            Share an encrypted location & journey status alert to your family or emergency contacts instantly.
          </p>
          <div className="flex gap-2">
            <input
              type="tel"
              value={emergencyPhone}
              onChange={(e) => setEmergencyPhone(e.target.value)}
              placeholder="Family Phone (e.g. 9811002233) or leave blank"
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
            />
            <button
              onClick={handleSendSosWhatsApp}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-sm flex items-center space-x-1 transition cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{sosSent ? 'Beacon Sent!' : 'Send Beacon'}</span>
            </button>
          </div>
        </div>

        {/* Safe Station Zones Guide */}
        <div className="space-y-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
            Recommended Safe Meeting Zones
          </span>
          <div className="p-3.5 rounded-2xl bg-sky-50/50 dark:bg-slate-800/40 border border-sky-100 dark:border-slate-700 text-xs space-y-2">
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span className="text-slate-700 dark:text-slate-300">
                <strong>Pre-Departure Meetups:</strong> Coordinate seat swaps inside official IRCTC Executive Lounges or in front of the Station Master enquiry desk on Platform 1.
              </span>
            </div>
            <div className="flex items-start space-x-2">
              <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-slate-700 dark:text-slate-300">
                <strong>Night Swaps:</strong> Never swap berths between 10:00 PM and 06:00 AM without informing the on-duty Coach TTE or Train Conductor.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
