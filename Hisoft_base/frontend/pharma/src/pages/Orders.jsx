import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  ShoppingBag,
  Plus,
  Search,
  Filter,
  Calendar,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  Sun,
  Settings,
  Trash,
  Edit,
  Menu,
  ArrowRight,
  User,
  Layout,
  Globe,
  Smartphone,
  Target,
  BarChart3,
  Cloud,
  Activity,
  X,
  Headset,
  Download
} from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";
import { exportToCSV } from "../utils/csvExport";
import { canCreate, canEdit } from "../utils/permissions";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const [editFormData, setEditFormData] = useState({
    customer_id: "",
    order_date: "",
    total_amount: "",
    status: "",
  });

  // Form State
  const [formData, setFormData] = useState({
    customer_id: "",
    order_date: new Date().toISOString().split("T")[0],
    total_amount: "",
    status: "pending",
    service_name: "",
  });

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userRole = currentUser.role || 'user';

  const navigate = useNavigate();

  // Accent color and dark mode setup
  useEffect(() => {
    const savedAccentColor = localStorage.getItem("accentColor") || "#0d9488";
    document.documentElement.style.setProperty(
      "--accent-primary",
      savedAccentColor,
    );
    const r = parseInt(savedAccentColor.slice(1, 3), 16);
    const g = parseInt(savedAccentColor.slice(3, 5), 16);
    const b = parseInt(savedAccentColor.slice(5, 7), 16);
    const darkerR = Math.max(0, r - 30);
    const darkerG = Math.max(0, g - 30);
    const darkerB = Math.max(0, b - 30);
    const darkerColor = `#${darkerR.toString(16).padStart(2, "0")}${darkerG.toString(16).padStart(2, "0")}${darkerB.toString(16).padStart(2, "0")}`;
    document.documentElement.style.setProperty(
      "--accent-primary-darker",
      darkerColor,
    );
    document.documentElement.style.setProperty(
      "--accent-primary-rgb",
      `${r}, ${g}, ${b}`,
    );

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
      document.documentElement.style.setProperty(
        "--accent-primary-darker",
        darkerColorNew,
      );
      document.documentElement.style.setProperty(
        "--accent-primary-rgb",
        `${rNew}, ${gNew}, ${bNew}`,
      );
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Role Security
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.role !== "admin" && user.role !== "user") {
      navigate("/");
    }
  }, [navigate]);

  // Fetch Orders and Customers
  const fetchData = useCallback(() => {
    setLoading(true);
    api
      .get("/orders")
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
        setLoading(false);
      });
  }, []);

  const fetchCustomers = useCallback(() => {
    api
      .get("/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => console.error("Error fetching customers:", err));
  }, []);

  useEffect(() => {
    fetchData();
    fetchCustomers();
  }, [fetchData, fetchCustomers]);

  const handleCreateOrder = (e) => {
    e.preventDefault();
    api
      .post("/orders", formData)
      .then(() => {
        setIsModalOpen(false);
        fetchData();
        setFormData({
          customer_id: "",
          order_date: new Date().toISOString().split("T")[0],
          total_amount: "",
          status: "pending",
          service_name: "",
        });
        toast.success("Order created successfully!");
      })
      .catch((err) => {
        console.error("Error creating order:", err);
        toast.error("Failed to create order.");
      });
  };

  const deleteOrder = async () => {
    if (!deletingId) return;

    try {
      await api.delete(`/orders/${deletingId}`);
      setOrders(orders.filter((o) => o.id !== deletingId));
      setDeletingId(null);
      toast.success("Order deleted successfully!");
    } catch (error) {
      console.error("Error deleting order:", error);
      toast.error("Failed to delete order.");
    }
  };

  const startEditOrder = (order) => {
    setEditingOrder(order);
    setEditFormData({
      customer_id: order.customer_id,
      order_date: order.order_date,
      total_amount: order.total_amount,
      status: order.status,
    });
  };

  const handleUpdateOrder = (e) => {
    e.preventDefault();
    api
      .put(`/orders/${editingOrder.id}`, editFormData)
      .then(() => {
        setEditingOrder(null);
        fetchData();
        toast.success("Order updated successfully!");
      })
      .catch((err) => {
        console.error("Error updating order:", err);
        toast.error("Failed to update order.");
      });
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.id.toString().includes(searchTerm) ||
      o.customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.status.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return (
          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <CheckCircle2 size={12} />
            Completed
          </span>
        );
      case "in_progress":
      case "processing":
      case "installation":
        return (
          <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <Clock size={12} />
            In Progress
          </span>
        );
      case "cancelled":
        return (
          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            <XCircle size={12} />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
            Pending
          </span>
        );
    }
  };

  // Stats calculation
  const stats = {
    total: orders.length,
    active: orders.filter(
      (o) =>
        o.status === "pending" ||
        o.status === "in_progress" ||
        o.status === "processing" ||
        o.status === "installation",
    ).length,
    completed: orders.filter((o) => o.status === "completed").length,
    inProgress: orders.filter(
      (o) =>
        o.status === "in_progress" ||
        o.status === "processing" ||
        o.status === "installation",
    ).length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  // Mock top services (same as image)
  const topServices = [
    { name: "Website Development", orders: 8, icon: Globe },
    { name: "Mobile App Development", orders: 6, icon: Smartphone },
    { name: "Digital Marketing", orders: 4, icon: Target },
    { name: "SEO Optimization", orders: 3, icon: BarChart3 },
    { name: "Cloud Services", orders: 3, icon: Cloud },
  ];

  // Mock recent activities (same as image)
  const recentActivities = [
    {
      id: 1,
      type: "update",
      text: "Rahul Sharma's order has been updated",
      time: "23 May 2026, 11:24 AM",
      orderId: "ORD-2026-001",
    },
    {
      id: 2,
      type: "new",
      text: "New order received from Priya Mehta",
      time: "23 May 2026, 10:05 AM",
      orderId: "ORD-2026-002",
    },
    {
      id: 3,
      type: "complete",
      text: "Vikram Patel's order marked as completed",
      time: "22 May 2026, 04:32 PM",
      orderId: "ORD-2026-003",
    },
  ];

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative overflow-hidden transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-y-auto hide-scrollbar relative z-10">
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
              <ShoppingBag
                className="text-slate-400 dark:text-slate-500"
                size={24}
                strokeWidth={2}
              />
              Project Orders
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              Monitor and manage all active projects.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => exportToCSV(filteredOrders.map(o => ({
                id: o.id,
                customer: o.customer?.name || 'N/A',
                order_date: o.order_date,
                total_amount: o.total_amount,
                status: o.status,
                service_name: o.service_name || 'N/A'
              })), 'orders_report.csv')}
              className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-4 py-3 rounded-2xl font-bold text-sm shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              <Download size={18} />
              Export CSV
            </button>
            {canCreate(userRole) && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-white px-6 py-3 rounded-2xl font-bold shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{
                  background:
                    "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                  boxShadow:
                    "0 10px 15px -3px rgba(var(--accent-primary-rgb), 0.3)",
                }}
              >
                <Plus size={18} />
                Add Project
              </button>
            )}
          </div>
        </header>

        {/* Stats Dashboard - Same as image layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
              <Layout size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                Total Orders
              </p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                {stats.total}
              </h3>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <ShoppingBag size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                Active Orders
              </p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                {stats.active}
              </h3>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              <CheckCircle2 size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                Completed Orders
              </p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                {stats.completed}
              </h3>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
              <Clock size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                In Progress
              </p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                {stats.inProgress}
              </h3>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900/60 p-5 rounded-2xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 transition-all duration-300 shadow-sm">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
              <XCircle size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                Cancelled Orders
              </p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                {stats.cancelled}
              </h3>
            </div>
          </div>
        </div>

        {/* Main Grid Layout - Same as image with Customers on left and Payments on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
          {/* Left Column: Customers / Order Information table */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3 items-center justify-between">
              <div className="relative flex-1 min-w-[250px]">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  size={16}
                  strokeWidth={2}
                />
                <input
                  type="text"
                  placeholder="Search by order ID, customer name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:outline-none w-full shadow-sm text-sm transition-all dark:text-white"
                  style={{
                    boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                    borderColor: "var(--accent-primary)",
                  }}
                />
              </div>
              <button className="px-5 py-2.5 rounded-2xl text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm active:scale-95 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <Filter size={16} strokeWidth={2} />
                Filters
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h2 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                  <User size={16} />
                  Order Information
                </h2>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: "var(--accent-primary)",
                    opacity: 0.1,
                    color: "var(--accent-primary)",
                  }}
                >
                  This Month ▼
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {loading ? (
                  <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm">
                    Loading orders...
                  </div>
                ) : (
                  filteredOrders.slice(0, 8).map((order, index) => (
                    <div
                      key={order.id || index}
                      className="px-5 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm"
                          style={{
                            backgroundColor: "var(--accent-primary)",
                            opacity: 0.1,
                            color: "var(--accent-primary)",
                          }}
                        >
                          {order.customer?.name?.charAt(0) || "U"}
                          {order.customer?.name?.charAt(1) || ""}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-bold text-slate-800 dark:text-white text-sm">
                              #
                              {order.id
                                ? `ORD-2026-${String(order.id).padStart(3, "0")}`
                                : "ORD-000"}
                            </p>
                            <p className="text-xs text-slate-400 dark:text-slate-500">
                              {order.service_name || "Project"}
                            </p>
                          </div>
                          <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">
                            {order.customer?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">
                            {order.customer?.mobile ||
                              order.customer?.email ||
                              ""}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {canEdit(userRole) && (
                          <button
                            onClick={() => startEditOrder(order)}
                            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          >
                            <Edit size={16} className="text-slate-400" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
                {!loading && filteredOrders.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-3">
                      <ShoppingBag size={24} />
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
                      No orders found. Add your first project order!
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Showing {Math.min(8, filteredOrders.length)} of{" "}
                  {filteredOrders.length} orders
                </p>
                <div className="flex gap-1">
                  <button className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                    <ArrowRight size={14} className="rotate-180" />
                  </button>
                  <button
                    className="w-8 h-8 rounded-lg text-xs font-bold text-white"
                    style={{ backgroundColor: "var(--accent-primary)" }}
                  >
                    1
                  </button>
                  <button className="w-8 h-8 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                    2
                  </button>
                  <button className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Payments / Top Services */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h2 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                  <IndianRupee size={16} />
                  Payment Information
                </h2>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: "var(--accent-primary)",
                    opacity: 0.1,
                    color: "var(--accent-primary)",
                  }}
                >
                  Top Services ▼
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {topServices.map((service, idx) => (
                  <div
                    key={idx}
                    className="px-5 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                        <service.icon size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white text-sm">
                          {service.name}
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">
                          {service.orders} orders this month
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        ₹{(service.orders * 25000).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activities / Contact Support section */}
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                  <Activity size={16} />
                  Recent Activities
                </h2>
              </div>
              <div className="p-5 space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex gap-3 text-sm">
                    <div
                      className={`mt-1 w-2 h-2 rounded-full ${activity.type === "update" ? "bg-emerald-500" : activity.type === "new" ? "bg-blue-500" : "bg-purple-500"}`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-slate-700 dark:text-slate-200 text-xs">
                        {activity.text}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">
                        Order #{activity.orderId} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 pb-5">
                <button className="w-full py-2.5 text-xs font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                  <Headset size={14} />
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal for Creating New Order - same structure */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                New Project Order
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleCreateOrder} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Select Customer
                </label>
                <select
                  required
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                  style={{
                    boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                    borderColor: "var(--accent-primary)",
                  }}
                  value={formData.customer_id}
                  onChange={(e) =>
                    setFormData({ ...formData, customer_id: e.target.value })
                  }
                >
                  <option value="">Choose a customer...</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Service Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                  style={{
                    boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                    borderColor: "var(--accent-primary)",
                  }}
                  placeholder="e.g. Website Development"
                  value={formData.service_name}
                  onChange={(e) =>
                    setFormData({ ...formData, service_name: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Order Date
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                    style={{
                      boxShadow:
                        "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                      borderColor: "var(--accent-primary)",
                    }}
                    value={formData.order_date}
                    onChange={(e) =>
                      setFormData({ ...formData, order_date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Total Amount
                  </label>
                  <div className="relative">
                    <IndianRupee
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                      size={14}
                    />
                    <input
                      type="number"
                      placeholder="0.00 (Optional)"
                      className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                      style={{
                        boxShadow:
                          "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                        borderColor: "var(--accent-primary)",
                      }}
                      value={formData.total_amount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          total_amount: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Project Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["pending", "in_progress", "completed", "cancelled"].map(
                    (s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFormData({ ...formData, status: s })}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${formData.status === s ? "text-white border-transparent" : "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"}`}
                        style={
                          formData.status === s
                            ? { backgroundColor: "var(--accent-primary)" }
                            : {}
                        }
                      >
                        {s.replace("_", " ").toUpperCase()}
                      </button>
                    ),
                  )}
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl font-bold shadow-md transition-all active:scale-95 text-white text-sm"
                  style={{
                    background:
                      "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                    boxShadow:
                      "0 10px 15px -3px rgba(var(--accent-primary-rgb), 0.3)",
                  }}
                >
                  Save Project Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Order Modal */}
      {editingOrder && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                Edit Project Order
              </h2>
              <button
                onClick={() => setEditingOrder(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleUpdateOrder} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Customer
                </label>
                <select
                  required
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                  style={{
                    boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                    borderColor: "var(--accent-primary)",
                  }}
                  value={editFormData.customer_id}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      customer_id: e.target.value,
                    })
                  }
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Order Date
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                    style={{
                      boxShadow:
                        "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                      borderColor: "var(--accent-primary)",
                    }}
                    value={editFormData.order_date}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        order_date: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Total Amount
                  </label>
                  <input
                    type="number"
                    placeholder="0.00 (Optional)"
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-sm dark:text-white"
                    style={{
                      boxShadow:
                        "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                      borderColor: "var(--accent-primary)",
                    }}
                    value={editFormData.total_amount}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        total_amount: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["pending", "in_progress", "completed", "cancelled"].map(
                    (s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() =>
                          setEditFormData({ ...editFormData, status: s })
                        }
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${editFormData.status === s ? "text-white border-transparent" : "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"}`}
                        style={
                          editFormData.status === s
                            ? { backgroundColor: "var(--accent-primary)" }
                            : {}
                        }
                      >
                        {s.replace("_", " ").toUpperCase()}
                      </button>
                    ),
                  )}
                </div>
              </div>
              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="flex-1 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl font-bold text-white text-sm"
                  style={{
                    background:
                      "linear-gradient(to right, var(--accent-primary), var(--accent-primary-darker))",
                  }}
                >
                  Update Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[32px] shadow-2xl p-8 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-20 h-20 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash size={40} />
            </div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">
              Delete Order?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm">
              Are you sure you want to delete this order? This cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm"
              >
                Cancel
              </button>
              <button
                onClick={deleteOrder}
                className="flex-1 py-3.5 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 shadow-lg shadow-rose-600/20 transition-all text-sm"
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

export default Orders;
