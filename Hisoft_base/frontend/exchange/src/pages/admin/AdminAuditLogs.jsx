import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Search, 
  ShieldCheck, 
  User, 
  Calendar, 
  Globe, 
  Code,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import api from '../../api/axios';

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalLogs, setTotalLogs] = useState(0);

  const fetchLogs = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.get(`/admin/audit-logs?page=${page}`);
      setLogs(res.data.data || []);
      setCurrentPage(res.data.current_page || 1);
      setLastPage(res.data.last_page || 1);
      setTotalLogs(res.data.total || 0);
    } catch (err) {
      console.error('Failed to fetch audit logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(currentPage);
  }, [currentPage]);

  const filteredLogs = logs.filter((log) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      log.action?.toLowerCase().includes(term) ||
      log.auditable_type?.toLowerCase().includes(term) ||
      log.user?.name?.toLowerCase().includes(term) ||
      log.user?.email?.toLowerCase().includes(term) ||
      log.ip_address?.toLowerCase().includes(term)
    );
  });

  const getActionBadgeColor = (action) => {
    if (!action) return 'bg-slate-100 text-slate-700 border-slate-200';
    if (action.includes('ADMIN')) return 'bg-amber-50 text-amber-800 border-amber-200';
    if (action.includes('LOGIN') || action.includes('REGISTER')) return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (action.includes('DELETE') || action.includes('DEACTIVATE') || action.includes('REJECT')) return 'bg-rose-50 text-rose-800 border-rose-200';
    return 'bg-sky-50 text-sky-800 border-sky-200';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              <Activity className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Audit & Security Logs</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Immutable trace of system-wide operations, security events, and administrative interventions.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
            Total Records: <strong className="text-slate-900">{totalLogs}</strong>
          </span>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-sky-100 card-shadow flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search action, model, user, email or IP address..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-xl text-xs border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition"
          />
        </div>
        <button
          onClick={() => fetchLogs(currentPage)}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
        >
          Refresh
        </button>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-400 text-xs">
            <Activity className="w-6 h-6 text-sky-500 animate-spin mx-auto mb-2" />
            Loading audit records from SQL Server...
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="p-16 text-center text-slate-400 text-xs">
            No audit records matched your filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">ID & Timestamp</th>
                  <th className="p-4">Action / Event</th>
                  <th className="p-4">Entity</th>
                  <th className="p-4">User</th>
                  <th className="p-4">IP & Network</th>
                  <th className="p-4 pr-6 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-sky-50/50 transition">
                    <td className="p-4 pl-6 whitespace-nowrap">
                      <div className="font-bold text-slate-800">#{log.id}</div>
                      <div className="text-[11px] text-slate-400 flex items-center space-x-1 mt-0.5">
                        <Calendar className="w-3 h-3 shrink-0" />
                        <span>{new Date(log.created_at).toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wide border ${getActionBadgeColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="font-semibold text-slate-800">{log.auditable_type || 'System'}</div>
                      <div className="text-[10px] text-slate-400">ID: {log.auditable_id || 'N/A'}</div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      {log.user ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-[10px]">
                            {log.user.name?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <div className="font-bold text-slate-800">{log.user.name}</div>
                            <div className="text-[10px] text-slate-400">{log.user.email}</div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">System / Anonymous</span>
                      )}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1 text-slate-600 font-mono text-[11px]">
                        <Globe className="w-3 h-3 text-slate-400" />
                        <span>{log.ip_address || '127.0.0.1'}</span>
                      </div>
                    </td>
                    <td className="p-4 pr-6 text-right whitespace-nowrap">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 hover:border-sky-400 text-sky-600 hover:bg-sky-50 font-bold text-[11px] transition inline-flex items-center space-x-1"
                      >
                        <Code className="w-3 h-3" />
                        <span>View JSON</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Bar */}
        {lastPage > 1 && (
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Page <strong>{currentPage}</strong> of <strong>{lastPage}</strong>
            </span>
            <div className="flex items-center space-x-2">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center space-x-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                disabled={currentPage >= lastPage}
                onClick={() => setCurrentPage((p) => Math.min(lastPage, p + 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center space-x-1"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* JSON Metadata Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-sky-100 card-shadow w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-sky-600" />
                <h3 className="font-extrabold text-sm text-slate-800">
                  Audit Log #{selectedLog.id} Payload
                </h3>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold">ACTION</span>
                  <span className="font-bold text-slate-800">{selectedLog.action}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold">DATE & TIME</span>
                  <span className="font-bold text-slate-800">{new Date(selectedLog.created_at).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold">ENTITY</span>
                  <span className="font-bold text-slate-800">{selectedLog.auditable_type} (#{selectedLog.auditable_id})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold">IP ADDRESS</span>
                  <span className="font-bold text-slate-800">{selectedLog.ip_address}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] font-bold mb-1">RECORDED METADATA / DIFF</span>
                <pre className="bg-slate-900 text-emerald-400 p-4 rounded-2xl text-[11px] font-mono overflow-x-auto leading-relaxed">
                  {JSON.stringify(selectedLog.payload || selectedLog.new_values || selectedLog.old_values || { info: 'No custom payload recorded' }, null, 2)}
                </pre>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
