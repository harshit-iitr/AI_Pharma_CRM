import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import { ShoppingBag, Calendar, IndianRupee, Clock, CheckCircle2, Settings, Activity, AlertCircle, Search } from "lucide-react";
import api from "../api/axios";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Accent color and dark mode setup
  useEffect(() => {
    const savedAccentColor = localStorage.getItem('accentColor') || '#0d9488';
    document.documentElement.style.setProperty('--accent-primary', savedAccentColor);
    const r = parseInt(savedAccentColor.slice(1, 3), 16);
    const g = parseInt(savedAccentColor.slice(3, 5), 16);
    const b = parseInt(savedAccentColor.slice(5, 7), 16);
    const darkerR = Math.max(0, r - 30);
    const darkerG = Math.max(0, g - 30);
    const darkerB = Math.max(0, b - 30);
    const darkerColor = `#${darkerR.toString(16).padStart(2, '0')}${darkerG.toString(16).padStart(2, '0')}${darkerB.toString(16).padStart(2, '0')}`;
    document.documentElement.style.setProperty('--accent-primary-darker', darkerColor);
    document.documentElement.style.setProperty('--accent-primary-rgb', `${r}, ${g}, ${b}`);

    const handleStorageChange = () => {
      const newAccent = localStorage.getItem('accentColor') || '#0d9488';
      document.documentElement.style.setProperty('--accent-primary', newAccent);
      const rNew = parseInt(newAccent.slice(1, 3), 16);
      const gNew = parseInt(newAccent.slice(3, 5), 16);
      const bNew = parseInt(newAccent.slice(5, 7), 16);
      const darkerRNew = Math.max(0, rNew - 30);
      const darkerGNew = Math.max(0, gNew - 30);
      const darkerBNew = Math.max(0, bNew - 30);
      const darkerColorNew = `#${darkerRNew.toString(16).padStart(2, '0')}${darkerGNew.toString(16).padStart(2, '0')}${darkerBNew.toString(16).padStart(2, '0')}`;
      document.documentElement.style.setProperty('--accent-primary-darker', darkerColorNew);
      document.documentElement.style.setProperty('--accent-primary-rgb', `${rNew}, ${gNew}, ${bNew}`);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const fetchData = useCallback(() => {
    setLoading(true);
    api.get("/orders")
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
          console.error("Error fetching orders:", err);
          setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const trackingSteps = [
    { id: "pending", label: "Order Placed", icon: Clock },
    { id: "processing", label: "Processing & Planning", icon: Settings },
    { id: "installation", label: "Project Implementation", icon: Activity },
    { id: "completed", label: "Project Completed", icon: CheckCircle2 }
  ];

  const getStepIndex = (status) => {
    if (status === 'cancelled') return -1;
    return trackingSteps.findIndex(s => s.id === status);
  };

  const filteredOrders = orders.filter((order) => {
    const orderIdStr = `ORD-2026-${String(order.id).padStart(3,'0')}`;
    const dateStr = new Date(order.order_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const amountStr = parseFloat(order.total_amount).toLocaleString('en-IN');
    return (
      orderIdStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dateStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      amountStr.includes(searchTerm)
    );
  });

  return (
    <div className="flex bg-[#f8fafc] dark:bg-[#060813] min-h-screen relative overflow-hidden transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 w-full overflow-y-auto hide-scrollbar relative z-10">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
              <ShoppingBag className="text-slate-400 dark:text-slate-500" size={24} strokeWidth={2} />
              My Service Tracker
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              Track the live progress of your projects.
            </p>
          </div>
        </header>

        <div className="mb-6 relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search projects by ID, status, date, or amount..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2.5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:outline-none w-full shadow-sm text-sm transition-all dark:text-white"
            style={{
              boxShadow: "0 0 0 2px rgba(var(--accent-primary-rgb), 0.05)",
              borderColor: "var(--accent-primary)",
            }}
          />
        </div>

        <div className="space-y-6">
          {loading ? (
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl p-10 text-center text-slate-400 dark:text-slate-500 font-medium shadow-sm border border-slate-100 dark:border-slate-800">
              Loading your tracking data...
            </div>
          ) : filteredOrders.length > 0 ? (
            filteredOrders.map((order) => {
              const currentStepIndex = getStepIndex(order.status);
              const isCancelled = order.status === 'cancelled';

              return (
                <div key={order.id} className="bg-white dark:bg-slate-900/60 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 relative overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Project #ORD-2026-{String(order.id).padStart(3,'0')}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                        <span className="flex items-center gap-1.5"><Calendar size={16} className="text-slate-400 dark:text-slate-500" /> {new Date(order.order_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1.5"><IndianRupee size={16} className="text-slate-400 dark:text-slate-500" /> {parseFloat(order.total_amount).toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    {isCancelled ? (
                       <span className="px-4 py-2 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-full text-sm font-bold flex items-center gap-2 w-fit">
                         <AlertCircle size={16} /> PROJECT CANCELLED
                       </span>
                    ) : (
                      <span className="px-4 py-2 rounded-full text-sm font-bold border w-fit" style={{ backgroundColor: 'rgba(var(--accent-primary-rgb), 0.1)', color: 'var(--accent-primary)', borderColor: 'var(--accent-primary)' }}>
                         {order.status.toUpperCase()}
                      </span>
                    )}
                  </div>

                  {/* Tracking Timeline */}
                  {!isCancelled && (
                    <div className="relative pt-4 pb-2">
                      {/* Background Line */}
                      <div className="absolute top-10 left-8 right-8 h-1 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
                      
                      {/* Active Progress Line */}
                      <div 
                        className="absolute top-10 left-8 h-1 rounded-full transition-all duration-1000"
                        style={{ width: `${(Math.max(0, currentStepIndex) / (trackingSteps.length - 1)) * 100}%`, backgroundColor: 'var(--accent-primary)' }}
                      ></div>

                      <div className="relative flex justify-between overflow-x-auto">
                        {trackingSteps.map((step, index) => {
                          const StepIcon = step.icon;
                          const isCompleted = index <= currentStepIndex;
                          const isCurrent = index === currentStepIndex;

                          return (
                            <div key={step.id} className="flex flex-col items-center gap-3 z-10 min-w-[120px]">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${isCompleted ? 'shadow-lg scale-110 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-2 border-white dark:border-slate-900'}`} style={isCompleted ? { backgroundColor: 'var(--accent-primary)', boxShadow: '0 10px 15px -3px rgba(var(--accent-primary-rgb), 0.3)' } : {}}>
                                <StepIcon size={20} className={isCurrent ? 'animate-pulse' : ''} />
                              </div>
                              <div className="text-center">
                                <div className={`text-sm font-bold ${isCompleted ? 'text-slate-800 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                                  {step.label}
                                </div>
                                {isCurrent && (
                                  <div className="text-xs font-semibold mt-1" style={{ color: 'var(--accent-primary)' }}>Current Status</div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl p-10 text-center text-slate-400 dark:text-slate-500 font-medium shadow-sm border border-slate-100 dark:border-slate-800">
              You don't have any active projects yet.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default MyOrders;
