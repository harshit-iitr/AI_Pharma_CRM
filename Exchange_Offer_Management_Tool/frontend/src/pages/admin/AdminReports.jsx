import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, ShieldAlert, Ticket, Mail, RefreshCw } from 'lucide-react';
import api from '../../api/axios';
import { notify } from '../../utils/notify';

export default function AdminReports() {
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' | 'tickets'
  const [reports, setReports] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/reports');
      setReports(res.data.data || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/support-tickets');
      setTickets(res.data.data || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'reports') {
      fetchReports();
    } else {
      fetchTickets();
    }
  }, [activeTab]);

  const handleResolve = async (id, status) => {
    const notes = prompt('Enter resolution notes:');
    if (!notes) return;

    try {
      await api.patch(`/admin/reports/${id}/resolve`, {
        status,
        resolution_notes: notes,
      });
      notify.success(`Report marked as ${status}.`);
      fetchReports();
    } catch (err) {
      notify.error('Failed to resolve report.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Triage & Support Console</h1>
          <p className="text-xs text-slate-500">Investigate community reports, user flags, and support inquiries.</p>
        </div>

        {/* Tab switch */}
        <div className="inline-flex p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'reports'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            User Reports ({reports.length})
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'tickets'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Support Inquiries ({tickets.length})
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-400 text-xs flex flex-col items-center justify-center space-y-2">
            <RefreshCw className="w-5 h-5 animate-spin text-sky-500" />
            <span>Loading records from Microsoft SQL Server...</span>
          </div>
        ) : activeTab === 'reports' ? (
          reports.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-xs">
              No complaints or reports flagged right now. Community trust is strong!
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {reports.map((r) => (
                <div key={r.id} className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-sm text-slate-800">{r.reason}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        r.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 italic">"{r.details}"</p>
                    <p className="text-[11px] text-slate-400">
                      Reporter: {r.reporter?.name} • Reported: {r.reported_user?.name || 'Listing #' + r.listing_id}
                    </p>
                  </div>

                  {r.status === 'pending' && (
                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={() => handleResolve(r.id, 'action_taken')}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs"
                      >
                        Action Taken
                      </button>
                      <button
                        onClick={() => handleResolve(r.id, 'dismissed')}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        ) : (
          /* SUPPORT TICKETS TAB */
          tickets.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-xs">
              No open customer support tickets found in SQL Server database.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {tickets.map((t) => (
                <div key={t.id} className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-black text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                        {t.ticket_number}
                      </span>
                      <span className="font-extrabold text-sm text-slate-800">{t.subject}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        t.status === 'open' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {t.status}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {t.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 whitespace-pre-wrap">{t.description}</p>
                    <div className="flex items-center space-x-3 text-[11px] text-slate-400 pt-1">
                      <span>Sender: <strong className="text-slate-600">{t.user?.name || 'Contact Visitor'}</strong></span>
                      <span>•</span>
                      <span>Email: <strong className="text-slate-600">{t.user?.email || 'N/A'}</strong></span>
                      <span>•</span>
                      <span>Date: {new Date(t.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
