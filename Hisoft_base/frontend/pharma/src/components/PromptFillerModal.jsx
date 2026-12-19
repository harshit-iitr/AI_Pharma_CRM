import React, { useState, useEffect } from "react";
import { X, Sparkles, Send, Copy, Check, Mic, MicOff, Volume2, HelpCircle } from "lucide-react";
import api from "../api/axios";
import useSpeechRecognition from "../utils/useSpeechRecognition";
import VoiceInputModal from "./VoiceInputModal";

export default function PromptFillerModal({ prompt, isOpen, onClose, onExecute, onInsertOnly }) {
  const [values, setValues] = useState({});
  const [doctors, setDoctors] = useState([]);
  const [products, setProducts] = useState([]);
  const [chemists, setChemists] = useState([]);
  const [territories, setTerritories] = useState([]);
  const [copied, setCopied] = useState(false);
  const [activeVoiceField, setActiveVoiceField] = useState(null); // Which field is currently recording
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [voiceModalTargetField, setVoiceModalTargetField] = useState(null);

  const {
    isListening,
    transcript,
    error: speechError,
    isSupported,
    startListening,
    stopListening,
  } = useSpeechRecognition();

  useEffect(() => {
    if (!isOpen || !prompt) return;

    // Reset values to placeholders or defaults
    const initial = {};
    if (prompt.variables && Array.isArray(prompt.variables)) {
      prompt.variables.forEach((v) => {
        initial[v.name] = v.placeholder || "";
      });
    }
    setValues(initial);
    setActiveVoiceField(null);

    // Fetch master lists for easy selection
    api.get("/pharma/doctors").then((res) => setDoctors(res.data || [])).catch(() => {});
    api.get("/pharma/products").then((res) => setProducts(res.data || [])).catch(() => {});
    api.get("/pharma/chemists").then((res) => setChemists(res.data || [])).catch(() => {});
    api.get("/pharma/territories").then((res) => setTerritories(res.data || [])).catch(() => {});
  }, [isOpen, prompt]);

  // When speech transcript updates, stream it into the active field
  useEffect(() => {
    if (isListening && activeVoiceField && transcript) {
      setValues((prev) => ({
        ...prev,
        [activeVoiceField]: transcript,
      }));
    }
  }, [transcript, isListening, activeVoiceField]);

  if (!isOpen || !prompt) return null;

  const handleChange = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
  };

  const handleToggleVoiceForField = async (fieldName) => {
    if (isListening && activeVoiceField === fieldName) {
      stopListening();
      setActiveVoiceField(null);
    } else {
      setActiveVoiceField(fieldName);
      const ok = await startListening((text) => {
        setValues((prev) => ({ ...prev, [fieldName]: text }));
      });
      if (!ok) {
        // If microphone failed or no mic hardware on system, open Voice Hub modal
        setVoiceModalTargetField(fieldName);
        setVoiceModalOpen(true);
      }
    }
  };

  const getResolvedPrompt = () => {
    let text = prompt.prompt_text;
    if (prompt.variables && Array.isArray(prompt.variables)) {
      prompt.variables.forEach((v) => {
        const val = values[v.name] || `[${v.label}]`;
        const regex = new RegExp(`\\{\\{${v.name}\\}\\}`, "g");
        text = text.replace(regex, val);
      });
    }
    return text;
  };

  const resolvedText = getResolvedPrompt();

  const handleCopy = () => {
    navigator.clipboard.writeText(resolvedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    if (isListening) stopListening();
    onExecute(resolvedText, prompt);
    onClose();
  };

  const handleInsert = () => {
    if (isListening) stopListening();
    if (onInsertOnly) {
      onInsertOnly(resolvedText);
    }
    onClose();
  };

  // Voice dictation on the entire prompt & auto-run
  const handleDictateAndSubmit = async () => {
    const targetField = prompt.variables && prompt.variables.length > 0 
      ? (prompt.variables.find(v => v.name === "field_note")?.name || prompt.variables[0].name)
      : null;

    if (isListening) {
      stopListening();
      setActiveVoiceField(null);
      // Execute immediately with currently resolved text
      handleRun();
    } else {
      setActiveVoiceField(targetField || "custom_voice");
      const ok = await startListening((text) => {
        if (targetField) {
          setValues((prev) => ({ ...prev, [targetField]: text }));
        }
      });
      if (!ok) {
        setVoiceModalTargetField(targetField || "__all__");
        setVoiceModalOpen(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-teal-950/40 via-slate-900 to-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/10 border border-teal-500/30 text-teal-400 rounded-xl">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                Configure Prompt Parameters
              </h3>
              <p className="text-xs text-slate-400">{prompt.title}</p>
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

        {/* Live Speech Recognition Bar */}
        {isListening && (
          <div className="px-6 py-2.5 bg-rose-950/60 border-b border-rose-800/80 flex items-center justify-between text-xs text-rose-300 animate-pulse">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <Volume2 size={15} className="text-rose-400" />
              <span className="font-semibold">
                Listening via Voice ({activeVoiceField ? `Field: ${activeVoiceField}` : "Active"})... Speak now!
              </span>
            </div>
            <button
              onClick={() => {
                stopListening();
                setActiveVoiceField(null);
              }}
              className="px-2 py-0.5 rounded bg-rose-900/80 hover:bg-rose-800 text-white text-[11px] font-bold"
            >
              Done Speaking
            </button>
          </div>
        )}

        {speechError && (
          <div className="px-6 py-2 bg-amber-950/60 border-b border-amber-800/60 flex items-center justify-between text-[11px] text-amber-300">
            <span>⚠️ {speechError}</span>
            <button
              type="button"
              onClick={() => {
                const target = prompt.variables?.[0]?.name || "__all__";
                setVoiceModalTargetField(target);
                setVoiceModalOpen(true);
              }}
              className="px-2.5 py-0.5 rounded bg-amber-900/80 hover:bg-amber-800 text-amber-100 font-semibold cursor-pointer transition flex items-center gap-1 shadow-sm"
            >
              <Sparkles size={11} className="text-amber-300" />
              <span>Voice Presets / Audio Note</span>
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Variables Inputs */}
          {prompt.variables && prompt.variables.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              {prompt.variables.map((v) => {
                const isDoctor = v.name.includes("doctor");
                const isProduct = v.name.includes("product") || v.name.includes("brand");
                const isChemist = v.name.includes("chemist");
                const isTerritory = v.name.includes("territory");
                const isRecordingThisField = isListening && activeVoiceField === v.name;

                return (
                  <div key={v.name} className={v.name === "field_note" ? "sm:col-span-2" : ""}>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <span>{v.label}</span>
                        <span className="text-[10px] text-teal-400 font-mono">{"{{" + v.name + "}}"}</span>
                      </label>

                      <div className="flex items-center gap-1">
                        {/* Microphone Icon Button on Field */}
                        <button
                          type="button"
                          onClick={() => handleToggleVoiceForField(v.name)}
                          className={`p-1 px-1.5 rounded-md text-[11px] flex items-center gap-1 transition ${
                            isRecordingThisField
                              ? "bg-rose-500 text-white animate-pulse"
                              : "text-slate-400 hover:text-teal-300 hover:bg-slate-800"
                          }`}
                          title="Click to dictate this parameter with microphone"
                        >
                          <Mic size={13} />
                          <span className="text-[10px]">{isRecordingThisField ? "Listening..." : "Voice"}</span>
                        </button>

                        {/* Presets & Audio hub trigger */}
                        <button
                          type="button"
                          onClick={() => {
                            setVoiceModalTargetField(v.name);
                            setVoiceModalOpen(true);
                          }}
                          className="p-1 rounded-md text-slate-500 hover:text-amber-400 hover:bg-slate-800 transition"
                          title="Open Voice Presets & Audio Upload for this field"
                        >
                          <Sparkles size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Smart select dropdown if available */}
                    {isDoctor && doctors.length > 0 ? (
                      <div className="space-y-1">
                        <select
                          value={values[v.name] || ""}
                          onChange={(e) => handleChange(v.name, e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                        >
                          <option value="">Select Doctor or Type/Speak Below...</option>
                          {doctors.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name} ({d.speciality?.name || "Specialist"})
                            </option>
                          ))}
                        </select>
                        <div className="relative">
                          <input
                            type="text"
                            value={values[v.name] || ""}
                            onChange={(e) => handleChange(v.name, e.target.value)}
                            placeholder={v.placeholder}
                            className={`w-full bg-slate-900 border rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none ${
                              isRecordingThisField ? "border-rose-500 ring-1 ring-rose-500/50" : "border-slate-800 focus:border-teal-500"
                            }`}
                          />
                        </div>
                      </div>
                    ) : isProduct && products.length > 0 ? (
                      <div className="space-y-1">
                        <select
                          value={values[v.name] || ""}
                          onChange={(e) => handleChange(v.name, e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                        >
                          <option value="">Select Focus Product...</option>
                          {products.map((p) => (
                            <option key={p.id} value={p.brand_name}>
                              {p.brand_name} ({p.composition || ""})
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={values[v.name] || ""}
                          onChange={(e) => handleChange(v.name, e.target.value)}
                          placeholder={v.placeholder}
                          className={`w-full bg-slate-900 border rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none ${
                            isRecordingThisField ? "border-rose-500 ring-1 ring-rose-500/50" : "border-slate-800 focus:border-teal-500"
                          }`}
                        />
                      </div>
                    ) : isChemist && chemists.length > 0 ? (
                      <div className="space-y-1">
                        <select
                          value={values[v.name] || ""}
                          onChange={(e) => handleChange(v.name, e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                        >
                          <option value="">Select Chemist / Stockist...</option>
                          {chemists.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name} ({c.city || ""})
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={values[v.name] || ""}
                          onChange={(e) => handleChange(v.name, e.target.value)}
                          placeholder={v.placeholder}
                          className={`w-full bg-slate-900 border rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none ${
                            isRecordingThisField ? "border-rose-500 ring-1 ring-rose-500/50" : "border-slate-800 focus:border-teal-500"
                          }`}
                        />
                      </div>
                    ) : isTerritory && territories.length > 0 ? (
                      <select
                        value={values[v.name] || ""}
                        onChange={(e) => handleChange(v.name, e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                      >
                        <option value="">Select Territory...</option>
                        {territories.map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name} ({t.code || ""})
                          </option>
                        ))}
                      </select>
                    ) : v.name === "field_note" ? (
                      <textarea
                        rows={3}
                        value={values[v.name] || ""}
                        onChange={(e) => handleChange(v.name, e.target.value)}
                        placeholder="Click the 'Voice' mic button above or type your spoken field notes here..."
                        className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none ${
                          isRecordingThisField ? "border-rose-500 ring-1 ring-rose-500/50" : "border-slate-700 focus:border-teal-500"
                        }`}
                      />
                    ) : (
                      <input
                        type="text"
                        value={values[v.name] || ""}
                        onChange={(e) => handleChange(v.name, e.target.value)}
                        placeholder={v.placeholder}
                        className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none ${
                          isRecordingThisField ? "border-rose-500 ring-1 ring-rose-500/50" : "border-slate-700 focus:border-teal-500"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">This prompt does not require parameterized variables.</p>
          )}

          {/* Live Preview */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Generated Prompt Preview:
            </label>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap">
              {resolvedText}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>

            {/* Voice Dictate & Submit button */}
            <button
              type="button"
              onClick={handleDictateAndSubmit}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition ${
                isListening
                  ? "bg-rose-600 text-white border-rose-500 animate-pulse"
                  : "bg-slate-800 hover:bg-slate-700 text-teal-300 border-teal-500/30"
              }`}
              title="Dictate via microphone and submit"
            >
              <Mic size={14} />
              <span>{isListening ? "Stop & Submit" : "Voice Dictate"}</span>
            </button>

            {/* Presets & Audio Hub shortcut */}
            <button
              type="button"
              onClick={() => {
                const target = prompt.variables?.[0]?.name || "__all__";
                setVoiceModalTargetField(target);
                setVoiceModalOpen(true);
              }}
              className="p-2 text-slate-400 hover:text-amber-300 hover:bg-slate-800 rounded-lg text-xs transition"
              title="Open Voice Presets & Audio Upload Hub"
            >
              <Sparkles size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleInsert}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition"
            >
              Insert to Input
            </button>
            <button
              onClick={handleRun}
              className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 rounded-lg shadow-lg shadow-teal-500/20 transition active:scale-95"
            >
              <Send size={14} />
              <span>Run with Pharma AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Voice Hub Modal (Presets, Audio Note Upload, Live Mic) */}
      <VoiceInputModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        defaultTab="presets"
        initialContext={prompt.title}
        onApplyTranscript={(transcriptText) => {
          stopListening();
          setActiveVoiceField(null);
          if (voiceModalTargetField && voiceModalTargetField !== "__all__") {
            setValues((prev) => ({ ...prev, [voiceModalTargetField]: transcriptText }));
          } else if (prompt.variables && prompt.variables.length > 0) {
            const target = prompt.variables.find((v) => v.name === "field_note")?.name || prompt.variables[0].name;
            setValues((prev) => ({ ...prev, [target]: transcriptText }));
          }
        }}
      />
    </div>
  );
}
