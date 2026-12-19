import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Building2,
  Briefcase,
  Home,
  Building,
  Search,
  Plus,
  Filter,
  Car,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Lock,
  LayoutGrid,
  List,
  GitCompareArrows,
  FileText,
  Calculator,
  BadgeIndianRupee,
  CalendarCheck,
  Bell,
  X,
  MapPin,
} from 'lucide-react';
import api from '../api/axios';
import ListingCard from '../components/ListingCard';
import PostRentAdModal from '../components/PostRentAdModal';
import PropertyCompareModal from '../components/PropertyCompareModal';
import MarketplaceMapView from '../components/MarketplaceMapView';
import { hasPermission } from '../utils/permissions';
import { notify } from '../utils/notify';

const MODE_CONFIG = {
  flats: {
    endpoint: '/flats',
    categorySlug: 'flat-rent',
    tabLabel: 'Flats & Apartments',
    badge: 'OLX-Style Direct Flat Rentals',
    title: 'Flats & Apartments on Rent',
    subtitle: 'Browse 1RK, 1BHK, 2BHK, 3BHK flats and independent houses — zero-brokerage owner ads & verified photos.',
    icon: Building2,
    typeOptions: ['1RK', '1BHK', '2BHK', '3BHK', '4BHK+', 'Independent House'],
    typeLabel: 'BHK / Flat Type',
  },
  offices: {
    endpoint: '/offices',
    categorySlug: 'office-rent',
    tabLabel: 'Office & Commercial',
    badge: 'OLX-Style Commercial & Office Space',
    title: 'Office, Co-working & Shop Rentals',
    subtitle: 'Find furnished offices, startup workspaces, main-road shops, and commercial floors on rent.',
    icon: Briefcase,
    typeOptions: ['Private Office', 'Co-working', 'Shop / Showroom', 'Warehouse'],
    typeLabel: 'Space Type',
  },
  rooms: {
    endpoint: '/rooms',
    categorySlug: 'room-sharing',
    tabLabel: 'Room Sharing',
    badge: 'Shared Apartments & Master Rooms',
    title: 'Room Sharing Marketplace',
    subtitle: 'Discover verified individual rooms, shared flats, deposit protection, and lifestyle-matched roommates.',
    icon: Home,
    typeOptions: ['Single Room', 'Double Sharing', 'Triple Sharing', 'Master Bedroom'],
    typeLabel: 'Room Type',
  },
  hostels: {
    endpoint: '/hostels',
    categorySlug: 'hostel',
    tabLabel: 'Hostels',
    badge: 'Student & Executive Hostels',
    title: 'Hostel Living & Co-Living Spaces',
    subtitle: 'Boys, girls & unisex hostels with hygienic meals, biometric security, laundry, and warden oversight.',
    icon: Building2,
    typeOptions: ['Single Bed', '2-Sharing Bed', '3-Sharing Bed', '4-Sharing Dorm'],
    typeLabel: 'Bed Sharing',
  },
  pgs: {
    endpoint: '/pgs',
    categorySlug: 'pg',
    tabLabel: 'PG Accommodations',
    badge: 'Verified Paying Guest Stays',
    title: 'Executive PGs & Co-Living',
    subtitle: 'Move-in ready PGs with 3-time meals, AC, Wi-Fi, housekeeping, and zero brokerage.',
    icon: Building,
    typeOptions: ['Single Bed', '2-Sharing Bed', '3-Sharing Bed', '4-Sharing Dorm'],
    typeLabel: 'PG Sharing',
  },
};

const BUDGET_CHIPS = [
  { label: 'Any Budget', min: '', max: '' },
  { label: 'Under ₹10k', min: '', max: '10000' },
  { label: '₹10k – ₹25k', min: '10000', max: '25000' },
  { label: '₹25k – ₹50k', min: '25000', max: '50000' },
  { label: '₹50k+', min: '50000', max: '' },
];

