import React, { useState, useEffect } from 'react';
import { Home, Eye, CheckCircle2, Pause, Trash2, Ban, Search } from 'lucide-react';
import api from '../../api/axios';

export default function AdminListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState(null);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/listings');
      setListings(res.data.data || []);
    } catch (err) {
      setFeedback({ type: 'error', text: 'Failed to load listings.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleModerate = async (listingId, newStatus) => {
    setFeedback(null);
    try {
      await api.patch(`/admin/listings/${listingId}/moderate`, { status: newStatus });
      setFeedback({ type: 'success', text: `Listing status updated to ${newStatus}.` });
      fetchListings();
    } catch (err) {
      setFeedback({ type: 'error', text: 'Failed to update listing moderation.' });
    }
  };

  const filteredListings = listings.filter((l) => {
    const slug = l.category?.slug || '';
    const matchesCat =
      categoryFilter === 'all' ||
      (categoryFilter === 'buy-sell' && slug === 'buy-sell') ||
      (categoryFilter === 'stays' && ['room-sharing', 'flat-rent', 'pg', 'hostel'].includes(slug)) ||
      (categoryFilter === 'offices' && slug === 'office-rent');

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (l.title || '').toLowerCase().includes(q) ||
      (l.city || '').toLowerCase().includes(q) ||
      (l.brand_model || '').toLowerCase().includes(q) ||
      (l.user?.name || '').toLowerCase().includes(q);

    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Listing Moderation</h1>
          <p className="text-xs text-slate-500">Approve, pause, or reject Buy &amp; Sell ads, flats, rooms, and offices.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, brand, city..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {feedback && (
        <div className={`px-4 py-2.5 rounded-xl text-xs font-bold border ${
          feedback.type === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
            : 'bg-rose-50 border-rose-200 text-rose-700'
        }`}>
          {feedback.text}
        </div>
      )}

      {/* Quick Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All (${listings.length})` },
          { id: 'buy-sell', label: 'Buy & Sell (OLX)' },
          { id: 'stays', label: 'Flats, Rooms & PG' },
          { id: 'offices', label: 'Offices & Shops' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategoryFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              categoryFilter === tab.id
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
              <tr>
                <th className="p-4">Ad / Property Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Owner / Seller</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">Loading listings...</td>
                </tr>
              ) : filteredListings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No matching listings found.</td>
                </tr>
              ) : filteredListings.map((l) => {
                const isRent = ['room-sharing', 'flat-rent', 'pg', 'hostel', 'office-rent'].includes(l.category?.slug);
                return (
                <tr key={l.id} className="hover:bg-slate-50/50">
                  <td className="p-4">
                    <div className="font-extrabold text-slate-800 line-clamp-1">{l.title}</div>
                    <div className="text-slate-400 text-[11px]">
                      {l.locality ? `${l.locality}, ` : ''}{l.city}
                      {l.brand_model ? ` • ${l.brand_model}` : ''}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded">
                      {l.category?.name}
                    </span>
                  </td>
                  <td className="p-4">{l.user?.name}</td>
                  <td className="p-4 font-bold text-slate-900">
                    ₹{Number(l.price || 0).toLocaleString('en-IN')}
                    {isRent && <span className="text-[10px] text-slate-400 font-normal"> /mo</span>}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      l.status === 'active' ? 'bg-emerald-100 text-emerald-800' :
                      l.status === 'sold' ? 'bg-indigo-100 text-indigo-800' :
                      l.status === 'rejected' ? 'bg-rose-100 text-rose-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {l.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-1.5">
                    {l.status !== 'active' && (
                      <button
                        type="button"
                        onClick={() => handleModerate(l.id, 'active')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] cursor-pointer"
                      >
                        Approve
                      </button>
                    )}
                    {l.status === 'active' && (
                      <button
                        type="button"
                        onClick={() => handleModerate(l.id, 'paused')}
                        className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 font-bold text-[11px] cursor-pointer"
                      >
                        Pause
                      </button>
                    )}
                    {l.status !== 'rejected' && (
                      <button
                        type="button"
                        onClick={() => handleModerate(l.id, 'rejected')}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-[11px] cursor-pointer"
                      >
                        Reject
                      </button>
                    )}
                  </td>
                </tr>
              );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
