import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw, Ticket } from 'lucide-react';
import api from '../api/axios';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'general_inquiry',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [ticketData, setTicketData] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post('/contact', formData);
      setTicketData(res.data.ticket);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="ms-hero-pill-badge mb-2">
            <span className="ms-pill-dot" />
            <span>24/7 Community Support &amp; Verification Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
            Contact Support &amp; Community Team
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Have questions about train berth coordination, property listings, or safety guidelines? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-3xl border border-[#bae6fd]/80 hisoft-card flex items-start space-x-3">
              <Mail className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Email Assistance</h4>
                <p className="text-xs text-slate-500 mt-1 font-medium">support@sharingmarketplace.com</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Average reply time: &lt; 2 hrs</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#bae6fd]/80 hisoft-card flex items-start space-x-3">
              <Phone className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Helpline Desk</h4>
                <p className="text-xs text-slate-500 mt-1 font-medium">+91 1800 200 4545</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Mon - Sat (9:00 AM - 8:00 PM IST)</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#bae6fd]/80 hisoft-card flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Technology Center</h4>
                <p className="text-xs text-slate-500 mt-1 font-medium">Hyper InfoSoft Headquarters</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Rajasthan, India</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#bae6fd]/80 hisoft-card">
              {ticketData ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Support Ticket Logged!</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Your query has been recorded into Microsoft SQL Server. Our team will contact you promptly.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 inline-block text-left text-xs max-w-sm w-full space-y-1.5 font-mono">
                    <div className="flex justify-between border-b border-sky-200 pb-1">
                      <span className="text-slate-500">Ticket Ref:</span>
                      <strong className="text-[#0284c7]">{ticketData.ticket_number}</strong>
                    </div>
                    <div className="flex justify-between border-b border-sky-200 pb-1">
                      <span className="text-slate-500">Status:</span>
                      <strong className="text-emerald-700 capitalize">{ticketData.status}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Subject:</span>
                      <span className="truncate max-w-[180px] text-slate-700">{ticketData.subject}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTicketData(null);
                        setFormData({ name: '', email: '', subject: '', category: 'general_inquiry', message: '' });
                      }}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs"
                    >
                      Submit Another Query
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikram Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
                      >
                        <option value="general_inquiry">General Question / Inquiry</option>
                        <option value="train_exchange">Train Seat &amp; Berth Swap</option>
                        <option value="stay_listing">Accommodation &amp; Rooms</option>
                        <option value="account">Account &amp; Verification</option>
                        <option value="safety">Safety &amp; Compliance Concern</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Brief summary of your query"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Message Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please provide details about your train journey, stay requirement, or issue..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-slate-50/50 focus:bg-white focus:border-[#0284c7]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 rounded-xl hisoft-btn-primary font-black text-xs shadow-md disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Logging Support Ticket...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Dispatch Support Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
