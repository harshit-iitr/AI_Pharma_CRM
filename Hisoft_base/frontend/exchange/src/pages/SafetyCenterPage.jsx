import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  UserCheck, 
  CheckCircle2, 
  PhoneCall, 
  AlertTriangle, 
  Share2, 
  Radio, 
  HeartHandshake, 
  FileCheck2,
  MapPin,
  Clock
} from 'lucide-react';
import RailwayDisclaimer from '../components/RailwayDisclaimer';

export default function SafetyCenterPage() {
  const [sosSent, setSosSent] = useState(false);
  const [emergencyDetails, setEmergencyDetails] = useState({
    location: 'Current Live GPS / Train / Rental Location',
    travelerName: 'Self',
    notes: 'Visiting rental flat / Traveling on Indian Railways'
  });

  const handleSendSosWhatsApp = () => {
    setSosSent(true);
    const text = `🚨 *EMERGENCY SOS ALERT - UNIFIED SHARING* 🚨
----------------------------------------
*From:* ${emergencyDetails.travelerName}
*Current Status:* ${emergencyDetails.notes}
*Time:* ${new Date().toLocaleTimeString('en-IN')} (${new Date().toLocaleDateString('en-IN')})

⚠️ *ACTION REQUIRED:*
If I do not respond or call back within 15 minutes, please alert:
• National Emergency: Dial 112
• Railway Police (RPF): Dial 139
• Women Helpline: Dial 1090

*Automated Safety Beacon via Unified Sharing Trust Center.*`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    setTimeout(() => setSosSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 text-xs font-bold">
            <Radio className="w-4 h-4 text-rose-600 animate-pulse" />
            <span>24x7 Verified Passenger &amp; Tenant Protection</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Safety, Trust &amp; Emergency SOS Center
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Your safety and privacy are fundamental. Access 1-click national emergency helplines, live traveler SOS beacon, and verified identity protections.
          </p>
        </div>

        {/* 1-Click Emergency Helplines Hub (Interactive SOS Grid) */}
        <div className="bg-gradient-to-br from-rose-900 via-red-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-rose-800/60 pb-5">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-wider mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>Immediate Assistance Matrix</span>
                </div>
                <h2 className="text-2xl font-black tracking-tight text-white">
                  Government &amp; Railway Emergency Hotlines
                </h2>
                <p className="text-xs text-rose-200 mt-1">
                  Toll-free 24x7 helplines accessible from any mobile or landline across India.
                </p>
              </div>

              {/* 1-Click WhatsApp Live SOS Broadcast */}
              <button
                type="button"
                onClick={handleSendSosWhatsApp}
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-lg shadow-emerald-500/30 transition shrink-0 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{sosSent ? 'SOS Dispatched!' : 'Send WhatsApp SOS Beacon'}</span>
              </button>
            </div>

            {/* Helpline Dialers Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <a
                href="tel:112"
                className="group p-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-300 uppercase tracking-wider">All-India Police / Disaster</span>
                  <PhoneCall className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-3xl font-black text-white">Dial 112</div>
                  <div className="text-[11px] text-rose-200 mt-1">National Emergency Response</div>
                </div>
              </a>

              <a
                href="tel:139"
                className="group p-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Indian Railways</span>
                  <PhoneCall className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-3xl font-black text-white">Dial 139</div>
                  <div className="text-[11px] text-amber-200 mt-1">RPF Security &amp; Medical in Train</div>
                </div>
              </a>

              <a
                href="tel:1090"
                className="group p-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">Women Safety 24x7</span>
                  <PhoneCall className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-3xl font-black text-white">Dial 1090 / 181</div>
                  <div className="text-[11px] text-pink-200 mt-1">Women in Distress Helpline</div>
                </div>
              </a>

              <a
                href="tel:108"
                className="group p-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-300 uppercase tracking-wider">Ambulance &amp; Trauma</span>
                  <PhoneCall className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-3xl font-black text-white">Dial 108</div>
                  <div className="text-[11px] text-sky-200 mt-1">Emergency Medical Ambulance</div>
                </div>
              </a>

            </div>

          </div>
        </div>

        {/* Safety Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-sky-100 dark:border-slate-800 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-800 dark:text-white text-base">ID Verified Members</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Users can verify their identity using government identification badges. Look for the green verified badge next to owner and passenger profiles.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-sky-100 dark:border-slate-800 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <EyeOff className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-800 dark:text-white text-base">Privacy by Design</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Sensitive gender identities, personal contact numbers, and train PNR numbers are never publicly broadcasted without voluntary consent.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-sky-100 dark:border-slate-800 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-800 dark:text-white text-base">End-to-End Chat</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Coordinate securely without sharing phone numbers early. Only users involved in mutual enquiries or accepted swap offers have access to chat.
            </p>
          </div>

        </div>

        {/* Railway Advisory */}
        <div>
          <RailwayDisclaimer compact={false} />
        </div>

        {/* Safe Sharing Best Practices */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-sky-100 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            Safe Sharing Best Practices for Accommodation Seekers
          </h2>

          <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-800 dark:text-white">Always inspect the property in person: </span>
                Schedule a visit through the platform to meet the owner, view room conditions, and confirm amenities before finalizing arrangements.
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-800 dark:text-white">Never wire money beforehand: </span>
                Do not make unverified advance security deposit transfers to personal accounts without a formal rental agreement and physical verification.
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-800 dark:text-white">Report suspicious behavior: </span>
                If you encounter inappropriate behavior, harassment, or misleading information, report the listing or conversation immediately. Our moderation team reviews reports promptly.
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
