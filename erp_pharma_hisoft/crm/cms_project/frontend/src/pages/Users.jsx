import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import {
  ShieldCheck,
  Search,
  Plus,
  Mail,
  Building2,
  Trash,
  Edit,
  X,
  User,
  CheckCircle2,
  AlertCircle,
  Clock,
  Check,
} from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";

function Users() {
  const [users, setUsers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  
  const [requests, setRequests] = useState([]);
  const [isRequestsModalOpen, setIsRequestsModalOpen] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isSuperAdmin = currentUser.role === "admin";

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    company_id: ""
  });

  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    company_id: ""
  });

  // Theme setup
  useEffect(() => {
    const savedAccentColor = localStorage.getItem("accentColor") || "#0d9488";
    document.documentElement.style.setProperty("--accent-primary", savedAccentColor);
    const r = parseInt(savedAccentColor.slice(1, 3), 16);
    const g = parseInt(savedAccentColor.slice(3, 5), 16);
    const b = parseInt(savedAccentColor.slice(5, 7), 16);
    const darkerR = Math.max(0, r - 30);
    const darkerG = Math.max(0, g - 30);
    const darkerB = Math.max(0, b - 30);
    const darkerColor = `#${darkerR.toString(16).padStart(2, "0")}${darkerG.toString(16).padStart(2, "0")}${darkerB.toString(16).padStart(2, "0")}`;
    document.documentElement.style.setProperty("--accent-primary-darker", darkerColor);
    document.documentElement.style.setProperty("--accent-primary-rgb", `${r}, ${g}, ${b}`);
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/users");
      setUsers(response.data);
      
      if (isSuperAdmin) {
        const compResponse = await api.get("/companies");
        setCompanies(compResponse.data);
        const reqResponse = await api.get("/role-requests");
        setRequests(reqResponse.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users data:", error);
      setLoading(false);
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Compute stats
  const companyUserLimit = !isSuperAdmin && users.length > 0 && users[0]?.company
    ? users[0].company.max_users || 5
    : 5;
  const currentCompanyUsersCount = users.filter(u => u.role === "user").length;
  const isLimitReached = !isSuperAdmin && currentCompanyUsersCount >= companyUserLimit;

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (isLimitReached) {
      toast.error("User limit reached for your company. Please contact Administrator.");
      return;
    }

    const emailExists = users.some(u => u.email.toLowerCase() === formData.email.toLowerCase());
    if (emailExists) {
      toast.error("This email address is already registered.");
      return;
    }

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: isSuperAdmin ? formData.role : "user",
        company_id: isSuperAdmin ? (formData.company_id || null) : null
      };

      await api.post("/users", payload);
      toast.success("User created successfully!");
      setIsModalOpen(false);
      setFormData({ name: "", email: "", password: "", role: "user", company_id: "" });
      fetchData();
    } catch (error) {
      console.error("Error creating user:", error);
      toast.error(error.response?.data?.message || "Failed to create user.");
    }
  };

  const startEditUser = (user) => {
    setEditingUser(user);
    setShowPasswordChange(false);
    setEditFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      company_id: user.company_id || ""
    });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    const emailExists = users.some(u => u.id !== editingUser.id && u.email.toLowerCase() === editFormData.email.toLowerCase());
    if (emailExists) {
      toast.error("This email address is already in use by another user.");
      return;
    }

    try {
      const payload = {
        name: editFormData.name,
        email: editFormData.email,
        role: isSuperAdmin ? editFormData.role : "user",
        company_id: isSuperAdmin ? (editFormData.company_id || null) : null
      };
      if (editFormData.password) {
        payload.password = editFormData.password;
      }

      await api.put(`/users/${editingUser.id}`, payload);
      toast.success("User updated successfully!");
      setEditingUser(null);
      fetchData();
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error(error.response?.data?.message || "Failed to update user.");
    }
  };

  const handleDeleteUser = async () => {
    if (!deletingId) return;
    try {
      await api.delete(`/users/${deletingId}`);
      toast.success("User deleted successfully!");
      setDeletingId(null);
      fetchData();
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error(error.response?.data?.message || "Failed to delete user.");
    }
  };

  const handleApproveRequest = async (requestId, status) => {
    try {
      await api.put(`/role-requests/${requestId}`, { status });
      toast.success(`Request ${status} successfully!`);
      fetchData();
    } catch (error) {
      console.error("Error updating request:", error);
      toast.error("Failed to update request.");
    }
  };

  const filteredUsers = users.filter((u) => {
    return (
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.company?.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="flex bg-[var(--bg-primary,#f8fafc)] dark:bg-[var(--bg-primary,#060d1f)] min-h-screen relative overflow-hidden transition-colors duration-300 font-sans text-slate-700 dark:text-slate-300">
      <Sidebar />

      <main className="flex-1 p-3.5 lg:p-4.5 overflow-y-auto max-w-[1400px] mx-auto w-full space-y-4">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h1 className="text-lg font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-2.5">
              <ShieldCheck className="text-teal-650 dark:text-teal-500" size={18} />
              User Management
            </h1>
            <p className="text-slate-500 dark:text-slate-450 text-[10px] mt-0.5 font-medium">
              Manage accounts, assign roles, and allocate company memberships.
            </p>
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {!isSuperAdmin && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-[#0c1325] rounded-xl border border-slate-200 dark:border-slate-800 text-[10px] font-bold">
                {isLimitReached ? (
                  <AlertCircle size={12} className="text-rose-500" />
                ) : (
                  <CheckCircle2 size={12} className="text-teal-500" />
                )}
                <span className={isLimitReached ? "text-rose-500" : "text-slate-600 dark:text-slate-400"}>
                  Limit: {currentCompanyUsersCount} / {companyUserLimit}
                </span>
              </div>
            )}
            
            {isSuperAdmin && (
              <button
                onClick={() => setIsRequestsModalOpen(true)}
                className="text-slate-600 dark:text-slate-300 bg-white dark:bg-[#0c1325] border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-lg font-bold shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-900 active:scale-[0.98] flex items-center justify-center gap-1.5 text-[10.5px] flex-1 sm:flex-none"
              >
                <Clock size={14} />
                Pending Requests
              </button>
            )}

            <button
              onClick={() => setIsModalOpen(true)}
              className="text-white px-4 py-2 rounded-lg font-bold shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 text-[10.5px] flex-1 sm:flex-none"
              style={{
                background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                boxShadow: "0 4px 6px -1px rgba(var(--accent-primary-rgb), 0.15)",
              }}
            >
              <Plus size={14} />
              Add User
            </button>
          </div>
        </header>

        {/* Limit Warning Alert */}
        {!isSuperAdmin && isLimitReached && (
          <div className="p-3 bg-rose-50 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/40 rounded-xl flex items-center gap-2 text-rose-700 dark:text-rose-450 text-[10.5px] font-bold leading-normal">
            <AlertCircle size={14} className="shrink-0" />
            <span>Maximum user limit reached. Upgrade subscription to invite more users.</span>
          </div>
        )}

        {/* Search bar */}
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={13} />
          <input
            type="text"
            placeholder="Search users by name, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8 pr-3.5 py-1.5 bg-white dark:bg-[#0c1325] border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 w-full shadow-sm text-[10.5px] transition-all text-slate-800 dark:text-white"
          />
        </div>

        {/* Users Table */}
        <div className="bg-white dark:bg-[#0c1325]/70 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="bg-slate-50 dark:bg-[#0d1627]/40 text-[9px] text-slate-500 dark:text-slate-450 uppercase tracking-wider font-extrabold border-b border-slate-200 dark:border-slate-800/85">
                  <th className="px-4 py-2">User</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Company</th>
                  <th className="px-4 py-2">Role</th>
                  <th className="px-4 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-slate-400 dark:text-slate-500 text-[10px]">
                      Loading users list...
                    </td>
                  </tr>
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-7.5 h-7.5 rounded-full flex items-center justify-center font-extrabold text-[11px] text-white shrink-0"
                            style={{
                              background: "linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-primary-darker) 100%)",
                            }}
                          >
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-slate-800 dark:text-white text-[11px] leading-tight">{user.name}</p>
                            <p className="text-[8.5px] text-slate-450 dark:text-slate-500 capitalize leading-none mt-0.5">{user.role}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-4 py-2">
                        <span className="text-[10px] text-slate-600 dark:text-slate-400 font-medium flex items-center gap-1">
                          <Mail size={10} className="text-slate-400" />
                          {user.email}
                        </span>
                      </td>
                      
                      <td className="px-4 py-2">
                        {user.company ? (
                          <span className="text-[10px] text-slate-600 dark:text-slate-400 font-bold flex items-center gap-1">
                            <Building2 size={10} className="text-slate-400" />
                            {user.company.name}
                          </span>
                        ) : (
                          <span className="text-[8px] font-bold tracking-wider text-slate-400 dark:text-slate-600 uppercase">
                            GLOBAL ADMIN
                          </span>
                        )}
                      </td>
                      
                      <td className="px-4 py-2">
                        <span
                          className={`text-[8.5px] font-extrabold uppercase px-2 py-0.5 rounded-md border ${
                            user.role === "admin"
                              ? "bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800/80 text-purple-600 dark:text-purple-400"
                              : "bg-teal-50 dark:bg-teal-900/10 border-teal-200 dark:border-teal-800/80 text-teal-600 dark:text-teal-400"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      
                      <td className="px-4 py-2 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => startEditUser(user)}
                            className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition-all"
                            title="Edit"
                          >
                            <Edit size={11} />
                          </button>
                          {currentUser.id !== user.id && (
                            <button
                              onClick={() => setDeletingId(user.id)}
                              className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/10 hover:bg-rose-100 dark:hover:bg-rose-950/20 text-rose-500 border border-rose-200/40 dark:border-rose-900/40 transition-all"
                              title="Delete"
                            >
                              <Trash size={11} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-10">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                          <User size={20} />
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium text-xs">
                          No users found matching your search.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 animate-fadeIn">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/10">
                <h2 className="text-sm font-black text-slate-850 dark:text-white">
                  Add New User Account
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleCreateUser} className="p-5 space-y-3.5">
                <div>
                  <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter name"
                    className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Email / Username
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Enter email"
                    className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
                
                {isSuperAdmin && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                        Role
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="customer">Customer</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                        Company
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                        value={formData.company_id}
                        onChange={(e) => setFormData({ ...formData, company_id: e.target.value })}
                      >
                        <option value="">Select Company (Admin)</option>
                        {companies.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div className="pt-1.5">
                  <button
                    type="submit"
                    disabled={!isSuperAdmin && isLimitReached}
                    className="w-full py-2.5 rounded-xl font-bold shadow-sm transition-all active:scale-[0.98] text-white text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                    }}
                  >
                    {!isSuperAdmin && isLimitReached ? "Limit Reached" : "Save User Account"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {editingUser && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 animate-fadeIn">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/10">
                <h2 className="text-sm font-black text-slate-850 dark:text-white">
                  Edit User Account
                </h2>
                <button
                  onClick={() => setEditingUser(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleUpdateUser} className="p-5 space-y-3.5">
                <div>
                  <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                    Email / Username
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                    value={editFormData.email}
                    onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  />
                </div>
                <div className="flex items-center gap-2 mb-2 mt-2">
                  <input 
                    type="checkbox" 
                    id="change_password"
                    checked={showPasswordChange}
                    onChange={(e) => {
                      setShowPasswordChange(e.target.checked);
                      if (!e.target.checked) setEditFormData({ ...editFormData, password: "" });
                    }}
                    className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <label htmlFor="change_password" className="text-[10px] font-bold text-slate-600 dark:text-slate-400 cursor-pointer">
                    Change Password
                  </label>
                </div>
                
                {showPasswordChange && (
                  <div className="animate-fadeIn">
                    <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                      value={editFormData.password}
                      onChange={(e) => setEditFormData({ ...editFormData, password: e.target.value })}
                    />
                  </div>
                )}
                
                {isSuperAdmin && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                        Role
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                        value={editFormData.role}
                        onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value })}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="customer">Customer</option>
                        <option value="manager">Manager</option>
                        <option value="editor">Editor</option>
                        <option value="viewer">Viewer</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                        Company
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs dark:text-white"
                        value={editFormData.company_id}
                        onChange={(e) => setEditFormData({ ...editFormData, company_id: e.target.value })}
                      >
                        <option value="">Select Company (Admin)</option>
                        {companies.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div className="pt-1.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingUser(null)}
                    className="flex-1 py-2.5 rounded-xl font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl font-bold text-white text-xs"
                    style={{
                      background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                    }}
                  >
                    Update Account
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deletingId && (
          <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-xs rounded-2xl shadow-2xl p-6 text-center border border-slate-200 dark:border-slate-800 animate-fadeIn">
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/20 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-200 dark:border-rose-900/30">
                <Trash size={32} />
              </div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white mb-1.5">
                Delete User Account?
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-xs leading-normal">
                This will permanently delete this user account.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeletingId(null)}
                  className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200 font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteUser}
                  className="flex-1 py-2 bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 shadow-md shadow-rose-600/10 text-xs"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Pending Requests Modal */}
      {isRequestsModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0c1325] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col max-h-[80vh] animate-fadeIn">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-[#0c1325]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <Clock size={16} />
                </div>
                <h2 className="font-bold text-slate-800 dark:text-white text-sm">Pending Role Requests</h2>
              </div>
              <button onClick={() => setIsRequestsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X size={18} />
              </button>
            </div>

            <div className="p-4 overflow-y-auto bg-slate-50/30 dark:bg-transparent flex-1">
              {requests.filter(r => r.status === 'pending').length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                    <Check size={20} />
                  </div>
                  <p className="text-slate-500 text-sm">No pending requests.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {requests.filter(r => r.status === 'pending').map(request => (
                    <div key={request.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white text-sm">{request.user.name}</p>
                        <p className="text-xs text-slate-500 mb-2">{request.user.email}</p>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded font-semibold">
                            Requested Role: <span className="text-teal-600 dark:text-teal-400 capitalize">{request.requested_role}</span>
                          </span>
                        </div>
                        {request.notes && (
                          <p className="text-xs text-slate-500 mt-2 bg-slate-50 dark:bg-slate-950/50 p-2 rounded border border-slate-100 dark:border-slate-800">
                            <strong className="text-slate-600 dark:text-slate-400">Notes:</strong> {request.notes}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button
                          onClick={async () => {
                            try {
                              await api.put(`/role-requests/${request.id}`, { status: 'rejected' });
                              toast.success("Request rejected.");
                              fetchData();
                            } catch (err) {
                              toast.error("Failed to reject request.");
                            }
                          }}
                          className="flex-1 sm:flex-none px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-900/20 dark:hover:bg-rose-900/40 rounded text-xs font-bold transition-colors"
                        >
                          Reject
                        </button>
                        <button
                          onClick={async () => {
                            try {
                              await api.put(`/role-requests/${request.id}`, { status: 'approved' });
                              toast.success("Request approved! Role updated.");
                              fetchData();
                            } catch (err) {
                              toast.error("Failed to approve request.");
                            }
                          }}
                          className="flex-1 sm:flex-none px-3 py-1.5 bg-teal-500 text-white hover:bg-teal-600 rounded text-xs font-bold shadow-sm transition-colors"
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;