export default function RentMarketplacePage({ defaultMode = 'flats' }) {
  const { user, permissions, isAuthenticated } = useSelector((state) => state.auth);
  const canCreateAd = !isAuthenticated || hasPermission(user, permissions, 'listings.create');

  const [mode, setMode] = useState(defaultMode);
  const config = MODE_CONFIG[mode] || MODE_CONFIG.flats;

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Filters & Sort
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [bhkType, setBhkType] = useState('');
  const [furnishing, setFurnishing] = useState('');
  const [policy, setPolicy] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [ownerOnly, setOwnerOnly] = useState(false);
  const [parkingOnly, setParkingOnly] = useState(false);
  const [zeroDepositOnly, setZeroDepositOnly] = useState(false);
  const [readyToMoveOnly, setReadyToMoveOnly] = useState(false);

  // Compare up to 3 properties
  const [compareItems, setCompareItems] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Saved Search Alerts
  const [savedSearches, setSavedSearches] = useState([]);
  const [savingAlert, setSavingAlert] = useState(false);

  const fetchSavedSearches = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await api.get('/saved-searches');
      setSavedSearches(res.data.saved_searches || []);
    } catch (err) {
      // ignore
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchSavedSearches();
  }, [fetchSavedSearches]);

  const handleSaveSearchAlert = async () => {
    if (!isAuthenticated) {
      notify.info('Please sign in to save search alerts.');
      return;
    }
    const parts = [
      bhkType || config.tabLabel,
      city ? `in ${city}` : null,
      priceMax ? `under ₹${priceMax}` : null,
      ownerOnly ? 'Owner Only' : null,
    ].filter(Boolean);
    const label = parts.join(' • ');

    setSavingAlert(true);
    try {
      await api.post('/saved-searches', {
        label,
        category_slug: config.categorySlug,
        city: city || null,
        bhk_type: bhkType || null,
        max_price: priceMax ? Number(priceMax) : null,
        owner_only: ownerOnly,
        parking_only: parkingOnly,
      });
      fetchSavedSearches();
      notify.success('Search alert saved! You will get notified when matching properties are posted.');
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to save search alert.');
    } finally {
      setSavingAlert(false);
    }
  };

  const handleApplySavedSearch = (alertItem) => {
    const modeMatch = Object.entries(MODE_CONFIG).find(
      ([, cfg]) => cfg.categorySlug === alertItem.category_slug
    );
    if (modeMatch) setMode(modeMatch[0]);
    setCity(alertItem.city || '');
    setBhkType(alertItem.bhk_type || '');
    setPriceMin('');
    setPriceMax(alertItem.max_price ? String(Math.round(Number(alertItem.max_price))) : '');
    setOwnerOnly(Boolean(alertItem.owner_only));
    setParkingOnly(Boolean(alertItem.parking_only));
  };

  const handleDeleteSavedSearch = async (id) => {
    try {
      await api.delete(`/saved-searches/${id}`);
      setSavedSearches((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      // ignore
    }
  };

  useEffect(() => {
    setMode(defaultMode);
    setBhkType('');
    setPolicy('');
  }, [defaultMode]);

  const fetchAds = useCallback(async () => {
    setLoading(true);
    try {
      const params = { per_page: 24, sort: sortBy };
      if (search) params.search = search;
      if (city) params.city = city;
      if (bhkType) params.bhk_type = bhkType;
      if (furnishing) params.furnishing_status = furnishing;
      if (policy) params.occupancy_policy = policy;
      if (priceMin) params.price_min = priceMin;
      if (priceMax) params.price_max = priceMax;
      if (ownerOnly) params.listed_by = 'owner';
      if (parkingOnly) params.parking_available = 1;
      if (zeroDepositOnly) params.zero_deposit = 1;
      if (readyToMoveOnly) params.available_immediately = 1;

      const res = await api.get(config.endpoint, { params });
      setListings(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch rent ads:', err);
    } finally {
      setLoading(false);
    }
  }, [
    config.endpoint,
    search,
    city,
    bhkType,
    furnishing,
    policy,
    priceMin,
    priceMax,
    sortBy,
    ownerOnly,
    parkingOnly,
    zeroDepositOnly,
    readyToMoveOnly,
  ]);

  useEffect(() => {
    fetchAds();
  }, [fetchAds]);

  const handleReset = () => {
    setSearch('');
    setCity('');
    setBhkType('');
    setFurnishing('');
    setPolicy('');
    setPriceMin('');
    setPriceMax('');
    setSortBy('latest');
    setOwnerOnly(false);
    setParkingOnly(false);
    setZeroDepositOnly(false);
    setReadyToMoveOnly(false);
  };

  const handleToggleCompare = (listing) => {
    setCompareItems((prev) => {
      const exists = prev.some((i) => i.id === listing.id);
      if (exists) return prev.filter((i) => i.id !== listing.id);
      if (prev.length >= 3) {
        notify.warning('You can compare up to 3 properties at once.');
        return prev;
      }
      return [...prev, listing];
    });
  };

  const HeaderIcon = config.icon;

  return (
    <div className="min-h-screen bg-[#F5F8FC] py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Hero & OLX-style Post Ad CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-sky-100 card-shadow">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-black mb-2">
              <HeaderIcon className="w-3.5 h-3.5" />
              <span>{config.badge}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {config.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
              {config.subtitle}
            </p>
          </div>

          {canCreateAd ? (
            <button
              type="button"
              onClick={() => setPostModalOpen(true)}
              className="px-6 py-3 rounded-2xl hisoft-btn-primary text-xs sm:text-sm font-black inline-flex items-center space-x-2 shadow-md shrink-0 self-start md:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Post Free Rent Ad</span>
            </button>
          ) : (
            <span className="px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-500 border border-slate-200 text-xs font-bold inline-flex items-center space-x-1.5 shrink-0 self-start md:self-auto">
              <Lock className="w-3.5 h-3.5" />
              <span>Read-Only Role (listings.create required)</span>
            </span>
          )}
        </div>

        {/* Mode Switcher Tabs across all Property Types */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(MODE_CONFIG).map(([key, item]) => {
              const Icon = item.icon;
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setMode(key);
                    setBhkType('');
                    setPolicy('');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-black inline-flex items-center space-x-1.5 border transition cursor-pointer ${active
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Grid / List View Switch */}
          <div className="inline-flex items-center bg-white rounded-xl p-1 border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center space-x-1 cursor-pointer ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center space-x-1 cursor-pointer ${viewMode === 'list' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
          </div>
        </div>

        {/* Smart Tenant & Roommate Quick Toolkit Strip (for Rooms, Hostels, PGs, Flats) */}
        {['rooms', 'flats', 'pgs', 'hostels'].includes(mode) && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <Link
              to="/roommate-quiz"
              className="p-3 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 shadow-2xs transition group flex items-center space-x-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-black text-slate-800 group-hover:text-sky-700 block truncate">
                  Roommate Quiz
                </span>
                <span className="text-[9px] text-slate-400 block truncate">Lifestyle &amp; habits match</span>
              </div>
            </Link>

            <Link
              to="/deposit-settlement"
              className="p-3 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 shadow-2xs transition group flex items-center space-x-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-black text-slate-800 group-hover:text-sky-700 block truncate">
                  Deposit Shield
                </span>
                <span className="text-[9px] text-slate-400 block truncate">Move-out deduction audit</span>
              </div>
            </Link>

            <Link
              to="/calculator"
              className="p-3 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 shadow-2xs transition group flex items-center space-x-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center shrink-0">
                <Calculator className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-black text-slate-800 group-hover:text-sky-700 block truncate">
                  Rent &amp; Bill Split
                </span>
                <span className="text-[9px] text-slate-400 block truncate">Maid, Wi-Fi &amp; groceries</span>
              </div>
            </Link>

            <Link
              to="/agreement"
              className="p-3 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 shadow-2xs transition group flex items-center space-x-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-black text-slate-800 group-hover:text-sky-700 block truncate">
                  Rent Agreement
                </span>
                <span className="text-[9px] text-slate-400 block truncate">Digital deed &amp; e-sign</span>
              </div>
            </Link>
          </div>
        )}

        {/* Advanced Filter & Sort Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-sky-100 card-shadow space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-3 relative">
              <Search className="w-4 h-4 text-sky-600 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Keyword, landmark, metro..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
              />
            </div>

            <div className="lg:col-span-2">
              <input
                type="text"
                placeholder="City (e.g. Mumbai)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
              />
            </div>

            <div className="lg:col-span-2">
              <select
                value={bhkType}
                onChange={(e) => setBhkType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-white"
              >
                <option value="">All {config.typeLabel}</option>
                {config.typeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-white"
              >
                <option value="">Any Furnishing</option>
                <option value="furnished">Furnished</option>
                <option value="semi_furnished">Semi-Furnished</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
            </div>

            <div className="lg:col-span-1">
              <select
                value={policy}
                onChange={(e) => setPolicy(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none bg-white"
                title="Tenant Preference"
              >
                <option value="">Policy</option>
                <option value="family_only">Family</option>
                <option value="men_only">Boys / Men</option>
                <option value="women_only">Girls / Women</option>
                <option value="mixed">Unisex</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold text-slate-700 outline-none bg-white"
              >
                <option value="latest">Sort: Newest First</option>
                <option value="price_asc">Rent: Low to High</option>
                <option value="price_desc">Rent: High to Low</option>
                <option value="popular">Most Viewed</option>
                <option value="area_desc">Largest Area (Sq.ft)</option>
              </select>
            </div>
          </div>

          {/* Quick Budget Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Budget:</span>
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
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
                    }`}
                >
                  {chip.label}
                </button>
              );
            })}
            <input
              type="number"
              placeholder="Custom Max ₹"
              value={priceMax}
              onChange={(e) => {
                setPriceMin('');
                setPriceMax(e.target.value);
              }}
              className="w-28 px-2.5 py-1 rounded-full border border-slate-200 text-[11px] outline-none focus:border-sky-500"
            />
          </div>

          {/* Quick Toggle Pills & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOwnerOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 transition cursor-pointer ${ownerOnly
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                  }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Owner Only (Zero Brokerage)</span>
              </button>

              <button
                type="button"
                onClick={() => setParkingOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 transition cursor-pointer ${parkingOnly
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300'
                  }`}
              >
                <Car className="w-3.5 h-3.5" />
                <span>Parking Available</span>
              </button>

              <button
                type="button"
                onClick={() => setZeroDepositOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 transition cursor-pointer ${zeroDepositOnly
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
              >
                <BadgeIndianRupee className="w-3.5 h-3.5" />
                <span>Zero Deposit</span>
              </button>

              <button
                type="button"
                onClick={() => setReadyToMoveOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 transition cursor-pointer ${readyToMoveOnly
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-amber-300'
                  }`}
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>Ready to Move</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveSearchAlert}
                disabled={savingAlert}
                className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>{savingAlert ? 'Saving...' : 'Save Search Alert'}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center space-x-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={fetchAds}
                className="px-4 py-1.5 rounded-xl hisoft-btn-primary text-xs font-black inline-flex items-center space-x-1.5 cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Apply</span>
              </button>
            </div>
          </div>

          {savedSearches.length > 0 && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 inline-flex items-center space-x-1">
                <Bell className="w-3 h-3" />
                <span>Saved Alerts:</span>
              </span>
              {savedSearches.map((s) => (
                <span
                  key={s.id}
                  className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900"
                >
                  <button
                    type="button"
                    onClick={() => handleApplySavedSearch(s)}
                    className="hover:underline cursor-pointer"
                  >
                    {s.label}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSavedSearch(s.id)}
                    className="w-4 h-4 rounded-full hover:bg-amber-200 flex items-center justify-center cursor-pointer"
                    title="Delete Alert"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Results Count & View Switcher (Grid / List / Map) */}
        {!loading && (
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-500 px-1">
            <span>Showing {listings.length} verified {config.tabLabel.toLowerCase()} listing(s)</span>
            <div className="flex items-center space-x-3">
              <span className="hidden sm:inline">Tip: Click "Compare" on up to 3 cards</span>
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
          </div>
        )}

        {/* Results Grid / List */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-3xl bg-white border border-sky-100 animate-pulse" />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-3xl border border-sky-100 p-12 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-sky-500 mx-auto" />
            <h3 className="text-lg font-black text-slate-800">No rental ads match these filters</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try resetting a filter or be the first to post a {config.tabLabel.toLowerCase()} ad in your city!
            </p>
            {canCreateAd && (
              <button
                type="button"
                onClick={() => setPostModalOpen(true)}
                className="px-5 py-2.5 rounded-2xl hisoft-btn-primary text-xs font-black inline-flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Post Free Rent Ad</span>
              </button>
            )}
          </div>
        ) : viewMode === 'map' ? (
          <MarketplaceMapView listings={listings} />
        ) : (
          <div
            className={
              viewMode === 'list'
                ? 'space-y-4'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
            }
          >
            {listings.map((item) => (
              <ListingCard
                key={item.id}
                listing={item}
                viewMode={viewMode}
                isCompared={compareItems.some((c) => c.id === item.id)}
                onToggleCompare={handleToggleCompare}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Compare Bar */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4 max-w-xl w-[92%]">
          <div className="flex-1 min-w-0">
            <div className="text-xs font-black flex items-center space-x-1.5">
              <GitCompareArrows className="w-4 h-4 text-sky-400" />
              <span>{compareItems.length}/3 Selected for Comparison</span>
            </div>
            <div className="text-[10px] text-slate-400 truncate">
              {compareItems.map((i) => i.title).join(' • ')}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCompareItems([])}
            className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs shrink-0 cursor-pointer"
          >
            Compare Now
          </button>
        </div>
      )}

      <PostRentAdModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        defaultCategorySlug={config.categorySlug}
        onSuccess={() => fetchAds()}
      />

      <PropertyCompareModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        items={compareItems}
        onRemove={(id) => setCompareItems((prev) => prev.filter((item) => item.id !== id))}
      />
    </div>
  );
}
