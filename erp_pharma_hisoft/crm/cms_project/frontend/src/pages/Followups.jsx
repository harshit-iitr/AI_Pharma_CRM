import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Plus, Trash2, Edit2, PhoneCall, Search, Calendar, Menu as MenuIcon } from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

function Followups() {
  const [followups, setFollowups] = useState([]);
  const [leads, setLeads] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingFollowup, setEditingFollowup] = useState(null);

  // Form Fields
  const [associateWith, setAssociateWith] = useState("lead"); // lead or customer
  const [leadId, setLeadId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [type, setType] = useState("Call"); // Call, WhatsApp, Meeting, Site Visit, Email
  const [remarks, setRemarks] = useState("");
  const [followupDate, setFollowupDate] = useState("");
  const [nextFollowupDate, setNextFollowupDate] = useState("");
  const [status, setStatus] = useState("Pending"); // Pending, Completed
  const [assignedUserId, setAssignedUserId] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  useEffect(() => {
    fetchFollowups();
    fetchLeads();
    fetchCustomers();
    fetchUsers();
  }, []);

  const fetchFollowups = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/followups");
      setFollowups(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load follow-ups");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchLeads = async () => {
    try {
      const res = await api.get("/leads");
      setLeads(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      const usersData = res.data || [];
      const uniqueUsers = usersData.filter((u, index, self) => 
        self.findIndex(t => t.name === u.name) === index
      );
      setUsers(uniqueUsers);
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setAssociateWith("lead");
    setLeadId("");
    setCustomerId("");
    setType("Call");
    setRemarks("");
    setFollowupDate("");
    setNextFollowupDate("");
    setStatus("Pending");
    setAssignedUserId("");
    setEditingFollowup(null);
  };

  const handleEdit = (f) => {
    setEditingFollowup(f);
    setAssociateWith(f.lead_id ? "lead" : "customer");
    setLeadId(f.lead_id || "");
    setCustomerId(f.customer_id || "");
    setType(f.type);
    setRemarks(f.remarks);
    setFollowupDate(f.followup_date ? f.followup_date.substring(0, 16) : "");
    setNextFollowupDate(f.next_followup_date ? f.next_followup_date.substring(0, 16) : "");
    setStatus(f.status);
    setAssignedUserId(f.assigned_user_id || "");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      lead_id: associateWith === "lead" && leadId ? parseInt(leadId) : null,
      customer_id: associateWith === "customer" && customerId ? parseInt(customerId) : null,
      type,
      remarks,
      followup_date: followupDate,
      next_followup_date: nextFollowupDate || null,
      status,
      assigned_user_id: assignedUserId ? parseInt(assignedUserId) : null,
    };

    try {
      if (editingFollowup) {
        await api.put(`/followups/${editingFollowup.id}`, payload);
        toast.success("Follow-up updated successfully!");
      } else {
        await api.post("/followups", payload);
        toast.success("Follow-up logged successfully!");
      }
      setShowModal(false);
      resetForm();
      fetchFollowups();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to log follow-up");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this log?")) return;
    try {
      await api.delete(`/followups/${id}`);
      toast.success("Follow-up deleted successfully!");
      fetchFollowups();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete log");
    }
  };

  const filteredFollowups = followups.filter(f => {
    const nameToSearch = f.lead ? f.lead.name : (f.customer ? f.customer.name : "");
    const matchesSearch = nameToSearch.toLowerCase().includes(search.toLowerCase()) ||
                          f.remarks.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "All" || f.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative w-full overflow-hidden transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 w-full overflow-y-auto relative z-10 flex flex-col">
        {/* Top Header */}
        <div className="w-full bg-white dark:bg-[#0b0f19]/85 border-b border-slate-150 dark:border-slate-900/60 px-6 py-4 flex justify-between items-center z-20">
          <button
            onClick={() => window.dispatchEvent(new Event('sidebar-toggle-external'))}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-xl transition-all"
          >
            <MenuIcon size={20} />
          </button>
          <h1 className="text-xl font-black text-slate-900 dark:text-white">Follow-up Activity Logs</h1>
          {canCreate(userRole) && (
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="bg-[#0d9488] hover:bg-[#0f766e] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-teal-500/10 active:scale-95 transition-all"
          >
            <Plus size={14} /> Log Follow-up
          </button>
          )}
        </div>

        {/* Filter Toolbar */}
        <div className="p-6 md:p-8 flex-1 w-full max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search by name or conversation..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-slate-900 bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-2.5 focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] focus:outline-none transition-all dark:bg-slate-950 dark:border-slate-800 dark:text-white"
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="text-xs font-bold text-slate-650 bg-white border border-slate-200 rounded-xl px-4 py-2.5 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-350 cursor-pointer"
            >
              <option value="All">All Formats</option>
              <option value="Call">Call</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Meeting">Meeting</option>
              <option value="Site Visit">Site Visit</option>
              <option value="Email">Email</option>
            </select>
          </div>

          {/* Timeline Feed */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredFollowups.length > 0 ? (
            <div className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 rounded-3xl p-6 md:p-8 space-y-8 relative shadow-sm">
              <div className="absolute left-12 md:left-16 top-10 bottom-10 w-0.5 bg-slate-100 dark:bg-slate-900" />

              {filteredFollowups.map((f) => {
                const targetName = f.lead ? `${f.lead.name} (Prospect)` : (f.customer ? `${f.customer.name} (Client)` : "Unknown");
                return (
                  <div key={f.id} className="relative flex gap-6 md:gap-10 items-start pl-8 md:pl-12 group">
                    <div className="absolute left-3.5 md:left-7 top-1 w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-teal-500 flex items-center justify-center z-10 shadow-sm">
                      <span className="text-sm">
                        {f.type === "Call" ? "📞" : f.type === "WhatsApp" ? "💬" : f.type === "Meeting" ? "🤝" : f.type === "Site Visit" ? "🏡" : "📧"}
                      </span>
                    </div>

                    <div className="flex-1 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-900/40 p-5 rounded-2xl">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                        <div>
                          <h4 className="text-sm font-black text-slate-800 dark:text-white">{targetName}</h4>
                          <p className="text-[10px] text-slate-400 font-bold mt-1">Logged on: {new Date(f.followup_date).toLocaleString()}</p>
                        </div>
                        
                        <div className="flex items-center gap-1.5 self-end sm:self-center">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                            f.status === "Completed" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20"
                          }`}>
                            {f.status}
                          </span>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {canEdit(userRole) && (
                          <button
                            onClick={() => handleEdit(f)}
                            className="p-1.5 text-teal-600 hover:bg-teal-50 rounded"
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                          )}
                          {canDelete(userRole) && (
                          <button
                            onClick={() => handleDelete(f.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                          )}
                        </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 font-medium leading-relaxed bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-100/65 dark:border-slate-900/60">
                        {f.remarks}
                      </p>

                      {f.next_followup_date && (
                        <div className="flex items-center gap-2 mt-4 text-[10px] font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                          <Calendar size={12} /> Next Follow-up: {new Date(f.next_followup_date).toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 rounded-3xl">
              <PhoneCall className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-3" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">No Follow-ups Logged</h3>
              <p className="text-xs text-slate-500 mt-1">Keep track of customer discussions here.</p>
            </div>
          )}
        </div>

        {/* Follow-up Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0b0f19] border dark:border-slate-900 w-full max-w-lg rounded-3xl shadow-2xl p-8 relative animate-fade-in max-h-[90vh] overflow-y-auto">
              <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                {editingFollowup ? "Edit Follow-up Log" : "Log New Interaction"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Associate Type</label>
                    <select
                      value={associateWith}
                      onChange={(e) => setAssociateWith(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="lead">Prospect Lead</option>
                      <option value="customer">Existing Customer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Select Account</label>
                    {associateWith === "lead" ? (
                      <select
                        required
                        value={leadId}
                        onChange={(e) => setLeadId(e.target.value)}
                        className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                      >
                        <option value="">Choose Lead...</option>
                        {leads.map(l => (
                          <option key={l.id} value={l.id}>{l.name} ({l.phone})</option>
                        ))}
                      </select>
                    ) : (
                      <select
                        required
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                      >
                        <option value="">Choose Customer...</option>
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Interaction Form</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="Call">Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Meeting">Meeting</option>
                      <option value="Site Visit">Site Visit</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Representative</label>
                    <select
                      value={assignedUserId}
                      onChange={(e) => setAssignedUserId(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="">Select Rep...</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Interaction Date</label>
                    <input
                      type="datetime-local"
                      required
                      value={followupDate}
                      onChange={(e) => setFollowupDate(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Next Scheduled Follow-up</label>
                    <input
                      type="datetime-local"
                      value={nextFollowupDate}
                      onChange={(e) => setNextFollowupDate(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Remarks / Details</label>
                  <textarea
                    rows={4}
                    required
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                    placeholder="Write a summary of the communication..."
                  />
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-50 dark:border-slate-900/40">
                  <button
                    type="button"
                    onClick={() => { resetForm(); setShowModal(false); }}
                    className="px-5 py-3 border border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 font-bold rounded-xl text-xs transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-500/10 active:scale-95 transition-all"
                  >
                    Save Log
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Followups;
