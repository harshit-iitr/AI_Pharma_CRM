import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  Plus,
  Filter,
  Tag,
  Receipt,
  ShieldCheck,
  RefreshCw,
  LayoutGrid,
  List,
  Smartphone,
  Laptop,
  Bike,
  Car,
  Sofa,
  Tv,
  BookOpen,
  Sparkles,
  Lock,
  MapPin,
} from 'lucide-react';
import api from '../api/axios';
import ListingCard from '../components/ListingCard';
import PostBuySellModal from '../components/PostBuySellModal';
import MarketplaceMapView from '../components/MarketplaceMapView';
import { BUY_SELL_CATEGORIES, ITEM_CONDITION_LABELS } from '../utils/marketplaceHelpers';
import { hasPermission } from '../utils/permissions';

const CATEGORY_PILLS = [
  { label: 'All Items', value: '', icon: ShoppingBag },
  { label: 'Mobiles & Tablets', value: 'Mobiles & Tablets', icon: Smartphone },
  { label: 'Laptops & Electronics', value: 'Laptops & Electronics', icon: Laptop },
  { label: 'Bikes & Scooters', value: 'Bikes & Scooters', icon: Bike },
  { label: 'Cars & Vehicles', value: 'Cars & Vehicles', icon: Car },
  { label: 'Furniture & Decor', value: 'Furniture & Decor', icon: Sofa },
  { label: 'Home Appliances', value: 'Home Appliances', icon: Tv },
  { label: 'Books & Sports', value: 'Books & Sports', icon: BookOpen },
  { label: 'Fashion & Misc', value: 'Fashion & Misc', icon: Sparkles },
];

const BUDGET_CHIPS = [
  { label: 'Any Price', min: '', max: '' },
  { label: 'Under ₹5,000', min: '', max: '5000' },
  { label: '₹5k – ₹20k', min: '5000', max: '20000' },
  { label: '₹20k – ₹60k', min: '20000', max: '60000' },
  { label: '₹60k+', min: '60000', max: '' },
];

