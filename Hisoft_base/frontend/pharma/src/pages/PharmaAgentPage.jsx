import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import PromptFillerModal from "../components/PromptFillerModal";
import VoiceInputModal from "../components/VoiceInputModal";
import api from "../api/axios";
import useSpeechRecognition from "../utils/useSpeechRecognition";
import {
  Sparkles, Send, Mic, MicOff, Volume2, Wand2, Copy, Check, Trash2, Settings, Bookmark,
  BookmarkCheck, Plus, Search, ChevronRight, Stethoscope, ClipboardList,
  MapPin, Target, Pill, Users, HelpCircle, AlertCircle, ArrowRight,
  RefreshCw, CheckCircle2, MessageSquare, Bot, User as UserIcon, Shield,
  PanelRightClose, PanelRightOpen, Minus, BookOpen, Upload, Link2, FileText, X
} from "lucide-react";

export default function PharmaAgentPage() {
  const [messages, setMessages] = useState([]);
  const [inputPrompt, setInputPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // Category filter
  const [activeRole, setActiveRole] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [promptsList, setPromptsList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedPromptForModal, setSelectedPromptForModal] = useState(null);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showKbModal, setShowKbModal] = useState(false);
  const [kbDocs, setKbDocs] = useState([]);
  const [kbLoading, setKbLoading] = useState(false);
  const [kbUploading, setKbUploading] = useState(false);
  const [kbForm, setKbForm] = useState({
    source_type: "upload",
    category: "company_policy",
    title: "",
    content: "",
    url: "",
    file: null,
  });
  const [showAddPromptModal, setShowAddPromptModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [actionNotice, setActionNotice] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isPromptsMinimized, setIsPromptsMinimized] = useState(true);

  const [testingConfig, setTestingConfig] = useState(false);
  const [configTestResult, setConfigTestResult] = useState(null);
  const [confirmedMsgIds, setConfirmedMsgIds] = useState({});

  // Agent Config
  const [agentConfig, setAgentConfig] = useState({
    provider: "builtin",
    model: "gemma-4-31b-it",
    api_key: "",
    has_api_key: false,
    masked_key: "",
    vault_status: {},
  });

  // Custom Prompt Form state
  const [newPrompt, setNewPrompt] = useState({
    title: "",
    category: "detailing",
    target_role: "mr",
    description: "",
    prompt_text: "",
    tags: "",
  });

  const chatEndRef = useRef(null);

  // Live Speech Recognition Hook
  const {
    isListening,
    transcript,
    error: speechError,
    isSupported: isSpeechSupported,
    startListening,
    stopListening,
  } = useSpeechRecognition();

  useEffect(() => {
    if (isListening && transcript) {
      setInputPrompt(transcript);
    }
  }, [transcript, isListening]);

  const handleOpenVoiceModal = () => {
    stopListening();
    setShowVoiceModal(true);
  };

  const handleVoiceButtonClick = async () => {
    if (isListening) {
      stopListening();
    } else {
      const ok = await startListening((text) => setInputPrompt(text));
      if (!ok) {
        // If microphone failed or Web Speech not supported in browser, open Voice Hub modal immediately!
        handleOpenVoiceModal();
      }
    }
  };

  const handleStopAndSend = () => {
    stopListening();
    if (inputPrompt.trim()) {
      handleSendPrompt(inputPrompt.trim());
    }
  };

  // Load chat history & prompts on mount
  useEffect(() => {
    loadChatHistory();
    loadPrompts();
    loadConfig();

    const handleSidebarChange = (e) => setIsSidebarCollapsed(e.detail.collapsed);
    window.addEventListener("sidebar-state-change", handleSidebarChange);
    return () => window.removeEventListener("sidebar-state-change", handleSidebarChange);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const loadChatHistory = async () => {
    try {
      const res = await api.get("/pharma/agent/messages");
      if (res.data && res.data.length > 0) {
        setMessages(res.data);
      } else {
        // Default welcoming message
        setMessages([
          {
            id: "welcome",
            sender: "assistant",
            message: `### 🤖 Welcome to Pharma Agent CRM!\n\nI am your **AI Field Force Copilot**, built specifically for Pharmaceutical Medical Representatives (MRs), Area Sales Managers (ASMs), and Regional Managers.\n\n#### ⚡ Quick Things You Can Ask Me:\n- **Voice / Spoken DCR:** *"Met Dr. Arun Sharma at 10:30am, detailed Cardio-50, gave 2 sample strips. Visited Apollo Pharmacy next door, chemist booked 15 boxes POB."*\n- **Doctor Pitching:** *"Generate a 90-second detailing pitch for Dr. Arun Sharma on Cardio-50 addressing generic pricing."*\n- **Target & TVA:** *"Target is ₹2,50,000, current achievement is ₹1,75,000 with 8 days left. Diagnose shortfall run rate."*\n- **Beat Planning:** *"Create a 5-day optimized tour plan for South Territory balancing Category A doctors."*\n\n👉 *Need inspiration? Browse our **Prompts Help Library** on the right side panel!*`,
            created_at: new Date().toISOString(),
          },
        ]);
      }
    } catch (err) {
      console.error("Error loading chat history:", err);
    }
  };

  const loadPrompts = async () => {
    try {
      const res = await api.get("/pharma/agent/prompts", {
        params: {
          category: activeTab,
          role: activeRole,
          search: searchQuery,
          favorites_only: onlyFavorites,
        },
      });
      setPromptsList(res.data.prompts || []);
      if (res.data.categories) setCategories(res.data.categories);
    } catch (err) {
      console.error("Error loading prompts:", err);
    }
  };

  useEffect(() => {
    loadPrompts();
  }, [activeTab, activeRole, searchQuery, onlyFavorites]);

  const loadConfig = async () => {
    try {
      const res = await api.get("/pharma/agent/config");
      setAgentConfig(res.data);
    } catch (err) {
      console.error("Error loading config:", err);
    }
  };

  const loadKbDocs = async () => {
    setKbLoading(true);
    try {
      const res = await api.get("/pharma/agent/kb");
      setKbDocs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load KB error:", err);
    } finally {
      setKbLoading(false);
    }
  };

  const handleOpenKbModal = () => {
    setShowKbModal(true);
    loadKbDocs();
  };

  const handleKbSubmit = async (e) => {
    e.preventDefault();
    setKbUploading(true);
    try {
      let res;
      if (kbForm.source_type === "upload") {
        if (!kbForm.file) return;
        const fd = new FormData();
        fd.append("source_type", "upload");
        fd.append("category", kbForm.category);
        if (kbForm.title) fd.append("title", kbForm.title);
        fd.append("file", kbForm.file);
        res = await api.post("/pharma/agent/kb", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        res = await api.post("/pharma/agent/kb", {
          source_type: kbForm.source_type,
          category: kbForm.category,
          title: kbForm.title,
          content: kbForm.content,
          url: kbForm.url,
        });
      }
      if (res?.data?.success) {
        setKbForm({ source_type: kbForm.source_type, category: kbForm.category, title: "", content: "", url: "", file: null });
        await loadKbDocs();
        window.dispatchEvent(
          new CustomEvent("show-toast", {
            detail: { message: `Indexed ${res.data.chunks_created} chunks into Knowledge Base!`, type: "success" },
          })
        );
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || "Failed to index document";
      window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type: "error" } }));
    } finally {
      setKbUploading(false);
    }
  };

  const handleDeleteKbDoc = async (id) => {
    try {
      await api.delete(`/pharma/agent/kb/${id}`);
      setKbDocs((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      console.error("Delete KB doc error:", err);
    }
  };

  const handleSendPrompt = async (textToSend = null, promptMeta = null) => {
    const prompt = (textToSend || inputPrompt).trim();
    if (!prompt) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      message: prompt,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt("");
    setLoading(true);

    if (promptMeta && promptMeta.id) {
      api.post(`/pharma/agent/prompts/${promptMeta.id}/usage`).catch(() => {});
    }

    try {
      const res = await api.post(
        "/pharma/agent/chat",
        {
          prompt,
          session_id: "session_user",
        },
        { timeout: 90000 }
      );

      setMessages((prev) => [
        ...prev,
        {
          id: res.data.id || Date.now() + 1,
          sender: "assistant",
          message: res.data.message,
          action_type: res.data.action_type,
          action_data: res.data.action_data,
          model_used: res.data.model_used,
          created_at: res.data.created_at || new Date().toISOString(),
        },
      ]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "assistant",
          message: `⚠️ **Agent Error:** Unable to reach AI engine. Error: ${
            err.response?.data?.message || err.message
          }. Please check network or LLM configuration.`,
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (!window.confirm("Are you sure you want to clear conversation history?")) return;
    try {
      await api.delete("/pharma/agent/messages");
      setMessages([
        {
          id: Date.now(),
          sender: "assistant",
          message: "Conversation history cleared. Ready for your next Pharma CRM prompt!",
          created_at: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      console.error("Clear chat error:", err);
    }
  };

  const handleToggleFavorite = async (id, e) => {
    e.stopPropagation();
    try {
      const res = await api.post(`/pharma/agent/prompts/${id}/favorite`);
      setPromptsList((prev) =>
        prev.map((p) => (p.id === id ? { ...p, is_favorite: res.data.is_favorite } : p))
      );
    } catch (err) {
      console.error("Toggle favorite error:", err);
    }
  };

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/pharma/agent/config", agentConfig);
      setAgentConfig(res.data);
      setConfigTestResult(null);
      setShowConfigModal(false);
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { message: "AI Agent Configuration Saved (Encrypted Vault)!", type: "success" },
        })
      );
    } catch (err) {
      console.error("Config save error:", err);
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { message: "Failed to save configuration.", type: "error" },
        })
      );
    }
  };

  const handleTestConfig = async () => {
    setTestingConfig(true);
    setConfigTestResult(null);
    try {
      const res = await api.post("/pharma/agent/test-config", {
        provider: agentConfig.provider,
        model: agentConfig.model,
        api_key: agentConfig.api_key || undefined,
      });
      setConfigTestResult({ success: true, message: res.data.message });
    } catch (err) {
      setConfigTestResult({
        success: false,
        message: err.response?.data?.message || "Connection test failed.",
      });
    } finally {
      setTestingConfig(false);
    }
  };

  const handleSaveNewPrompt = async (e) => {
    e.preventDefault();
    try {
      await api.post("/pharma/agent/prompts", newPrompt);
      setShowAddPromptModal(false);
      setNewPrompt({
        title: "",
        category: "detailing",
        target_role: "mr",
        description: "",
        prompt_text: "",
        tags: "",
      });
      loadPrompts();
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { message: "Custom Pharma Prompt saved to library!", type: "success" },
        })
      );
    } catch (err) {
      console.error("Save prompt error:", err);
    }
  };

  const handleApplyAgentAction = async (actionData, msgId) => {
    try {
      const payload = actionData.payload || {};
      const actionType = actionData.type || "dcr_entry";
      const res = await api.post("/pharma/agent/apply-action", {
        action_type: actionType,
        payload,
      });
      if (res.data.success) {
        if (msgId) {
          setConfirmedMsgIds((prev) => ({ ...prev, [msgId]: res.data.message }));
        }
        setActionNotice({
          type: "success",
          message: `✅ ${res.data.message}`,
        });
        window.dispatchEvent(
          new CustomEvent("show-toast", {
            detail: { message: res.data.message, type: "success" },
          })
        );
      }
    } catch (err) {
      console.error("Action error:", err);
      setActionNotice({
        type: "error",
        message: "Failed to apply action: " + (err.response?.data?.message || err.message),
      });
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Field voice simulation
  const simulateVoiceDictation = () => {
    stopListening();
    const samples = [
      "Met Dr. Arun Sharma at 10:45 AM, detailed Cardio-50, gave 2 sample strips. He asked about long-term liver enzyme profile. Booked follow-up in 2 weeks. Then met Apollo Pharmacy, chemist booked 15 boxes POB.",
      "Visited Dr. Rajesh Verma for Glyco-Met SR, discussed uncontrolled HbA1c combination therapy. Left 3 trial packs. POB commitment ₹2,500. Visited City Medicos nearby.",
      "Joint field work with ASM Rahul: met 6 doctors in South Delhi hospital cluster. Detail Cardio-50 and Pan-DSR. Secured commitment for 20 new patient prescriptions.",
      "Target is ₹3,00,000 and current achievement is ₹1,95,000 with 7 days remaining in the billing cycle. Give me daily run rate and liquidation steps.",
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    setInputPrompt(pick);
  };

  // Lightweight markdown formatter
  const renderFormattedMarkdown = (text) => {
    if (!text) return "";
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Headings
      if (line.startsWith("### ")) {
        return (
          <h4 key={idx} className="text-base font-bold text-teal-300 mt-3 mb-1.5 flex items-center gap-1.5">
            {line.replace("### ", "")}
          </h4>
        );
      }
      if (line.startsWith("#### ")) {
        return (
          <h5 key={idx} className="text-sm font-semibold text-emerald-400 mt-2 mb-1">
            {line.replace("#### ", "")}
          </h5>
        );
      }
      if (line.startsWith("- ")) {
        return (
          <li key={idx} className="ml-4 list-disc text-slate-200 text-xs sm:text-sm my-0.5 leading-relaxed">
            {line.replace("- ", "")}
          </li>
        );
      }
      if (line.startsWith("> ")) {
        return (
          <div key={idx} className="my-2 p-2.5 rounded-lg bg-teal-950/40 border-l-4 border-teal-500 text-xs text-teal-200">
            {line.replace("> ", "")}
          </div>
        );
      }
      if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
        return (
          <div key={idx} className="font-mono text-xs text-slate-300 bg-slate-950/60 px-2 py-0.5 border-x border-slate-800">
            {line}
          </div>
        );
      }
      if (line.trim() === "") {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p key={idx} className="text-xs sm:text-sm text-slate-200 leading-relaxed my-1">
          {line}
        </p>
      );
    });
  };

  const getCategoryIcon = (catId) => {
    switch (catId) {
      case "detailing": return <Stethoscope size={14} className="text-teal-400" />;
      case "dcr": return <ClipboardList size={14} className="text-emerald-400" />;
      case "tour_plan": return <MapPin size={14} className="text-indigo-400" />;
      case "tva": return <Target size={14} className="text-amber-400" />;
      case "rcpa": return <Pill size={14} className="text-rose-400" />;
      case "coaching": return <Users size={14} className="text-cyan-400" />;
      case "query": return <Search size={14} className="text-violet-400" />;
      default: return <Sparkles size={14} className="text-teal-400" />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden transition-all duration-300">
        {/* Top Navbar */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/20">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Pharma-Agent CRM
                </h1>
                <span className="px-2 py-0.5 text-[11px] font-semibold bg-teal-500/20 text-teal-400 border border-teal-500/30 rounded-full flex items-center gap-1">
                  <Bot size={12} /> AI LLM Enabled
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Autonomous Field Force Intelligence, DCR Voice Synthesizer & Detailing Engine
              </p>
            </div>
          </div>

          {/* Top Actions */}
          <div className="flex items-center gap-2.5">
            {/* Active Model Pill */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>
                {agentConfig.provider === "gemini"
                  ? `Gemini (${agentConfig.model})`
                  : agentConfig.provider === "openai"
                  ? `OpenAI (${agentConfig.model})`
                  : "PharmaBrain Local Domain Engine"}
              </span>
            </div>

            <button
              onClick={() => setIsPromptsMinimized(!isPromptsMinimized)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition ${
                !isPromptsMinimized
                  ? "text-teal-300 bg-teal-950/60 border-teal-700/70"
                  : "text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border-slate-700"
              }`}
              title={isPromptsMinimized ? "Expand Prompts Library" : "Minimize Prompts Library"}
            >
              {isPromptsMinimized ? <PanelRightOpen size={15} /> : <PanelRightClose size={15} />}
              <span className="hidden sm:inline">Prompts</span>
            </button>

            <button
              onClick={handleOpenKbModal}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
              title="Upload Company & Medicine Policies (RAG Knowledge Base)"
            >
              <BookOpen size={15} />
              <span className="hidden sm:inline">Knowledge Base</span>
            </button>

            <button
              onClick={() => setShowConfigModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
              title="Configure LLM & API Keys"
            >
              <Settings size={15} />
              <span className="hidden sm:inline">AI Settings</span>
            </button>

            <button
              onClick={handleClearChat}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition"
              title="Clear chat history"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </header>

        {/* Action Notice Bar */}
        {actionNotice && (
          <div
            className={`px-6 py-2.5 text-xs font-semibold flex items-center justify-between ${
              actionNotice.type === "success"
                ? "bg-emerald-950/80 border-b border-emerald-800 text-emerald-300"
                : "bg-rose-950/80 border-b border-rose-800 text-rose-300"
            }`}
          >
            <span>{actionNotice.message}</span>
            <button onClick={() => setActionNotice(null)} className="text-slate-400 hover:text-white">
              ✕
            </button>
          </div>
        )}

        {/* Content Body: Split View (Chat Console 60% + Prompts Help Facility 40%) */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* LEFT: Conversation & Execution Console */}
          <div className="flex-1 min-w-0 flex flex-col h-full bg-slate-950/70 border-r border-slate-800/80 overflow-hidden">
            {/* Quick Prompt Pill Strip */}
            <div className="px-5 py-2.5 bg-slate-900/60 border-b border-slate-800/60 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
                <Sparkles size={12} className="text-teal-400" /> Quick Prompts:
              </span>
              <button
                onClick={() =>
                  handleSendPrompt(
                    "Met Dr. Arun Sharma at 11am, detailed Cardio-50, gave 2 sample strips, promised 10 patient prescriptions this week. Visited Apollo Pharmacy nearby, booked 15 boxes POB."
                  )
                }
                className="px-2.5 py-1 rounded-md bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 whitespace-nowrap transition active:scale-95"
              >
                🎤 Parse Voice Note to DCR
              </button>
              <button
                onClick={() =>
                  handleSendPrompt(
                    "Generate a 90 second scientific detailing pitch for Dr. Arun Sharma (Cardiology) on Cardio-50 addressing price objection against generics."
                  )
                }
                className="px-2.5 py-1 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 whitespace-nowrap transition active:scale-95"
              >
                🩺 Cardiology Pitch
              </button>
              <button
                onClick={() =>
                  handleSendPrompt(
                    "My monthly target is ₹2,50,000 and current achievement is ₹1,75,000 with 8 days left. Diagnose shortfall run rate."
                  )
                }
                className="px-2.5 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 whitespace-nowrap transition active:scale-95"
              >
                🎯 TVA Shortfall Run Rate
              </button>
              <button
                onClick={() =>
                  handleSendPrompt(
                    "Create an optimized 5-day tour plan beat route for South Territory balancing Category A doctors."
                  )
                }
                className="px-2.5 py-1 rounded-md bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 whitespace-nowrap transition active:scale-95"
              >
                🗺️ Tour Route Optimizer
              </button>
            </div>

            {/* Chat Stream */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {messages.map((m) => {
                const isUser = m.sender === "user";
                return (
                  <div
                    key={m.id}
                    className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto justify-end" : "mr-auto"}`}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
                        <Bot size={18} />
                      </div>
                    )}

                    <div
                      className={`relative rounded-2xl px-4 py-3 sm:px-5 sm:py-4 shadow-lg text-sm ${
                        isUser
                          ? "bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-tr-none ml-10"
                          : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none mr-10"
                      }`}
                    >
                      {/* Model & Timestamp Subtitle */}
                      <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-white/10 text-[11px] text-slate-400">
                        <span className="font-semibold text-teal-400">
                          {isUser ? "You" : m.model_used || "PharmaBrain Agent"}
                        </span>
                        <span>{new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      </div>

                      {/* Message Content */}
                      <div className="prose prose-invert max-w-none text-xs sm:text-sm">
                        {isUser ? m.message : renderFormattedMarkdown(m.message)}
                      </div>

                      {/* Interactive Action Widget */}
                      {m.action_data && (
                        <div className="mt-3.5 pt-3 border-t border-slate-800 space-y-2.5">
                          {(m.action_data.type === "multi_action" && Array.isArray(m.action_data.actions)
                            ? m.action_data.actions
                            : [m.action_data]
                          ).map((act, actIdx) => {
                            const actKey = `${m.id}_${actIdx}`;
                            return (
                              <div key={actKey} className="space-y-2">
                                {act.summary && (
                                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                                    <div className="text-[11px] font-bold text-teal-400 uppercase tracking-wider mb-1">
                                      {act.title || "Action Preview"}
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                                      {Object.entries(act.summary).map(([k, v]) => (
                                        <div key={k} className="text-slate-300">
                                          <span className="text-slate-500">{k}:</span>{" "}
                                          <span className="font-medium text-slate-100">{String(v)}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {["generic_crud", "dcr_entry", "tour_plan_visit", "sample_entry"].includes(act.type) &&
                                  act.payload && Object.keys(act.payload).length > 0 && (
                                  confirmedMsgIds[actKey] ? (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                                      <CheckCircle2 size={14} />
                                      <span>{confirmedMsgIds[actKey]}</span>
                                    </span>
                                  ) : (
                                    <button
                                      onClick={() => handleApplyAgentAction(act, actKey)}
                                      className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition active:scale-95"
                                    >
                                      <CheckCircle2 size={14} />
                                      <span>{act.action_label || "Confirm & Execute"}</span>
                                    </button>
                                  )
                                )}
                              </div>
                            );
                          })}

                          <div className="flex flex-wrap items-center justify-between gap-2">
                            {m.action_data.type === "copy_pitch" && (
                              <button
                                onClick={() => copyToClipboard(m.message, m.id)}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 text-xs font-semibold transition"
                              >
                                {copiedId === m.id ? <Check size={14} /> : <Copy size={14} />}
                                <span>{copiedId === m.id ? "Copied Script!" : "Copy Pitch Script"}</span>
                              </button>
                            )}

                            <button
                              onClick={() => copyToClipboard(m.message, m.id + "_text")}
                              className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 ml-auto"
                            >
                              <Copy size={12} /> Copy
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-teal-400 shrink-0 shadow-md">
                        <UserIcon size={16} />
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <div className="flex gap-3 max-w-xl mr-auto">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center text-white shrink-0 animate-pulse">
                    <Bot size={18} />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none px-4 py-3 text-xs text-teal-300 flex items-center gap-2.5">
                    <RefreshCw size={14} className="animate-spin text-teal-400" />
                    <span>PharmaBrain Agent analyzing CRM context & formulating response...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Prompt Input Box */}
            <div className="p-4 bg-slate-900/90 border-t border-slate-800">
              {/* Live Voice Dictation Status Banner */}
              {isListening && (
                <div className="mb-2.5 px-3.5 py-2 rounded-xl bg-rose-950/70 border border-rose-800/80 flex items-center justify-between text-xs text-rose-300 animate-pulse">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                    <Volume2 size={15} className="text-rose-400" />
                    <span className="font-semibold">
                      Listening to your voice... Speak your prompt or field note!
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleStopAndSend}
                      disabled={!inputPrompt.trim()}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] shadow transition active:scale-95 flex items-center gap-1 disabled:opacity-50"
                    >
                      <Send size={12} />
                      <span>Stop & Submit</span>
                    </button>
                    <button
                      onClick={stopListening}
                      className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px]"
                    >
                      Done Speaking
                    </button>
                  </div>
                </div>
              )}

              {/* Speech Error / Hardware Alert */}
              {speechError && (
                <div className="mb-2.5 p-2.5 px-3.5 rounded-xl bg-amber-950/70 border border-amber-800/80 text-[11px] text-amber-200 flex items-center justify-between shadow-sm animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={14} className="text-amber-400 shrink-0" />
                    <span>⚠️ {speechError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenVoiceModal}
                    className="ml-3 shrink-0 px-2.5 py-1 rounded-lg bg-amber-900/90 hover:bg-amber-800 text-amber-100 font-bold transition flex items-center gap-1.5 shadow"
                  >
                    <Sparkles size={12} className="text-amber-300" />
                    <span>Voice Presets & Audio</span>
                  </button>
                </div>
              )}

              <div className={`relative rounded-2xl bg-slate-950 border transition shadow-inner ${
                isListening ? "border-rose-500 ring-2 ring-rose-500/20" : "border-slate-700/80 focus-within:border-teal-500"
              }`}>
                <textarea
                  rows={2}
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      if (isListening) stopListening();
                      handleSendPrompt();
                    }
                  }}
                  placeholder={
                    isListening
                      ? "Listening... Your spoken words appear here in real time..."
                      : "Ask Pharma AI Copilot, dictate field notes via microphone, request detailing pitch, or audit targets..."
                  }
                  className="w-full bg-transparent p-3.5 pr-36 text-xs sm:text-sm text-slate-200 focus:outline-none resize-none placeholder-slate-500"
                />

                <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
                  {/* Real Voice Dictation Button */}
                  <button
                    onClick={handleVoiceButtonClick}
                    type="button"
                    className={`p-2 rounded-xl transition ${
                      isListening
                        ? "bg-rose-600 text-white shadow-lg shadow-rose-500/40 animate-pulse"
                        : "text-slate-400 hover:text-teal-400 hover:bg-slate-800"
                    }`}
                    title={isListening ? "Click to stop listening" : "Click to speak prompt via microphone"}
                  >
                    {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                  </button>

                  {/* Voice Hub Button (Presets, Upload & Live Tester) */}
                  <button
                    onClick={handleOpenVoiceModal}
                    type="button"
                    className="p-2 text-slate-400 hover:text-teal-300 hover:bg-slate-800 rounded-xl transition"
                    title="Open Voice Hub: Presets, Audio File Upload & Live Mic"
                  >
                    <Volume2 size={16} />
                  </button>

                  {/* Sample Voice Simulation Button */}
                  <button
                    onClick={simulateVoiceDictation}
                    type="button"
                    className="p-2 text-slate-500 hover:text-amber-400 hover:bg-slate-800 rounded-xl transition"
                    title="Insert Sample Voice Field Note"
                  >
                    <Wand2 size={15} />
                  </button>

                  {/* Send Button */}
                  <button
                    onClick={() => {
                      if (isListening) stopListening();
                      handleSendPrompt();
                    }}
                    disabled={loading || !inputPrompt.trim()}
                    className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20 disabled:opacity-40 disabled:pointer-events-none transition active:scale-95"
                    title="Send Prompt (Enter)"
                  >
                    <Send size={15} />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 px-1 text-[11px] text-slate-400">
                <span>Press Enter to send, Shift + Enter for new line</span>
                <span className="flex items-center gap-1">
                  <Shield size={12} className="text-teal-400" /> Grounded in CRM Database
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Prompts Help List & Library Facility (Minimizable) */}
          {isPromptsMinimized ? (
            <div
              onClick={() => setIsPromptsMinimized(false)}
              className="hidden lg:flex w-11 h-full flex-col items-center py-4 gap-3 bg-slate-900/70 border-l border-slate-800/80 cursor-pointer hover:bg-slate-900 transition group"
              title="Expand Pharma Prompts Library"
            >
              <button
                type="button"
                className="p-2 rounded-lg bg-slate-800 text-teal-400 group-hover:bg-teal-600 group-hover:text-white transition"
              >
                <PanelRightOpen size={16} />
              </button>
              <span
                className="text-[11px] font-semibold text-slate-400 group-hover:text-slate-200 tracking-wider uppercase select-none"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Prompts Library
              </span>
            </div>
          ) : (
          <div className="w-full lg:w-[440px] xl:w-[480px] h-full flex flex-col bg-slate-900/50 border-l border-slate-800/80 overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Bookmark className="text-teal-400" size={17} />
                  Pharma Prompts Library
                </h2>
                <p className="text-[11px] text-slate-400">Curated prompts facility for Field Force</p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setShowAddPromptModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition active:scale-95"
                >
                  <Plus size={14} /> Add Prompt
                </button>
                <button
                  onClick={() => setIsPromptsMinimized(true)}
                  className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
                  title="Minimize Prompts Library"
                >
                  <Minus size={15} />
                </button>
              </div>
            </div>

            {/* Search & Role Filters */}
            <div className="p-3 bg-slate-950/60 border-b border-slate-800/80 space-y-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search prompts by keyword, drug, or role..."
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-teal-500 placeholder-slate-500"
                />
              </div>

              {/* Role Filter Badges */}
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="text-slate-400 mr-1">Role:</span>
                {["all", "mr", "asm", "rm"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setActiveRole(r)}
                    className={`px-2 py-0.5 rounded-md font-medium uppercase transition ${
                      activeRole === r
                        ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {r}
                  </button>
                ))}

                <button
                  onClick={() => setOnlyFavorites(!onlyFavorites)}
                  className={`ml-auto px-2 py-0.5 rounded-md text-[11px] flex items-center gap-1 transition ${
                    onlyFavorites
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <BookmarkCheck size={12} /> Favorites
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="px-3 py-2 border-b border-slate-800 bg-slate-900/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-2.5 py-1 rounded-lg text-xs whitespace-nowrap transition ${
                  activeTab === "all"
                    ? "bg-teal-500 text-white font-semibold shadow"
                    : "bg-slate-800/80 text-slate-400 hover:text-white"
                }`}
              >
                All ({promptsList.length})
              </button>
              {categories
                .filter((c) => c.id !== "all")
                .map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs whitespace-nowrap flex items-center gap-1.5 transition ${
                      activeTab === cat.id
                        ? "bg-teal-500 text-white font-semibold shadow"
                        : "bg-slate-800/80 text-slate-400 hover:text-white"
                    }`}
                  >
                    {getCategoryIcon(cat.id)}
                    <span>{cat.label}</span>
                  </button>
                ))}
            </div>

            {/* Prompts Cards List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {promptsList.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs">
                  <HelpCircle size={32} className="mx-auto mb-2 opacity-50" />
                  No prompts found matching your criteria.
                </div>
              ) : (
                promptsList.map((p) => {
                  return (
                    <div
                      key={p.id}
                      className="group bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 rounded-xl p-3.5 transition shadow-sm hover:shadow-teal-500/5"
                    >
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="p-1 rounded bg-slate-800 text-slate-300">
                            {getCategoryIcon(p.category)}
                          </span>
                          <h3 className="text-xs font-semibold text-white group-hover:text-teal-300 transition line-clamp-1">
                            {p.title}
                          </h3>
                        </div>

                        <button
                          onClick={(e) => handleToggleFavorite(p.id, e)}
                          className={`p-1 rounded transition ${
                            p.is_favorite
                              ? "text-amber-400 hover:text-amber-300"
                              : "text-slate-500 hover:text-slate-300"
                          }`}
                          title="Favorite"
                        >
                          <Bookmark size={14} className={p.is_favorite ? "fill-amber-400" : ""} />
                        </button>
                      </div>

                      {/* Description */}
                      <p className="text-[11px] text-slate-400 line-clamp-2 mb-2.5 leading-relaxed">
                        {p.description}
                      </p>

                      {/* Template Preview with highlighted variables */}
                      <div className="bg-slate-950 p-2 rounded-lg text-[11px] font-mono text-slate-400 line-clamp-2 border border-slate-800/60 mb-3">
                        {p.prompt_text}
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60 text-xs">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase font-semibold">
                          Role: {p.target_role}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => copyToClipboard(p.prompt_text, p.id)}
                            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
                            title="Copy prompt text"
                          >
                            {copiedId === p.id ? (
                              <Check size={14} className="text-emerald-400" />
                            ) : (
                              <Copy size={14} />
                            )}
                          </button>

                          <button
                            onClick={() => setSelectedPromptForModal(p)}
                            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/30 text-xs font-semibold transition active:scale-95"
                          >
                            <span>Use Prompt</span>
                            <ArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          )}
        </div>
      </div>

      {/* Parameter Fill Modal */}
      <PromptFillerModal
        isOpen={!!selectedPromptForModal}
        prompt={selectedPromptForModal}
        onClose={() => setSelectedPromptForModal(null)}
        onExecute={(resolvedText, meta) => handleSendPrompt(resolvedText, meta)}
        onInsertOnly={(resolvedText) => setInputPrompt(resolvedText)}
      />

      {/* Knowledge Base (RAG) Modal */}
      {showKbModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl p-6 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BookOpen size={18} className="text-teal-400" />
                Company &amp; Medicine Knowledge Base (RAG)
              </h3>
              <button onClick={() => setShowKbModal(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleKbSubmit} className="space-y-3 border-b border-slate-800 pb-4 mb-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "upload", label: "Upload PDF / TXT", icon: Upload },
                  { id: "url", label: "Import URL", icon: Link2 },
                  { id: "text", label: "Paste Policy Text", icon: FileText },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      onClick={() => setKbForm({ ...kbForm, source_type: tab.id })}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                        kbForm.source_type === tab.id
                          ? "bg-teal-600/20 text-teal-300 border-teal-500/60"
                          : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                      }`}
                    >
                      <Icon size={13} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Document Title (optional for file/URL)"
                  value={kbForm.title}
                  onChange={(e) => setKbForm({ ...kbForm, title: e.target.value })}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                />
                <select
                  value={kbForm.category}
                  onChange={(e) => setKbForm({ ...kbForm, category: e.target.value })}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="company_policy">Company Policy</option>
                  <option value="medicine_policy">Medicine Policy</option>
                  <option value="product_monograph">Product Monograph</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {kbForm.source_type === "upload" && (
                <input
                  type="file"
                  accept=".pdf,.txt,.md,.csv"
                  onChange={(e) => setKbForm({ ...kbForm, file: e.target.files?.[0] || null })}
                  className="w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-slate-700 file:text-white hover:file:bg-slate-600"
                />
              )}

              {kbForm.source_type === "url" && (
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      required
                      placeholder="https://example.com/about"
                      value={kbForm.url}
                      onChange={(e) => setKbForm({ ...kbForm, url: e.target.value })}
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setKbForm({
                          ...kbForm,
                          title: kbForm.title || "Synchem Labs About",
                          url: "https://synchemlabs.com/index.php#about",
                        })
                      }
                      className="px-2.5 py-1.5 text-[11px] bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 rounded-lg"
                    >
                      Use Synchem URL
                    </button>
                  </div>
                </div>
              )}

              {kbForm.source_type === "text" && (
                <textarea
                  rows={4}
                  required
                  placeholder="Paste company policy, medicine guidelines, or SOP text here..."
                  value={kbForm.content}
                  onChange={(e) => setKbForm({ ...kbForm, content: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                />
              )}

              <button
                type="submit"
                disabled={kbUploading}
                className="w-full py-2 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-xs font-semibold rounded-lg transition"
              >
                {kbUploading ? "Indexing & Generating Gemini Embeddings..." : "Add to Knowledge Base"}
              </button>
            </form>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Indexed Documents ({kbDocs.length})
              </div>
              {kbLoading ? (
                <p className="text-xs text-slate-400 py-4 text-center">Loading documents...</p>
              ) : kbDocs.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  No documents uploaded yet. Upload a PDF/TXT, paste policy text, or import a URL above.
                </p>
              ) : (
                kbDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between bg-slate-800/70 border border-slate-700/70 rounded-lg px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">{doc.title}</p>
                      <p className="text-[11px] text-slate-400">
                        {doc.category} • {doc.source_type} • {doc.chunk_count} chunks
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteKbDoc(doc.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded-md transition"
                      title="Delete document"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI LLM Settings Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Settings size={18} className="text-teal-400" />
                AI LLM Provider Settings
              </h3>
              <button
                onClick={() => setShowConfigModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveConfig} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  AI Provider Engine:
                </label>
                <select
                  value={agentConfig.provider}
                  onChange={(e) => {
                    const nextProv = e.target.value;
                    const defaultModel =
                      nextProv === "gemini"
                        ? "gemini-2.5-flash-lite"
                        : nextProv === "openai"
                        ? "gpt-4o-mini"
                        : agentConfig.model;
                    setConfigTestResult(null);
                    setAgentConfig({ ...agentConfig, provider: nextProv, model: defaultModel, api_key: "" });
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
                >
                  <option value="builtin">PharmaBrain Local Domain Engine (Default - No Key Needed)</option>
                  <option value="gemini">Google AI Studio (Gemma 4 31B / Gemini Models)</option>
                  <option value="openai">OpenAI API (GPT-4o Mini / GPT-4o)</option>
                </select>
                <p className="text-[11px] text-slate-400 mt-1">
                  Keys are stored encrypted per company &amp; provider. Switching providers preserves saved keys.
                </p>
              </div>

              {agentConfig.provider !== "builtin" && (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-slate-300 font-semibold">
                        API Key (Encrypted Vault):
                      </label>
                      {agentConfig.vault_status?.[agentConfig.provider]?.configured && (
                        <span className="text-[10px] text-emerald-400 font-mono">
                          Saved: {agentConfig.vault_status[agentConfig.provider].masked_key}
                        </span>
                      )}
                    </div>
                    <input
                      type="password"
                      value={agentConfig.api_key || ""}
                      onChange={(e) => setAgentConfig({ ...agentConfig, api_key: e.target.value })}
                      placeholder={
                        agentConfig.vault_status?.[agentConfig.provider]?.masked_key
                          ? "Leave blank to keep saved key, or paste new key..."
                          : "Enter your API Key..."
                      }
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Model Identifier:
                    </label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {(agentConfig.provider === "gemini"
                        ? ["gemini-2.5-flash-lite", "gemma-4-31b-it", "gemini-2.5-flash"]
                        : ["gpt-4o-mini", "gpt-4o"]
                      ).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAgentConfig({ ...agentConfig, model: preset })}
                          className={`px-2 py-1 rounded text-[11px] font-mono border transition ${
                            agentConfig.model === preset
                              ? "bg-teal-500/20 border-teal-500 text-teal-300"
                              : "bg-slate-950 border-slate-700 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={agentConfig.model || ""}
                      onChange={(e) => setAgentConfig({ ...agentConfig, model: e.target.value })}
                      placeholder={
                        agentConfig.provider === "gemini" ? "gemma-4-31b-it" : "gpt-4o-mini"
                      }
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500 font-mono"
                    />
                  </div>

                  {configTestResult && (
                    <div
                      className={`p-2.5 rounded-lg text-[11px] border ${
                        configTestResult.success
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                          : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                      }`}
                    >
                      {configTestResult.message}
                    </div>
                  )}
                </>
              )}

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                {agentConfig.provider !== "builtin" ? (
                  <button
                    type="button"
                    onClick={handleTestConfig}
                    disabled={testingConfig}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold rounded-lg border border-slate-700 disabled:opacity-50"
                  >
                    {testingConfig ? "Testing..." : "Test Connection"}
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowConfigModal(false)}
                    className="px-4 py-2 text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-lg shadow"
                  >
                    Save Configuration
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Custom Prompt Modal */}
      {showAddPromptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus size={18} className="text-teal-400" />
                Add Custom Pharma Prompt
              </h3>
              <button
                onClick={() => setShowAddPromptModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNewPrompt} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Prompt Title *</label>
                <input
                  type="text"
                  required
                  value={newPrompt.title}
                  onChange={(e) => setNewPrompt({ ...newPrompt, title: e.target.value })}
                  placeholder="e.g. Diabetology SGLT2 Detailing Pitch"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category *</label>
                  <select
                    value={newPrompt.category}
                    onChange={(e) => setNewPrompt({ ...newPrompt, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
                  >
                    <option value="detailing">Doctor Detailing & Pitch</option>
                    <option value="dcr">Voice & DCR Parsing</option>
                    <option value="tour_plan">Tour & Beat Planning</option>
                    <option value="tva">TVA & Sales Targets</option>
                    <option value="rcpa">Chemist RCPA & Intel</option>
                    <option value="coaching">ASM Coaching</option>
                    <option value="query">CRM Data Insights</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Role</label>
                  <select
                    value={newPrompt.target_role}
                    onChange={(e) => setNewPrompt({ ...newPrompt, target_role: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
                  >
                    <option value="all">All Roles</option>
                    <option value="mr">Medical Rep (MR)</option>
                    <option value="asm">Area Sales Manager (ASM)</option>
                    <option value="rm">Regional Manager (RM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Short Description</label>
                <input
                  type="text"
                  value={newPrompt.description}
                  onChange={(e) => setNewPrompt({ ...newPrompt, description: e.target.value })}
                  placeholder="Explains what this prompt accomplishes..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Prompt Template * <span className="text-teal-400 font-normal">(use {"{{variable_name}}"} for placeholders)</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={newPrompt.prompt_text}
                  onChange={(e) => setNewPrompt({ ...newPrompt, prompt_text: e.target.value })}
                  placeholder="Detail {{product}} to Dr. {{doctor_name}} focusing on..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500 font-mono"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddPromptModal(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-lg shadow"
                >
                  Save Prompt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Voice Hub Modal (Live Mic, Voice Presets & Phone Audio Upload) */}
      <VoiceInputModal
        isOpen={showVoiceModal}
        onClose={() => setShowVoiceModal(false)}
        defaultTab="presets"
        initialContext="Pharma Agent Main Input"
        onApplyTranscript={(text) => {
          stopListening();
          setInputPrompt(text);
        }}
      />
    </div>
  );
}
