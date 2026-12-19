import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  FolderKanban, Plus, Search, ChevronDown, Pencil, Trash2,
  Users, Target, FileText, StickyNote, TrendingUp, Calendar,
  CheckCircle, Clock, AlertCircle, X, Eye, Building2, DollarSign,
} from "lucide-react";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const STATUS_COLORS = {
  Planning: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "On Hold": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Completed: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  Cancelled: "bg-rose-500/20 text-rose-400 border-rose-500/30",
};

const STATUSES = ["Planning", "Active", "On Hold", "Completed", "Cancelled"];

function ProgressBar({ value }) {
  const color =
    value >= 80 ? "bg-emerald-500" : value >= 50 ? "bg-amber-500" : "bg-blue-500";
  return (
    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
      <div
        className={`h-2 rounded-full transition-all duration-700 ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-black text-slate-800 dark:text-white">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-650 dark:hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 text-slate-800 dark:text-slate-250">{children}</div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onEdit, onDelete, onView }) {
  const statusClass = STATUS_COLORS[project.status] || STATUS_COLORS.Planning;
  const daysLeft = project.deadline
    ? Math.ceil((new Date(project.deadline) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  return (
    <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-200 dark:border-slate-900/60 rounded-2xl p-5 hover:border-slate-350 dark:hover:border-slate-700 transition-all group shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-black text-slate-800 dark:text-white text-base leading-tight truncate group-hover:text-teal-500 transition-colors">
            {project.name}
          </h3>
          {project.customer && (
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
              <Users size={11} /> {project.customer.name}
            </p>
          )}
        </div>
        <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ml-2 shrink-0 ${statusClass}`}>
          {project.status}
        </span>
      </div>

      {project.description && (
        <p className="text-xs text-slate-500 dark:text-slate-450 mb-3 line-clamp-2">{project.description}</p>
      )}

      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-slate-550 mb-1">
          <span>Progress</span>
          <span className="font-bold text-slate-800 dark:text-white">{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} />
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40 rounded-xl p-2.5">
          <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-0.5">Budget</p>
          <p className="text-xs font-black text-slate-800 dark:text-white">₹{Number(project.budget || 0).toLocaleString()}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40 rounded-xl p-2.5">
          <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-0.5">Received</p>
          <p className="text-xs font-black text-emerald-600 dark:text-emerald-400">₹{Number(project.amount_received || 0).toLocaleString()}</p>
        </div>
      </div>

      {daysLeft !== null && (
        <div className={`text-[10px] font-bold mb-3 flex items-center gap-1.5 ${daysLeft < 0 ? "text-rose-600 dark:text-rose-400" : daysLeft <= 7 ? "text-amber-600 dark:text-amber-400" : "text-slate-500"}`}>
          <Clock size={11} />
          {daysLeft < 0 ? `${Math.abs(daysLeft)} days overdue` : daysLeft === 0 ? "Due today" : `${daysLeft} days left`}
        </div>
      )}

      <div className="flex gap-2">
        <button onClick={() => onView(project)} className="flex-1 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 dark:text-teal-400 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
          <Eye size={13} /> View
        </button>
        {canEdit(userRole) && (
          <button onClick={() => onEdit(project)} className="py-2 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold transition-colors">
            <Pencil size={13} />
          </button>
        )}
        {canDelete(userRole) && (
          <button onClick={() => onDelete(project.id)} className="py-2 px-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl text-xs font-bold transition-colors">
            <Trash2 size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

function ProjectForm({ initial, customers, users, onSave, onClose }) {
  const [form, setForm] = useState({
    name: "", description: "", customer_id: "", budget: "", amount_received: "",
    start_date: "", deadline: "", status: "Planning", progress: 0,
    category: "", managed_by: "", ...initial,
  });
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Project Name *</label>
          <input required value={form.name} onChange={e => set("name", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="Project name..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Customer</label>
          <select value={form.customer_id} onChange={e => set("customer_id", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors">
            <option value="">Select Customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Manager</label>
          <select value={form.managed_by} onChange={e => set("managed_by", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors">
            <option value="">Select Manager</option>
            {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Status</label>
          <select value={form.status} onChange={e => set("status", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors">
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Category</label>
          <input value={form.category} onChange={e => set("category", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="Solar, IT, Civil..." />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Budget (₹)</label>
          <input type="number" value={form.budget} onChange={e => set("budget", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="0.00" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Received (₹)</label>
          <input type="number" value={form.amount_received} onChange={e => set("amount_received", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="0.00" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Start Date</label>
          <input type="date" value={form.start_date} onChange={e => set("start_date", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Deadline</label>
          <input type="date" value={form.deadline} onChange={e => set("deadline", e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Progress: {form.progress}%</label>
          <input type="range" min="0" max="100" value={form.progress} onChange={e => set("progress", e.target.value)}
            className="w-full accent-teal-500" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Description</label>
          <textarea value={form.description} onChange={e => set("description", e.target.value)} rows={3}
            className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors resize-none"
            placeholder="Project details..." />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-bold transition-colors">Cancel</button>
        <button type="submit" disabled={saving}
          className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-sm font-black transition-all hover:opacity-90 disabled:opacity-50">
          {saving ? "Saving..." : initial?.id ? "Update Project" : "Create Project"}
        </button>
      </div>
    </form>
  );
}

function ProjectDetailModal({ project, users, onClose, onUpdate }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [milestones, setMilestones] = useState(project.milestones || []);
  const [members, setMembers] = useState(project.members || []);
  const [notes, setNotes] = useState(project.notes || []);
  const [newMilestone, setNewMilestone] = useState({ title: "", due_date: "", status: "Pending" });
  const [newNote, setNewNote] = useState("");
  const [addingMember, setAddingMember] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState("");

  const addMilestone = async () => {
    if (!newMilestone.title) return;
    try {
      const res = await api.post(`/projects/${project.id}/milestones`, newMilestone);
      setMilestones(prev => [...prev, res.data]);
      setNewMilestone({ title: "", due_date: "", status: "Pending" });
      toast("Milestone added!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const toggleMilestone = async (m) => {
    const newStatus = m.status === "Completed" ? "Pending" : "Completed";
    try {
      const res = await api.put(`/projects/${project.id}/milestones/${m.id}`, { status: newStatus });
      setMilestones(prev => prev.map(x => x.id === m.id ? res.data : x));
    } catch { }
  };

  const deleteMilestone = async (id) => {
    try {
      await api.delete(`/projects/${project.id}/milestones/${id}`);
      setMilestones(prev => prev.filter(m => m.id !== id));
    } catch { }
  };

  const addNote = async () => {
    if (!newNote.trim()) return;
    try {
      const res = await api.post(`/projects/${project.id}/notes`, { note: newNote });
      setNotes(prev => [res.data, ...prev]);
      setNewNote("");
    } catch { }
  };

  const addMember = async () => {
    if (!selectedUserId) return;
    try {
      const res = await api.post(`/projects/${project.id}/members`, { user_id: selectedUserId });
      setMembers(prev => [...prev, res.data]);
      setAddingMember(false);
      setSelectedUserId("");
    } catch { }
  };

  const removeMember = async (userId) => {
    try {
      await api.delete(`/projects/${project.id}/members/${userId}`);
      setMembers(prev => prev.filter(m => m.user_id !== userId));
    } catch { }
  };

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  const tabs = [
    { id: "overview", label: "Overview", icon: FolderKanban },
    { id: "milestones", label: "Milestones", icon: Target },
    { id: "team", label: "Team", icon: Users },
    { id: "notes", label: "Notes", icon: StickyNote },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#0f1629] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-black text-slate-850 dark:text-white">{project.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {project.customer?.name && `Customer: ${project.customer.name} · `}
              Progress: {project.progress}%
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-750 dark:hover:text-white transition-colors cursor-pointer"><X size={20} /></button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-6">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${activeTab === t.id ? "border-brand text-brand" : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`}>
              <t.icon size={13} /> {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Overview */}
          {activeTab === "overview" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Budget", value: `₹${Number(project.budget || 0).toLocaleString()}`, color: "text-white" },
                  { label: "Received", value: `₹${Number(project.amount_received || 0).toLocaleString()}`, color: "text-emerald-400" },
                  { label: "Status", value: project.status, color: "text-teal-400" },
                  { label: "Progress", value: `${project.progress}%`, color: "text-amber-400" },
                ].map(stat => (
                  <div key={stat.label} className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-center">
                    <p className="text-[9px] text-slate-500 uppercase tracking-wider">{stat.label}</p>
                    <p className={`text-sm font-black mt-1 ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-bold">Progress</p>
                <ProgressBar value={project.progress} />
              </div>
              {project.description && (
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-bold">Description</p>
                  <p className="text-sm text-slate-300">{project.description}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                {project.start_date && (
                  <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                    <p className="text-[9px] text-slate-500 uppercase tracking-wider">Start Date</p>
                    <p className="text-sm font-bold text-white mt-0.5">{project.start_date}</p>
                  </div>
                )}
                {project.deadline && (
                  <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                    <p className="text-[9px] text-slate-500 uppercase tracking-wider">Deadline</p>
                    <p className="text-sm font-bold text-white mt-0.5">{project.deadline}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Milestones */}
          {activeTab === "milestones" && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input value={newMilestone.title} onChange={e => setNewMilestone(p => ({ ...p, title: e.target.value }))}
                  placeholder="New milestone title..." className="flex-1 bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500" />
                <input type="date" value={newMilestone.due_date} onChange={e => setNewMilestone(p => ({ ...p, due_date: e.target.value }))}
                  className="bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500" />
                <button onClick={addMilestone} className="px-3 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-bold transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              {milestones.length === 0 ? (
                <p className="text-slate-500 text-sm text-center py-8">No milestones yet</p>
              ) : (
                milestones.map(m => (
                  <div key={m.id} className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                    <button onClick={() => toggleMilestone(m)} className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${m.status === "Completed" ? "bg-teal-500 border-teal-500" : "border-slate-600 hover:border-teal-500"}`}>
                      {m.status === "Completed" && <CheckCircle size={12} className="text-white" />}
                    </button>
                    <span className={`flex-1 text-sm font-medium ${m.status === "Completed" ? "line-through text-slate-500" : "text-white"}`}>{m.title}</span>
                    {m.due_date && <span className="text-xs text-slate-500">{m.due_date}</span>}
                    <button onClick={() => deleteMilestone(m.id)} className="text-slate-600 hover:text-rose-400 transition-colors"><Trash2 size={13} /></button>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Team */}
          {activeTab === "team" && (
            <div className="space-y-3">
              {addingMember ? (
                <div className="flex gap-2">
                  <select value={selectedUserId} onChange={e => setSelectedUserId(e.target.value)}
                    className="flex-1 bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500">
                    <option value="">Select user...</option>
                    {users.filter(u => !members.find(m => m.user_id === u.id)).map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                  <button onClick={addMember} className="px-3 py-2 bg-teal-500 text-white rounded-xl text-sm font-bold">Add</button>
                  <button onClick={() => setAddingMember(false)} className="px-3 py-2 bg-slate-700 text-white rounded-xl text-sm font-bold">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setAddingMember(true)}
                  className="w-full py-2 border border-dashed border-slate-700 hover:border-teal-500 text-slate-400 hover:text-teal-400 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                  <Plus size={14} /> Add Team Member
                </button>
              )}
              {members.map(m => (
                <div key={m.id} className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                  <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-black text-sm">
                    {(m.user?.name || "?").charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{m.user?.name}</p>
                    <p className="text-[10px] text-slate-500">{m.role}</p>
                  </div>
                  <button onClick={() => removeMember(m.user_id)} className="text-slate-600 hover:text-rose-400 transition-colors"><X size={13} /></button>
                </div>
              ))}
            </div>
          )}

          {/* Notes */}
          {activeTab === "notes" && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input value={newNote} onChange={e => setNewNote(e.target.value)} onKeyDown={e => e.key === "Enter" && addNote()}
                  placeholder="Add a note..." className="flex-1 bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500" />
                <button onClick={addNote} className="px-3 py-2 bg-teal-500 text-white rounded-xl text-sm font-bold"><Plus size={16} /></button>
              </div>
              {notes.map(n => (
                <div key={n.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                  <p className="text-sm text-slate-300">{n.note}</p>
                  <p className="text-[10px] text-slate-600 mt-1.5">{n.user?.name} · {new Date(n.created_at).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [users, setUsers] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [viewProject, setViewProject] = useState(null);

  const toast = (msg, type) => window.dispatchEvent(new CustomEvent("show-toast", { detail: { message: msg, type } }));

  const load = async () => {
    try {
      setLoading(true);
      const [pRes, cRes, uRes, sRes] = await Promise.all([
        api.get("/projects"),
        api.get("/customers"),
        api.get("/users"),
        api.get("/projects-stats"),
      ]);
      setProjects(pRes.data);
      setCustomers(cRes.data);
      
      // Filter out duplicate users by name
      const uniqueUsers = uRes.data.filter((u, index, self) => 
        self.findIndex(t => t.name === u.name) === index
      );
      setUsers(uniqueUsers);
      
      setStats(sRes.data);
    } catch (e) {
      toast("Failed to load projects", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    try {
      if (editProject) {
        const res = await api.put(`/projects/${editProject.id}`, form);
        setProjects(prev => prev.map(p => p.id === editProject.id ? res.data : p));
        toast("Project updated!", "success");
      } else {
        const res = await api.post("/projects", form);
        setProjects(prev => [res.data, ...prev]);
        toast("Project created!", "success");
      }
      setShowForm(false);
      setEditProject(null);
    } catch { toast("Failed to save!", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects(prev => prev.filter(p => p.id !== id));
      toast("Deleted!", "success");
    } catch { toast("Failed!", "error"); }
  };

  const filtered = projects.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.customer?.name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statCards = [
    { label: "Total", value: stats.total || 0, icon: FolderKanban, color: "text-blue-500 dark:text-blue-400" },
    { label: "Active", value: stats.active || 0, icon: TrendingUp, color: "text-emerald-500 dark:text-emerald-400" },
    { label: "Completed", value: stats.completed || 0, icon: CheckCircle, color: "text-violet-500 dark:text-violet-400" },
    { label: "On Hold", value: stats.on_hold || 0, icon: AlertCircle, color: "text-amber-500 dark:text-amber-400" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#060813] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto pb-24 lg:pb-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-3">
              <FolderKanban className="text-teal-500" size={26} /> Projects
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage all your projects, milestones and team</p>
          </div>
          {canCreate(userRole) && (
            <button onClick={() => { setEditProject(null); setShowForm(true); }}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-sm font-black shadow-lg shadow-teal-500/20 hover:opacity-90 transition-opacity">
              <Plus size={16} /> New Project
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map(s => (
            <div key={s.label} className="bg-white dark:bg-[#0b0f19]/60 border border-slate-200 dark:border-slate-900/60 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{s.label}</p>
                <s.icon size={16} className={s.color} />
              </div>
              <p className={`text-2xl font-black text-slate-800 dark:text-white`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search projects..." className="w-full bg-white dark:bg-[#0b0f19]/60 border border-slate-200 dark:border-slate-900/60 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 transition-colors" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["All", ...STATUSES].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${filterStatus === s ? "bg-teal-500 text-white" : "bg-white dark:bg-[#0b0f19]/60 border border-slate-200 dark:border-slate-900/60 text-slate-500 dark:text-slate-405 hover:text-slate-800 dark:hover:text-white shadow-sm"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading projects...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <FolderKanban size={40} className="text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 font-bold">No projects found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(p => (
              <ProjectCard key={p.id} project={p}
                onEdit={(proj) => { setEditProject(proj); setShowForm(true); }}
                onDelete={handleDelete}
                onView={async (proj) => {
                  const res = await api.get(`/projects/${proj.id}`);
                  setViewProject(res.data);
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Add/Edit Modal */}
      {showForm && (
        <Modal title={editProject ? "Edit Project" : "New Project"} onClose={() => { setShowForm(false); setEditProject(null); }}>
          <ProjectForm
            initial={editProject}
            customers={customers}
            users={users}
            onSave={handleSave}
            onClose={() => { setShowForm(false); setEditProject(null); }}
          />
        </Modal>
      )}

      {/* View Modal */}
      {viewProject && (
        <ProjectDetailModal
          project={viewProject}
          users={users}
          onClose={() => setViewProject(null)}
          onUpdate={() => load()}
        />
      )}
    </div>
  );
}
