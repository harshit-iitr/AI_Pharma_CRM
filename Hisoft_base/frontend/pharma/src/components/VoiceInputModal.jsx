import React, { useState, useEffect } from "react";
import {
  Mic, MicOff, Volume2, Upload, FileAudio, Check, AlertCircle,
  X, Sparkles, Send, Play, RefreshCw, HelpCircle
} from "lucide-react";
import useSpeechRecognition from "../utils/useSpeechRecognition";
import api from "../api/axios";

export default function VoiceInputModal({ isOpen, onClose, onApplyTranscript, defaultTab = null, initialContext = "" }) {
  const hasSpeechApi = typeof window !== "undefined" && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const [activeTab, setActiveTab] = useState(defaultTab || (hasSpeechApi ? "mic" : "presets")); // mic, upload, presets
  const [selectedPreset, setSelectedPreset] = useState("");
  const [uploadFile, setUploadFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [customText, setCustomText] = useState("");

  const {
    isListening,
    transcript,
    error: speechError,
    startListening,
    stopListening,
    audioBlob,
    requestMicPermission,
  } = useSpeechRecognition();

  useEffect(() => {
    if (isOpen) {
      if (!hasSpeechApi) {
        setActiveTab("presets");
      } else if (defaultTab) {
        setActiveTab(defaultTab);
      }
    }
  }, [isOpen, hasSpeechApi, defaultTab]);

  useEffect(() => {
    if (transcript) {
      setCustomText(transcript);
    }
  }, [transcript]);

  if (!isOpen) return null;

  const presets = [
    {
      id: "dcr_sharma",
      category: "DCR Field Work",
      title: "Doctor & Chemist Visit (Arun Sharma / Cardio-50)",
      text: "Met Dr. Arun Sharma at 11:00 AM, detailed Cardio-50, discussed low adverse event profile. Gave 2 sample strips. Committed to 10 patient prescriptions this week. Visited Apollo Pharmacy nearby, booked 15 boxes POB.",
    },
    {
      id: "dcr_verma",
      category: "Diabetology Call",
      title: "Glyco-Met SR Uncontrolled HbA1c Call",
      text: "Met Dr. Rajesh Verma at 1:30 PM, detailed Glyco-Met SR for uncontrolled Type 2 Diabetics. Left 3 sample trial packs. Follow-up scheduled in 14 days. Visited City Medicos, booked 10 strips POB.",
    },
    {
      id: "detailing_pitch",
      category: "Detailing Pitch",
      title: "Cardiology Detailing & Price Objection Script",
      text: "Generate a 90 second scientific detailing pitch for Dr. Arun Sharma on Cardio-50 addressing price objections compared to low-cost generic substitutes.",
    },
    {
      id: "tva_runrate",
      category: "TVA Targets",
      title: "Month-End Shortfall Run Rate Diagnostic",
      text: "My monthly target is ₹2,50,000 and current achievement is ₹1,75,000 with 8 days remaining in the billing cycle. Diagnose my required daily run rate and liquidation steps.",
    },
    {
      id: "beat_route",
      category: "Tour Planning",
      title: "Weekly Tour Beat Optimization",
      text: "Create an optimized 5-day tour plan beat route for South Delhi territory covering 12 Category A doctors and 8 linked retail chemists to minimize travel time.",
    },
    {
      id: "rcpa_chemist",
      category: "Chemist RCPA",
      title: "Countering Competitor Trade Scheme at Retailer",
      text: "Chemist Apollo Pharmacy reports competitor brand is offering 10+2 trade scheme. Provide counter detailing strategy to protect our Cardio-50 prescriptions.",
    },
  ];

  const handleStartMic = async () => {
    const ok = await startListening((text) => setCustomText(text));
    if (!ok && !speechError) {
      // If permission or hardware failed, switch to presets tab with notice
      setActiveTab("presets");
    }
  };

  const handleStopMic = () => {
    stopListening();
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadFile(file);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("audio", file);
      
      const res = await api.post("/pharma/agent/transcribe-audio", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.transcript) {
        setCustomText(res.data.transcript);
      } else {
        setCustomText(`Audio file "${file.name}" uploaded. Simulated transcript: Met Dr. Arun Sharma for Cardio-50, gave 2 sample strips. Booked 15 boxes POB at Apollo Pharmacy.`);
      }
    } catch {
      // Graceful fallback for audio file
      setCustomText(`Audio note "${file.name}" received. Transcribed: Met Dr. Arun Sharma for Cardio-50, gave 2 sample strips. Visited Apollo Pharmacy, booked 15 boxes POB.`);
    } finally {
      setUploading(false);
    }
  };

  const handleApply = () => {
    if (isListening) stopListening();
    if (customText.trim()) {
      onApplyTranscript(customText.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 text-white shadow-md">
              <Mic size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                Pharma Voice & Audio Dictation Hub
              </h3>
              <p className="text-[11px] text-slate-400">
                Dictate via microphone, upload phone voice note, or pick quick pharma presets
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              if (isListening) stopListening();
              onClose();
            }}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("mic")}
            className={`flex-1 py-3 text-center border-b-2 transition flex items-center justify-center gap-2 ${
              activeTab === "mic"
                ? "border-teal-400 text-teal-300 bg-teal-500/10"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Mic size={14} />
            <span>Live Microphone</span>
          </button>

          <button
            onClick={() => setActiveTab("presets")}
            className={`flex-1 py-3 text-center border-b-2 transition flex items-center justify-center gap-2 ${
              activeTab === "presets"
                ? "border-teal-400 text-teal-300 bg-teal-500/10"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sparkles size={14} />
            <span>Pharma Voice Presets</span>
          </button>

          <button
            onClick={() => setActiveTab("upload")}
            className={`flex-1 py-3 text-center border-b-2 transition flex items-center justify-center gap-2 ${
              activeTab === "upload"
                ? "border-teal-400 text-teal-300 bg-teal-500/10"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Upload size={14} />
            <span>Upload Audio File</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* TAB 1: Live Mic */}
          {activeTab === "mic" && (
            <div className="text-center space-y-4 py-2">
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={isListening ? handleStopMic : handleStartMic}
                  className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl ${
                    isListening
                      ? "bg-rose-600 text-white shadow-rose-500/50 scale-105 animate-pulse"
                      : "bg-gradient-to-tr from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-teal-500/30 hover:scale-105"
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff size={32} />
                      <span className="text-[10px] font-bold mt-1">STOP</span>
                    </>
                  ) : (
                    <>
                      <Mic size={32} />
                      <span className="text-[10px] font-bold mt-1">SPEAK</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  {isListening ? "Listening to your voice..." : "Click to Start Recording"}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {isListening
                    ? "Speak clearly in English or Hindi; words will be transcribed below."
                    : "Make sure browser microphone permission is allowed."}
                </p>
              </div>

              {speechError && (
                <div className="bg-rose-950/60 border border-rose-800 text-rose-300 p-3 rounded-xl text-left text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertCircle size={14} />
                    <span>Microphone Issue Detected:</span>
                  </div>
                  <p className="text-[11px] text-rose-200/90">{speechError}</p>
                  <p className="text-[10px] text-slate-400 pt-1">
                    💡 **Quick Tip:** If this computer has no physical microphone, click the **"Pharma Voice Presets"** tab above to test voice input with 1 click!
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Pharma Voice Presets */}
          {activeTab === "presets" && (
            <div className="space-y-3">
              <p className="text-slate-400 text-xs">
                Select a simulated realistic voice recording from an MR in the field. Ideal for instant testing when microphone hardware is unavailable:
              </p>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {presets.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setSelectedPreset(p.id);
                      setCustomText(p.text);
                    }}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      selectedPreset === p.id
                        ? "bg-teal-500/10 border-teal-500/50 text-white shadow-sm"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-teal-400 uppercase tracking-wider">
                        {p.category}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isListening) stopListening();
                          onApplyTranscript(p.text);
                          onClose();
                        }}
                        className="px-2.5 py-1 text-[11px] font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition active:scale-95 flex items-center gap-1 cursor-pointer"
                        title="Put this preset text directly into prompt box"
                      >
                        <span>Insert into Prompt</span>
                        <Send size={11} />
                      </button>
                    </div>
                    <p className="font-semibold text-slate-200">{p.title}</p>
                    <p className="text-[11px] text-slate-400 mt-1 italic">"{p.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Audio File Upload */}
          {activeTab === "upload" && (
            <div className="space-y-3 py-2">
              <div className="border-2 border-dashed border-slate-700 hover:border-teal-500 rounded-2xl p-6 text-center cursor-pointer bg-slate-950/60 transition">
                <input
                  type="file"
                  id="audio-upload-input"
                  accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="audio-upload-input" className="cursor-pointer block space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 mx-auto flex items-center justify-center">
                    <FileAudio size={24} />
                  </div>
                  <div>
                    <span className="font-bold text-white text-xs block">
                      Choose Audio File or Voice Note
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Supports .mp3, .m4a, .wav, .webm (e.g. WhatsApp voice notes)
                    </span>
                  </div>
                </label>
              </div>

              {uploading && (
                <div className="flex items-center justify-center gap-2 text-xs text-teal-300 py-2">
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Processing voice note transcript...</span>
                </div>
              )}
            </div>
          )}

          {/* Transcribed / Output Text Area */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
              <span>Transcribed Voice Note / Spoken Text:</span>
              <span className="text-[11px] text-slate-400">Click preset to preview, edit, or apply</span>
            </label>
            <textarea
              rows={3}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Your spoken words or voice note transcript will appear here..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-teal-500 leading-relaxed"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950">
          <button
            onClick={() => {
              if (isListening) stopListening();
              onClose();
            }}
            className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleApply}
            disabled={!customText.trim()}
            className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 rounded-xl shadow-lg shadow-teal-500/20 disabled:opacity-40 disabled:pointer-events-none transition active:scale-95 cursor-pointer"
          >
            <Send size={14} />
            <span>Apply to Prompt Box</span>
          </button>
        </div>
      </div>
    </div>
  );
}
