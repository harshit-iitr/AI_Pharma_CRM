import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff, X, Sparkles, ArrowRight, Volume2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function VoiceSearchModal({ isOpen, onClose }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [speechLanguage, setSpeechLanguage] = useState('en-IN'); // 'en-IN'
  const [errorMsg, setErrorMsg] = useState('');
  const [detectedIntent, setDetectedIntent] = useState(null);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  // Preset quick voice commands for instant testing
  const sampleVoiceQueries = [
    { text: 'Need Delhi to Mumbai Lower Berth swap', lang: 'en-IN', intent: 'Train Exchange (Lower Berth)', path: '/trains?q=Mumbai' },
    { text: 'Roommate in Whitefield Bengaluru under 15000', lang: 'en-IN', intent: 'Flatmates / Rooms', path: '/flatmates?q=Whitefield' },
    { text: 'Check PNR Status for Rajdhani Express', lang: 'en-IN', intent: 'PNR Status Tool', path: '/pnr-status' },
    { text: 'Send urgent parcel luggage space to Pune', lang: 'en-IN', intent: 'Parcel Sharing', path: '/parcel-sharing' },
    { text: 'Download Roommate Legal Agreement Deed', lang: 'en-IN', intent: 'Rental Agreement', path: '/agreement' },
  ];

  const analyzeIntent = useCallback((text) => {
    const lower = text.toLowerCase();
    if (lower.includes('pnr') || lower.includes('status') || lower.includes('chart')) {
      setDetectedIntent({
        title: 'Check Indian Railways PNR Status',
        path: '/pnr-status',
        category: 'PNR Tracker',
      });
    } else if (lower.includes('parcel') || lower.includes('luggage') || lower.includes('courier') || lower.includes('saman')) {
      setDetectedIntent({
        title: 'Luggage & Parcel Sharing',
        path: '/parcel-sharing',
        category: 'Crowd-Shipping',
      });
    } else if (lower.includes('agreement') || lower.includes('deed') || lower.includes('kanoon') || lower.includes('contract')) {
      setDetectedIntent({
        title: 'Roommate Legal Rental Deed Generator',
        path: '/agreement',
        category: 'Legal Deed',
      });
    } else if (lower.includes('train') || lower.includes('berth') || lower.includes('seat') || lower.includes('rail') || lower.includes('rajdhani') || lower.includes('lower') || lower.includes('upper')) {
      setDetectedIntent({
        title: `Search Train Berth Swaps for "${text}"`,
        path: `/trains?q=${encodeURIComponent(text)}`,
        category: 'Train Seat Exchange',
      });
    } else if (lower.includes('roommate') || lower.includes('flat') || lower.includes('room') || lower.includes('pg') || lower.includes('rent')) {
      setDetectedIntent({
        title: `Search Accommodation for "${text}"`,
        path: `/explore?q=${encodeURIComponent(text)}`,
        category: 'Co-living & Housing',
      });
    } else {
      setDetectedIntent({
        title: `Explore Marketplace for "${text}"`,
        path: `/explore?q=${encodeURIComponent(text)}`,
        category: 'Smart Search',
      });
    }
  }, []);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    if (!isOpen) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      setTranscript('');
      setDetectedIntent(null);
      setErrorMsg('');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = speechLanguage;

      recognition.onstart = () => {
        setIsListening(true);
        setErrorMsg('');
      };

      recognition.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
        analyzeIntent(currentTranscript);
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setErrorMsg('Microphone access was denied. Please allow microphone permissions or tap a sample query below.');
        } else if (event.error !== 'no-speech') {
          setErrorMsg(`Voice recognition: ${event.error}. You can also pick a sample query below.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setErrorMsg('Web Speech API is not natively supported in this browser. You can click any sample voice query below to test!');
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [isOpen, speechLanguage, analyzeIntent]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setErrorMsg('Microphone API not available in this browser. Please use quick sample queries below.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setErrorMsg('');
      setTranscript('');
      setDetectedIntent(null);
      try {
        recognitionRef.current.lang = speechLanguage;
        recognitionRef.current.start();
      } catch {
        // Recognition might already be running
      }
    }
  };

  const handleSelectSample = (sample) => {
    setTranscript(sample.text);
    analyzeIntent(sample.text);
  };

  const handleProceed = () => {
    if (detectedIntent) {
      onClose();
      navigate(detectedIntent.path);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Voice-Activated Smart Search
              </h3>
              <p className="text-xs text-slate-400">
                Speak in Hindi or English to find trains, rooms or parcels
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

        {/* Language selector toggle */}
        <div className="flex items-center justify-center space-x-2">
          <div className="px-3.5 py-1 rounded-full text-xs font-bold bg-sky-500 text-white shadow-xs">
            🌐 English (Indian)
          </div>
        </div>

        {/* Big Mic Button & Audio Pulse */}
        <div className="flex flex-col items-center justify-center py-4 space-y-4">
          <div className="relative">
            {isListening && (
              <span className="absolute -inset-4 rounded-full bg-sky-400/30 animate-ping" />
            )}
            <button
              onClick={toggleListening}
              className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-transform active:scale-95 cursor-pointer ${
                isListening
                  ? 'bg-gradient-to-tr from-rose-500 to-red-600 text-white ring-4 ring-rose-200 dark:ring-rose-900'
                  : 'bg-gradient-to-tr from-sky-500 to-blue-600 text-white hover:scale-105 shadow-sky-500/30'
              }`}
            >
              {isListening ? (
                <MicOff className="w-9 h-9 animate-pulse" />
              ) : (
                <Mic className="w-9 h-9" />
              )}
            </button>
          </div>

          <div className="text-center">
            <span className="text-xs font-extrabold tracking-wide uppercase text-slate-500 block">
              {isListening ? 'Listening... Speak now' : 'Tap Microphone to Speak'}
            </span>
            <span className="text-[11px] text-slate-400">
              {isListening ? 'Example: "Delhi to Patna Lower Berth"' : 'Powered by Browser Speech Recognition'}
            </span>
          </div>
        </div>

        {/* Live Transcript Display */}
        {transcript && (
          <div className="p-4 rounded-2xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-100 dark:border-slate-700 space-y-2">
            <div className="flex items-center space-x-1.5 text-sky-700 dark:text-sky-300 text-xs font-bold">
              <Volume2 className="w-4 h-4" />
              <span>You Said:</span>
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 italic">
              "{transcript}"
            </p>
          </div>
        )}

        {/* Detected Intent Banner */}
        {detectedIntent && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3 animate-in fade-in">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 block tracking-wider">
                Recognized Intent: {detectedIntent.category}
              </span>
              <p className="text-xs font-bold text-emerald-950 dark:text-emerald-100">
                {detectedIntent.title}
              </p>
            </div>
            <button
              onClick={handleProceed}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md flex items-center space-x-1 shrink-0 transition cursor-pointer"
            >
              <span>Go</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Error / Fallback info */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs">
            {errorMsg}
          </div>
        )}

        {/* Quick Sample Queries */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block flex items-center space-x-1">
            <Sparkles className="w-3 h-3 text-sky-500" />
            <span>Or Tap a Sample Voice Command:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {sampleVoiceQueries.map((sample, i) => (
              <button
                key={i}
                onClick={() => handleSelectSample(sample)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700/60 border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-300 transition text-left cursor-pointer"
              >
                🎙️ "{sample.text}"
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