export default function BuySellPage() {
  const { user, permissions, isAuthenticated } = useSelector((state) => state.auth);
  const [searchParams] = useSearchParams();
  const canCreateAd = !isAuthenticated || hasPermission(user, permissions, 'listings.create');

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Filters (initialized from query string so HomePage Search seamlessly carries over)
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const [city, setCity] = useState(() => searchParams.get('city') || '');
  const [itemCategory, setItemCategory] = useState('');
  const [itemCondition, setItemCondition] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [negotiableOnly, setNegotiableOnly] = useState(false);
  const [billOnly, setBillOnly] = useState(false);
  const [ownerOnly, setOwnerOnly] = useState(false);
  const [includeSold, setIncludeSold] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        per_page: 24,
        sort: sortBy,
      };
      if (search.trim()) params.search = search.trim();
      if (city.trim()) params.city = city.trim();
      if (itemCategory) params.item_category = itemCategory;
      if (itemCondition) params.item_condition = itemCondition;
      if (priceMin) params.price_min = priceMin;
      if (priceMax) params.price_max = priceMax;
      if (negotiableOnly) params.negotiable = 1;
      if (billOnly) params.bill_available = 1;
      if (ownerOnly) params.listed_by = 'owner';
      if (includeSold) params.status = 'sold';

      const res = await api.get('/buy-sell', { params });
      setListings(res.data.data || []);
    } catch (err) {
      console.error('Failed to load buy & sell items:', err);
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, [search, city, itemCategory, itemCondition, priceMin, priceMax, sortBy, negotiableOnly, billOnly, ownerOnly, includeSold]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleReset = () => {
    setSearch('');
    setCity('');
    setItemCategory('');
    setItemCondition('');
    setPriceMin('');
    setPriceMax('');
    setSortBy('latest');
    setNegotiableOnly(false);
    setBillOnly(false);
    setOwnerOnly(false);
    setIncludeSold(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

      {/* Light Airy Hero Header matching HomePage */}
      <div className="bg-gradient-to-r from-[#fffbeb] via-white to-[#f0f7ff] rounded-3xl p-6 sm:p-8 border border-amber-200/70 shadow-[0_10px_30px_rgba(15,23,42,0.04)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-200 text-amber-900 text-[11px] font-black uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5 text-amber-700" />
            <span>OLX-Style Classifieds • Zero Commission</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Buy &amp; Sell Pre-Loved Items Near You
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Mobiles, laptops, bikes, furniture &amp; appliances. Make offers directly and chat with verified sellers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {canCreateAd ? (
            <button
              type="button"
              onClick={() => setPostModalOpen(true)}
              className="px-6 py-3 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-black text-xs sm:text-sm shadow-md inline-flex items-center space-x-2 transition cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>+ Sell Item (Post Free Ad)</span>
            </button>
          ) : (
            <span className="px-4 py-2.5 rounded-2xl bg-slate-100 border border-slate-200 text-slate-500 text-xs font-bold inline-flex items-center space-x-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Ad posting disabled for current role</span>
            </span>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORY_PILLS.map((pill) => {
          const Icon = pill.icon;
          const active = itemCategory === pill.value;
          return (
            <button
              key={pill.label}
              type="button"
              onClick={() => setItemCategory(pill.value)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center space-x-1.5 border shrink-0 transition cursor-pointer ${active
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50/60'
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{pill.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Panel */}
      <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search iPhone, MacBook, Royal Enfield, Sofa, Fridge..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-sky-500"
            />
          </div>

          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City (e.g. Bengaluru, Indore)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-sky-500"
          />

          <select
            value={itemCondition}
            onChange={(e) => setItemCondition(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-sky-500 bg-white"
          >
            <option value="">All Conditions</option>
            {Object.entries(ITEM_CONDITION_LABELS).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-sky-500 bg-white"
          >
            <option value="latest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most Viewed</option>
            <option value="featured">Featured First</option>
          </select>
        </div>

        {/* Budget Chips & Quick Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            {BUDGET_CHIPS.map((chip) => {
              const active = priceMin === chip.min && priceMax === chip.max;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    setPriceMin(chip.min);
                    setPriceMax(chip.max);
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
                    }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setNegotiableOnly((v) => !v)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border inline-flex items-center space-x-1 cursor-pointer transition ${negotiableOnly ? 'bg-sky-100 text-sky-800 border-sky-300' : 'bg-white text-slate-600 border-slate-200'
                }`}
            >
              <Tag className="w-3 h-3" />
              <span>Negotiable</span>
            </button>

            <button
              type="button"
              onClick={() => setBillOnly((v) => !v)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border inline-flex items-center space-x-1 cursor-pointer transition ${billOnly ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-white text-slate-600 border-slate-200'
                }`}
            >
              <Receipt className="w-3 h-3" />
              <span>With Original Bill</span>
            </button>

            <button
              type="button"
              onClick={() => setOwnerOnly((v) => !v)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border inline-flex items-center space-x-1 cursor-pointer transition ${ownerOnly ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-white text-slate-600 border-slate-200'
                }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Direct Seller</span>
            </button>

            <button
              type="button"
              onClick={() => setIncludeSold((v) => !v)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition ${includeSold ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-white text-slate-600 border-slate-200'
                }`}
            >
              {includeSold ? 'Showing Sold Items' : 'Show Sold History'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-500 hover:text-slate-800 inline-flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold text-slate-500 flex items-center space-x-2">
          <Filter className="w-3.5 h-3.5 text-sky-600" />
          <span>
            {loading
              ? 'Searching classifieds...'
              : `${listings.length} item${listings.length === 1 ? '' : 's'} found${itemCategory ? ` in ${itemCategory}` : ''}`}
          </span>
        </div>

        <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'grid' ? 'bg-sky-600 text-white' : 'text-slate-500'}`}
            title="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-sky-600 text-white' : 'text-slate-500'}`}
            title="List view"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'map' ? 'bg-sky-600 text-white' : 'text-slate-500'}`}
            title="Map view"
          >
            <MapPin className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Results Grid / List / Map */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-white border border-slate-100 animate-pulse" />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <ShoppingBag className="w-12 h-12 text-sky-300 mx-auto" />
          <h3 className="text-lg font-black text-slate-800">No items matched your filters</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try clearing some filters or be the first seller to post a pre-loved {itemCategory || 'item'} in {city || 'your city'}!
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Reset Filters
            </button>
            {canCreateAd && (
              <button
                type="button"
                onClick={() => setPostModalOpen(true)}
                className="px-5 py-2 rounded-xl hisoft-btn-primary text-xs font-black cursor-pointer"
              >
                + Post Free Sell Ad
              </button>
            )}
          </div>
        </div>
      ) : viewMode === 'map' ? (
        <MarketplaceMapView listings={listings} />
      ) : (
        <div
          className={
            viewMode === 'list'
              ? 'flex flex-col gap-4'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {listings.map((item) => (
            <ListingCard key={item.id} listing={item} viewMode={viewMode} />
          ))}
        </div>
      )}

      {/* OLX Post Free Ad Modal */}
      <PostBuySellModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onSuccess={fetchItems}
      />
    </div>
  );
}
