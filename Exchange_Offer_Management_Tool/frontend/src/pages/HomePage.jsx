import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Train,
  Search,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ShoppingBag,
  Building2,
  Plus,
  MessageSquare,
} from 'lucide-react';
import api from '../api/axios';
import ListingCard from '../components/ListingCard';
import TrainOfferCard from '../components/TrainOfferCard';
import RequestSwapModal from '../components/RequestSwapModal';
import QuickPostModal from '../components/QuickPostModal';
import { notify } from '../utils/notify';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const fromHis = searchParams.get('from') === 'his';
  const hisEmail = searchParams.get('email') || '';
  const hisName = searchParams.get('name') || '';

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  // Tabbed live preview state ('buy-sell' | 'trains' | 'stays')
  const [activeTab, setActiveTab] = useState('buy-sell');
  const [buySellItems, setBuySellItems] = useState([]);
  const [stayListings, setStayListings] = useState([]);
  const [trainOffers, setTrainOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals & FAQ
  const [swapModalOffer, setSwapModalOffer] = useState(null);
  const [quickPostOpen, setQuickPostOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [buySellRes, listingsRes, trainRes] = await Promise.all([
          api.get('/buy-sell?per_page=3'),
          api.get('/listings?is_featured=1'),
          api.get('/train-exchange-offers'),
        ]);

        setBuySellItems(buySellRes.data.data?.slice(0, 3) || []);
        setStayListings(listingsRes.data.data?.slice(0, 3) || []);
        setTrainOffers(trainRes.data.data?.slice(0, 3) || []);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedCity) params.set('city', selectedCity);

    if (selectedCategory === 'buy-sell') {
      const qs = params.toString();
      navigate(qs ? `/buy-sell?${qs}` : '/buy-sell');
      return;
    }
    if (selectedCategory === 'train-seat-exchange') {
      navigate(
        searchQuery.trim()
          ? `/trains?search=${encodeURIComponent(searchQuery.trim())}`
          : '/trains'
      );
      return;
    }
    if (selectedCategory === 'flat-rent') {
      const qs = params.toString();
      navigate(qs ? `/flats?${qs}` : '/flats');
      return;
    }
    if (selectedCategory === 'office-rent') {
      const qs = params.toString();
      navigate(qs ? `/offices?${qs}` : '/offices');
      return;
    }
    if (selectedCategory) params.set('category', selectedCategory);
    const qs = params.toString();
    navigate(qs ? `/explore?${qs}` : '/explore');
  };

  const faqs = [
    {
      q: 'Is posting an item, flat, or train swap free?',
      a: 'Yes. Posting Buy & Sell items, zero-brokerage room/flat ads, or train berth swap requests is completely free with zero commission.',
    },
    {
      q: 'How does Train Seat Exchange work?',
      a: 'Post your train number, coach, current berth, and desired berth. When a fellow confirmed passenger matches, chat inside the app and agree mutually onboard with TTE approval.',
    },
    {
      q: 'Is my phone number kept private?',
      a: 'Yes. You can chat directly using built-in messaging without exposing your mobile number unless you choose to add a contact phone.',
    },
  ];

  const goalCards = [
    {
      to: '/buy-sell',
      icon: ShoppingBag,
      badge: 'OLX Style',
      title: 'Buy & Sell Items',
      desc: 'Used phones, laptops, bikes & furniture directly from local owners.',
      cta: 'Browse or Sell Item',
      borderClass: 'border-amber-200/80 hover:border-amber-400',
      iconBg: 'bg-amber-50 text-amber-600',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200/80',
      ctaColor: 'text-amber-700',
    },
    {
      to: '/trains',
      icon: Train,
      badge: 'IRCTC Live',
      title: 'Swap Train Seat',
      desc: 'Trade Upper/Middle berth for a Lower seat with verified co-passengers.',
      cta: 'Find Matching Seat',
      borderClass: 'border-sky-200/80 hover:border-sky-400',
      iconBg: 'bg-sky-50 text-sky-600',
      badgeBg: 'bg-sky-50 text-sky-800 border-sky-200/80',
      ctaColor: 'text-[#0284c7]',
    },
    {
      to: '/flats',
      icon: Building2,
      badge: 'Zero Brokerage',
      title: 'Rent Room, Flat or Office',
      desc: '1BHK/2BHK flats, single rooms, PGs, shops & compatible flatmates.',
      cta: 'Explore Rooms & Flats',
      borderClass: 'border-emerald-200/80 hover:border-emerald-400',
      iconBg: 'bg-emerald-50 text-emerald-600',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
      ctaColor: 'text-emerald-700',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* ── 1. CALM, CLEAN GOAL-BASED HERO ── */}
      <section className="bg-gradient-to-b from-[#f0f7ff] via-[#f8fbff] to-[#f8fafc] pt-10 pb-12 border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {fromHis && !isAuthenticated && (
            <div className="max-w-2xl mx-auto mb-6 px-4 py-3 rounded-2xl bg-white border border-sky-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-2 text-left">
              <div className="text-xs text-slate-700">
                <span className="font-extrabold text-sky-800">
                  Hi {hisName || 'there'}!
                </span>{' '}
                Opened from Hyper InfoSoft — sign in or register in 1 click to post ads or chat.
              </div>
              <div className="flex items-center space-x-2 shrink-0">
                <Link
                  to={`/login?from=his${hisEmail ? `&email=${encodeURIComponent(hisEmail)}` : ''}${hisName ? `&name=${encodeURIComponent(hisName)}` : ''}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#0284c7] text-white text-[11px] font-bold"
                >
                  Login
                </Link>
                <Link
                  to={`/register?from=his${hisEmail ? `&email=${encodeURIComponent(hisEmail)}` : ''}${hisName ? `&name=${encodeURIComponent(hisName)}` : ''}`}
                  className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-[11px] font-bold"
                >
                  Register
                </Link>
              </div>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-3">
            Everything Simple. <span className="text-[#0284c7]">One Clean App.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto mb-8">
            Pick what you need today — buy or sell items, swap a train berth, or find a room without brokers.
          </p>

          {/* 3 Clean Primary Goal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left">
            {goalCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className={`group bg-white rounded-2xl p-5 border ${card.borderClass} shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${card.badgeBg}`}>
                        {card.badge}
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900 mb-1">
                      {card.title}
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                      {card.desc}
                    </p>
                  </div>
                  <div className={`inline-flex items-center space-x-1 text-xs font-bold ${card.ctaColor} group-hover:translate-x-1 transition-transform`}>
                    <span>{card.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Clean Single Search Bar */}
          <div className="bg-white p-1.5 rounded-2xl sm:rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-200/80 max-w-3xl mx-auto">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-1.5">
              <div className="flex-1 w-full flex items-center px-4 py-2 sm:py-0">
                <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search iPhone, 12951 Rajdhani, 2BHK Flat, or city..."
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>

              <div className="hidden sm:block w-px h-5 bg-slate-200" />

              <div className="w-full sm:w-44 px-3 py-1.5 sm:py-0">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-transparent text-xs font-semibold text-slate-700 outline-none cursor-pointer"
                >
                  <option value="">All Categories</option>
                  <option value="buy-sell">Buy &amp; Sell Items</option>
                  <option value="train-seat-exchange">Train Seat Swap</option>
                  <option value="flat-rent">Flats &amp; Apartments</option>
                  <option value="room-sharing">Room Sharing</option>
                  <option value="pg">PG Stays</option>
                  <option value="office-rent">Offices &amp; Shops</option>
                </select>
              </div>

              <div className="hidden sm:block w-px h-5 bg-slate-200" />

              <div className="w-full sm:w-32 px-3 py-1.5 sm:py-0">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-transparent text-xs font-semibold text-slate-700 outline-none cursor-pointer"
                >
                  <option value="">All Cities</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="New Delhi">New Delhi</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-2.5 rounded-xl sm:rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs sm:text-sm font-semibold transition shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>

          {/* Minimal Action Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => setQuickPostOpen(true)}
              className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition cursor-pointer inline-flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-amber-300" />
              <span>Post Free Ad / Offer</span>
            </button>
            <Link to="/all-apps" className="text-xs font-semibold px-3.5 py-2 rounded-full bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 transition">
              All 30+ Utilities &amp; CMS →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. SINGLE TABBED LIVE FEED (NO CLUTTER) ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Browse Live Posts
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Switch tabs to preview the latest Buy &amp; Sell ads, Train Swaps, or Verified Rooms.
            </p>
          </div>

          {/* Clean Segmented Tabs */}
          <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start">
            {[
              { id: 'buy-sell', label: 'Buy & Sell' },
              { id: 'trains', label: 'Train Swaps' },
              { id: 'stays', label: 'Rooms & Flats' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-400 text-xs bg-white rounded-2xl border border-slate-100">
            Loading latest posts...
          </div>
        ) : activeTab === 'buy-sell' ? (
          <div className="space-y-5">
            {buySellItems.length === 0 ? (
              <div className="py-12 text-center bg-white rounded-2xl border border-slate-100 text-xs text-slate-400">
                No items posted yet — click "+ Post Free Ad / Offer" to add the first item!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {buySellItems.map((item) => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>
            )}
            <div className="text-center">
              <Link
                to="/buy-sell"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0284c7] hover:underline"
              >
                <span>View all Buy &amp; Sell items</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : activeTab === 'trains' ? (
          <div className="space-y-5">
            {trainOffers.length === 0 ? (
              <div className="py-12 text-center bg-white rounded-2xl border border-slate-100 text-xs text-slate-400">
                No active train offers right now.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trainOffers.map((offer) => (
                  <TrainOfferCard
                    key={offer.id}
                    offer={offer}
                    onRequestSwap={(item) => setSwapModalOffer(item)}
                  />
                ))}
              </div>
            )}
            <div className="text-center">
              <Link
                to="/trains"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0284c7] hover:underline"
              >
                <span>Search all trains &amp; berth swaps</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {stayListings.length === 0 ? (
              <div className="py-12 text-center bg-white rounded-2xl border border-slate-100 text-xs text-slate-400">
                No featured stays found right now.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {stayListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}
            <div className="text-center">
              <Link
                to="/flats"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0284c7] hover:underline"
              >
                <span>Browse all Flats, Rooms &amp; PGs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ── 3. COMPACT TRUST STRIP ── */}
      <section className="bg-white border-y border-slate-200/70 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Verified Community</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Zero brokerage, privacy-protected phone numbers, and verified members.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">100% Free to Post</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                List used products, rooms, flats, or train swaps with zero platform fees.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Direct Chat &amp; WhatsApp</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Connect directly inside the app or share listings on WhatsApp in 1 click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CLEAN FAQ ACCORDION ── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 text-center mb-6">
          Quick Answers
        </h2>
        <div className="space-y-2.5">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-3.5 text-left font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between hover:bg-slate-50 transition cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-[#0284c7]' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── MODALS ── */}
      {swapModalOffer && (
        <RequestSwapModal
          isOpen={!!swapModalOffer}
          onClose={() => setSwapModalOffer(null)}
          offer={swapModalOffer}
          onSuccess={() => notify.success('Swap request sent successfully!')}
        />
      )}

      <QuickPostModal
        isOpen={quickPostOpen}
        onClose={() => setQuickPostOpen(false)}
      />
    </div>
  );
}
