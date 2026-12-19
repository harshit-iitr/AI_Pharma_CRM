import React, { useState, useEffect } from 'react';
import { FileCheck2, Check, X, ShieldCheck } from 'lucide-react';
import api from '../../api/axios';
import { notify } from '../../utils/notify';

export default function AdminVerifications() {
  const [verifications, setVerifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVerifications = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/verifications');
      setVerifications(res.data.data || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVerifications();
  }, []);

  const handleUpdate = async (id, status) => {
    try {
      await api.patch(`/admin/verifications/${id}/verify`, { status });
      notify.success(`Verification ${status}.`);
      fetchVerifications();
    } catch (err) {
      notify.error('Failed to update verification.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">Identity Verification Workflow</h1>
        <p className="text-xs text-slate-500">Authenticate submitted member government identification badges.</p>
      </div>

      <div className="bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-400 text-xs">Loading verifications...</div>
        ) : verifications.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            No verification requests currently pending.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {verifications.map((v) => (
              <div key={v.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-sm text-slate-800">{v.user?.name}</span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      Doc: {v.id_type}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      v.status === 'verified' ? 'bg-emerald-100 text-emerald-800' :
                      v.status === 'rejected' ? 'bg-rose-100 text-rose-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {v.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Email: {v.user?.email} • Reference: {v.document_masked_number || 'Provided digitally'}
                  </p>
                  {v.document_path && (
                    <div className="mt-1">
                      <a
                        href={`http://127.0.0.1:8000/storage/${v.document_path}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center text-[11px] font-bold text-sky-600 hover:text-blue-700 underline"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                        View Uploaded ID Document &rarr;
                      </a>
                    </div>
                  )}
                </div>

                {v.status === 'pending' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleUpdate(v.id, 'verified')}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                    >
                      Approve & Grant Badge
                    </button>
                    <button
                      onClick={() => handleUpdate(v.id, 'rejected')}
                      className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-xs"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
