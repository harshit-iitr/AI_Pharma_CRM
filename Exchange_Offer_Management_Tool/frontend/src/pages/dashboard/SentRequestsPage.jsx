import React, { useState, useEffect } from 'react';
import { Send, Home, Calendar, Clock, X } from 'lucide-react';
import api from '../../api/axios';
import { notify } from '../../utils/notify';

export default function SentRequestsPage() {
  const [activeTab, setActiveTab] = useState('enquiries');
  const [enquiries, setEnquiries] = useState([]);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSent = async () => {
    setLoading(true);
    try {
      const [enqRes, visitRes] = await Promise.all([
        api.get('/enquiries/sent'),
        api.get('/visits'),
      ]);
      setEnquiries(enqRes.data.data || []);
      setVisits(visitRes.data.sent_visits || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSent();
  }, []);

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this enquiry?')) return;
    try {
      await api.patch(`/enquiries/${id}/status`, { status: 'Withdrawn' });
      notify.success('Enquiry withdrawn.');
      fetchSent();
    } catch (err) {
      notify.error('Failed to withdraw enquiry.');
    }
  };

  const handleCancelVisit = async (visitId) => {
    if (!window.confirm('Cancel this scheduled visit?')) return;
    try {
      await api.patch(`/visits/${visitId}/status`, { status: 'cancelled' });
      notify.success('Visit cancelled.');
      fetchSent();
    } catch (err) {
      notify.error('Failed to cancel visit.');
    }
  };

  const visitBadgeColors = {
    requested: 'bg-amber-100 text-amber-800',
    confirmed: 'bg-emerald-100 text-emerald-800',
    rescheduled: 'bg-sky-100 text-sky-800',
    completed: 'bg-indigo-100 text-indigo-800',
    cancelled: 'bg-rose-100 text-rose-800',
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-1.5">
          <Send className="w-3.5 h-3.5" />
          <span>Outbox &amp; Visit Tracking</span>
        </div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">
          Sent Enquiries &amp; Scheduled Visits
        </h1>
        <p className="text-xs text-slate-500">
          Monitor your active applications and visit confirmations for Flats, Offices, Rooms, Hostels, and PGs.
        </p>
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
          <Send className="w-4 h-4" />
          <span>Sent Enquiries ({enquiries.length})</span>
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
          <span>My Scheduled Visits ({visits.length})</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 text-xs">Loading sent requests...</div>
      ) : activeTab === 'enquiries' ? (
        enquiries.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
            You haven't submitted any enquiries yet. Browse Flats, Offices, Rooms, or PGs to connect.
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => (
              <div
                key={enq.id}
                className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                    <Home className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-extrabold text-sm text-slate-800">
                        {enq.listing?.title}
                      </h3>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          enq.status === 'Accepted for Discussion' || enq.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : enq.status === 'Shortlisted'
                              ? 'bg-sky-100 text-sky-800'
                              : enq.status === 'Withdrawn'
                                ? 'bg-slate-100 text-slate-600'
                                : enq.status === 'Rejected'
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Location: {enq.listing?.locality}, {enq.listing?.city} • Offered Budget: ₹
                      {enq.budget_offered || enq.listing?.price}/mo
                    </p>
                    <p className="text-xs text-slate-600 italic mt-1">"{enq.message}"</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {enq.status === 'Pending' && (
                    <button
                      onClick={() => handleWithdraw(enq.id)}
                      className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold cursor-pointer"
                    >
                      Withdraw
                    </button>
                  )}

                  <a
                    href={`/listings/${enq.listing_id}`}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 text-xs font-bold"
                  >
                    View Listing
                  </a>
                </div>
              </div>
            ))}
          </div>
        )
      ) : visits.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
          No property visits scheduled yet. Open any Flat, Office, or Room and click "Schedule Visit".
        </div>
      ) : (
        <div className="space-y-4">
          {visits.map((visit) => (
            <div
              key={visit.id}
              className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start space-x-3.5">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-sm text-slate-800">
                      {visit.listing?.title}
                    </h3>
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        visitBadgeColors[visit.status] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {visit.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Owner: {visit.owner?.name || 'Property Owner'} • {visit.listing?.locality}, {visit.listing?.city}
                  </p>
                  <p className="text-xs text-sky-700 font-bold mt-1 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {visit.visit_date ? new Date(visit.visit_date).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : ''} • {visit.time_slot}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {!['completed', 'cancelled'].includes(visit.status) && (
                  <button
                    type="button"
                    onClick={() => handleCancelVisit(visit.id)}
                    className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold inline-flex items-center space-x-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Cancel Visit</span>
                  </button>
                )}

                <a
                  href={`/listings/${visit.listing_id}`}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 text-xs font-bold"
                >
                  View Listing
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
