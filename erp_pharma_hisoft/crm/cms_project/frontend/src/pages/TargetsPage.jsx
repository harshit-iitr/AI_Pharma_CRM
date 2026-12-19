import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import {
  Target, Trophy, TrendingUp, BarChart3, Plus, Search, Filter,
  Calendar, Layers, MapPin, DollarSign, Award, ArrowUpRight, ArrowDownRight,
  ChevronRight, RefreshCw, X, CheckCircle2, AlertCircle, Trash2, Edit3
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, Legend
} from 'recharts';

export default function TargetsPage() {
  const [activeTab, setActiveTab] = useState("tva"); // 'tva' | 'targets' | 'leaderboard' | 'ytd'
  const [loading, setLoading] = useState(false);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);

  // Data states
  const [tvaData, setTvaData] = useState({
    summary: { target_value: 0, achieved_value: 0, achievement_pct: 0, target_units: 0, achieved_units: 0 },
    by_product: [],
    by_user: []
  });
  const [targetsList, setTargetsList] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [ytdData, setYtdData] = useState([]);
  const [leaderboardRole, setLeaderboardRole] = useState("mr");

  // Masters for modals
  const [users, setUsers] = useState([]);
  const [territories, setTerritories] = useState([]);
  const [products, setProducts] = useState([]);

  // Modals
  const [showTargetModal, setShowTargetModal] = useState(false);
  const [showAchModal, setShowAchModal] = useState(false);
  const [editingTarget, setEditingTarget] = useState(null);

  const [targetForm, setTargetForm] = useState({
    user_id: "",
    territory_id: "",
    product_id: "",
    target_month: new Date().getMonth() + 1,
    target_year: new Date().getFullYear(),
    period_type: "monthly",
    target_value: "",
    target_units: "",
    notes: ""
  });

  const [achForm, setAchForm] = useState({
    user_id: "",
    territory_id: "",
    product_id: "",
    period_month: new Date().getMonth() + 1,
    period_year: new Date().getFullYear(),
    achieved_value: "",
    achieved_units: "",
    growth_pct: ""
  });

  // Fetch initial masters
  useEffect(() => {
    loadMasters();
  }, []);

  // Fetch data on filter change
  useEffect(() => {
    loadData();
  }, [activeTab, year, month, leaderboardRole]);

  const loadMasters = async () => {
    try {
      const [uRes, tRes, pRes] = await Promise.all([
        api.get("/users"),
        api.get("/pharma/territories"),
        api.get("/pharma/products")
      ]);
      setUsers(uRes.data?.data || uRes.data || []);
      setTerritories(tRes.data?.data || tRes.data || []);
      setProducts(pRes.data?.data || pRes.data || []);
    } catch (err) {
      console.error("Failed to load masters", err);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === "tva") {
        const res = await api.get(`/pharma/tva?year=${year}&month=${month}`);
        setTvaData(res.data);
      } else if (activeTab === "targets") {
        const res = await api.get(`/pharma/targets?year=${year}&month=${month}`);
        setTargetsList(res.data);
      } else if (activeTab === "leaderboard") {
        const res = await api.get(`/pharma/leaderboard?role=${leaderboardRole}&year=${year}&month=${month}`);
        setLeaderboard(res.data);
      } else if (activeTab === "ytd") {
        const res = await api.get(`/pharma/ytd-summary?year=${year}`);
        setYtdData(res.data);
      }
    } catch (err) {
      console.error("Error loading targets data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTarget = async (e) => {
    e.preventDefault();
    try {
      if (editingTarget) {
        await api.put(`/pharma/targets/${editingTarget.id}`, targetForm);
      } else {
        await api.post("/pharma/targets", targetForm);
      }
      setShowTargetModal(false);
      setEditingTarget(null);
      loadData();
    } catch (err) {
      alert("Error saving target: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteTarget = async (id) => {
    if (!confirm("Are you sure you want to delete this target?")) return;
    try {
      await api.delete(`/pharma/targets/${id}`);
      loadData();
    } catch (err) {
      alert("Failed to delete target");
    }
  };

  const handleSaveAchievement = async (e) => {
    e.preventDefault();
    try {
      await api.post("/pharma/achievements", achForm);
      setShowAchModal(false);
      loadData();
    } catch (err) {
      alert("Error saving achievement: " + (err.response?.data?.message || err.message));
    }
  };

  const months = [
    { num: 1, name: "January" }, { num: 2, name: "February" }, { num: 3, name: "March" },
    { num: 4, name: "April" }, { num: 5, name: "May" }, { num: 6, name: "June" },
    { num: 7, name: "July" }, { num: 8, name: "August" }, { num: 9, name: "September" },
    { num: 10, name: "October" }, { num: 11, name: "November" }, { num: 12, name: "December" }
  ];

  return (
    <div className="flex h-screen bg-[#f8fafc] dark:bg-[#070b14] overflow-hidden text-slate-800 dark:text-slate-100">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-[#0d1527]/80 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 bg-gradient-to-tr from-emerald-500 to-teal-500 text-white rounded-lg shadow-sm">
                  <Target size={18} />
                </span>
                <div>
                  <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                    Target vs Achievement (TVA) & Planning
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Territory, Product & Representative Targets, Sales Realization & Leaderboards
                  </p>
                </div>
              </div>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {months.map(m => (
                  <option key={m.num} value={m.num}>{m.name}</option>
                ))}
              </select>

              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {[2025, 2026, 2027].map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>

              <button
                onClick={() => {
                  setEditingTarget(null);
                  setTargetForm({
                    user_id: "",
                    territory_id: "",
                    product_id: "",
                    target_month: month,
                    target_year: year,
                    period_type: "monthly",
                    target_value: "",
                    target_units: "",
                    notes: ""
                  });
                  setShowTargetModal(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow transition"
              >
                <Plus size={14} /> Set Target
              </button>

              <button
                onClick={() => {
                  setAchForm({
                    user_id: "",
                    territory_id: "",
                    product_id: "",
                    period_month: month,
                    period_year: year,
                    achieved_value: "",
                    achieved_units: "",
                    growth_pct: ""
                  });
                  setShowAchModal(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg hover:bg-emerald-100 transition"
              >
                <Plus size={14} /> Log Achievement
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-4 border-b border-slate-200 dark:border-slate-800 pb-px">
            {[
              { id: "tva", label: "TVA Overview", icon: BarChart3 },
              { id: "targets", label: "Targets Directory", icon: Target },
              { id: "leaderboard", label: "Field Leaderboard", icon: Trophy },
              { id: "ytd", label: "Annual Trend (YTD)", icon: TrendingUp }
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold transition-all border-b-2 -mb-px ${
                    active
                      ? "border-teal-600 text-teal-600 dark:text-teal-400 bg-teal-50/50 dark:bg-teal-950/20"
                      : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <Icon size={14} /> {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 space-y-6">
          {/* Summary Metric Ribbon (Available across tabs) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                <span>Monthly Target</span>
                <Target size={16} className="text-teal-500" />
              </div>
              <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">
                ₹{Number(tvaData.summary?.target_value || 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Units Target: {Number(tvaData.summary?.target_units || 0).toLocaleString()}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                <span>Realized Achievement</span>
                <DollarSign size={16} className="text-emerald-500" />
              </div>
              <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">
                ₹{Number(tvaData.summary?.achieved_value || 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Units Sold: {Number(tvaData.summary?.achieved_units || 0).toLocaleString()}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                <span>Achievement Ratio</span>
                <Award size={16} className="text-amber-500" />
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-2xl font-black text-slate-800 dark:text-white">
                  {tvaData.summary?.achievement_pct || 0}%
                </p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  (tvaData.summary?.achievement_pct || 0) >= 100
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400"
                    : (tvaData.summary?.achievement_pct || 0) >= 75
                    ? "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400"
                    : "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400"
                }`}>
                  {(tvaData.summary?.achievement_pct || 0) >= 100 ? "Ahead" : (tvaData.summary?.achievement_pct || 0) >= 75 ? "On Track" : "Lagging"}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${Math.min(tvaData.summary?.achievement_pct || 0, 100)}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                <span>Variance (Gap)</span>
                <TrendingUp size={16} className="text-indigo-500" />
              </div>
              {(() => {
                const gap = (tvaData.summary?.target_value || 0) - (tvaData.summary?.achieved_value || 0);
                const isSurplus = gap <= 0;
                return (
                  <>
                    <p className={`text-2xl font-black mt-1 ${isSurplus ? "text-emerald-600" : "text-rose-500"}`}>
                      {isSurplus ? "+" : "-"}₹{Math.abs(gap).toLocaleString()}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {isSurplus ? "Exceeded target goal" : "Deficit to achieve"}
                    </p>
                  </>
                );
              })()}
            </div>
          </div>

          {/* TAB 1: TVA OVERVIEW */}
          {activeTab === "tva" && (
            <div className="space-y-6">
              {/* Product-wise TVA */}
              <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">
                    Product & Brand Performance Breakdown
                  </h3>
                  <span className="text-xs text-slate-400">Sorted by target volume</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="py-2.5 px-3">Product / Brand</th>
                        <th className="py-2.5 px-3 text-right">Target Value (₹)</th>
                        <th className="py-2.5 px-3 text-right">Achieved Value (₹)</th>
                        <th className="py-2.5 px-3 text-right">Target Units</th>
                        <th className="py-2.5 px-3 text-right">Achieved Units</th>
                        <th className="py-2.5 px-3 text-center">Progress</th>
                        <th className="py-2.5 px-3 text-right">% Achieved</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                      {tvaData.by_product?.length > 0 ? (
                        tvaData.by_product.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                            <td className="py-3 px-3 font-bold text-slate-800 dark:text-white flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-teal-500" />
                              {item.product_name}
                            </td>
                            <td className="py-3 px-3 text-right">₹{Number(item.target_value).toLocaleString()}</td>
                            <td className="py-3 px-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
                              ₹{Number(item.achieved_value).toLocaleString()}
                            </td>
                            <td className="py-3 px-3 text-right text-slate-500">{Number(item.target_units).toLocaleString()}</td>
                            <td className="py-3 px-3 text-right text-slate-500">{Number(item.achieved_units).toLocaleString()}</td>
                            <td className="py-3 px-3 w-40">
                              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${item.achievement_pct >= 100 ? "bg-emerald-500" : item.achievement_pct >= 75 ? "bg-amber-500" : "bg-rose-500"}`}
                                  style={{ width: `${Math.min(item.achievement_pct, 100)}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-3 px-3 text-right font-black">
                              <span className={item.achievement_pct >= 100 ? "text-emerald-600" : item.achievement_pct >= 75 ? "text-amber-600" : "text-rose-500"}>
                                {item.achievement_pct}%
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center py-8 text-slate-400">
                            No product targets or achievements recorded for {months.find(m => m.num === month)?.name} {year}.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Representative / User TVA */}
              <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">
                    Representative Performance by Territory
                  </h3>
                  <span className="text-xs text-slate-400">Field force realization</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="py-2.5 px-3">Sales Personnel</th>
                        <th className="py-2.5 px-3 text-right">Target (₹)</th>
                        <th className="py-2.5 px-3 text-right">Achieved (₹)</th>
                        <th className="py-2.5 px-3 text-center">Progress Bar</th>
                        <th className="py-2.5 px-3 text-right">Achievement %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                      {tvaData.by_user?.length > 0 ? (
                        tvaData.by_user.map((u, idx) => (
                          <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                            <td className="py-3 px-3 font-bold text-slate-800 dark:text-white">
                              {u.user_name}
                            </td>
                            <td className="py-3 px-3 text-right">₹{Number(u.target_value).toLocaleString()}</td>
                            <td className="py-3 px-3 text-right font-bold text-teal-600 dark:text-teal-400">
                              ₹{Number(u.achieved_value).toLocaleString()}
                            </td>
                            <td className="py-3 px-3 w-48">
                              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${u.achievement_pct >= 100 ? "bg-emerald-500" : u.achievement_pct >= 75 ? "bg-amber-500" : "bg-rose-500"}`}
                                  style={{ width: `${Math.min(u.achievement_pct, 100)}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-3 px-3 text-right font-black">
                              <span className={u.achievement_pct >= 100 ? "text-emerald-600" : u.achievement_pct >= 75 ? "text-amber-600" : "text-rose-500"}>
                                {u.achievement_pct}%
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-8 text-slate-400">
                            No representative targets recorded for this month.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TARGETS DIRECTORY */}
          {activeTab === "targets" && (
            <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">
                  Configured Target Entries ({targetsList.length})
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3">Assignee</th>
                      <th className="py-2.5 px-3">Territory</th>
                      <th className="py-2.5 px-3">Product</th>
                      <th className="py-2.5 px-3">Period</th>
                      <th className="py-2.5 px-3 text-right">Target Value (₹)</th>
                      <th className="py-2.5 px-3 text-right">Units</th>
                      <th className="py-2.5 px-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {targetsList.length > 0 ? (
                      targetsList.map(t => (
                        <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <td className="py-3 px-3 font-bold text-slate-800 dark:text-white">
                            {t.user?.name || `User #${t.user_id}`}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                            {t.territory?.name || "All Territories"}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                            {t.product?.brand_name || "All Brands"}
                          </td>
                          <td className="py-3 px-3 text-slate-500">
                            {months.find(m => m.num === t.target_month)?.name || t.period_type} {t.target_year}
                          </td>
                          <td className="py-3 px-3 text-right font-bold text-slate-900 dark:text-white">
                            ₹{Number(t.target_value).toLocaleString()}
                          </td>
                          <td className="py-3 px-3 text-right text-slate-500">{t.target_units}</td>
                          <td className="py-3 px-3 text-center">
                            <button
                              onClick={() => handleDeleteTarget(t.id)}
                              className="p-1 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition"
                              title="Delete Target"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-8 text-slate-400">
                          No targets defined for this period. Click "+ Set Target" to create one.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: LEADERBOARD */}
          {activeTab === "leaderboard" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Field-Force Realization Leaderboard
                  </h3>
                  <p className="text-xs text-slate-500">Ranking by achievement percentage and revenue generated</p>
                </div>
                <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  {[
                    { id: "mr", label: "Medical Reps (MR)" },
                    { id: "asm", label: "Area Managers (ASM)" },
                    { id: "rm", label: "Regional Managers (RM)" }
                  ].map(r => (
                    <button
                      key={r.id}
                      onClick={() => setLeaderboardRole(r.id)}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition ${
                        leaderboardRole === r.id
                          ? "bg-white dark:bg-slate-700 text-teal-600 dark:text-teal-400 shadow-sm"
                          : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {leaderboard.slice(0, 3).map((item, idx) => {
                  const medals = ["🥇 Gold Performer", "🥈 Silver Performer", "🥉 Bronze Performer"];
                  const borderColors = ["border-amber-400/80 bg-amber-500/5", "border-slate-300 bg-slate-500/5", "border-orange-400/80 bg-orange-500/5"];
                  return (
                    <div key={idx} className={`p-5 rounded-2xl border-2 ${borderColors[idx]} relative flex flex-col justify-between`}>
                      <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {medals[idx]}
                      </span>
                      <div className="my-3">
                        <h4 className="text-lg font-black text-slate-900 dark:text-white">{item.user?.name}</h4>
                        <p className="text-xs text-slate-500">{item.territory?.name || "Territory Head"}</p>
                      </div>
                      <div>
                        <div className="flex justify-between items-baseline text-xs mb-1">
                          <span className="text-slate-400">Achievement</span>
                          <span className="text-lg font-black text-emerald-600">{item.achievement_pct}%</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          ₹{Number(item.total_achieved).toLocaleString()} / ₹{Number(item.total_target).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Full ranking table */}
              <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3 text-center">Rank</th>
                      <th className="py-2.5 px-3">Field Representative</th>
                      <th className="py-2.5 px-3">Territory</th>
                      <th className="py-2.5 px-3 text-right">Target (₹)</th>
                      <th className="py-2.5 px-3 text-right">Achieved (₹)</th>
                      <th className="py-2.5 px-3 text-right">Achievement %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {leaderboard.length > 0 ? (
                      leaderboard.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                          <td className="py-3 px-3 text-center font-black text-slate-700 dark:text-slate-300">
                            #{item.rank || idx + 1}
                          </td>
                          <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                            {item.user?.name}
                          </td>
                          <td className="py-3 px-3 text-slate-500">{item.territory?.name || "-"}</td>
                          <td className="py-3 px-3 text-right">₹{Number(item.total_target).toLocaleString()}</td>
                          <td className="py-3 px-3 text-right font-bold text-emerald-600">
                            ₹{Number(item.total_achieved).toLocaleString()}
                          </td>
                          <td className="py-3 px-3 text-right font-black text-teal-600">
                            {item.achievement_pct}%
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-8 text-slate-400">
                          No leaderboard data available for selected period.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: ANNUAL YTD TREND */}
          {activeTab === "ytd" && (
            <div className="bg-white dark:bg-[#0d1527] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-6">
              <div>
                <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">
                  Annual Target vs Realization Trajectory ({year})
                </h3>
                <p className="text-xs text-slate-400">Month-over-month trajectory across all divisions</p>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ytdData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <RechartsTooltip formatter={(val) => `₹${Number(val).toLocaleString()}`} />
                    <Legend />
                    <Bar dataKey="target" name="Target (₹)" fill="#0d9488" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="achieved" name="Achieved (₹)" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: SET TARGET */}
      {showTargetModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingTarget ? "Edit Target" : "Assign Field Target"}
              </h3>
              <button onClick={() => setShowTargetModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveTarget} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Representative / Assignee *</label>
                <select
                  required
                  value={targetForm.user_id}
                  onChange={(e) => setTargetForm({ ...targetForm, user_id: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                >
                  <option value="">Select Field User</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.role || "MR"})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Territory</label>
                  <select
                    value={targetForm.territory_id}
                    onChange={(e) => setTargetForm({ ...targetForm, territory_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">All Territories</option>
                    {territories.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Product / Brand</label>
                  <select
                    value={targetForm.product_id}
                    onChange={(e) => setTargetForm({ ...targetForm, product_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">All Products</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.brand_name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Month</label>
                  <select
                    value={targetForm.target_month}
                    onChange={(e) => setTargetForm({ ...targetForm, target_month: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    {months.map(m => (
                      <option key={m.num} value={m.num}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Year</label>
                  <input
                    type="number"
                    value={targetForm.target_year}
                    onChange={(e) => setTargetForm({ ...targetForm, target_year: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Target Value (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 250000"
                    value={targetForm.target_value}
                    onChange={(e) => setTargetForm({ ...targetForm, target_value: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Target Units</label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={targetForm.target_units}
                    onChange={(e) => setTargetForm({ ...targetForm, target_units: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Notes / Instructions</label>
                <textarea
                  rows="2"
                  placeholder="Focus on cardiology hospitals..."
                  value={targetForm.notes}
                  onChange={(e) => setTargetForm({ ...targetForm, notes: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowTargetModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold transition shadow"
                >
                  Save Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: LOG ACHIEVEMENT */}
      {showAchModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0d1527] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Log Actual Sales Realization
              </h3>
              <button onClick={() => setShowAchModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveAchievement} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Representative *</label>
                <select
                  required
                  value={achForm.user_id}
                  onChange={(e) => setAchForm({ ...achForm, user_id: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                >
                  <option value="">Select Field User</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Product</label>
                  <select
                    value={achForm.product_id}
                    onChange={(e) => setAchForm({ ...achForm, product_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">All Products</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.brand_name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Territory</label>
                  <select
                    value={achForm.territory_id}
                    onChange={(e) => setAchForm({ ...achForm, territory_id: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  >
                    <option value="">All Territories</option>
                    {territories.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Achieved Value (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 210000"
                    value={achForm.achieved_value}
                    onChange={(e) => setAchForm({ ...achForm, achieved_value: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Achieved Units</label>
                  <input
                    type="number"
                    placeholder="e.g. 420"
                    value={achForm.achieved_units}
                    onChange={(e) => setAchForm({ ...achForm, achieved_units: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAchModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow"
                >
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
