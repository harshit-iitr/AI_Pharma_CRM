import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sparkles, X, Send, Bot, User, Maximize2, Trash2, ArrowRight,
  Stethoscope, ClipboardList, Target, Mic, MicOff, Volume2, CheckCircle2
} from "lucide-react";
import api from "../api/axios";
import useSpeechRecognition from "../utils/useSpeechRecognition";
import VoiceInputModal from "./VoiceInputModal";

export default function PharmaAgentDrawer() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputPrompt, setInputPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const chatEndRef = useRef(null);

  // Don't show floating copilot pill on the main full-page agent hub itself to avoid redundancy
  const isAgentPage = location.pathname === "/pharma/agent";

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      loadHistory();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  const {
    isListening,
    transcript,
    startListening,
    stopListening,
  } = useSpeechRecognition();

  useEffect(() => {
    if (isListening && transcript) {
      setInputPrompt(transcript);
    }
  }, [transcript, isListening]);

  const handleVoiceToggle = async () => {
    if (isListening) {
      stopListening();
    } else {
      const ok = await startListening((text) => setInputPrompt(text));
      if (!ok) {
        setShowVoiceModal(true);
      }
    }
  };

  const loadHistory = async () => {
    try {
      const res = await api.get("/pharma/agent/messages");
      if (res.data && res.data.length > 0) {
        setMessages(res.data.slice(-6)); // last 6 messages
      } else {
        setMessages([
          {
            id: "welcome",
            sender: "assistant",
            message: "Hello! I am your **Pharma AI Copilot**. How can I help you in the field today?",
          },
        ]);
      }
    } catch {
      // ignore
    }
  };

  const handleSend = async (customPrompt = null) => {
    const text = (customPrompt || inputPrompt).trim();
    if (!text) return;

    const userMsg = { id: Date.now(), sender: "user", message: text };
    setMessages((p) => [...p, userMsg]);
    if (!customPrompt) setInputPrompt("");
    setLoading(true);

    try {
      const res = await api.post(
        "/pharma/agent/chat",
        {
          prompt: text,
          session_id: "drawer_copilot",
        },
        { timeout: 90000 }
      );
      setMessages((p) => [
        ...p,
        {
          id: res.data.id || Date.now() + 1,
          sender: "assistant",
          message: res.data.message,
          action_type: res.data.action_type,
          action_data: res.data.action_data,
          model_used: res.data.model_used,
        },
      ]);
    } catch (err) {
      setMessages((p) => [
        ...p,
        {
          id: Date.now() + 1,
          sender: "assistant",
          message: "⚠️ Unable to connect to AI engine. Check network or settings.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const [confirmedIds, setConfirmedIds] = useState({});

  const handleConfirmAction = async (actionData, msgId) => {
    try {
      const res = await api.post("/pharma/agent/apply-action", {
        action_type: actionData.type,
        payload: actionData.payload || {},
      });
      if (res.data.success) {
        setConfirmedIds((p) => ({ ...p, [msgId]: res.data.message }));
      }
    } catch (err) {
      setConfirmedIds((p) => ({
        ...p,
        [msgId]: "Error: " + (err.response?.data?.message || err.message),
      }));
    }
  };

  if (isAgentPage) return null;

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-teal-500 via-emerald-600 to-teal-600 text-white shadow-xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 active:scale-95 transition-all duration-300 font-semibold text-xs tracking-wide border border-teal-400/40"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <Sparkles size={16} />
          <span>Pharma AI Copilot</span>
        </button>
      )}

      {/* Slide-over Drawer */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col animate-slideLeft">
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 text-white shadow-md">
                <Sparkles size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  Pharma AI Copilot
                </h3>
                <p className="text-[11px] text-teal-400">Context-Aware Field Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Link
                to="/pharma/agent"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-teal-400 rounded-lg hover:bg-slate-800 transition"
                title="Expand to Full Agent Console"
              >
                <Maximize2 size={16} />
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Quick Action Chips */}
          <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
            <button
              onClick={() =>
                handleSend(
                  "Met Dr. Arun Sharma for Cardio-50, gave 2 sample strips. Visited Apollo Pharmacy, booked 15 boxes POB. Parse to DCR."
                )
              }
              className="px-2.5 py-1 rounded-md bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/20 whitespace-nowrap transition"
            >
              🎤 Parse DCR Note
            </button>
            <button
              onClick={() =>
                handleSend(
                  "Generate a 90s detailing pitch for Dr. Arun Sharma on Cardio-50 focusing on MoA."
                )
              }
              className="px-2.5 py-1 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 whitespace-nowrap transition"
            >
              🩺 Detailing Script
            </button>
            <button
              onClick={() =>
                handleSend(
                  "Target is ₹2,50,000, current achievement ₹1,75,000 with 8 days left. Calculate daily run rate."
                )
              }
              className="px-2.5 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 whitespace-nowrap transition"
            >
              🎯 TVA Run Rate
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {messages.map((m, idx) => {
              const isUser = m.sender === "user";
              return (
                <div
                  key={idx}
                  className={`flex gap-2 max-w-[90%] ${isUser ? "ml-auto justify-end" : "mr-auto"}`}
                >
                  {!isUser && (
                    <div className="w-6 h-6 rounded-lg bg-teal-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                      <Bot size={13} />
                    </div>
                  )}

                  <div
                    className={`p-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "bg-teal-600 text-white rounded-tr-none"
                        : "bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none"
                    }`}
                  >
                    <div>{m.message}</div>
                    {!isUser && m.action_data && ["generic_crud", "dcr_entry", "tour_plan_visit", "sample_entry"].includes(m.action_data.type) && (
                      <div className="mt-2 pt-2 border-t border-slate-700 space-y-1.5">
                        {m.action_data.summary && (
                          <div className="text-[11px] bg-slate-900/70 p-2 rounded-lg space-y-0.5">
                            {Object.entries(m.action_data.summary).map(([k, v]) => (
                              <div key={k}>
                                <span className="text-slate-400">{k}:</span>{" "}
                                <span className="text-slate-100 font-medium">{String(v)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {confirmedIds[m.id || idx] ? (
                          <div className="text-[11px] text-emerald-300 font-semibold">
                            ✅ {confirmedIds[m.id || idx]}
                          </div>
                        ) : (
                          <button
                            onClick={() => handleConfirmAction(m.action_data, m.id || idx)}
                            className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold"
                          >
                            {m.action_data.action_label || "Confirm & Execute"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-2 text-xs text-teal-300 items-center animate-pulse">
                <Bot size={14} />
                <span>Thinking...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Bottom Input */}
          <div className="p-3 bg-slate-950 border-t border-slate-800">
            {isListening && (
              <div className="mb-2 px-2.5 py-1.5 rounded-lg bg-rose-950/70 border border-rose-800/80 flex items-center justify-between text-[11px] text-rose-300 animate-pulse">
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  Listening... speak now
                </span>
                <button
                  onClick={stopListening}
                  className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:text-white"
                >
                  Done
                </button>
              </div>
            )}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (isListening) stopListening();
                    handleSend();
                  }
                }}
                placeholder={isListening ? "Listening... Speak your prompt..." : "Ask Pharma Copilot or dictate field note..."}
                className={`flex-1 bg-slate-900 border rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none ${
                  isListening ? "border-rose-500 ring-1 ring-rose-500" : "border-slate-700 focus:border-teal-500"
                }`}
              />
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`p-2 rounded-xl transition ${
                  isListening
                    ? "bg-rose-600 text-white animate-pulse"
                    : "text-slate-400 hover:text-teal-400 bg-slate-900 hover:bg-slate-800 border border-slate-700"
                }`}
                title={isListening ? "Stop listening" : "Click to speak via microphone"}
              >
                {isListening ? <MicOff size={14} /> : <Mic size={14} />}
              </button>
              <button
                onClick={() => {
                  if (isListening) stopListening();
                  handleSend();
                }}
                disabled={loading || !inputPrompt.trim()}
                className="p-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white disabled:opacity-40 transition"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
              <Link
                to="/pharma/agent"
                onClick={() => setIsOpen(false)}
                className="text-teal-400 hover:underline flex items-center gap-1"
              >
                Open Full Prompts Library & Hub <ArrowRight size={10} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Voice Hub Modal */}
      <VoiceInputModal
        isOpen={showVoiceModal}
        onClose={() => setShowVoiceModal(false)}
        defaultTab="presets"
        initialContext="Drawer Floating Copilot"
        onApplyTranscript={(text) => {
          stopListening();
          setInputPrompt(text);
        }}
      />
    </>
  );
}
