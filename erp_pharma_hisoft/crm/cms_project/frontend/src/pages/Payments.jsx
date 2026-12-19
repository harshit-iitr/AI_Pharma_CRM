import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import {
  CreditCard,
  Search,
  IndianRupee,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
} from "lucide-react";
import api from "../api/axios";
import { exportToCSV } from "../utils/csvExport";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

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

  const fetchPayments = useCallback(() => {
    setLoading(true);
    api
      .get("/payments")
      .then((res) => {
        setPayments(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching payments:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const filteredPayments = payments.filter(
    (p) =>
      p.razorpay_payment_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.order?.customer?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      p.status.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "success":
        return (
          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            <CheckCircle2 size={14} />
            {status.toUpperCase()}
          </span>
        );
      case "failed":
        return (
          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            <XCircle size={14} />
            {status.toUpperCase()}
          </span>
        );
      case "pending":
        return (
          <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            <Clock size={14} />
            {status.toUpperCase()}
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
            {status.toUpperCase()}
          </span>
        );
    }
  };

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative overflow-hidden transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-y-auto hide-scrollbar relative z-10">
        {/* Header section */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
              <CreditCard
                className="text-slate-400 dark:text-slate-500"
                size={24}
                strokeWidth={2}
              />
              Payment History
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              View all customer payment transactions and status.
            </p>
          </div>

          <button
            onClick={() => exportToCSV(filteredPayments.map(p => ({
              id: p.id,
              payment_id: p.razorpay_payment_id || 'N/A',
              customer: p.order?.customer?.name || 'N/A',
              amount: p.amount,
              status: p.status,
              created_at: p.created_at
            })), 'payments_transactions.csv')}
            className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-2xl font-bold text-sm shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2"
          >
            <Download size={18} />
            Export CSV
          </button>
        </header>

        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex-1 min-w-[250px] relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              size={16}
              strokeWidth={2}
            />
            <input
              type="text"
              placeholder="Search by Payment ID, Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none w-full shadow-sm text-sm transition-all dark:text-white"
              style={{
                boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)",
                borderColor: "var(--accent-primary)",
              }}
            />
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/50 dark:bg-slate-950/30">
                <tr className="text-left text-slate-500 dark:text-slate-400 text-xs">
                  <th className="px-5 py-3 font-medium">Transaction ID</th>
                  <th className="px-5 py-3 font-medium">Order & Customer</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Method</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {loading ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-12 text-slate-400 dark:text-slate-500 font-medium text-sm"
                    >
                      Loading payments...
                    </td>
                  </tr>
                ) : filteredPayments.length > 0 ? (
                  filteredPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <span className="font-bold text-slate-800 dark:text-white text-sm">
                          {payment.razorpay_payment_id ||
                            payment.razorpay_order_id ||
                            "N/A"}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="font-semibold text-slate-700 dark:text-slate-200 text-sm">
                          {payment.order?.customer?.name || "Unknown"}
                        </div>
                        <div className="text-xs text-slate-400 dark:text-slate-500">
                          Order: #ORD-2026-
                          {String(payment.order_id).padStart(3, "0")}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center font-black text-slate-800 dark:text-white">
                          <IndianRupee
                            size={14}
                            className="text-slate-400 dark:text-slate-500"
                          />
                          {parseFloat(payment.amount).toLocaleString("en-IN")}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-200">
                          {payment.payment_method.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                          {new Date(payment.created_at).toLocaleString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            },
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        {getStatusBadge(payment.status)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-12 text-slate-400 dark:text-slate-500 font-medium text-sm"
                    >
                      No payments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Payments;
