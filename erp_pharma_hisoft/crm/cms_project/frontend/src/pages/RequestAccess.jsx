import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { ShieldCheck, Send, AlertCircle, Clock } from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";

function RequestAccess() {
  const [loading, setLoading] = useState(false);
  const [existingRequest, setExistingRequest] = useState(null);
  const [formData, setFormData] = useState({
    requested_role: "user",
    notes: ""
  });

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    // Check if user has already submitted a request (we can fetch this or rely on backend error)
    // For simplicity, we just rely on the backend error (400) if they already requested.
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/role-requests", formData);
      toast.success("Role request submitted successfully!");
      setExistingRequest(true);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 400) {
        setExistingRequest(true);
        toast.error("You already have a pending request.");
      } else {
        toast.error("Failed to submit request.");
      }
    }
    setLoading(false);
  };

  return (
    <div className="flex bg-[var(--bg-primary,#f8fafc)] dark:bg-[var(--bg-primary,#060d1f)] min-h-screen font-sans text-slate-700 dark:text-slate-300">
      <Sidebar />

      <main className="flex-1 p-4 lg:p-8 flex flex-col items-center justify-center">
        
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-8 text-center animate-fadeIn">
          
          <div className="w-20 h-20 bg-teal-50 dark:bg-teal-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="text-teal-600 dark:text-teal-400" size={36} />
          </div>

          <h1 className="text-2xl font-black text-slate-800 dark:text-white mb-2">Request Access</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            Welcome, <strong>{currentUser.name}</strong>! Your account is currently in <strong>Guest</strong> mode. 
            Please request a package/role to access the system features.
          </p>

          {existingRequest ? (
            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 text-center">
              <Clock className="text-amber-500 mx-auto mb-3" size={28} />
              <h3 className="text-amber-700 dark:text-amber-500 font-bold mb-1">Request Pending</h3>
              <p className="text-amber-600/80 dark:text-amber-400/80 text-xs">
                Your request is currently being reviewed by an Administrator. Please check back later.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-2 uppercase tracking-wide">
                  Select Role / Package
                </label>
                <select
                  required
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm dark:text-white transition-all"
                  value={formData.requested_role}
                  onChange={(e) => setFormData({ ...formData, requested_role: e.target.value })}
                >
                  <option value="user">User (Staff)</option>
                  <option value="customer">Customer</option>
                  <option value="manager">Manager</option>
                  <option value="editor">Editor</option>
                  <option value="viewer">Viewer</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-2 uppercase tracking-wide">
                  Additional Notes (Optional)
                </label>
                <textarea
                  placeholder="Explain why you need this access..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm dark:text-white transition-all resize-none h-24"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold shadow-md transition-all active:scale-[0.98] text-white disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(to right, #0d9488, #0f766e)" }}
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send size={18} />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </main>
    </div>
  );
}

export default RequestAccess;
