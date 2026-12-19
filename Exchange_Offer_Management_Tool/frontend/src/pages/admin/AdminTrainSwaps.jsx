import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Train, 
  Search, 
  ArrowLeftRight, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  RefreshCw, 
  Sparkles, 
  X, 
  Calendar, 
  User, 
  Pause, 
  Play, 
  Ban,
  IndianRupee,
  Edit3,
  Trash2,
  QrCode,
  Save
} from 'lucide-react';
import api from '../../api/axios';
import TteSwapPassModal from '../../components/TteSwapPassModal';
import { notify } from '../../utils/notify';

export default function AdminTrainSwaps() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trainFilter, setTrainFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [berthFilter, setBerthFilter] = useState('');

  // Swap Matches Modal
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [matchesData, setMatchesData] = useState(null);
  const [loadingMatches, setLoadingMatches] = useState(false);

  // Admin In-Place Edit & Pass Inspection
  const [editingOffer, setEditingOffer] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [savingEdit, setSavingEdit] = useState(false);
  const [viewPassOffer, setViewPassOffer] = useState(null);

  const fetchOffers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (trainFilter) params.train_number = trainFilter;
      if (statusFilter) params.status = statusFilter;
      if (berthFilter) params.current_berth = berthFilter;

      const res = await api.get('/admin/train-offers', { params });
      setOffers(res.data.data || []);
    } catch (err) {
      console.error('Failed to load admin train offers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchOffers();
  };

  const handleModerateStatus = async (offerId, newStatus) => {
    try {
      await api.patch(`/admin/train-offers/${offerId}/moderate`, { status: newStatus });
      notify.success(`Train offer marked as ${newStatus}.`);
      fetchOffers();
      if (selectedOffer && selectedOffer.id === offerId) {
        setSelectedOffer(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      notify.error('Failed to update train offer status.');
    }
  };

  const handleOpenMatches = async (offer) => {
    setSelectedOffer(offer);
    setLoadingMatches(true);
    setMatchesData(null);
    try {
      const res = await api.get(`/admin/train-offers/${offer.id}/matches`);
      setMatchesData(res.data);
    } catch (err) {
      console.error('Failed to load swap matches:', err);
    } finally {
      setLoadingMatches(false);
    }
  };

  const handleOpenEdit = (offer) => {
    setEditingOffer(offer);
    setEditFormData({
      train_number: offer.train_number || '12951',
      coach: offer.coach || 'B2',
      current_berth: offer.current_berth || 'Upper',
      desired_berth: offer.desired_berth || 'Lower',
      priority: offer.priority || 'Moderate',
      exchange_price: offer.exchange_price || 100,
      status: offer.status || 'active',
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSavingEdit(true);
    try {
      await api.put(`/train-exchange-offers/${editingOffer.id}`, editFormData);
      notify.success('Seat offer updated.');
      setEditingOffer(null);
      fetchOffers();
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to update offer.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteOffer = async (offerId) => {
    if (!window.confirm('Are you sure you want to delete this seat offer? It will be removed from the active train chart.')) {
      return;
    }
    try {
      await api.delete(`/train-exchange-offers/${offerId}`);
      notify.success('Seat offer deleted.');
      fetchOffers();
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to delete offer.');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-[11px] font-black mb-2">
            <Train className="w-3.5 h-3.5 text-sky-600" />
            <span>Train Berth Swaps &amp; Passenger Privacy Control</span>
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            Train Seat Exchange Moderation &amp; Swap Map
          </h1>
          <p className="text-xs text-slate-500">
            Administrative overview of all passenger seat swap requests and where seats can be mutually exchanged.
          </p>
        </div>

        <div className="flex items-center space-x-2 self-start md:self-auto">
          <Link
            to="/admin/train-pricing"
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black flex items-center space-x-1.5 shadow-sm transition"
          >
            <IndianRupee className="w-3.5 h-3.5" />
            <span>Pricing &amp; TT Chart</span>
          </Link>
          <button
            onClick={fetchOffers}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center space-x-1.5 hover:bg-slate-800"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Offers</span>
          </button>
        </div>
      </div>

      {/* Filter and Quick Train Chips */}
      <div className="bg-white p-4 rounded-2xl border border-sky-100 card-shadow space-y-3">
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Train Number</label>
            <input
              type="text"
              placeholder="e.g. 12951, 22436"
              value={trainFilter}
              onChange={(e) => setTrainFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500 bg-slate-50"
            />
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500 bg-slate-50"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="matched">Matched</option>
              <option value="agreed">Agreed</option>
              <option value="paused">Paused</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Current Berth</label>
            <select
              value={berthFilter}
              onChange={(e) => setBerthFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500 bg-slate-50"
            >
              <option value="">All Berths</option>
              <option value="Lower">Lower</option>
              <option value="Middle">Middle</option>
              <option value="Upper">Upper</option>
              <option value="Side Lower">Side Lower</option>
              <option value="Side Upper">Side Upper</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Filter Offers</span>
            </button>
          </div>
        </form>

        {/* Quick train buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-[11px] font-bold text-slate-400">Quick Trains:</span>
          {['12951', '22436', '12002', '12626'].map((tNum) => (
            <button
              key={tNum}
              type="button"
              onClick={() => {
                setTrainFilter(tNum);
                setTimeout(() => fetchOffers(), 50);
              }}
              className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-[11px] font-bold transition"
            >
              Train {tNum}
            </button>
          ))}
          {(trainFilter || statusFilter || berthFilter) && (
            <button
              type="button"
              onClick={() => {
                setTrainFilter('');
                setStatusFilter('');
                setBerthFilter('');
                setTimeout(() => fetchOffers(), 50);
              }}
              className="text-xs text-rose-600 font-bold hover:underline ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
              <tr>
                <th className="p-4">Train &amp; Route</th>
                <th className="p-4">Passenger</th>
                <th className="p-4">Coach &amp; Current Berth</th>
                <th className="p-4">Desired Berth</th>
                <th className="p-4">Status</th>
                <th className="p-4">Requests</th>
                <th className="p-4 text-right">Seat Change Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400">
                    Loading train seat exchange offers...
                  </td>
                </tr>
              ) : offers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400">
                    No train exchange offers found matching your filters.
                  </td>
                </tr>
              ) : (
                offers.map((offer) => (
                  <tr key={offer.id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-slate-900 bg-sky-50 px-2 py-0.5 rounded text-xs">
                          {offer.train_number}
                        </span>
                        <span className="font-bold text-slate-700">{offer.train_name}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {offer.source_station} ➔ {offer.destination_station} •{' '}
                        {new Date(offer.journey_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="font-bold text-slate-800">{offer.user?.name || 'Passenger'}</div>
                      <div className="text-[11px] text-slate-400">{offer.user?.email}</div>
                    </td>

                    <td className="p-4">
                      <div className="inline-flex items-center space-x-1.5">
                        <span className="font-extrabold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-xs">
                          {offer.coach}
                        </span>
                        <span className="font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-xs">
                          {offer.current_berth}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-sky-800 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded text-xs">
                        {offer.desired_berth}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black capitalize ${
                        offer.status === 'active' ? 'bg-emerald-100 text-emerald-800' :
                        offer.status === 'matched' ? 'bg-sky-100 text-sky-800' :
                        offer.status === 'agreed' ? 'bg-purple-100 text-purple-800' :
                        offer.status === 'paused' ? 'bg-amber-100 text-amber-800' :
                        'bg-rose-100 text-rose-800'
                      }`}>
                        {offer.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full text-xs">
                        {offer.requests_count ?? 0}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-1 flex-wrap gap-y-1">
                        {/* View Pass Button if Blocked / Agreed */}
                        {offer.is_name_blocked && (
                          <button
                            type="button"
                            onClick={() => setViewPassOffer(offer)}
                            className="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-xs inline-flex items-center space-x-1 cursor-pointer"
                            title="View Official TTE Pass & QR Code"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>Pass</span>
                          </button>
                        )}

                        {/* View Swappable Seats Button */}
                        <button
                          type="button"
                          onClick={() => handleOpenMatches(offer)}
                          className="px-2.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-black text-xs shadow-xs inline-flex items-center space-x-1 cursor-pointer"
                          title="View where this passenger can change seats"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5" />
                          <span>Matches</span>
                        </button>

                        {/* In-Place Edit Offer Button */}
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(offer)}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs inline-flex items-center space-x-1 cursor-pointer"
                          title="Edit train, coach, berth, price or status"
                        >
                          <Edit3 className="w-3 h-3 text-slate-600" />
                          <span>Edit</span>
                        </button>

                        {offer.status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => handleModerateStatus(offer.id, 'paused')}
                            className="px-2 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-xs inline-flex items-center space-x-1 cursor-pointer"
                            title="Pause this offer"
                          >
                            <Pause className="w-3 h-3" />
                            <span>Pause</span>
                          </button>
                        ) : offer.status === 'paused' ? (
                          <button
                            type="button"
                            onClick={() => handleModerateStatus(offer.id, 'active')}
                            className="px-2 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs inline-flex items-center space-x-1 cursor-pointer"
                            title="Activate this offer"
                          >
                            <Play className="w-3 h-3" />
                            <span>Activate</span>
                          </button>
                        ) : null}

                        {/* Delete Offer Button */}
                        <button
                          type="button"
                          onClick={() => handleDeleteOffer(offer.id)}
                          className="px-2 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs inline-flex items-center space-x-1 cursor-pointer"
                          title="Delete this offer"
                        >
                          <Trash2 className="w-3 h-3 text-rose-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Swappable Seats (Seat Change Options) Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-sky-100">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-sky-50 to-indigo-50">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">
                  <ArrowLeftRight className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-800">
                    Seat Change Possibilities for Train {selectedOffer.train_number}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Passenger: <strong>{selectedOffer.user?.name}</strong> holds{' '}
                    <span className="text-amber-700 font-bold">{selectedOffer.coach} ({selectedOffer.current_berth})</span>, desires{' '}
                    <span className="text-sky-700 font-bold">{selectedOffer.desired_berth}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOffer(null)}
                className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {loadingMatches ? (
                <div className="py-12 text-center text-slate-400">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-sky-500" />
                  <span>Computing swappable seat combinations...</span>
                </div>
              ) : matchesData ? (
                <>
                  {/* Direct Reciprocal Smart Matches */}
                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                        Direct Reciprocal Matches ({matchesData.smart_matches?.length ?? 0})
                      </h4>
                    </div>

                    {(!matchesData.smart_matches || matchesData.smart_matches.length === 0) ? (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
                        No direct reciprocal passenger matches found on this journey date yet.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {matchesData.smart_matches.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-black text-slate-900 text-sm">
                                  {m.candidate?.user?.name || 'Confirmed Passenger'}
                                </span>
                                <span className="text-[10px] font-black bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">
                                  {m.score}% {m.match_level}
                                </span>
                              </div>
                              <div className="text-xs text-slate-600 mt-1">
                                Holds <strong>Coach {m.candidate?.coach} ({m.candidate?.current_berth})</strong> ➔ Wants{' '}
                                <strong>{m.candidate?.desired_berth}</strong>
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5">
                                Contact: {m.candidate?.user?.email} • Status: {m.candidate?.status}
                              </div>
                            </div>
                            <span className="px-3 py-1 bg-white text-emerald-700 border border-emerald-300 rounded-xl text-xs font-bold shrink-0 self-start sm:self-auto">
                              Ideal Swap Partner
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* All Confirmed Passengers on Train */}
                  <div>
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-3">
                      All Registered Swappers on Train {selectedOffer.train_number} ({matchesData.all_train_passengers?.length ?? 0})
                    </h4>
                    {(!matchesData.all_train_passengers || matchesData.all_train_passengers.length === 0) ? (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
                        No other registered passenger offers for this train.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white">
                        {matchesData.all_train_passengers.map((p) => (
                          <div key={p.id} className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                            <div>
                              <div className="font-bold text-slate-800">{p.user?.name}</div>
                              <div className="text-[11px] text-slate-500">
                                Coach <strong>{p.coach}</strong> ({p.current_berth}) ➔ Desired: <strong>{p.desired_berth}</strong>
                              </div>
                            </div>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-700 capitalize">
                              {p.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : null}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Admin Panel Full Visibility Mode Active
              </span>
              <button
                onClick={() => setSelectedOffer(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Admin In-Place Edit Seat Offer Modal */}
      {editingOffer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-sky-100">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">Edit Seat Offer #{editingOffer.id}</h3>
                  <p className="text-[10px] text-slate-400">Modify train, coach, berth, priority or status as Admin</p>
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => setEditingOffer(null)} 
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Train Number</label>
                  <input
                    type="text"
                    required
                    value={editFormData.train_number || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, train_number: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Coach</label>
                  <input
                    type="text"
                    required
                    value={editFormData.coach || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, coach: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold uppercase outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Current Berth (Held)</label>
                  <select
                    value={editFormData.current_berth || 'Upper'}
                    onChange={(e) => setEditFormData({ ...editFormData, current_berth: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  >
                    {['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'].map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Desired Berth (Wanted)</label>
                  <select
                    value={editFormData.desired_berth || 'Lower'}
                    onChange={(e) => setEditFormData({ ...editFormData, desired_berth: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  >
                    {['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper', 'Any'].map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Status</label>
                  <select
                    value={editFormData.status || 'active'}
                    onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                    <option value="agreed">Agreed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Priority</label>
                  <select
                    value={editFormData.priority || 'Moderate'}
                    onChange={(e) => setEditFormData({ ...editFormData, priority: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  >
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Senior_Medical">Senior / Medical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Exchange Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={editFormData.exchange_price || 0}
                    onChange={(e) => setEditFormData({ ...editFormData, exchange_price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingOffer(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-black shadow-xs flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingEdit ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official TTE Pass Modal for Admin View */}
      {viewPassOffer && (
        <TteSwapPassModal
          isOpen={!!viewPassOffer}
          onClose={() => setViewPassOffer(null)}
          offer={viewPassOffer}
        />
      )}

    </div>
  );
}
