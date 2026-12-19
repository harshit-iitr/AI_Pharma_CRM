import React, { useState, useEffect } from 'react';
import {
  Inbox,
  Check,
  X,
  MessageSquare,
  Calendar,
  Download,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { notify } from '../../utils/notify';

export default function ReceivedRequestsPage() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('enquiries');
  const [enquiries, setEnquiries] = useState([]);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // Reschedule state
  const [rescheduleId, setRescheduleId] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleSlot, setRescheduleSlot] = useState('10:00 AM - 11:00 AM');

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [enqRes, visitRes] = await Promise.all([
        api.get('/enquiries/received'),
        api.get('/visits'),
      ]);
      setEnquiries(enqRes.data.data || []);
      setVisits(visitRes.data.received_visits || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleUpdateStatus = async (enquiryId, newStatus) => {
    setUpdatingId(enquiryId);
    try {
      await api.patch(`/enquiries/${enquiryId}/status`, { status: newStatus });
      notify.success(`Enquiry marked ${newStatus}.`);
      fetchAll();
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to update enquiry status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleVisitAction = async (visitId, status, extra = {}) => {
    setUpdatingId(`visit-${visitId}`);
    try {
      await api.patch(`/visits/${visitId}/status`, { status, ...extra });
      notify.success(`Visit marked ${status}.`);
      setRescheduleId(null);
      fetchAll();
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to update visit status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleStartChat = async (recipientId, listingId) => {
    try {
      const res = await api.post('/conversations', {
        recipient_id: recipientId,
        listing_id: listingId,
      });
      navigate(`/dashboard/messages?c=${res.data.conversation.id}`);
    } catch (err) {
      notify.error('Failed to start chat.');
    }
  };

  const handleExportCsv = () => {
    if (enquiries.length === 0) return;
    const headers = [
      'Applicant Name',
      'Listing Title',
      'City',
      'Move-In Date',
      'Budget Offered (INR)',
      'Status',
      'Message',
      'Received On',
    ];
    const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = enquiries.map((e) => [
      escape(e.sender?.name),
      escape(e.listing?.title),
      escape(e.listing?.city),
      escape(e.move_in_date || 'Immediate'),
      escape(e.budget_offered || e.listing?.price || ''),
      escape(e.status),
      escape(e.message),
      escape(new Date(e.created_at).toLocaleDateString('en-IN')),
    ]);
    const csv = [headers.map(escape).join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rental-leads-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const statusBadgeColors = {
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    Shortlisted: 'bg-sky-100 text-sky-800 border-sky-200',
    'Accepted for Discussion': 'bg-blue-100 text-blue-800 border-blue-200',
    'Visit Scheduled': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Rejected: 'bg-rose-100 text-rose-800 border-rose-200',
    Withdrawn: 'bg-slate-100 text-slate-800 border-slate-200',
    Closed: 'bg-slate-200 text-slate-700 border-slate-300',
  };

  const visitBadgeColors = {
    requested: 'bg-amber-100 text-amber-800 border-amber-200',
    confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    rescheduled: 'bg-sky-100 text-sky-800 border-sky-200',
    completed: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-1.5">
            <Inbox className="w-3.5 h-3.5" />
            <span>Multi-Applicant &amp; Visit Management</span>
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            Received Enquiries &amp; Property Visits
          </h1>
          <p className="text-xs text-slate-500">
            Shortlist prospective tenants, confirm or reschedule visits, and export rental leads.
          </p>
        </div>

        {activeTab === 'enquiries' && enquiries.length > 0 && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-xl bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 font-bold text-xs inline-flex items-center space-x-1.5 shadow-2xs self-start cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Leads CSV</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab('enquiries')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'enquiries'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <Inbox className="w-4 h-4" />
          <span>Rental Enquiries ({enquiries.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('visits')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
            activeTab === 'visits'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Scheduled Visits ({visits.length})</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 text-xs">Loading requests...</div>
      ) : activeTab === 'enquiries' ? (
        enquiries.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
            No enquiries received yet. When prospective tenants enquire about your Flats, Offices, Rooms, or PGs, they will appear here.
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => (
              <div
                key={enq.id}
                className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-slate-100 gap-3">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-base flex items-center justify-center shrink-0 shadow-sm">
                      {enq.sender?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-extrabold text-sm sm:text-base text-slate-800">
                          {enq.sender?.name}
                        </h3>
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                            statusBadgeColors[enq.status] || 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Target Listing: <span className="font-semibold text-slate-700">{enq.listing?.title}</span>
                      </p>
                      <p className="text-[11px] text-slate-400">
                        City: {enq.listing?.city} • Expected Move-in: {enq.move_in_date || 'Immediate'} • Offered: ₹
                        {enq.budget_offered || enq.listing?.price}/mo
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-xs text-slate-400 shrink-0">
                    Received {new Date(enq.created_at).toLocaleDateString()}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed italic">
                  "{enq.message}"
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="text-xs text-slate-400 font-medium">
                    Status Workflow: <span className="text-slate-700 font-bold">{enq.status}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {enq.status === 'Pending' && (
                      <button
                        onClick={() => handleUpdateStatus(enq.id, 'Shortlisted')}
                        disabled={updatingId === enq.id}
                        className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Shortlist Applicant
                      </button>
                    )}

                    {['Pending', 'Shortlisted'].includes(enq.status) && (
                      <button
                        onClick={() => handleUpdateStatus(enq.id, 'Accepted for Discussion')}
                        disabled={updatingId === enq.id}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                      >
                        Accept for Discussion
                      </button>
                    )}

                    <button
                      onClick={() => handleStartChat(enq.sender_id, enq.listing_id)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 text-slate-700 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
                      <span>Chat</span>
                    </button>

                    {['Shortlisted', 'Accepted for Discussion', 'Visit Scheduled'].includes(enq.status) && (
                      <button
                        onClick={() => handleUpdateStatus(enq.id, 'Approved')}
                        disabled={updatingId === enq.id}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        Approve Tenant
                      </button>
                    )}

                    {enq.status !== 'Rejected' && enq.status !== 'Approved' && enq.status !== 'Closed' && (
                      <button
                        onClick={() => handleUpdateStatus(enq.id, 'Rejected')}
                        disabled={updatingId === enq.id}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Reject
                      </button>
                    )}

                    {enq.status !== 'Closed' && (
                      <button
                        onClick={() => handleUpdateStatus(enq.id, 'Closed')}
                        disabled={updatingId === enq.id}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-bold cursor-pointer"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : visits.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
          No property visits requested yet. When renters schedule a visit on your Flat, Office, or Room, it will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          {visits.map((visit) => (
            <div
              key={visit.id}
              className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-start space-x-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 font-black flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-extrabold text-sm text-slate-900">
                        {visit.user?.name || 'Visitor'}
                      </h3>
                      <span
                        className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                          visitBadgeColors[visit.status] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {visit.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5">
                      Property: {visit.listing?.title}
                    </p>
                    <p className="text-xs text-sky-700 font-bold mt-1 flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {visit.visit_date ? new Date(visit.visit_date).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : ''} • {visit.time_slot}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {['requested', 'rescheduled'].includes(visit.status) && (
                    <button
                      type="button"
                      onClick={() => handleVisitAction(visit.id, 'confirmed')}
                      disabled={updatingId === `visit-${visit.id}`}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Confirm Visit</span>
                    </button>
                  )}

                  {visit.status === 'confirmed' && (
                    <button
                      type="button"
                      onClick={() => handleVisitAction(visit.id, 'completed')}
                      disabled={updatingId === `visit-${visit.id}`}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Completed</span>
                    </button>
                  )}

                  {!['completed', 'cancelled'].includes(visit.status) && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setRescheduleId(rescheduleId === visit.id ? null : visit.id);
                          setRescheduleDate(
                            visit.visit_date ? String(visit.visit_date).split('T')[0] : ''
                          );
                          setRescheduleSlot(visit.time_slot || '10:00 AM - 11:00 AM');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 text-xs font-bold cursor-pointer"
                      >
                        Reschedule
                      </button>

                      <button
                        type="button"
                        onClick={() => handleVisitAction(visit.id, 'cancelled')}
                        disabled={updatingId === `visit-${visit.id}`}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold inline-flex items-center space-x-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => handleStartChat(visit.user_id, visit.listing_id)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 text-slate-700 text-xs font-bold inline-flex items-center space-x-1 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
                    <span>Chat</span>
                  </button>
                </div>
              </div>

              {visit.notes && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 italic">
                  Note: "{visit.notes}"
                </div>
              )}

              {rescheduleId === visit.id && (
                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 flex flex-col sm:flex-row items-end gap-3">
                  <div className="flex-1 w-full">
                    <label className="block text-[10px] font-black uppercase text-slate-600 mb-1">
                      New Date
                    </label>
                    <input
                      type="date"
                      value={rescheduleDate}
                      onChange={(e) => setRescheduleDate(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs"
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-[10px] font-black uppercase text-slate-600 mb-1">
                      New Time Slot
                    </label>
                    <select
                      value={rescheduleSlot}
                      onChange={(e) => setRescheduleSlot(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs"
                    >
                      <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                      <option value="11:30 AM - 12:30 PM">11:30 AM - 12:30 PM</option>
                      <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                      <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                      <option value="05:30 PM - 06:30 PM">05:30 PM - 06:30 PM</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleVisitAction(visit.id, 'rescheduled', {
                        visit_date: rescheduleDate,
                        time_slot: rescheduleSlot,
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black shrink-0 cursor-pointer"
                  >
                    Save New Slot
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
