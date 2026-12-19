import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FileEdit,
  Plus,
  Train,
  ShoppingBag,
  Building2,
  ExternalLink,
  Search,
  RefreshCw,
  Pause,
  Play,
  BadgeCheck,
  Edit,
  Eye,
  LayoutGrid,
  Layers,
} from 'lucide-react';
import api from '../../api/axios';
import PostBuySellModal from '../../components/PostBuySellModal';
import PostRentAdModal from '../../components/PostRentAdModal';
import CreateTrainOfferModal from '../../components/CreateTrainOfferModal';
import { isBuySellListing, formatINR } from '../../utils/marketplaceHelpers';
import { notify } from '../../utils/notify';

export default function CmsHubPage() {
  const [categories, setCategories] = useState([]);
  const [myListings, setMyListings] = useState([]);
  const [myTrains, setMyTrains] = useState([]);
  const [buySellCount, setBuySellCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  const [buySellModalOpen, setBuySellModalOpen] = useState(false);
  const [rentModalOpen, setRentModalOpen] = useState(false);
  const [trainModalOpen, setTrainModalOpen] = useState(false);
  const [editingListing, setEditingListing] = useState(null);

  const loadCmsData = useCallback(async () => {
    setLoading(true);
    try {
      const [catRes, myListRes, trainRes, buySellRes] = await Promise.all([
        api.get('/categories').catch(() => ({ data: { categories: [] } })),
        api.get('/listings', { params: { my: true, per_page: 50 } }).catch(() => ({ data: { data: [] } })),
        api.get('/train-exchange-offers', { params: { my: true } }).catch(() => ({ data: { data: [] } })),
        api.get('/buy-sell', { params: { per_page: 1 } }).catch(() => ({ data: { total: 0 } })),
      ]);

      setCategories(catRes.data?.categories || []);
      setMyListings(myListRes.data?.data || []);
      setMyTrains(trainRes.data?.data || []);
      setBuySellCount(buySellRes.data?.total || 0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCmsData();
  }, [loadCmsData]);

  const handleStatusToggle = async (listing) => {
    const nextStatus = listing.status === 'active' ? 'paused' : 'active';
    try {
      await api.put(`/listings/${listing.id}`, { status: nextStatus });
      notify.success(`Status updated to ${nextStatus}`);
      loadCmsData();
    } catch (err) {
      notify.error('Failed to update status');
    }
  };

  const handleMarkDone = async (listing) => {
    const target = isBuySellListing(listing) ? 'sold' : 'rented';
    const nextStatus = listing.status === target ? 'active' : target;
    try {
      await api.put(`/listings/${listing.id}`, { status: nextStatus });
      notify.success(`Marked as ${nextStatus}`);
      loadCmsData();
    } catch (err) {
      notify.error('Failed to mark item');
    }
  };

  const filteredListings = myListings.filter((item) => {
    const matchesSearch =
      !search.trim() ||
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.city?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.name?.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (filterType === 'buy-sell') return isBuySellListing(item);
    if (filterType === 'rentals') return !isBuySellListing(item);
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0369a1] rounded-3xl p-6 text-white shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 text-[10px] font-black uppercase tracking-wider">
            <FileEdit className="w-3.5 h-3.5 text-amber-300" />
            <span>In-App CMS Studio • Content &amp; Ads Control</span>
          </span>
          <h1 className="text-2xl font-black tracking-tight">
            Content &amp; Listings CMS Manager
          </h1>
          <p className="text-xs text-sky-100 max-w-2xl">
            Manage all marketplace ads, categories, OLX Buy &amp; Sell listings, rental properties, and train exchange posts from one CMS console.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="http://localhost:5175"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold inline-flex items-center space-x-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Agentic CMS (5175)</span>
          </a>
          <Link
            to="/dashboard/all-apps"
            className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black inline-flex items-center space-x-1.5"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>All Apps Hub</span>
          </Link>
        </div>
      </div>

      {/* Quick Publish & Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4">
          <div className="text-[10px] font-black uppercase text-slate-400">Active Categories</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{categories.length}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Live DB Taxonomy</div>
        </div>
        <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4">
          <div className="text-[10px] font-black uppercase text-slate-400">My Published Ads</div>
          <div className="text-2xl font-black text-sky-700 mt-1">{myListings.length}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Rent + Buy &amp; Sell</div>
        </div>
        <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4">
          <div className="text-[10px] font-black uppercase text-slate-400">My Train Swaps</div>
          <div className="text-2xl font-black text-indigo-700 mt-1">{myTrains.length}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Active IRCTC Offers</div>
        </div>
        <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4">
          <div className="text-[10px] font-black uppercase text-slate-400">OLX Buy &amp; Sell Live</div>
          <div className="text-2xl font-black text-amber-600 mt-1">{buySellCount}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Platform-wide items</div>
        </div>
      </div>

      {/* CMS Quick Publish Bar */}
      <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setEditingListing(null);
              setBuySellModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center space-x-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>+ Publish Buy &amp; Sell Ad</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setEditingListing(null);
              setRentModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center space-x-1.5 cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>+ Publish Flat / Office / Room</span>
          </button>

          <button
            type="button"
            onClick={() => setTrainModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs inline-flex items-center space-x-1.5 cursor-pointer"
          >
            <Train className="w-3.5 h-3.5" />
            <span>+ Publish Train Seat Offer</span>
          </button>
        </div>

        <button
          type="button"
          onClick={loadCmsData}
          className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-600 inline-flex items-center space-x-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh CMS</span>
        </button>
      </div>

      {/* CMS Content Table */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-black text-slate-900 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-sky-600" />
            <span>Content Inventory ({filteredListings.length})</span>
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter content..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500"
              />
            </div>

            {['all', 'buy-sell', 'rentals'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterType(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer border ${filterType === tab
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
              >
                {tab === 'buy-sell' ? 'Buy & Sell' : tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading CMS records...</div>
        ) : filteredListings.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400">
            No content items match this filter yet. Publish a new ad above to populate your CMS!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredListings.map((item) => {
              const buySell = isBuySellListing(item);
              const doneStatus = buySell ? 'sold' : 'rented';
              return (
                <div
                  key={item.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-0.5">
                      <span className="font-extrabold text-sm text-slate-900 truncate">{item.title}</span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                        {buySell ? (item.item_category || 'Buy & Sell') : (item.category?.name || 'Stay')}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${item.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'sold'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.locality}, {item.city} • {formatINR(item.price)}{buySell ? '' : '/mo'} • {item.views_count || 0} views
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Link
                      to={`/listings/${item.id}`}
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                      title="View Public Page"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleMarkDone(item)}
                      className="px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-[11px] font-bold inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span>{item.status === doneStatus ? 'Re-list' : buySell ? 'Mark Sold' : 'Mark Rented'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingListing(item);
                        if (buySell) setBuySellModalOpen(true);
                        else setRentModalOpen(true);
                      }}
                      className="p-2 rounded-lg border border-sky-200 text-sky-700 hover:bg-sky-50 cursor-pointer"
                      title="Edit in CMS"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStatusToggle(item)}
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                      title={item.status === 'active' ? 'Pause' : 'Activate'}
                    >
                      {item.status === 'active' ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Category Taxonomy Snapshot */}
      <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 space-y-3">
        <h2 className="text-base font-black text-slate-900">Live Marketplace Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <div key={cat.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-xs font-extrabold text-slate-800">{cat.name}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{cat.listings_count ?? 0} active posts</div>
            </div>
          ))}
        </div>
      </div>

      {/* CMS Modals */}
      <PostBuySellModal
        isOpen={buySellModalOpen}
        onClose={() => {
          setBuySellModalOpen(false);
          setEditingListing(null);
        }}
        listingToEdit={editingListing}
        onSuccess={loadCmsData}
      />

      <PostRentAdModal
        isOpen={rentModalOpen}
        onClose={() => {
          setRentModalOpen(false);
          setEditingListing(null);
        }}
        listingToEdit={editingListing}
        onSuccess={loadCmsData}
      />

      <CreateTrainOfferModal
        isOpen={trainModalOpen}
        onClose={() => setTrainModalOpen(false)}
        onSuccess={loadCmsData}
      />
    </div>
  );
}
