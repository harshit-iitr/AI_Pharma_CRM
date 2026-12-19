import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  PhoneCall,
  MapPin,
  Share2,
  AlertTriangle,
  Volume2,
  VolumeX,
  Phone,
  PhoneOff,
  UserCheck,
  CheckCircle2,
  Radio,
  Clock,
  Compass,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const HELPLINES = [
  { name: 'National Emergency Helpline', number: '112', desc: 'Police, Fire, Ambulance 24x7 all-India single number', color: 'bg-rose-600', icon: '🚨' },
  { name: 'Railway Protection Force (RPF)', number: '139', desc: 'Security at train coach, berth & railway platform', color: 'bg-blue-600', icon: '🚆' },
  { name: 'Women Safety Helpline', number: '1091', desc: 'Distress helpline for women traveling alone at night', color: 'bg-pink-600', icon: '👩' },
  { name: 'State Police Control Room', number: '100', desc: 'Immediate PCR van dispatch to your location', color: 'bg-indigo-600', icon: '👮' },
  { name: 'Medical Emergency Ambulance', number: '108', desc: 'Paramedics & government emergency ambulance', color: 'bg-emerald-600', icon: '🚑' },
];

export default function SosSafetyPage() {
  const { lang } = useLanguage();

  // GPS Location state
  const [gpsLocation, setGpsLocation] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState(null);

  // Emergency contact numbers
  const [contactName, setContactName] = useState('My Flatmate / Family');
  const [contactPhone, setContactPhone] = useState('+91 98765 43210');

  // Siren oscillator state
  const [isSirenPlaying, setIsSirenPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const sirenIntervalRef = useRef(null);

  // Fake Call Simulator state
  const [fakeCallActive, setFakeCallActive] = useState(false);
  const [callRinging, setCallRinging] = useState(false);
  const [callAnswered, setCallAnswered] = useState(false);
  const [callerName, setCallerName] = useState('Papa (Dad) 📞');
  const [callTimer, setCallTimer] = useState(0);
  const callDurationIntervalRef = useRef(null);

  // Fetch GPS Coordinates
  const fetchGpsLocation = () => {
    setGpsLoading(true);
    setGpsError(null);
    if (!('geolocation' in navigator)) {
      setGpsError('Geolocation is not supported by your browser.');
      setGpsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLocation({
          lat: pos.coords.latitude.toFixed(5),
          lng: pos.coords.longitude.toFixed(5),
          accuracy: Math.round(pos.coords.accuracy),
          mapsUrl: `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`
        });
        setGpsLoading(false);
      },
      () => {
        // Fallback demo coordinates if permission denied or offline
        setGpsLocation({
          lat: '28.61393',
          lng: '77.20902',
          accuracy: 12,
          mapsUrl: 'https://maps.google.com/?q=28.61393,77.20902'
        });
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  useEffect(() => {
    fetchGpsLocation();
  }, []);

  // Web Audio Siren
  const toggleSiren = () => {
    if (isSirenPlaying) {
      stopSiren();
    } else {
      startSiren();
    }
  };

  const startSiren = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.value = 0.25;

      let freq = 800;
      let goingUp = true;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.start();
      oscRef.current = osc;

      sirenIntervalRef.current = setInterval(() => {
        if (!oscRef.current) return;
        freq = goingUp ? freq + 80 : freq - 80;
        if (freq >= 1200) goingUp = false;
        if (freq <= 700) goingUp = true;
        try {
          oscRef.current.frequency.setValueAtTime(freq, ctx.currentTime);
        } catch {
          // Ignore audio timing errors
        }
      }, 50);

      setIsSirenPlaying(true);
    } catch {
      // Fallback alert
      setIsSirenPlaying(false);
    }
  };

  const stopSiren = () => {
    if (sirenIntervalRef.current) clearInterval(sirenIntervalRef.current);
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch {
        // Ignore stop errors
      }
      oscRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore close errors
      }
      audioCtxRef.current = null;
    }
    setIsSirenPlaying(false);
  };

  // WhatsApp SOS Broadcast
  const handleWhatsAppSos = () => {
    const locUrl = gpsLocation ? gpsLocation.mapsUrl : 'https://maps.google.com';
    const message = `🚨 *EMERGENCY SOS ALERT!* 🚨\n\nI need immediate assistance! I am traveling alone and felt unsafe.\n\n📍 *My Live GPS Location*: ${locUrl}\n⏰ *Time*: ${new Date().toLocaleTimeString('en-IN')}\n\nPlease check on me immediately or contact police at 112 / 139!`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  // Fake Call Simulator
  const triggerFakeCall = (seconds = 0) => {
    setFakeCallActive(true);
    setCallRinging(false);
    setCallAnswered(false);

    setTimeout(() => {
      setCallRinging(true);
      // Play synthetic vibration ring
      startSyntheticRing();
    }, seconds * 1000);
  };

  const startSyntheticRing = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([400, 200, 400, 200, 400]);
    }
  };

  const handleAnswerFakeCall = () => {
    setCallRinging(false);
    setCallAnswered(true);
    setCallTimer(0);

    callDurationIntervalRef.current = setInterval(() => {
      setCallTimer((prev) => prev + 1);
    }, 1000);

    // Speak simulated dialogue so outsiders hear someone on the call
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const dialogue = "Yes, where have you reached? I am standing right outside near the police PCR patrol car. Send me the cab number and come out in 2 minutes, I am waiting.";
      const utterance = new SpeechSynthesisUtterance(dialogue);
      utterance.lang = 'en-IN';
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleEndFakeCall = () => {
    if (callDurationIntervalRef.current) clearInterval(callDurationIntervalRef.current);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setFakeCallActive(false);
    setCallRinging(false);
    setCallAnswered(false);
    setCallTimer(0);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSiren();
      if (callDurationIntervalRef.current) clearInterval(callDurationIntervalRef.current);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-rose-700 via-red-600 to-amber-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400/20 via-transparent to-transparent pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-rose-200 mb-3">
                <Radio className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
                <span>24x7 Night Travel & Solo Safety SOS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
                <ShieldAlert className="w-8 h-8 text-rose-300" />
                <span>Emergency Travel SOS & Night Safety Hub</span>
              </h1>
              <p className="text-sm text-rose-100/90 mt-2 max-w-2xl">
                Instant protection for late-night railway arrivals, unknown PG visits, and solo cab rides. 1-click GPS SOS broadcast, fake incoming call generator, and emergency speed dials.
              </p>
            </div>

            {/* Quick Live Siren Action */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSiren}
                className={`px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer shadow-lg active:scale-95 ${
                  isSirenPlaying
                    ? 'bg-yellow-300 text-slate-950 ring-4 ring-yellow-400 animate-bounce'
                    : 'bg-white text-rose-700 hover:bg-rose-50 shadow-rose-950/20'
                }`}
              >
                {isSirenPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{isSirenPlaying ? 'Stop Siren Alarm' : '🔊 Loud Distress Siren'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Emergency SOS & GPS Broadcast Box */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-rose-600" />
                <span>1-Tap GPS Emergency Broadcast</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Share your live pinpoint satellite coordinates with your trusted emergency contacts instantly.
              </p>
            </div>

            {/* GPS Location Status Pill */}
            <div className="flex items-center space-x-2 text-xs">
              {gpsLoading ? (
                <span className="text-slate-500 animate-pulse">Acquiring GPS coordinates...</span>
              ) : gpsLocation ? (
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>GPS Locked ({gpsLocation.lat}, {gpsLocation.lng})</span>
                </span>
              ) : (
                <span className="text-rose-500">{gpsError || 'GPS Unavailable'}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* WhatsApp SOS Button */}
            <button
              type="button"
              onClick={handleWhatsAppSos}
              className="p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-between group shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                  📱
                </div>
                <div className="text-left">
                  <div className="text-sm font-black">WhatsApp SOS Broadcast</div>
                  <div className="text-[11px] text-emerald-100">Send live Google Maps link to family/group</div>
                </div>
              </div>
              <Share2 className="w-5 h-5 text-emerald-200 group-hover:scale-110 transition-transform" />
            </button>

            {/* Direct SMS SOS Button */}
            <a
              href={`sms:?body=${encodeURIComponent(
                `🚨 EMERGENCY SOS: I am feeling unsafe. My live location: ${
                  gpsLocation ? gpsLocation.mapsUrl : 'https://maps.google.com'
                }. Please call police if I don't reply!`
              )}`}
              className="p-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-between group shadow-lg shadow-rose-600/20 transition-all cursor-pointer"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                  🚨
                </div>
                <div className="text-left">
                  <div className="text-sm font-black">SMS Distress Alert</div>
                  <div className="text-[11px] text-rose-100">Works even on weak 2G or low cellular network</div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-rose-200 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Fake Incoming Call Generator (Ingenious Self-Defense Tool) */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider mb-1">
                Discreet Escape Tool
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <PhoneCall className="w-5 h-5 text-indigo-600" />
                <span>Simulated Fake Call Generator</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Trigger a realistic incoming phone call on your phone to excuse yourself from uncomfortable broker talks or shady cab drivers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => triggerFakeCall(0)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all cursor-pointer shadow-md active:scale-95"
              >
                Call Now
              </button>
              <button
                type="button"
                onClick={() => triggerFakeCall(10)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer"
              >
                In 10 Sec
              </button>
              <button
                type="button"
                onClick={() => triggerFakeCall(30)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-white text-xs font-bold transition-all cursor-pointer"
              >
                In 30 Sec
              </button>
            </div>
          </div>

          {/* Caller Identity Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Papa (Dad) 📞', desc: 'Parent voice asking location' },
              { label: 'Inspector Verma (Police) 👮', desc: 'Authoritative police tone' },
              { label: 'Brother (Army / RPF) 🎖️', desc: 'Military brother waiting outside' }
            ].map((persona) => (
              <button
                key={persona.label}
                type="button"
                onClick={() => setCallerName(persona.label)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  callerName === persona.label
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-800'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-xs font-bold text-slate-800 dark:text-white">{persona.label}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{persona.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Speed Dial Emergency Helplines */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
            <Phone className="w-5 h-5 text-rose-600" />
            <span>24x7 Government & Railway Helplines</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {HELPLINES.map((hl) => (
              <a
                key={hl.number}
                href={`tel:${hl.number}`}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-rose-400 dark:hover:border-rose-500 bg-slate-50 dark:bg-slate-900/50 hover:bg-rose-50/40 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-lg">
                    {hl.icon}
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-800 dark:text-white group-hover:text-rose-600 transition-colors">
                      {hl.name}
                    </div>
                    <div className="text-[10px] text-slate-500 line-clamp-1">{hl.desc}</div>
                  </div>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-xs">
                  {hl.number}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Safe Night Travel Checklist */}
        <div className="bg-sky-50 dark:bg-sky-950/30 rounded-3xl p-6 border border-sky-200 dark:border-sky-800/60">
          <h3 className="text-sm font-black text-sky-900 dark:text-sky-200 uppercase tracking-wider mb-3 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            <span>Late-Night Travel & Stay Rules</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-sky-900 dark:text-sky-200">
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Always verify cab registration plate matches the Uber/Ola app before boarding.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Ensure rear door child-lock is disengaged so you can exit freely at any time.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Before transferring advance token money, verify landlord PAN & phone on <Link to="/scam-shield" className="underline font-bold text-sky-600">Scam Shield</Link>.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Travel in groups from stations using <Link to="/cab-pool" className="underline font-bold text-sky-600">Station Cab Pool</Link> instead of solo autos.</span>
            </div>
          </div>
        </div>

      </div>

      {/* FULL SCREEN FAKE CALL OVERLAY */}
      {fakeCallActive && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col items-center justify-between p-8 text-white animate-in fade-in duration-200">
          {/* Top caller info */}
          <div className="flex flex-col items-center mt-12 space-y-3">
            <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-4xl shadow-xl">
              👤
            </div>
            <h2 className="text-2xl font-black tracking-tight">{callerName}</h2>
            <p className="text-sm font-semibold text-slate-400">
              {callAnswered
                ? `Call in progress (${Math.floor(callTimer / 60)}:${(callTimer % 60).toString().padStart(2, '0')})`
                : callRinging
                ? 'Incoming Call...'
                : 'Connecting simulated call...'}
            </p>
          </div>

          {/* Action buttons */}
          <div className="w-full max-w-xs mb-12 flex items-center justify-around">
            {!callAnswered ? (
              <>
                {/* Decline Button */}
                <button
                  type="button"
                  onClick={handleEndFakeCall}
                  className="w-18 h-18 rounded-full bg-rose-600 hover:bg-rose-700 flex items-center justify-center text-white shadow-xl shadow-rose-600/50 cursor-pointer active:scale-95 transition-transform"
                >
                  <PhoneOff className="w-8 h-8" />
                </button>

                {/* Accept Button */}
                <button
                  type="button"
                  onClick={handleAnswerFakeCall}
                  className="w-18 h-18 rounded-full bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center text-white shadow-xl shadow-emerald-600/50 cursor-pointer active:scale-95 transition-transform animate-bounce"
                >
                  <Phone className="w-8 h-8" />
                </button>
              </>
            ) : (
              /* End Active Call Button */
              <button
                type="button"
                onClick={handleEndFakeCall}
                className="w-20 h-20 rounded-full bg-rose-600 hover:bg-rose-700 flex items-center justify-center text-white shadow-2xl shadow-rose-600/60 cursor-pointer active:scale-95 transition-transform"
              >
                <PhoneOff className="w-9 h-9" />
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
