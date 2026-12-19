import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import {
  Building2,
  Search,
  Plus,
  Phone,
  Globe,
  Mail,
  MapPin,
  Trash,
  Edit,
  ArrowRight,
  X,
} from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";
import { canEdit, canDelete } from "../utils/permissions";

function Companies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);
  const [selectedCompanyDetails, setSelectedCompanyDetails] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isSuperAdmin = currentUser.role === "admin";

  useEffect(() => {
    // Load saved accent color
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

    const handleStorageChange = () => {
      const newAccent = localStorage.getItem("accentColor") || "#0d9488";
      document.documentElement.style.setProperty("--accent-primary", newAccent);
      const rNew = parseInt(newAccent.slice(1, 3), 16);
      const gNew = parseInt(newAccent.slice(3, 5), 16);
      const bNew = parseInt(newAccent.slice(5, 7), 16);
      const darkerRNew = Math.max(0, rNew - 30);
      const darkerGNew = Math.max(0, gNew - 30);
      const darkerBNew = Math.max(0, bNew - 30);
      const darkerColorNew = `#${darkerRNew.toString(16).padStart(2, "0")}${darkerGNew.toString(16).padStart(2, "0")}${darkerBNew.toString(16).padStart(2, "0")}`;
      document.documentElement.style.setProperty("--accent-primary-darker", darkerColorNew);
      document.documentElement.style.setProperty("--accent-primary-rgb", `${rNew}, ${gNew}, ${bNew}`);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Create state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [gstin, setGstin] = useState("");
  const [maxUsers, setMaxUsers] = useState(5);

  // Edit State
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    gstin: "",
    max_users: 5,
  });
  const [deletingId, setDeletingId] = useState(null);

  const fetchCompanies = useCallback(async () => {
    try {
      const response = await api.get("/companies");
      setCompanies(response.data);
      if (response.data.length > 0 && currentUser.role !== "admin") {
        setSelectedCompanyId(response.data[0].id);
        const detailsResponse = await api.get(`/companies/${response.data[0].id}`);
        setSelectedCompanyDetails(detailsResponse.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching companies:", error);
      setLoading(false);
    }
  }, [currentUser.role]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const addCompany = async () => {
    if (!name || !phone) {
      toast.error("Company Name and Phone are required!");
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

    try {
      const newCompanyData = { name, email, phone, website, address, gstin, max_users: maxUsers };
      const response = await api.post("/companies", newCompanyData);
      setCompanies([response.data, ...companies]);

      // Clear inputs
      setName("");
      setEmail("");
      setPhone("");
      setWebsite("");
      setAddress("");
      setGstin("");
      setMaxUsers(5);
      toast.success("Company profile created successfully!");
    } catch (error) {
      console.error("Error adding company:", error);
      toast.error("Failed to add company.");
    }
  };

  const deleteCompany = async () => {
    if (!deletingId) return;

    try {
      await api.delete(`/companies/${deletingId}`);
      setCompanies(companies.filter((c) => c.id !== deletingId));
      if (selectedCompanyId === deletingId) {
        setSelectedCompanyId(null);
        setSelectedCompanyDetails(null);
      }
      setDeletingId(null);
      toast.success("Company deleted successfully!");
    } catch (error) {
      console.error("Error deleting company:", error);
      toast.error("Failed to delete company.");
    }
  };

  const startEdit = (company) => {
    setIsEditing(true);
    const companyData = selectedCompanyDetails && selectedCompanyDetails.id === company.id
      ? selectedCompanyDetails
      : company;
    setEditForm({
      name: companyData.name,
      email: companyData.email || "",
      phone: companyData.phone || "",
      website: companyData.website || "",
      address: companyData.address || "",
      gstin: companyData.gstin || "",
      max_users: companyData.max_users || 5,
    });
  };

  const cancelEdit = () => {
    setIsEditing(false);
  };

  const updateCompany = async () => {
    if (!editForm.name || !editForm.phone) {
      toast.error("Company Name and Phone are required!");
      return;
    }
    if (editForm.phone.length !== 10 || !/^\d+$/.test(editForm.phone)) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    if (editForm.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      const response = await api.put(`/companies/${selectedCompanyId}`, editForm);
      setCompanies(
        companies.map((c) => (c.id === selectedCompanyId ? response.data : c))
      );
      try {
        const detailsResponse = await api.get(`/companies/${selectedCompanyId}`);
        setSelectedCompanyDetails(detailsResponse.data);
      } catch (err) {
        console.error("Error refreshing company details:", err);
      }
      setIsEditing(false);
      toast.success("Company updated successfully!");
    } catch (error) {
      console.error("Error updating company:", error);
      toast.error("Failed to update company.");
    }
  };

  const selectCompany = useCallback(async (company) => {
    setSelectedCompanyId(company.id);
    setIsEditing(false);
    try {
      const response = await api.get(`/companies/${company.id}`);
      setSelectedCompanyDetails(response.data);
    } catch (error) {
      console.error("Error fetching company details:", error);
    }
  }, []);

  const filteredCompanies = companies.filter((c) => {
    return (
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone?.includes(searchTerm) ||
      c.gstin?.toLowerCase().includes(searchTerm.toLowerCase())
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
              <Building2 className="text-teal-650 dark:text-teal-500" size={18} />
              B2B Companies
            </h1>
            <p className="text-slate-500 dark:text-slate-450 text-[10px] mt-0.5 font-medium">
              Manage client organizations and their associated contacts/customers.
            </p>
          </div>
          
          {isSuperAdmin && (
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={13} />
              <input
                type="text"
                placeholder="Search companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3.5 py-1.5 bg-white dark:bg-[#0c1325] border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 w-full sm:w-56 shadow-sm text-[10.5px] transition-all text-slate-800 dark:text-white"
              />
            </div>
          )}
        </header>

        {/* Content layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Left Column: Add Company Form (Only Super Admin) */}
          {isSuperAdmin && (
            <div className="lg:col-span-5 bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4 shadow-sm space-y-3">
              <h2 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Plus size={13} className="text-teal-500" /> Add Company Profile
              </h2>

              <div className="space-y-3 pt-1">
                <div>
                  <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    value={name}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\b\w/g, c => c.toUpperCase());
                      setName(val);
                    }}
                    className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="company@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                      Phone
                    </label>
                    <input
                      type="text"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit mobile number"
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                      Website
                    </label>
                    <input
                      type="text"
                      placeholder="https://example.com"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                      Max Users
                    </label>
                    <input
                      type="number"
                      placeholder="Limit"
                      value={maxUsers}
                      onChange={(e) => setMaxUsers(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                      GSTIN
                    </label>
                    <input
                      type="text"
                      placeholder="GSTIN Code"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                      Address
                    </label>
                    <input
                      type="text"
                      placeholder="Address line"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <button
                  onClick={addCompany}
                  className="text-white w-full py-2.5 rounded-lg font-bold shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 mt-3 text-[10.5px]"
                  style={{
                    background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                  }}
                >
                  Create Company Profile
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          )}

          {/* Right Column: Select Company + Recent Companies (Full Width if Company User) */}
          <div className={isSuperAdmin ? "lg:col-span-7 space-y-4" : "lg:col-span-12 space-y-4"}>
            
            {/* Selected Company Details Card */}
            {selectedCompanyDetails ? (
              <div className="bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800/60 pb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8.5 h-8.5 rounded-lg flex items-center justify-center text-sm font-black text-teal-650 dark:text-teal-450 bg-teal-500/10"
                    >
                      {selectedCompanyDetails.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xs font-bold text-slate-800 dark:text-white leading-tight">
                        {selectedCompanyDetails.name}
                      </h2>
                      <p className="text-[8.5px] text-slate-450 dark:text-slate-500 font-bold uppercase mt-0.5 tracking-wider">
                        Company Details
                      </p>
                    </div>
                  </div>
                  
                  {(!isSuperAdmin && canEdit(currentUser.role)) && (
                    <button
                      onClick={() => startEdit(selectedCompanyDetails)}
                      className="px-3 py-1.5 rounded-lg text-[9px] font-bold text-white transition-all active:scale-[0.98] flex items-center gap-1 cursor-pointer"
                      style={{
                        background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))"
                      }}
                    >
                      <Edit size={11} /> Edit Details
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                      <div>
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          Email
                        </label>
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          Phone
                        </label>
                        <input
                        type="text"
                        maxLength={10}
                        value={editForm.phone}
                        onChange={(e) => setEditForm({...editForm, phone: e.target.value.replace(/\D/g, '')})}
                        className="w-full bg-white dark:bg-[#060813] border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-teal-500/40 focus:border-teal-500 outline-none dark:text-white"
                      />
                      </div>
                      <div>
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          Website
                        </label>
                        <input
                          type="text"
                          value={editForm.website}
                          onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                          className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          GSTIN
                        </label>
                        <input
                          type="text"
                          value={editForm.gstin}
                          onChange={(e) => setEditForm({ ...editForm, gstin: e.target.value })}
                          className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                      <div>
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          Address
                        </label>
                        <input
                          type="text"
                          value={editForm.address}
                          onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                          className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                    </div>

                    {isSuperAdmin && (
                      <div className="w-1/2 pr-1.5">
                        <label className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 block mb-1 uppercase">
                          Max Users Limit
                        </label>
                        <input
                          type="number"
                          value={editForm.max_users}
                          onChange={(e) => setEditForm({ ...editForm, max_users: e.target.value })}
                          className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-1.5 rounded-lg focus:outline-none text-xs dark:text-white"
                        />
                      </div>
                    )}

                    <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-150 dark:border-slate-800">
                      <button
                        onClick={cancelEdit}
                        className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-[10.5px] transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={updateCompany}
                        className="px-5 py-2 text-white rounded-lg font-bold hover:opacity-90 text-[10.5px] transition-all"
                        style={{ backgroundColor: "var(--accent-primary)" }}
                      >
                        Save Settings
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Left details grid */}
                    <div className="space-y-3">
                      <h3 className="text-[8.5px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                        Company Profile Info
                      </h3>
                      
                      <div className="bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-2 text-[10.5px]">
                        {selectedCompanyDetails.email && (
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                            <Mail size={13} className="text-teal-600 dark:text-teal-400" />
                            {selectedCompanyDetails.email}
                          </div>
                        )}
                        {selectedCompanyDetails.phone && (
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                            <Phone size={13} className="text-teal-600 dark:text-teal-400" />
                            {selectedCompanyDetails.phone}
                          </div>
                        )}
                        {selectedCompanyDetails.website && (
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                            <Globe size={13} className="text-teal-600 dark:text-teal-400" />
                            <a
                              href={selectedCompanyDetails.website}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:underline text-teal-600 dark:text-teal-400"
                            >
                              {selectedCompanyDetails.website}
                            </a>
                          </div>
                        )}
                        {selectedCompanyDetails.gstin && (
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                            <span className="font-extrabold text-[8px] border border-teal-500 text-teal-600 dark:text-teal-450 px-1 py-0.5 rounded leading-none uppercase">GST</span>
                            {selectedCompanyDetails.gstin}
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                          <span className="font-extrabold text-[8px] border border-teal-500 text-teal-600 dark:text-teal-450 px-1 py-0.5 rounded leading-none uppercase">Limit</span>
                          Users Limit: {selectedCompanyDetails.max_users || 5}
                        </div>
                        {selectedCompanyDetails.address && (
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                            <MapPin size={13} className="mt-0.5 text-teal-600 dark:text-teal-400 shrink-0" />
                            {selectedCompanyDetails.address}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Right associated contacts list */}
                    <div className="space-y-3">
                      <h3 className="text-[8.5px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex justify-between items-center">
                        Associated Contacts
                        <span className="px-2 py-0.5 rounded-full text-[8.5px] font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400">
                          {selectedCompanyDetails.customers?.length || 0}
                        </span>
                      </h3>
                      
                      <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1">
                        {selectedCompanyDetails.customers && selectedCompanyDetails.customers.length > 0 ? (
                          selectedCompanyDetails.customers.map((cust) => (
                            <div
                              key={cust.id}
                              className="border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 bg-slate-50/50 dark:bg-slate-950/40 flex justify-between items-center"
                            >
                              <div className="overflow-hidden">
                                <p className="font-bold text-slate-800 dark:text-white text-[10.5px] leading-tight truncate">
                                  {cust.name}
                                </p>
                                <p className="text-[8.5px] text-slate-500 dark:text-slate-450 flex items-center gap-1.5 mt-1 leading-none">
                                  <Phone size={9} />
                                  {cust.mobile || "No phone"}
                                </p>
                              </div>
                              <span className="px-2 py-0.5 text-[8px] font-black border border-teal-500/20 bg-teal-500/10 text-teal-650 dark:text-teal-400 rounded-md shrink-0">
                                {cust.status || "Lead"}
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 dark:text-slate-400 font-semibold bg-slate-50/50 dark:bg-slate-900/10 text-[10px]">
                            No contacts associated yet.
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-teal-500/10 text-teal-500 flex items-center justify-center border border-teal-500/25">
                  <Building2 size={18} />
                </div>
                <h3 className="text-xs font-bold text-slate-800 dark:text-white">
                  Select a Company profile
                </h3>
                <p className="text-slate-550 dark:text-slate-400 max-w-xs text-[10px] leading-normal">
                  Choose a company from the list below to inspect its details and associated contacts.
                </p>
              </div>
            )}

            {/* Recent Companies List (Only Super Admin) */}
            {isSuperAdmin && (
              <div className="bg-white dark:bg-[#0c1325]/70 border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden shadow-sm">
                <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <h2 className="font-bold text-slate-800 dark:text-white text-[11px] uppercase tracking-wide">
                    Recent Companies Directory
                  </h2>
                  <span className="text-[8.5px] font-bold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-650 dark:text-teal-400 border border-teal-500/20">
                    {filteredCompanies.length} Found
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-[#0d1627]/40 text-[9px] text-slate-500 dark:text-slate-450 uppercase tracking-wider font-extrabold border-b border-slate-200 dark:border-slate-800/85">
                        <th className="px-4 py-2">Company</th>
                        <th className="px-4 py-2">Contact Details</th>
                        <th className="px-4 py-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                      {loading ? (
                        <tr>
                          <td colSpan="3" className="text-center py-6 text-slate-400 dark:text-slate-500 text-[10px]">
                            Loading companies...
                          </td>
                        </tr>
                      ) : (
                        filteredCompanies.map((c, index) => (
                          <tr
                            key={c.id || index}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors group cursor-pointer"
                            style={{
                              backgroundColor: selectedCompanyId === c.id ? "rgba(var(--accent-primary-rgb), 0.08)" : "",
                            }}
                            onClick={() => selectCompany(c)}
                          >
                            <td className="px-4 py-2">
                              <div className="flex items-center gap-2.5">
                                <div
                                  className="w-7.5 h-7.5 rounded-full flex items-center justify-center font-bold text-xs shrink-0 bg-teal-500/10 text-teal-600 dark:text-teal-400"
                                >
                                  {c.name.charAt(0)}
                                </div>
                                <div className="overflow-hidden">
                                  <p className="font-bold text-slate-800 dark:text-white text-[11px] leading-tight truncate">
                                    {c.name}
                                  </p>
                                  {c.website && (
                                    <span className="text-[9px] flex items-center gap-0.5 text-teal-600 dark:text-teal-400">
                                      <Globe size={9} />
                                      {c.website.replace(/(^\w+:|^)\/\//, "")}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-2">
                              <div className="flex flex-col text-slate-600 dark:text-slate-400 text-[10px] leading-snug">
                                {c.phone && (
                                  <div className="flex items-center gap-1">
                                    <Phone size={9} className="text-slate-400" />
                                    {c.phone}
                                  </div>
                                )}
                                {c.email && (
                                  <div className="flex items-center gap-1">
                                    <Mail size={9} className="text-slate-400" />
                                    {c.email}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-2 text-right">
                              <div className="flex gap-1 justify-end">
                                <button
                                  onClick={(e) => { e.stopPropagation(); startEdit(c); }}
                                  className="p-1.5 rounded-md text-teal-600 dark:text-teal-400 hover:bg-teal-500/10 border border-slate-200 dark:border-slate-800/80 transition-all"
                                  title="Edit Company"
                                >
                                  <Edit size={11} />
                                </button>
                                <button
                                  onClick={(e) => { e.stopPropagation(); setDeletingId(c.id); }}
                                  className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-md border border-slate-200 dark:border-slate-800/80 transition-all"
                                  title="Delete Company"
                                >
                                  <Trash size={11} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-xl p-6 text-center border border-slate-200 dark:border-slate-800 animate-fadeIn">
            <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/20 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-200 dark:border-rose-900/30">
              <Trash size={32} />
            </div>
            <h2 className="text-lg font-black text-slate-800 dark:text-white mb-1.5">
              Delete Company?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6 text-xs leading-normal">
              Permanently delete this company. Associated contacts will remain reference-free.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-205 font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={deleteCompany}
                className="flex-1 py-2 bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 shadow-md shadow-rose-600/10 text-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Companies;
