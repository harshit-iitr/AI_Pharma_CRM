import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Home, 
  Train, 
  Inbox, 
  AlertTriangle, 
  FileCheck2, 
  Activity, 
  Database,
  ArrowRight
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import api from '../../api/axios';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setData(res.data);
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-slate-400 text-xs">Loading administration data...</div>;
  }

  const stats = data?.stats || {};
  const categories = data?.categories || [];
  const recentLogs = data?.recent_logs || [];

  const chartData = categories.map(c => ({
    name: c.name.length > 12 ? c.name.slice(0, 12) + '...' : c.name,
    listings: c.listings_count || 0,
  }));

  const statCards = [
    { label: 'Registered Users', val: stats.total_users || 0, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Active Listings', val: stats.active_listings || 0, icon: Home, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Train Offers', val: stats.total_train_offers || 0, icon: Train, color: 'text-sky-600 bg-sky-50' },
    { label: 'Total Enquiries', val: stats.total_enquiries || 0, icon: Inbox, color: 'text-indigo-600 bg-indigo-50' },
    { label: 'Pending Verifications', val: stats.pending_verifications || 0, icon: FileCheck2, color: 'text-amber-600 bg-amber-50' },
    { label: 'Pending Reports', val: stats.pending_reports || 0, icon: AlertTriangle, color: 'text-rose-600 bg-rose-50' },
  ];

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-1.5">
            <Database className="w-3.5 h-3.5 text-amber-600" />
            <span>Microsoft SQL Server Connected • Database: SharingMarketplaceDB</span>
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            Administration Control Center
          </h1>
          <p className="text-xs text-slate-500">
            Real-time telemetry, moderation queues, user roles, and security audit logs.
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="bg-white p-4 rounded-2xl border border-sky-100 card-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {c.label}
                </span>
                <div className={`w-7 h-7 rounded-lg ${c.color} flex items-center justify-center`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-2xl font-black text-slate-900">{c.val}</div>
            </div>
          );
        })}
      </div>

      {/* Analytics Chart & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Chart (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-sky-100 card-shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                Category Inventory Distribution
              </h2>
              <p className="text-xs text-slate-400">Number of published active listings per category</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="listings" fill="#0284c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Audit Feed (1 col) */}
        <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-amber-500" />
              <h3 className="font-extrabold text-sm text-slate-800">Live Audit Trail</h3>
            </div>
            <Link to="/admin/audit-logs" className="text-xs font-bold text-sky-600 hover:text-blue-700">
              View All
            </Link>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-72">
            {recentLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-800 text-[11px]">{log.action}</span>
                  <span className="text-[10px] text-slate-400">{new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Target: {log.entity_type} {log.entity_id ? `#${log.entity_id}` : ''} • User: {log.user?.name || 'System'}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
