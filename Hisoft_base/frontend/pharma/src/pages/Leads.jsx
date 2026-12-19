import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Plus, Trash2, Edit2, Layers, Search, UserPlus, Eye, Menu as MenuIcon, Download } from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";
import { exportToCSV } from "../utils/csvExport";
import FollowUpModal from "../components/FollowUpModal";
import { canCreate, canEdit, canDelete } from "../utils/permissions";

const STATUSES = ["New", "Contacted", "Interested", "Won", "Lost"];

function Leads() {
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  // Form Fields
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState("Website");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("New");
  const [assignedUserId, setAssignedUserId] = useState("");
  const [lostReason, setLostReason] = useState("");

  useEffect(() => {
    fetchLeads();
    fetchUsers();
  }, []);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/leads");
      setLeads(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load leads");
    } finally {
      setIsLoading(false);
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
      console.error("Failed to fetch users:", err);
    }
  };

  const resetForm = () => {
    setName("");
    setCompanyName("");
    setPhone("");
    setEmail("");
    setSource("Website");
    setPriority("Medium");
    setStatus("New");
    setAssignedUserId("");
    setLostReason("");
    setEditingLead(null);
  };

  const handleEdit = (lead) => {
    setEditingLead(lead);
    setName(lead.name);
    setCompanyName(lead.company_name || "");
    setPhone(lead.phone);
    setEmail(lead.email || "");
    setSource(lead.source);
    setPriority(lead.priority);
    setStatus(lead.status);
    setAssignedUserId(lead.assigned_user_id || "");
    setLostReason(lead.lost_reason || "");
    setShowModal(true);
  };

  const handleOpenFollowUp = (lead) => {
    setSelectedLead(lead);
    setShowFollowUpModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validations
    if (!name || !phone) {
      toast.error("Name and Phone are required!");
      return;
    }
    if (name.length < 2 || !/^[A-Za-z\s\-']+$/.test(name)) {
      toast.error("Please enter a valid professional name (letters only).");
      return;
    }
    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    const payload = {
      name,
      company_name: companyName,
      phone,
      email,
      source,
      priority,
      status,
      assigned_user_id: assignedUserId ? parseInt(assignedUserId) : null,
      lost_reason: status === "Lost" ? lostReason : null
    };

    try {
      if (editingLead) {
        await api.put(`/leads/${editingLead.id}`, payload);
        toast.success("Lead updated successfully!");
      } else {
        await api.post("/leads", payload);
        toast.success("Lead created successfully!");
      }
      setShowModal(false);
      resetForm();
      fetchLeads();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to save lead");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;
    try {
      await api.delete(`/leads/${id}`);
      toast.success("Lead deleted successfully!");
      fetchLeads();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete lead");
    }
  };

  const handleConvert = async (id) => {
    if (!window.confirm("Convert this lead into an active customer?")) return;
    try {
      const res = await api.post(`/leads/${id}/convert`);
      toast.success(res.data?.message || "Converted to customer successfully!");
      fetchLeads();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to convert lead");
    }
  };

  const handleMoveStatus = async (lead, direction) => {
    const currentIndex = STATUSES.indexOf(lead.status);
    let newIndex = currentIndex + direction;
    if (newIndex < 0 || newIndex >= STATUSES.length) return;
    const newStatus = STATUSES[newIndex];
    const payload = {
      name: lead.name,
      company_name: lead.company_name,
      phone: lead.phone,
      email: lead.email,
      source: lead.source,
      priority: lead.priority,
      status: newStatus,
      assigned_user_id: lead.assigned_user_id || null,
      lost_reason: newStatus === "Lost" ? "Moved to Lost" : null
    };
    try {
      await api.put(`/leads/${lead.id}`, payload);
      toast.success(`Moved to ${newStatus}`);
      fetchLeads();
    } catch (err) {
      console.error(err);
      toast.error("Failed to move status");
    }
  };

  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
                          (l.company_name && l.company_name.toLowerCase().includes(search.toLowerCase())) ||
                          l.phone.includes(search);
    const matchesPriority = filterPriority === "All" || l.priority === filterPriority;
    const matchesStatus = filterStatus === "All" || l.status === filterStatus;
    return matchesSearch && matchesPriority && matchesStatus;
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
          <h1 className="text-xl font-black text-slate-900 dark:text-white">CRM Lead Funnel</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={() => exportToCSV(filteredLeads, 'leads_list.csv', [
                { key: 'id', label: 'ID' },
                { key: 'name', label: 'Name' },
                { key: 'company_name', label: 'Company' },
                { key: 'phone', label: 'Phone' },
                { key: 'email', label: 'Email' },
                { key: 'source', label: 'Source' },
                { key: 'priority', label: 'Priority' },
                { key: 'status', label: 'Status' }
              ])}
              className="bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              onClick={() => setViewMode(prev => prev === "grid" ? "kanban" : "grid")}
              className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border border-slate-200 dark:border-slate-800"
            >
              {viewMode === "grid" ? "Kanban Board" : "Grid Layout"}
            </button>
            <button
              onClick={canCreate(userRole) ? () => { resetForm(); setShowModal(true); } : undefined}
              disabled={!canCreate(userRole)}
              title={!canCreate(userRole) ? "Access Denied" : ""}
              className={`px-4 py-2 rounded-xl font-black shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 text-xs sm:text-sm w-full sm:w-auto ${canCreate(userRole) ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed opacity-50'}`}
            >
              <Plus size={16} /> New Lead
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="p-6 md:p-8 flex-1 w-full max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search leads by name, company, or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-slate-900 bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-2.5 focus:ring-2 focus:ring-brand/20 focus:border-brand focus:outline-none transition-all dark:bg-slate-950 dark:border-slate-800 dark:text-white"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="text-xs font-bold text-slate-650 bg-white border border-slate-200 rounded-xl px-4 py-2.5 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-350 cursor-pointer"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs font-bold text-slate-650 bg-white border border-slate-200 rounded-xl px-4 py-2.5 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-350 cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Won">Won</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
          </div>

          {/* Leads Dashboard List */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : viewMode === "kanban" ? (
            <div className="flex gap-4 overflow-x-auto pb-4 max-w-full">
              {STATUSES.map((colStatus) => {
                const colLeads = filteredLeads.filter((l) => l.status === colStatus);
                return (
                  <div key={colStatus} className="flex-1 min-w-[280px] max-w-[320px] bg-slate-50 dark:bg-slate-950/40 p-4 rounded-[2rem] border border-slate-200 dark:border-slate-850 flex flex-col space-y-4 max-h-[70vh] overflow-y-auto">
                    <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                      <span className="text-xs font-black uppercase text-slate-750 dark:text-slate-300 tracking-wider">{colStatus}</span>
                      <span className="bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-black px-2 py-0.5 rounded-full">{colLeads.length}</span>
                    </div>

                    <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                      {colLeads.map((l) => (
                        <div key={l.id} className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <span className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                                l.priority === "High" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/20" :
                                l.priority === "Medium" ? "bg-amber-50 text-amber-600 dark:bg-amber-950/20" :
                                "bg-teal-50 text-teal-600 dark:bg-teal-950/20"
                              }`}>
                                {l.priority}
                              </span>
                            </div>
                            <h4 
                              className="text-xs font-black text-slate-850 dark:text-white mt-2 truncate cursor-pointer hover:text-teal-600 transition-colors" 
                              title={l.name}
                              onClick={() => handleOpenFollowUp(l)}
                            >
                              {l.name}
                            </h4>
                            {l.company_name && <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{l.company_name}</p>}
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 space-y-1">
                              <p>📞 {l.phone}</p>
                              {l.email && <p className="truncate">📧 {l.email}</p>}
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-900/40 pt-2.5">
                            <div className="flex gap-0.5">
                              <button 
                                type="button"
                                disabled={l.status === "New"}
                                onClick={() => handleMoveStatus(l, -1)}
                                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent text-xs"
                              >
                                ◀
                              </button>
                              <button 
                                type="button"
                                disabled={l.status === "Lost"}
                                onClick={() => handleMoveStatus(l, 1)}
                                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent text-xs"
                              >
                                ▶
                              </button>
                            </div>
                            <div className="flex gap-1">
                              <button type="button" onClick={() => handleOpenFollowUp(l)} className="p-1 text-slate-450 hover:text-teal-600" title="Follow Up"><Layers size={11} /></button>
                              <button type="button" disabled={!canEdit(userRole)} onClick={() => handleEdit(l)} className={`p-1 ${canEdit(userRole) ? 'text-slate-450 hover:text-teal-600' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-50'}`} title={canEdit(userRole) ? "Edit" : "Access Denied"}><Edit2 size={11} /></button>
                              <button type="button" disabled={!canDelete(userRole)} onClick={() => handleDelete(l.id)} className={`p-1 ${canDelete(userRole) ? 'text-slate-450 hover:text-rose-500' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-50'}`} title={canDelete(userRole) ? "Delete" : "Access Denied"}><Trash2 size={11} /></button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {colLeads.length === 0 && (
                        <div className="text-center py-8 text-[10px] text-slate-400 dark:text-slate-600 border-2 border-dashed border-slate-205 dark:border-slate-900/40 rounded-2xl">
                          No leads
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : filteredLeads.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredLeads.map((l) => (
                <div key={l.id} className="bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                        l.priority === "High" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/20" :
                        l.priority === "Medium" ? "bg-amber-50 text-amber-600 dark:bg-amber-950/20" :
                        "bg-teal-50 text-teal-600 dark:bg-teal-950/20"
                      }`}>
                        {l.priority}
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                        l.status === "Won" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20" :
                        l.status === "Lost" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/20" :
                        "bg-blue-50 text-blue-600 dark:bg-blue-950/20"
                      }`}>
                        {l.status}
                      </span>
                    </div>

                    <h3 
                      className="text-md font-black text-slate-850 dark:text-white mt-4 cursor-pointer hover:text-teal-600 transition-colors"
                      onClick={() => handleOpenFollowUp(l)}
                    >
                      {l.name}
                    </h3>
                    {l.company_name && (
                      <p className="text-xs font-bold text-slate-450 dark:text-slate-500 mt-1">{l.company_name}</p>
                    )}
                    
                    <div className="mt-4 space-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <p>📞 <span className="font-semibold text-slate-700 dark:text-slate-300">{l.phone}</span></p>
                      {l.email && <p>📧 <span>{l.email}</span></p>}
                      <p>📍 Source: <span className="font-bold text-teal-600 dark:text-teal-400">{l.source}</span></p>
                      {l.assigned_user && (
                        <p>👤 Owner: <span className="font-semibold">{l.assigned_user.name}</span></p>
                      )}
                      {l.status === "Lost" && l.lost_reason && (
                        <div className="bg-rose-50 dark:bg-rose-950/10 text-rose-500 p-2.5 rounded-xl mt-3 text-[11px] leading-relaxed">
                          <strong>Lost Reason:</strong> {l.lost_reason}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 border-t border-slate-50 dark:border-slate-900/40 pt-4">
                    {l.status !== "Won" && l.status !== "Lost" && (
                      <button
                        onClick={canCreate(userRole) ? () => handleConvert(l.id) : undefined}
                        disabled={!canCreate(userRole)}
                        title={!canCreate(userRole) ? "Access Denied" : ""}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black flex items-center gap-1 shadow-sm transition-all ${canCreate(userRole) ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed opacity-50'}`}
                      >
                        <UserPlus size={11} /> Convert to Cust
                      </button>
                    )}
                    <div className="flex items-center gap-1.5 ml-auto">
                      <button
                        onClick={() => handleOpenFollowUp(l)}
                        className="p-1.5 text-slate-500 hover:text-brand bg-slate-50 dark:bg-slate-950 dark:text-slate-400 hover:bg-teal-50/50 rounded-lg transition-all"
                        title="Follow Up Requirements"
                      >
                        <Layers size={12} />
                      </button>
                        <button
                          onClick={canEdit(userRole) ? () => handleEdit(l) : undefined}
                          disabled={!canEdit(userRole)}
                          className={`p-1 transition-colors ${canEdit(userRole) ? 'text-slate-400 hover:text-teal-600' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-50'}`}
                          title={canEdit(userRole) ? "Edit" : "Access Denied"}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={canDelete(userRole) ? () => handleDelete(l.id) : undefined}
                          disabled={!canDelete(userRole)}
                          className={`p-1 transition-colors ${canDelete(userRole) ? 'text-slate-400 hover:text-rose-500' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed opacity-50'}`}
                          title={canDelete(userRole) ? "Delete" : "Access Denied"}
                        >
                          <Trash2 size={14} />
                        </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-[#0b0f19]/60 border border-slate-100 dark:border-slate-900/60 rounded-3xl">
              <Layers className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-3" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">No CRM Leads Found</h3>
              <p className="text-xs text-slate-500 mt-1">Add details to start logging solar prospects.</p>
            </div>
          )}
        </div>

        {/* Lead Modal Form */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0b0f19] border dark:border-slate-900 w-full max-w-lg rounded-3xl shadow-2xl p-8 relative animate-fade-in max-h-[90vh] overflow-y-auto">
              <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6">
                {editingLead ? "Edit Lead Details" : "Create New Prospect Lead"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Lead Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        let val = e.target.value.replace(/[^A-Za-z\s\-']/g, '');
                        val = val.replace(/\b\w/g, c => c.toUpperCase());
                        setName(val);
                      }}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                      placeholder="e.g. Ramesh Kumar"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Company Name (Optional)</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\b\w/g, c => c.toUpperCase());
                        setCompanyName(val);
                      }}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-3 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-sm dark:text-white transition-all"
                      placeholder="e.g. 10x Genomics"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Phone</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                      placeholder="Phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                      placeholder="example@mail.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Source</label>
                    <select
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="Website">Website</option>
                      <option value="Reference">Reference</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Google Ads">Google Ads</option>
                      <option value="Cold Call">Cold Call</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Assigned Owner</label>
                    <select
                      value={assignedUserId}
                      onChange={(e) => setAssignedUserId(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="">Unassigned</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white cursor-pointer"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Interested">Interested</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                </div>

                {status === "Lost" && (
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase mb-2">Lost Reason</label>
                    <textarea
                      rows={2}
                      required
                      value={lostReason}
                      onChange={(e) => setLostReason(e.target.value)}
                      className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all dark:bg-slate-950 dark:border-slate-850 dark:text-white"
                      placeholder="Why did we lose this lead? (e.g. High pricing, competitors)..."
                    />
                  </div>
                )}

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
                    className="px-6 py-3 bg-gradient-brand hover:opacity-90 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-500/10 active:scale-95 transition-all"
                  >
                    Save Lead
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <FollowUpModal 
          isOpen={showFollowUpModal}
          onClose={() => setShowFollowUpModal(false)}
          entity={selectedLead}
          entityType="lead"
          onSaveSuccess={fetchLeads}
        />
      </main>
    </div>
  );
}

export default Leads;

