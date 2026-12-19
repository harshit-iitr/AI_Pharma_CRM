import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight, Command } from "lucide-react";

const JUMP_ITEMS = [
  { label: "AI Agent Command Center", group: "Command Center", path: "/dashboard", shortcut: "G A" },
  { label: "Pharma Overview", group: "Command Center", path: "/pharma-dashboard", shortcut: "G O" },
  { label: "Doctors & Chemists", group: "Field & CRM", path: "/pharma/people", shortcut: "G P" },
  { label: "Daily Calls (DCR)", group: "Field & CRM", path: "/pharma/dcr", shortcut: "G D" },
  { label: "Tour & Follow-ups", group: "Field & CRM", path: "/pharma/tour-plans", shortcut: "G T" },
  { label: "Targets (TVA)", group: "Field & CRM", path: "/pharma/targets", shortcut: "G V" },
  { label: "Products & Masters", group: "Catalog & Knowledge", path: "/pharma/masters", shortcut: "G M" },
  { label: "Knowledge Base (RAG Docs)", group: "Catalog & Knowledge", path: "/pharma/agent", shortcut: "G K" },
  { label: "Reports", group: "Workspace", path: "/reports", shortcut: "G R" },
  { label: "Users", group: "Workspace", path: "/users", shortcut: "G U" },
  { label: "Settings", group: "Workspace", path: "/settings", shortcut: "G S" },
];

function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
        else window.dispatchEvent(new CustomEvent("open-cmd-palette"));
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = JUMP_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    setQuery("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#111318] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[rgba(255,255,255,0.07)] px-4 py-3">
          <Search size={15} className="text-[#A1A1AA]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered[0]) handleSelect(filtered[0].path);
            }}
            placeholder="Jump to workspace, DCR, doctors, or RAG docs..."
            className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder-[#A1A1AA] outline-none"
          />
          <kbd className="inline-flex items-center gap-0.5 rounded border border-[rgba(255,255,255,0.07)] bg-[#181B22] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[rgba(255,255,255,0.04)]">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[#A1A1AA]">
              No matching routes.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleSelect(item.path)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-[#181B22] transition-colors"
              >
                <div>
                  <div className="text-xs font-medium text-[#F4F4F5]">{item.label}</div>
                  <div className="text-[10px] text-[#A1A1AA]">{item.group}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-[#A1A1AA]">{item.shortcut}</span>
                  <ArrowRight size={12} className="text-[#A1A1AA]" />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[rgba(255,255,255,0.07)] bg-[#090A0D] px-4 py-2 font-mono text-[10px] text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1">
            <Command size={11} /> K to toggle
          </span>
          <span>Enter to open</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
