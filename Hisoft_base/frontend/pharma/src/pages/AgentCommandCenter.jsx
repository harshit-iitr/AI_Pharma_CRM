import { useEffect, useRef, useState } from "react";
import {
  Send,
  Mic,
  MicOff,
  ChevronDown,
  ChevronRight,
  Check,
  X,
  Pencil,
  BookOpen,
  Trash2,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import TelemetryStrip from "../components/TelemetryStrip";
import api from "../api/axios";
import useSpeechRecognition from "../utils/useSpeechRecognition";

const QUICK_CHIPS = [
  "Show overdue Tier-A doctors",
  "Log Dr. Kulkarni call with 3 Cardiovas-40 samples",
  "Check Schedule H sample policy",
  "Show monthly TVA gap for Indore Metro",
];

function AgentCommandCenter() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [expandedTraces, setExpandedTraces] = useState({});
  const [actionStatus, setActionStatus] = useState({}); // msgId -> 'approved' | 'discarded'
  const [editingAction, setEditingAction] = useState(null); // { msgId, jsonText }
  const [policyDrawerOpen, setPolicyDrawerOpen] = useState(false);
  const [kbDocs, setKbDocs] = useState([]);
  const [loadingKb, setLoadingKb] = useState(false);

  const bottomRef = useRef(null);

  const { isListening, transcript, startListening, stopListening, isSupported } =
    useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  useEffect(() => {
    api
      .get("/pharma/agent/messages")
      .then((res) => {
        if (Array.isArray(res.data)) setMessages(res.data);
        else if (Array.isArray(res.data?.messages)) setMessages(res.data.messages);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const openPolicyDrawer = () => {
    setPolicyDrawerOpen(true);
    setLoadingKb(true);
    api
      .get("/pharma/agent/kb")
      .then((res) => {
        const docs = Array.isArray(res.data) ? res.data : res.data?.documents || [];
        setKbDocs(docs);
      })
      .catch(() => setKbDocs([]))
      .finally(() => setLoadingKb(false));
  };

  const handleSend = async (overridePrompt = null) => {
    const prompt = (overridePrompt ?? input).trim();
    if (!prompt || sending) return;

    if (!overridePrompt) setInput("");
    const userMsg = {
      id: Date.now(),
      sender: "user",
      message: prompt,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);

    try {
      const res = await api.post(
        "/pharma/agent/chat",
        { prompt, session_id: "session_user" },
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
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          sender: "assistant",
          message:
            err.response?.data?.message ||
            "Unable to reach Hyper Info Soft Pharma AI. Check backend connection.",
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await api.delete("/pharma/agent/messages");
      setMessages([]);
    } catch {
      // ignore
    }
  };

  const handleApproveAction = async (actionData, msgId, customPayload = null) => {
    try {
      const payload = customPayload || actionData.payload || {};
      const actionType = actionData.type || "dcr_entry";
      const res = await api.post("/pharma/agent/apply-action", {
        action_type: actionType,
        payload,
      });
      if (res.data?.success) {
        setActionStatus((prev) => ({ ...prev, [msgId]: "approved" }));
        setEditingAction(null);
        window.dispatchEvent(
          new CustomEvent("show-toast", {
            detail: { message: res.data.message || "CRM updated.", type: "success" },
          })
        );
      }
    } catch (err) {
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: {
            message: err.response?.data?.message || "Failed to apply CRM write.",
            type: "error",
          },
        })
      );
    }
  };

  const toggleTrace = (id) =>
    setExpandedTraces((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#F4F4F5] flex">
      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Single Hairline-Separated Top Telemetry Strip */}
        <TelemetryStrip onMetricClick={(prompt) => handleSend(prompt)} />

        {/* Command Center Main Column */}
        <main className="flex-1 flex flex-col mx-auto w-full max-w-4xl px-4 sm:px-6 py-6">
          {/* Header Row */}
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] pb-4">
            <div>
              <h1 className="text-base font-medium tracking-[-0.015em] text-[#F4F4F5]">
                Pharma AI Command Center
              </h1>
              <p className="mt-0.5 text-xs text-[#A1A1AA]/80">
                Query CRM records, draft DCRs, and verify Schedule H policies.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openPolicyDrawer}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-[#A1A1AA] hover:bg-[#111318] hover:text-[#F4F4F5] transition-colors"
              >
                <BookOpen size={13} className="text-[#10B981]/80" />
                <span>RAG Policies</span>
              </button>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs text-[#A1A1AA]/70 hover:bg-[#111318] hover:text-[#F4F4F5] transition-colors"
                  title="Clear conversation"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Quiet Quick-Action Suggestions */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleSend(chip)}
                className="rounded-md bg-[#111318]/70 px-3 py-1.5 text-xs text-[#A1A1AA] hover:bg-[#181B22] hover:text-[#F4F4F5] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto py-6 space-y-6">
            {messages.length === 0 && (
              <div className="py-10 text-xs text-[#A1A1AA]/75">
                Ready. Ask about overdue Tier-A doctors (e.g. Dr. Kulkarni), Schedule H sample caps, or territory TVA.
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              const hasProposal =
                !isUser && msg.action_data && typeof msg.action_data === "object";
              const status = actionStatus[msg.id];
              const isEditing = editingAction?.msgId === msg.id;
              const traceOpen = !!expandedTraces[msg.id];
              const citesPolicy =
                !isUser &&
                (msg.message?.includes("HIS-POL-2026") ||
                  msg.message?.toLowerCase().includes("schedule h") ||
                  msg.message?.toLowerCase().includes("policy"));

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] text-sm leading-relaxed ${
                      isUser
                        ? "rounded-lg bg-[#111318] px-3.5 py-2.5 text-[#F4F4F5]"
                        : "px-1 py-1 text-[#E4E4E7]"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.message}</div>

                    {/* Clickable RAG Citation Link */}
                    {citesPolicy && (
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={openPolicyDrawer}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]/90 hover:text-[#10B981] hover:underline transition-colors"
                        >
                          HIS-POL-2026 · View SOP
                        </button>
                      </div>
                    )}

                    {/* Collapsible Monospace Tool / Model Trace */}
                    {!isUser && (msg.model_used || msg.action_type) && (
                      <div className="mt-2.5">
                        <button
                          type="button"
                          onClick={() => toggleTrace(msg.id)}
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A1A1AA] hover:text-[#F4F4F5]"
                        >
                          {traceOpen ? (
                            <ChevronDown size={12} />
                          ) : (
                            <ChevronRight size={12} />
                          )}
                          <span>tool_trace</span>
                        </button>
                        {traceOpen && (
                          <pre className="mt-2 rounded bg-[#090A0D] border border-[rgba(255,255,255,0.07)] p-2.5 font-mono text-[11px] text-[#A1A1AA] overflow-x-auto">
                            {JSON.stringify(
                              {
                                agent: "hyper-info-soft-pharma-ai",
                                action_type: msg.action_type || "chat",
                                action_data: msg.action_data || null,
                              },
                              null,
                              2
                            )}
                          </pre>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Structured Diff-Style Inline Approval Card */}
                  {hasProposal && (
                    <div className="mt-3 w-full max-w-[88%] rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#111318] p-4">
                      <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.07)] pb-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#10B981]">
                          Proposed CRM Write · {msg.action_data.type || "mutation"}
                        </span>
                        {status && (
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                              status === "approved"
                                ? "border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]"
                                : "border-[rgba(255,255,255,0.07)] text-[#A1A1AA]"
                            }`}
                          >
                            {status.toUpperCase()}
                          </span>
                        )}
                      </div>

                      {isEditing ? (
                        <textarea
                          rows={5}
                          value={editingAction.jsonText}
                          onChange={(e) =>
                            setEditingAction({
                              msgId: msg.id,
                              jsonText: e.target.value,
                            })
                          }
                          className="mt-3 w-full rounded bg-[#090A0D] border border-[rgba(255,255,255,0.07)] p-2.5 font-mono text-xs text-[#F4F4F5] outline-none"
                        />
                      ) : (
                        <div className="mt-3 space-y-1 font-mono text-xs">
                          {Object.entries(msg.action_data.payload || {}).map(
                            ([k, v]) => (
                              <div key={k} className="flex gap-2">
                                <span className="text-[#10B981]">+ {k}:</span>
                                <span className="text-[#F4F4F5] break-all">
                                  {typeof v === "object" ? JSON.stringify(v) : String(v)}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      )}

                      {!status && (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (isEditing) {
                                try {
                                  const parsed = JSON.parse(editingAction.jsonText);
                                  handleApproveAction(msg.action_data, msg.id, parsed);
                                } catch {
                                  window.dispatchEvent(
                                    new CustomEvent("show-toast", {
                                      detail: { message: "Invalid JSON payload", type: "error" },
                                    })
                                  );
                                }
                              } else {
                                handleApproveAction(msg.action_data, msg.id);
                              }
                            }}
                            className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3 py-1.5 text-xs font-semibold text-[#090A0D] hover:bg-[#34D399] transition-colors"
                          >
                            <Check size={13} />
                            <span>Approve &amp; Write</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              isEditing
                                ? setEditingAction(null)
                                : setEditingAction({
                                    msgId: msg.id,
                                    jsonText: JSON.stringify(
                                      msg.action_data.payload || {},
                                      null,
                                      2
                                    ),
                                  })
                            }
                            className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(255,255,255,0.07)] bg-[#111318] px-3 py-1.5 text-xs text-[#F4F4F5] hover:bg-[#090A0D]"
                          >
                            <Pencil size={12} />
                            <span>{isEditing ? "Cancel Edit" : "Edit"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setActionStatus((prev) => ({
                                ...prev,
                                [msg.id]: "discarded",
                              }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(255,255,255,0.07)] bg-transparent px-3 py-1.5 text-xs text-[#A1A1AA] hover:text-[#F4F4F5]"
                          >
                            <X size={13} />
                            <span>Discard</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {sending && (
              <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#111318] px-4 py-3 font-mono text-xs text-[#A1A1AA] w-fit">
                Executing tool trace...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Bottom Prompt Input + Voice Mic */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="sticky bottom-0 bg-[#090A0D] pt-2 pb-4"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#111318] px-3 py-2 focus-within:border-[#10B981]">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Hyper Info Soft Pharma AI — e.g. 'Log Dr. Kulkarni call with 3 Cardiovas-40'..."
                className="flex-1 bg-transparent text-sm text-[#F4F4F5] placeholder-[#A1A1AA] outline-none"
              />
              {isSupported && (
                <button
                  type="button"
                  onClick={() => (isListening ? stopListening() : startListening())}
                  className={`rounded-md p-2 transition-colors ${
                    isListening
                      ? "bg-[#F59E0B]/20 text-[#F59E0B]"
                      : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                  title={isListening ? "Stop Voice Note" : "Voice Note"}
                >
                  {isListening ? <MicOff size={15} /> : <Mic size={15} />}
                </button>
              )}
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-1.5 text-xs font-semibold text-[#090A0D] hover:bg-[#34D399] disabled:opacity-40 transition-colors"
              >
                <Send size={13} />
                <span>Send</span>
              </button>
            </div>
          </form>
        </main>
      </div>

      {/* Slide-Over RAG Policy Drawer */}
      {policyDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60"
          onClick={() => setPolicyDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md h-full border-l border-[rgba(255,255,255,0.07)] bg-[#111318] p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.07)] pb-4">
              <div>
                <h2 className="text-sm font-semibold text-[#F4F4F5]">
                  RAG Policy &amp; Knowledge Base
                </h2>
                <p className="font-mono text-[10px] text-[#10B981]">
                  Grounded SOP Documents
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPolicyDrawerOpen(false)}
                className="rounded p-1 text-[#A1A1AA] hover:text-[#F4F4F5]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {loadingKb ? (
                <div className="font-mono text-xs text-[#A1A1AA]">Loading SOPs...</div>
              ) : kbDocs.length === 0 ? (
                <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#181B22] p-4 text-xs text-[#A1A1AA]">
                  No documents returned. Ensure HIS-POL-2026 is seeded in `pharma_kb_documents`.
                </div>
              ) : (
                kbDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#181B22] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#F4F4F5]">
                        {doc.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#10B981]">
                        {doc.category}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#A1A1AA]">
                      {doc.file_name || doc.source_type} · {doc.chunk_count} chunks
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AgentCommandCenter;
