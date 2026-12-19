import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, MapPin, Building, Building2, Briefcase, Home, Train, Users, Sparkles, RefreshCw, Car, Wrench, ShoppingBag } from 'lucide-react';
import api from '../api/axios';
import ListingCard from '../components/ListingCard';
import TrainOfferCard from '../components/TrainOfferCard';
import FlatmateCard from '../components/FlatmateCard';
import RequestSwapModal from '../components/RequestSwapModal';

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(searchParams.get('category') || 'all');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [occupancyPolicy, setOccupancyPolicy] = useState('');

  const [listings, setListings] = useState([]);
  const [trainOffers, setTrainOffers] = useState([]);
  const [flatmates, setFlatmates] = useState([]);
  const [loading, setLoading] = useState(false);

  const [swapOffer, setSwapOffer] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (city) params.city = city;
      if (priceMin) params.price_min = priceMin;
      if (priceMax) params.price_max = priceMax;
      if (occupancyPolicy) params.occupancy_policy = occupancyPolicy;

      if (activeTab === 'all' || ['buy-sell', 'room-sharing', 'hostel', 'pg', 'flat-rent', 'office-rent', 'carpooling', 'equipment'].includes(activeTab)) {
        if (activeTab !== 'all') params.category = activeTab;
        const res = await api.get('/listings', { params });
        setListings(res.data.data || []);
      }

      if (activeTab === 'all' || activeTab === 'train-seat-exchange') {
        const trainRes = await api.get('/train-exchange-offers', {
          params: { train_number: search },
        });
        setTrainOffers(trainRes.data.data || []);
      }

      if (activeTab === 'all' || activeTab === 'flatmates') {
        const flatRes = await api.get('/flatmates', { params: { city } });
        setFlatmates(flatRes.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load explore data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchData();
  };

  const handleReset = () => {
    setSearch('');
    setCity('');
    setOccupancyPolicy('');
    setPriceMin('');
    setPriceMax('');
    fetchData();
  };

  const tabs = [
    { id: 'all', label: 'All Opportunities' },
    { id: 'buy-sell', label: 'Buy & Sell (OLX)', icon: ShoppingBag },
    { id: 'flat-rent', label: 'Flats Rent', icon: Building2 },
    { id: 'office-rent', label: 'Office & Commercial', icon: Briefcase },
    { id: 'train-seat-exchange', label: 'Train Berth Exchange', icon: Train },
    { id: 'room-sharing', label: 'Room Sharing', icon: Home },
    { id: 'hostel', label: 'Hostels', icon: Building },
    { id: 'pg', label: 'PGs', icon: Building },
    { id: 'carpooling', label: 'Carpooling', icon: Car },
    { id: 'equipment', label: 'Equipment', icon: Wrench },
    { id: 'flatmates', label: 'Flatmates', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] py-8">
      <div className="max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Header */}
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#f0f9ff] text-[#0284c7] text-xs font-black mb-2 border border-[#bae6fd]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unified Search & Discovery</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0f172a] tracking-tight">
            Explore Unified Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Browse verified listings, mutual berth swaps, and lifestyle-compatible roommates.
          </p>
        </div>

        {/* Center Nav Capsule Tabs */}
        <div className="flex items-center his-nav-capsule overflow-x-auto p-1.5 max-w-fit">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`his-nav-pill-btn text-xs font-bold ${active ? 'is-active' : ''}`}
              >
                {tab.icon && <tab.icon className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Bar */}
        <form onSubmit={handleFilterSubmit} className="bg-white p-4 rounded-3xl border border-[#bae6fd]/80 hisoft-card space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3">

            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[#0284c7] absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by title, keyword, train number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-sky-100 bg-slate-50/50 focus:bg-white transition"
              />
            </div>

            <div className="md:col-span-3">
              <input
                type="text"
                placeholder="City (e.g. Bengaluru, Mumbai)..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-sky-100 bg-slate-50/50 focus:bg-white transition"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={occupancyPolicy}
                onChange={(e) => setOccupancyPolicy(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-sky-100 text-slate-700 bg-slate-50/50 focus:bg-white transition font-medium"
              >
                <option value="">Policy / All</option>
                <option value="men_only">Boys Only</option>
                <option value="women_only">Girls Only</option>
                <option value="mixed">Co-Living</option>
                <option value="no_preference">No Preference</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center space-x-2">
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 hisoft-btn-primary text-xs font-black shadow-md flex items-center justify-center space-x-1"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Apply Filters</span>
              </button>
              {(search || city || occupancyPolicy || priceMin || priceMax) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-2.5 px-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition"
                  title="Reset Filter"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>
        </form>

        {/* Content sections */}
        {loading ? (
          <div className="py-24 text-center text-slate-400 text-xs bg-white rounded-3xl border border-sky-100 hisoft-card">
            <RefreshCw className="w-6 h-6 text-[#0284c7] animate-spin mx-auto mb-2" />
            Loading sharing opportunities from database...
          </div>
        ) : (
          <div className="space-y-12">

            {/* 1. Train Offers Section */}
            {(activeTab === 'all' || activeTab === 'train-seat-exchange') && trainOffers.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center space-x-2">
                    <Train className="w-5 h-5 text-[#0284c7]" />
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">
                      Train Seat & Berth Exchange ({trainOffers.length})
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trainOffers.map((offer) => (
                    <TrainOfferCard
                      key={offer.id}
                      offer={offer}
                      onRequestSwap={(item) => setSwapOffer(item)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 2. Accommodation & Rent Listings Section */}
            {(activeTab === 'all' || ['room-sharing', 'hostel', 'pg', 'flat-rent', 'office-rent', 'carpooling', 'equipment'].includes(activeTab)) && listings.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center space-x-2">
                    <Home className="w-5 h-5 text-[#0284c7]" />
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">
                      Flats, Offices &amp; Stay Listings ({listings.length})
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {listings.map((item) => (
                    <ListingCard key={item.id} listing={item} />
                  ))}
                </div>
              </div>
            )}

            {/* Community Carpool & Equipment Sharing Modules */}
            {activeTab === 'all' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  to="/cab-pool"
                  className="p-5 rounded-3xl bg-white border border-sky-100 hisoft-card flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900 group-hover:text-sky-700">
                        Carpooling &amp; Station Cab Pool
                      </div>
                      <div className="text-xs text-slate-500">
                        Share rides &amp; split fares with verified co-travelers
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black text-sky-600">Open &rarr;</span>
                </Link>

                <Link
                  to="/item-sharing"
                  className="p-5 rounded-3xl bg-white border border-sky-100 hisoft-card flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900 group-hover:text-indigo-700">
                        Equipment &amp; Tool Library
                      </div>
                      <div className="text-xs text-slate-500">
                        Borrow drills, ladders &amp; household tools nearby
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black text-indigo-600">Open &rarr;</span>
                </Link>
              </div>
            )}

            {/* 3. Flatmates Section */}
            {(activeTab === 'all' || activeTab === 'flatmates') && flatmates.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-[#0284c7]" />
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">
                      Compatible Flatmates ({flatmates.length})
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {flatmates.map((f) => (
                    <FlatmateCard key={f.id} profile={f} />
                  ))}
                </div>
              </div>
            )}

            {/* Zero State */}
            {trainOffers.length === 0 && listings.length === 0 && flatmates.length === 0 && (
              <div className="p-16 text-center bg-white rounded-3xl border border-[#bae6fd]/80 hisoft-card text-slate-400">
                <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <h3 className="font-extrabold text-base text-slate-800">No sharing opportunities found</h3>
                <p className="text-xs text-slate-500 mt-1">Try adjusting your filters or search keywords.</p>
              </div>
            )}

          </div>
        )}

      </div>

      {swapOffer && (
        <RequestSwapModal
          isOpen={!!swapOffer}
          onClose={() => setSwapOffer(null)}
          offer={swapOffer}
          onSuccess={() => fetchData()}
        />
      )}
    </div>
  );
}
