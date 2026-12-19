import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import {
  UserPlus,
  Plus,
  Search,
  Phone,
  Zap,
  ArrowRight,
  Users,
  Target,
  CheckCircle2,
  MapPin,
  Edit,
  Trash,
  BarChart3,
  Building2,
  X,
  Star,
  Mail,
  Filter,
  Calendar,
  Printer,
  FileText,
  UserCheck,
  Layers
} from "lucide-react";
import api from "../api/axios";
import FeedbackModal from "../components/FeedbackModal";
import FollowUpModal from "../components/FollowUpModal";
import { canCreate, canEdit, canDelete } from "../utils/permissions";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { toast } from "../utils/toast";

function Customers() {
  // Add form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [gstin, setGstin] = useState("");
  const [capacity, setCapacity] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [source, setSource] = useState("");
  const [remark, setRemark] = useState("");
  const [date, setDate] = useState("");
  const [followupStage, setFollowupStage] = useState("No Response");
  const [userId, setUserId] = useState("");

  const [customers, setCustomers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [users, setUsers] = useState([]);
  const [leads, setLeads] = useState([]);
  const [selectedLeadToImport, setSelectedLeadToImport] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [sortBy, setSortBy] = useState("Latest Added");
  const [isEditing, setIsEditing] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';
  const isSuperAdmin = userRole === "admin";
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [selectedCustomerDetails, setSelectedCustomerDetails] = useState(null);

  // Edit Form State
  const [editForm, setEditForm] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    address: "",
    gstin: "",
    capacity: "",
    status: "Lead",
    company_id: "",
    source: "",
    remark: "",
    date: "",
    followup_stage: "No Response",
    user_id: "",
  });

  // Feedback Modal State
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [selectedCustomerForFeedback, setSelectedCustomerForFeedback] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [selectedCustomerForFollowUp, setSelectedCustomerForFollowUp] = useState(null);


  // Accent color and dark mode setup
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

  // Fetch companies
  const fetchCompanies = useCallback(async () => {
    try {
      const response = await api.get("/companies");
      setCompanies(response.data);
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  }, []);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      const response = await api.get("/users");
      const usersData = response.data || [];
      const uniqueUsers = usersData.filter((u, index, self) => 
        self.findIndex(t => t.name === u.name) === index
      );
      setUsers(uniqueUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }, []);

  // Fetch leads for autofill
  const fetchLeads = useCallback(async () => {
    try {
      const response = await api.get("/leads");
      setLeads(response.data || []);
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  }, []);

  // Fetch customers on load
  const fetchCustomers = useCallback(async () => {
    try {
      const response = await api.get("/customers");
      setCustomers(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching customers:", error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
    fetchCompanies();
    fetchUsers();
    fetchLeads();
  }, [fetchCustomers, fetchCompanies, fetchUsers, fetchLeads]);

  const handleImportLead = (leadId) => {
    setSelectedLeadToImport(leadId);
    if (!leadId) return;
    const lead = leads.find(l => l.id == leadId);
    if (lead) {
      setName(lead.name || "");
      setPhone(lead.phone || "");
      setEmail(lead.email || "");
      if (lead.company_name) setAddress(lead.company_name);
      setSource(lead.source || "");
    }
  };

  const addCustomer = async () => {
    if (!name || !phone || !capacity) {
      toast.error("Name, Phone, and Capacity are required fields.");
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
      const newCustomerData = {
        name,
        email: email || null,
        mobile: phone,
        city: city || null,
        address: address || null,
        gstin: gstin || null,
        capacity: capacity + " kW",
        status: "Lead",
        company_id: isSuperAdmin ? (companyId || null) : (currentUser.company_id || null),
        source: source || null,
        remark: remark || null,
        date: date || null,
        followup_stage: followupStage || "No Response",
        user_id: userId || null
      };

      const response = await api.post("/customers", newCustomerData);
      setCustomers([response.data, ...customers]);

      // Clear inputs
      setName("");
      setEmail("");
      setPhone("");
      setCity("");
      setAddress("");
      setGstin("");
      setCapacity("");
      setCompanyId("");
      setSource("");
      setRemark("");
      setDate("");
      setFollowupStage("No Response");
      setUserId("");
      setSelectedLeadToImport("");
      
      toast.success("Customer record created successfully!");
    } catch (error) {
      console.error("Error adding customer:", error);
      const errMsg = error.response?.data?.message || "Failed to add customer.";
      toast.error(errMsg);
    }
  };

  const deleteCustomer = async () => {
    if (!deletingId) return;

    try {
      await api.delete(`/customers/${deletingId}`);
      setCustomers(customers.filter((c) => c.id !== deletingId));
      if (selectedCustomerId === deletingId) {
        setSelectedCustomerId(null);
        setSelectedCustomerDetails(null);
      }
      setDeletingId(null);
      toast.success("Customer deleted successfully!");
    } catch (error) {
      console.error("Error deleting customer:", error);
      toast.error("Failed to delete customer.");
    }
  };

  const startEdit = (customer) => {
    setIsEditing(true);
    const customerData = selectedCustomerDetails && selectedCustomerDetails.id === customer.id
      ? selectedCustomerDetails
      : customer;
    setEditForm({
      name: customerData.name,
      mobile: customerData.mobile || "",
      email: customerData.email || "",
      city: customerData.city || "",
      address: customerData.address || "",
      gstin: customerData.gstin || "",
      capacity: customerData.capacity?.replace(" kW", "") || "",
      status: customerData.status === "Active" ? "Lead" : (customerData.status || "Lead"),
      company_id: customerData.company_id || "",
      source: customerData.source || "",
      remark: customerData.remark || "",
      date: customerData.date || "",
      followup_stage: customerData.followup_stage || "No Response",
      user_id: customerData.user_id || "",
    });
  };

  const cancelEdit = () => {
    setIsEditing(false);
  };

  const updateCustomer = async () => {
    if (!editForm.name || !editForm.mobile) {
      toast.error("Name and Phone are required fields.");
      return;
    }
    if (editForm.mobile.length !== 10 || !/^\d+$/.test(editForm.mobile)) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    if (editForm.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      const updatedData = {
        name: editForm.name,
        mobile: editForm.mobile,
        email: editForm.email || null,
        city: editForm.city || null,
        address: editForm.address || null,
        gstin: editForm.gstin || null,
        capacity: editForm.capacity ? editForm.capacity + " kW" : null,
        status: editForm.status || "Lead",
        company_id: isSuperAdmin ? (editForm.company_id || null) : (currentUser.company_id || null),
        source: editForm.source || null,
        remark: editForm.remark || null,
        date: editForm.date || null,
        followup_stage: editForm.followup_stage || "No Response",
        user_id: editForm.user_id || null
      };

      const response = await api.put(`/customers/${selectedCustomerId}`, updatedData);

      setCustomers(
        customers.map((c) => (c.id === selectedCustomerId ? response.data : c))
      );

      // Refresh selected customer details
      try {
        const detailsResponse = await api.get(`/customers/${selectedCustomerId}`);
        setSelectedCustomerDetails(detailsResponse.data);
      } catch (err) {
        console.error("Error refreshing customer details:", err);
      }

      setIsEditing(false);
      toast.success("Customer profile updated successfully!");
    } catch (error) {
      console.error("Error updating customer:", error);
      toast.error("Failed to update customer.");
    }
  };

  const selectCustomer = useCallback(async (customer) => {
    setSelectedCustomerId(customer.id);
    setIsEditing(false);
    try {
      const response = await api.get(`/customers/${customer.id}`);
      setSelectedCustomerDetails(response.data);
    } catch (error) {
      console.error("Error fetching customer details:", error);
    }
  }, []);

  const handleOpenFollowUp = (customer) => {
    setSelectedCustomerForFollowUp(customer);
    setShowFollowUpModal(true);
  };

  const filteredCustomers = [...customers]
    .filter((c) => {
      const searchMatch =
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.mobile?.includes(searchTerm) ||
        (c.city || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.followup_stage || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.remark || "").toLowerCase().includes(searchTerm.toLowerCase());
      const cStatus = c.status === "Active" || !c.status ? "Lead" : c.status;
      const tabMatch = activeTab === "All" || cStatus === activeTab;
      return searchMatch && tabMatch;
    })
    .sort((a, b) => {
      if (sortBy === "Name (A-Z)") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "Name (Z-A)") {
        return b.name.localeCompare(a.name);
      } else {
        return new Date(b.created_at || b.id) - new Date(a.created_at || a.id);
      }
    });

  const stats = {
    total: customers.length,
    leads: customers.filter(
      (c) => c.status === "Active" || !c.status || c.status === "Lead"
    ).length,
    qualified: customers.filter((c) => c.status === "Qualified").length,
    converted: customers.filter((c) => c.status === "Converted").length,
  };

  const pipelineStages = [
    "All",
    "Lead",
    "Contacted",
    "Qualified",
    "Converted",
    "Lost",
  ];

  const followupStages = [
    "No Response",
    "Call Back Later",
    "Interested",
    "Meeting Scheduled",
    "Under Negotiation",
    "On Hold",
    "Closed Won",
    "Closed Lost"
  ];

  // Users available for assignment (filtered by selected company)
  const selectedCompanyId = isEditing ? editForm.company_id : companyId;
  const availableUsers = users.filter(u => u.company_id == selectedCompanyId);

  const handleExport = () => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
    const fileExtension = ".xlsx";
    const ws = XLSX.utils.json_to_sheet(customers);
    const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    saveAs(
      data,
      "Customers_List_" + new Date().toLocaleDateString() + fileExtension
    );
  };

  const getFollowupStageBadge = (stage) => {
    switch (stage) {
      case "Interested":
      case "Closed Won":
        return (
          <span className="px-2 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 rounded-lg text-[10px] font-bold">
            {stage}
          </span>
        );
      case "Meeting Scheduled":
      case "Under Negotiation":
        return (
          <span className="px-2 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900 rounded-lg text-[10px] font-bold">
            {stage}
          </span>
        );
      case "Call Back Later":
      case "On Hold":
        return (
          <span className="px-2 py-1 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900 rounded-lg text-[10px] font-bold">
            {stage}
          </span>
        );
      case "Closed Lost":
        return (
          <span className="px-2 py-1 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 rounded-lg text-[10px] font-bold">
            {stage}
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold">
            {stage || "No Response"}
          </span>
        );
    }
  };

  const getStatusBadge = (status) => {
    const displayStatus = status === "Active" || !status ? "Lead" : status;
    switch (displayStatus) {
      case "Lead":
        return (
          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
            Lead
          </span>
        );
      case "Contacted":
        return (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
            Contacted
          </span>
        );
      case "Qualified":
        return (
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
            Qualified
          </span>
        );
      case "Converted":
        return (
          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            Converted
          </span>
        );
      case "Lost":
      case "Inactive":
      case "Suspended":
        return (
          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
            Lost / Inactive
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-full text-xs font-bold">
            {displayStatus}
          </span>
        );
    }
  };

  const handlePrintAngolap = () => {
    window.print();
  };

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative overflow-hidden transition-colors duration-300">
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #angolap-print-area, #angolap-print-area * {
            visibility: visible !important;
            color: #000000 !important;
          }
          #angolap-print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            display: block !important;
            background: white !important;
            padding: 30px !important;
          }
        }
      `}</style>

      {/* Sidebar for Screen only */}
      <div className="print:hidden flex flex-1 w-full relative">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-y-auto hide-scrollbar relative z-10">
          <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
                <Users className="text-slate-400 dark:text-slate-500" size={24} strokeWidth={2} />
                CRM Pipeline
                <Star className="text-purple-500" size={20} fill="currentColor" />
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                Manage, track, and convert your project leads efficiently.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <button
                onClick={handleExport}
                className="px-5 py-2.5 rounded-2xl text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm active:scale-95 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
              >
                <ArrowRight className="rotate-90" size={16} strokeWidth={2} />
                Export Excel
              </button>
              <div className="relative flex-1 lg:flex-none">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  size={16}
                  strokeWidth={2}
                />
                <input
                  type="text"
                  placeholder="Search customers, stage, remark..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:outline-none w-full lg:w-64 shadow-sm text-sm transition-all dark:text-white"
                  style={{
                    boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                    borderColor: "var(--accent-primary)",
                  }}
                />
              </div>
            </div>
          </header>

          {/* CRM Statistics Dashboard */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold"
                style={{
                  backgroundColor: "rgba(var(--accent-primary-rgb), 0.1)",
                  color: "var(--accent-primary)",
                }}
              >
                <Users size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                  Total Pipeline
                </p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                  {stats.total}
                </h3>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-300">
                <BarChart3 size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                  New Leads
                </p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                  {stats.leads}
                </h3>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-300">
                <Target size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                  Qualified
                </p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                  {stats.qualified}
                </h3>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-20 bg-gradient-to-br from-emerald-100/50 to-transparent dark:from-emerald-900/20 dark:to-transparent rounded-bl-full"></div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-300">
                <CheckCircle2 size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                  Converted
                </p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                  {stats.converted}
                </h3>
              </div>
            </div>
          </div>

          {/* Sort & Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-white dark:bg-slate-900/60 px-4 py-2.5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Sort by:
                </p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="Latest Added">Latest Added</option>
                  <option value="Name (A-Z)">Name (A-Z)</option>
                  <option value="Name (Z-A)">Name (Z-A)</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 ml-auto">
              <button className="px-5 py-2.5 rounded-2xl text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm active:scale-95 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <Filter size={16} strokeWidth={2} />
                Filters
              </button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-[330px,1.5fr,330px] gap-6 pb-8">
            
            {/* Left Column: Add Customer Form */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="p-2.5 rounded-2xl text-white"
                    style={{
                      backgroundColor: "var(--accent-primary)",
                    }}
                  >
                    <UserPlus size={20} strokeWidth={2} />
                  </div>
                  <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                    Add New Customer
                  </h2>
                </div>

                <div className="space-y-3.5">
                  <div className="mb-4 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <label className="text-xs font-bold text-teal-600 dark:text-teal-400 flex items-center gap-2 mb-2">
                      <Zap size={14} /> Import Data From Lead (Auto-fill)
                    </label>
                    <select
                      value={selectedLeadToImport}
                      onChange={(e) => handleImportLead(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 rounded-lg focus:outline-none text-sm dark:text-white cursor-pointer"
                    >
                      <option value="">-- Select a Lead --</option>
                      {leads.map(l => (
                        <option key={l.id} value={l.id}>{l.name} {l.phone ? `(${l.phone})` : ''}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Customer name"
                      value={name}
                      onChange={(e) => {
                        let val = e.target.value.replace(/[^A-Za-z\s\-']/g, '');
                        val = val.replace(/\b\w/g, c => c.toUpperCase());
                        setName(val);
                      }}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                      style={{
                        boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                        borderColor: "var(--accent-primary)",
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Phone *
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                        style={{
                          boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                          borderColor: "var(--accent-primary)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Capacity (kW) *
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 5"
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                        style={{
                          boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                          borderColor: "var(--accent-primary)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="Customer email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                      style={{
                        boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                        borderColor: "var(--accent-primary)",
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        placeholder="City"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                        style={{
                          boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                          borderColor: "var(--accent-primary)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        GSTIN
                      </label>
                      <input
                        type="text"
                        placeholder="GST No."
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                        style={{
                          boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
                          borderColor: "var(--accent-primary)",
                        }}
                      />
                    </div>
                  </div>

                  {isSuperAdmin && (
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Select Company
                      </label>
                      <select
                        value={companyId}
                        onChange={(e) => setCompanyId(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                      >
                        <option value="">Select Company</option>
                        {companies.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Assign to Agent/User
                    </label>
                    <select
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                    >
                      <option value="">Select Agent...</option>
                      {availableUsers.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Follow-up Stage
                      </label>
                      <select
                        value={followupStage}
                        onChange={(e) => setFollowupStage(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                      >
                        {followupStages.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Follow-up Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Follow-up Remark
                    </label>
                    <textarea
                      placeholder="Type response notes..."
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                      rows="2"
                      className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2 rounded-xl focus:outline-none text-sm dark:text-white"
                    ></textarea>
                  </div>

                  {canCreate(userRole) && (
                    <button
                      onClick={addCustomer}
                      className="text-white w-full py-3 rounded-2xl font-bold shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 mt-1 text-sm"
                      style={{
                        background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                        boxShadow: "0 10px 15px -3px rgba(var(--accent-primary-rgb), 0.3)",
                      }}
                    >
                      <Plus size={16} />
                      Add Customer Lead
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Middle Column: Customer Redesigned Listing */}
            <div className="xl:col-span-1">
              <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col h-full">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/30">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-slate-800 dark:text-white text-sm">
                      Redesigned Pipeline Listing
                    </h2>
                    <span
                      className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "rgba(var(--accent-primary-rgb), 0.1)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      {filteredCustomers.length} Total
                    </span>
                  </div>
                </div>

                {/* Pipeline Tabs */}
                <div className="px-5 py-3 flex gap-1 overflow-x-auto hide-scrollbar border-b border-slate-100 dark:border-slate-800">
                  {pipelineStages.map((stage) => (
                    <button
                      key={stage}
                      onClick={() => setActiveTab(stage)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                        activeTab === stage
                          ? "text-white shadow-sm"
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                      style={activeTab === stage ? { backgroundColor: "var(--accent-primary)" } : {}}
                    >
                      {stage}
                    </button>
                  ))}
                </div>

                {/* Listing Table */}
                <div className="overflow-y-auto flex-1">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50/50 dark:bg-slate-950/30 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10">
                      <tr className="text-slate-500 dark:text-slate-400 text-xs">
                        <th className="px-5 py-3.5 font-bold uppercase">Customer</th>
                        {isSuperAdmin && <th className="px-5 py-3.5 font-bold uppercase">Company</th>}
                        <th className="px-5 py-3.5 font-bold uppercase">Follow-up Stage / Date</th>
                        <th className="px-5 py-3.5 font-bold uppercase">Latest Remark</th>
                        <th className="px-5 py-3.5 font-bold uppercase">Status</th>
                        <th className="px-5 py-3.5 font-bold uppercase text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {loading ? (
                        <tr>
                          <td colSpan={isSuperAdmin ? 6 : 5} className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm">
                            Loading customer pipeline...
                          </td>
                        </tr>
                      ) : filteredCustomers.length > 0 ? (
                        filteredCustomers.map((c) => (
                          <tr
                            key={c.id}
                            className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer ${
                              selectedCustomerId === c.id ? "bg-slate-50 dark:bg-slate-850" : ""
                            }`}
                            onClick={() => selectCustomer(c)}
                          >
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm"
                                  style={{
                                    backgroundColor: "rgba(var(--accent-primary-rgb), 0.1)",
                                    color: "var(--accent-primary)",
                                  }}
                                >
                                  {c.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-bold text-slate-800 dark:text-white text-sm">{c.name}</p>
                                  <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
                                    <Phone size={10} />
                                    {c.mobile || "N/A"}
                                  </p>
                                </div>
                              </div>
                            </td>
                            {isSuperAdmin && (
                              <td className="px-5 py-4">
                                <span className="text-xs text-slate-600 dark:text-slate-300 font-bold flex items-center gap-1.5">
                                  <Building2 size={12} className="text-slate-400" />
                                  {c.company?.name || "N/A"}
                                </span>
                              </td>
                            )}
                            <td className="px-5 py-4">
                              <div className="flex flex-col gap-1">
                                {getFollowupStageBadge(c.followup_stage)}
                                {c.date && (
                                  <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                                    <Calendar size={10} />
                                    {new Date(c.date).toLocaleDateString("en-GB")}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-5 py-4 max-w-[200px]">
                              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate italic">
                                "{c.remark || "No notes yet..."}"
                              </p>
                            </td>
                            <td className="px-5 py-4">
                              {getStatusBadge(c.status)}
                            </td>
                            <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="flex justify-end gap-1.5">
                                <button
                                  onClick={() => handleOpenFollowUp(c)}
                                  className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-[var(--accent-primary)] transition-all border border-slate-200/40 dark:border-slate-700/40"
                                  title="Follow Up Requirements"
                                >
                                  <Layers size={12} />
                                </button>
                                {canEdit(userRole) && (
                                  <button
                                    onClick={() => startEdit(c)}
                                    className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-white transition-all border border-slate-200/40 dark:border-slate-700/40"
                                    title="Edit"
                                  >
                                    <Edit size={12} />
                                  </button>
                                )}
                                {canDelete(userRole) && (
                                  <button
                                    onClick={() => setDeletingId(c.id)}
                                    className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/20 text-rose-500 hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-900/30 transition-all border border-rose-200/40 dark:border-rose-900/40"
                                    title="Delete"
                                  >
                                    <Trash size={12} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={isSuperAdmin ? 6 : 5} className="text-center py-12 text-slate-400 dark:text-slate-500">
                            No customers found. Try adding a customer lead first.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column: Customer Redesigned Details View & Printing */}
            <div className="space-y-6">
              {selectedCustomerDetails ? (
                <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col h-full">
                  {/* Header */}
                  <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/30">
                    <h2 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                      <FileText size={16} />
                      Lead Details Profile
                    </h2>
                    <button
                      onClick={() => {
                        setSelectedCustomerId(null);
                        setSelectedCustomerDetails(null);
                      }}
                      className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                    {isEditing ? (
                      /* Edit Mode Form inside drawer */
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              Phone Number
                            </label>
                            <input
                              type="text"
                              maxLength={10}
                              value={editForm.mobile}
                              onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value.replace(/\D/g, '') })}
                              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all dark:text-white font-medium"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              Capacity (kW)
                            </label>
                            <input
                              type="number"
                              value={editForm.capacity}
                              onChange={(e) => setEditForm({ ...editForm, capacity: e.target.value })}
                              className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              City
                            </label>
                            <input
                              type="text"
                              value={editForm.city}
                              onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                              className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              GSTIN
                            </label>
                            <input
                              type="text"
                              value={editForm.gstin}
                              onChange={(e) => setEditForm({ ...editForm, gstin: e.target.value })}
                              className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                            />
                          </div>
                        </div>

                        {isSuperAdmin && (
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              Company
                            </label>
                            <select
                              value={editForm.company_id}
                              onChange={(e) => setEditForm({ ...editForm, company_id: e.target.value })}
                              className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                            >
                              <option value="">Select Company</option>
                              {companies.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}

                        <div>
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                            Assign to Agent/User
                          </label>
                          <select
                            value={editForm.user_id}
                            onChange={(e) => setEditForm({ ...editForm, user_id: e.target.value })}
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                          >
                            <option value="">Select Agent...</option>
                            {availableUsers.map((u) => (
                              <option key={u.id} value={u.id}>
                                {u.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              Follow-up Stage
                            </label>
                            <select
                              value={editForm.followup_stage}
                              onChange={(e) => setEditForm({ ...editForm, followup_stage: e.target.value })}
                              className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                            >
                              {followupStages.map((stage) => (
                                <option key={stage} value={stage}>
                                  {stage}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                              Follow-up Date
                            </label>
                            <input
                              type="date"
                              value={editForm.date}
                              onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                              className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-3 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                            Follow-up Remark
                          </label>
                          <textarea
                            value={editForm.remark}
                            onChange={(e) => setEditForm({ ...editForm, remark: e.target.value })}
                            rows="2"
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2 rounded-xl focus:outline-none text-sm dark:text-white"
                          ></textarea>
                        </div>

                        <div>
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                            Pipeline Status
                          </label>
                          <select
                            value={editForm.status}
                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 px-4 py-2.5 rounded-xl focus:outline-none text-sm dark:text-white"
                          >
                            <option value="Lead">Lead</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Qualified">Qualified</option>
                            <option value="Converted">Converted</option>
                            <option value="Lost">Lost</option>
                          </select>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={cancelEdit}
                            className="flex-1 py-2.5 rounded-xl font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={updateCustomer}
                            className="flex-1 py-2.5 rounded-xl font-bold text-white text-sm"
                            style={{
                              background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                            }}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Redesigned Premium Info Panel View */
                      <>
                        <div className="text-center pb-4 border-b border-slate-100 dark:border-slate-800">
                          <div
                            className="w-16 h-16 rounded-3xl flex items-center justify-center text-white text-2xl font-black mx-auto mb-3 shadow-md"
                            style={{
                              background: `linear-gradient(135deg, var(--accent-primary), var(--accent-primary-darker))`,
                            }}
                          >
                            {selectedCustomerDetails.name.charAt(0).toUpperCase()}
                          </div>
                          <h3 className="text-lg font-black text-slate-800 dark:text-white">
                            {selectedCustomerDetails.name}
                          </h3>
                          <div className="mt-2 flex justify-center">{getStatusBadge(selectedCustomerDetails.status)}</div>
                        </div>

                        {/* Customer Relationship Block */}
                        <div className="space-y-4 pt-2">
                          <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-3">
                              Company & Agent Relationship
                            </h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-400 font-bold flex items-center gap-1.5">
                                  <Building2 size={12} /> Company
                                </span>
                                <span className="text-slate-700 dark:text-slate-200 font-black">
                                  {selectedCustomerDetails.company?.name || "N/A"}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100/50 dark:border-slate-800/50">
                                <span className="text-slate-400 font-bold flex items-center gap-1.5">
                                  <UserCheck size={12} /> Assigned Agent
                                </span>
                                <span className="text-slate-700 dark:text-slate-200 font-black">
                                  {selectedCustomerDetails.user?.name || "Unassigned"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Contact Info */}
                          <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-3">
                              Contact Details
                            </h4>
                            <div className="space-y-2.5 text-xs">
                              <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                                <Phone size={14} className="text-slate-400 dark:text-slate-500" />
                                <span className="font-bold">{selectedCustomerDetails.mobile}</span>
                              </div>
                              {selectedCustomerDetails.email && (
                                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                                  <Mail size={14} className="text-slate-400 dark:text-slate-500" />
                                  <span className="font-bold">{selectedCustomerDetails.email}</span>
                                </div>
                              )}
                              {selectedCustomerDetails.city && (
                                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                                  <MapPin size={14} className="text-slate-400 dark:text-slate-500" />
                                  <span className="font-bold">{selectedCustomerDetails.city}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Follow-up Section */}
                          <div className="p-4 bg-[#f1f5f9]/60 dark:bg-slate-950/60 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-3">
                              Sales Follow-up Log
                            </h4>
                            <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                              <div>
                                <p className="text-slate-400 font-bold mb-0.5">Stage</p>
                                {getFollowupStageBadge(selectedCustomerDetails.followup_stage)}
                              </div>
                              <div>
                                <p className="text-slate-400 font-bold mb-0.5">Target Date</p>
                                <span className="text-slate-700 dark:text-slate-200 font-black">
                                  {selectedCustomerDetails.date ? new Date(selectedCustomerDetails.date).toLocaleDateString("en-GB") : "N/A"}
                                </span>
                              </div>
                            </div>
                            <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs">
                              <p className="text-slate-400 font-bold mb-1">Latest Remark</p>
                              <p className="text-slate-700 dark:text-slate-300 italic bg-white dark:bg-slate-900/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 font-medium">
                                "{selectedCustomerDetails.remark || "No lead follow-up notes yet."}"
                              </p>
                            </div>
                          </div>

                          {/* Capacity / GST details */}
                          <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div>
                                <p className="text-slate-400 font-bold mb-0.5">System Capacity</p>
                                <p className="font-black text-slate-800 dark:text-white">{selectedCustomerDetails.capacity || "N/A"}</p>
                              </div>
                              <div>
                                <p className="text-slate-400 font-bold mb-0.5">GSTIN</p>
                                <p className="font-black text-slate-800 dark:text-white uppercase">{selectedCustomerDetails.gstin || "N/A"}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-col gap-2 pt-4">
                          <button
                            onClick={handlePrintAngolap}
                            className="w-full py-2.5 bg-slate-800 dark:bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 text-xs border border-slate-700 hover:bg-slate-700 transition-all shadow-sm"
                          >
                            <Printer size={14} />
                            Print Angolap Profile
                          </button>
                            <button
                              onClick={canEdit(userRole) ? () => startEdit(selectedCustomerDetails) : undefined}
                              disabled={!canEdit(userRole)}
                              title={!canEdit(userRole) ? "Access Denied" : ""}
                              className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 text-white text-xs ${canEdit(userRole) ? '' : 'opacity-50 cursor-not-allowed'}`}
                              style={canEdit(userRole) ? { background: "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))" } : { background: "var(--slate-800)" }}
                            >
                              <Edit size={14} />
                              Edit Profile
                            </button>
                            <button
                              onClick={canDelete(userRole) ? () => setDeletingId(selectedCustomerDetails.id) : undefined}
                              disabled={!canDelete(userRole)}
                              title={!canDelete(userRole) ? "Access Denied" : ""}
                              className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 text-rose-500 border border-rose-200 dark:border-rose-900 text-xs transition-all ${canDelete(userRole) ? 'bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-900/30' : 'opacity-50 cursor-not-allowed bg-transparent'}`}
                            >
                              <Trash size={14} />
                              Delete Profile
                            </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-10 flex flex-col items-center justify-center text-center h-full">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: "rgba(var(--accent-primary-rgb), 0.05)",
                    }}
                  >
                    <Users size={32} style={{ color: "var(--accent-primary)", opacity: 0.6 }} />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">
                    Select a Customer
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-xs text-xs">
                    Choose a customer from the list to view their relationship map, follow-up logs, and printing options.
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl p-8 text-center border border-slate-100 dark:border-slate-800">
            <div className="w-20 h-20 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash size={40} />
            </div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">
              Delete Customer?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm">
              This action cannot be undone. All associated projects and invoices will be lost.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200 font-bold rounded-xl hover:bg-slate-200 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={deleteCustomer}
                className="flex-1 py-3 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 shadow-lg shadow-rose-600/20 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        customerId={selectedCustomerForFeedback?.id}
        customerName={selectedCustomerForFeedback?.name}
      />
      <FollowUpModal
        isOpen={showFollowUpModal}
        onClose={() => setShowFollowUpModal(false)}
        entity={selectedCustomerForFollowUp}
        entityType="customer"
        onSaveSuccess={fetchCustomers}
      />

      {/* Angolap Printable Customer Profile Sheet */}
      <div className="hidden print:block bg-white text-black p-10 min-h-screen text-sm font-sans" id="angolap-print-area">
        <div className="border-b-4 border-slate-900 pb-4 mb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-wider text-slate-900">ANGOLAP</h1>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Customer Profile & Progress Slip</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Printed On</p>
            <p className="text-sm font-black text-slate-900">{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          </div>
        </div>

        {selectedCustomerDetails && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <h3 className="text-xs font-black text-slate-500 uppercase mb-2.5 tracking-widest">Customer Information</h3>
                <p className="text-base font-black text-slate-900">{selectedCustomerDetails.name}</p>
                <div className="mt-2 space-y-1 text-xs text-slate-600 font-semibold">
                  <p>Mobile: {selectedCustomerDetails.mobile}</p>
                  <p>Email: {selectedCustomerDetails.email || "N/A"}</p>
                  <p>City: {selectedCustomerDetails.city || "N/A"}</p>
                  <p>Address: {selectedCustomerDetails.address || "N/A"}</p>
                </div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <h3 className="text-xs font-black text-slate-500 uppercase mb-2.5 tracking-widest">Affiliation & Assignment</h3>
                <p className="text-sm font-black text-slate-900">Company: {selectedCustomerDetails.company?.name || "N/A"}</p>
                <div className="mt-2 space-y-1 text-xs text-slate-600 font-semibold">
                  <p>Assigned Representative: {selectedCustomerDetails.user?.name || "Unassigned"}</p>
                  <p>Representative Email: {selectedCustomerDetails.user?.email || "N/A"}</p>
                  <p>System Capacity: {selectedCustomerDetails.capacity || "N/A"}</p>
                  <p>GSTIN: {selectedCustomerDetails.gstin || "N/A"}</p>
                </div>
              </div>
            </div>

            <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl">
              <h3 className="text-xs font-black text-slate-500 uppercase mb-3.5 tracking-widest">Pipeline Status & Follow-up log</h3>
              <div className="grid grid-cols-3 gap-4 mb-4 pb-3 border-b border-slate-200">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">Status</p>
                  <p className="text-xs font-black text-slate-800 uppercase">{selectedCustomerDetails.status || "Lead"}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">Follow-up Stage</p>
                  <p className="text-xs font-black text-slate-800 uppercase">{selectedCustomerDetails.followup_stage || "No Response"}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">Target Follow-up Date</p>
                  <p className="text-xs font-black text-slate-800">{selectedCustomerDetails.date ? new Date(selectedCustomerDetails.date).toLocaleDateString('en-GB') : "N/A"}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Follow-up Remark</p>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold italic bg-white p-3 rounded-xl border border-slate-200">
                  "{selectedCustomerDetails.remark || "No remark comments logged."}"
                </p>
              </div>
            </div>

            <div className="text-center pt-10 border-t border-slate-200 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Generated by Hyper Info Soft CRM System. Confidential & Internal Use Only.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Customers;
