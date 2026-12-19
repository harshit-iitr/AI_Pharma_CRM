import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Train,
  Plus,
  Search,
  Calendar,
  CheckCircle2,
  Utensils,
  ShieldCheck,
  ArrowLeftRight,
  AlertCircle,
  RefreshCw,
  Armchair,
  QrCode,
  Volume2,
  MapPin,
  TicketCheck,
} from 'lucide-react';
import api from '../api/axios';
import TrainOfferCard from '../components/TrainOfferCard';
import RailwayDisclaimer from '../components/RailwayDisclaimer';
import CreateTrainOfferModal from '../components/CreateTrainOfferModal';
import RequestSwapModal from '../components/RequestSwapModal';
import TteSwapPassModal from '../components/TteSwapPassModal';
import CoachBerthMap from '../components/CoachBerthMap';
import DirectVerifyModal from '../components/DirectVerifyModal';
import { playTrainSeatAnnouncement } from '../utils/railwayAudio';

const POPULAR_TRAINS = [
  { num: '12951', label: '12951 Mumbai Rajdhani' },
  { num: '12002', label: '12002 New Delhi Shatabdi' },
  { num: '22436', label: '22436 Vande Bharat' },
  { num: '12626', label: '12626 Kerala Express' },
];

export default function TrainExchangePage() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  // Finder state
  const [matchTrain, setMatchTrain] = useState('12951');
  const [matchHold, setMatchHold] = useState('Upper');
  const [matchNeed, setMatchNeed] = useState('Lower');
  const [matchDate, setMatchDate] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [checkingMatch, setCheckingMatch] = useState(false);
  const [showBerthMap, setShowBerthMap] = useState(false);

  // My offers & tabs
  const [myOffers, setMyOffers] = useState([]);
  const [loadingMy, setLoadingMy] = useState(false);
  const [activeTab, setActiveTab] = useState('search'); // 'search' | 'my-passes'

  // Modals
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [offerToEdit, setOfferToEdit] = useState(null);
  const [swapModalOffer, setSwapModalOffer] = useState(null);
  const [swapPassOffer, setSwapPassOffer] = useState(null);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);

  const isAdmin = user && ['admin', 'super_admin'].includes(user.role);

  const fetchMyOffers = useCallback(async () => {
    if (!isAuthenticated) {
      setMyOffers([]);
      return;
    }
    setLoadingMy(true);
    try {
      const res = await api.get('/train-exchange-offers', { params: { my: true } });
      setMyOffers(res.data.data || []);
    } catch (err) {
      console.error('Failed to load my offers:', err);
    } finally {
      setLoadingMy(false);
    }
  }, [isAuthenticated]);

  const runSeatSearch = useCallback(
    async ({ train = matchTrain, hold = matchHold, need = matchNeed, date = matchDate } = {}) => {
      if (!train?.trim()) return;

      setCheckingMatch(true);
      setMatchResult(null);
      try {
        const res = await api.post('/trains/find-seat-match', {
          train_number: train.trim(),
          current_berth: hold,
          desired_berth: need,
          journey_date: date || undefined,
        });
        setMatchResult(res.data);
      } catch (err) {
        console.error('Failed to check seat match:', err);
        setMatchResult({
          found: false,
          message: 'Could not reach seat search service right now.',
        });
      } finally {
        setCheckingMatch(false);
      }
    },
    [matchTrain, matchHold, matchNeed, matchDate]
  );

  useEffect(() => {
    fetchMyOffers();
  }, [fetchMyOffers]);

  useEffect(() => {
    runSeatSearch({ train: '12951', hold: 'Upper', need: 'Lower', date: '' });
  }, []);

  const handleCheckSubmit = (e) => {
    e.preventDefault();
    runSeatSearch();
  };

  const handleSwapBerths = (triggerSearch = false) => {
    const nextHold = matchNeed === 'Any' ? 'Upper' : matchNeed;
    const nextNeed = matchHold;
    setMatchHold(nextHold);
    setMatchNeed(nextNeed);
    if (triggerSearch) {
      runSeatSearch({ train: matchTrain, hold: nextHold, need: nextNeed, date: matchDate });
    }
  };

  const handlePublishClick = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/trains');
      return;
    }
    setOfferToEdit(null);
    setCreateModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f4f8fd] pb-14">

      {/* ── 1. Sleek Gradient Hero + Floating Search Card (MakeMyTrip Style) ── */}
      <section className="bg-gradient-to-br from-[#0c4a6e] via-[#0369a1] to-[#1d4ed8] pt-8 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute left-10 bottom-0 w-56 h-56 rounded-full bg-sky-300/15 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl text-white">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Voluntary Train Berth Exchange</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Find &amp; Swap Your Train Seat
            </h1>
            <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed">
              Enter your train number and desired berth to instantly match with confirmed co-passengers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setVerifyModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold backdrop-blur-sm transition inline-flex items-center space-x-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Verify PNR / Pass</span>
            </button>

            <button
              type="button"
              onClick={handlePublishClick}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg transition inline-flex items-center space-x-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Publish Seat Offer</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Container Overlapping Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 space-y-6">

        {/* Floating White Search & Match Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-sky-900/10 border border-sky-100 p-5 sm:p-7 space-y-5">
          <form onSubmit={handleCheckSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">

              {/* Train Number */}
              <div className="md:col-span-3 space-y-1">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">
                  Train No. / Name
                </label>
                <div className="relative">
                  <Train className="w-4 h-4 text-sky-600 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="e.g. 12951"
                    value={matchTrain}
                    onChange={(e) => setMatchTrain(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm font-bold text-slate-900 bg-slate-50/70 focus:bg-white outline-none transition"
                    required
                  />
                </div>
              </div>

              {/* Seat I Have */}
              <div className="md:col-span-3 space-y-1">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">
                  Seat I Have
                </label>
                <select
                  value={matchHold}
                  onChange={(e) => setMatchHold(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 text-sm font-bold text-slate-900 bg-slate-50/70 focus:bg-white outline-none cursor-pointer"
                >
                  <option value="Upper">Upper Berth</option>
                  <option value="Middle">Middle Berth</option>
                  <option value="Lower">Lower Berth</option>
                  <option value="Side Lower">Side Lower</option>
                  <option value="Side Upper">Side Upper</option>
                </select>
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center pb-0.5">
                <button
                  type="button"
                  onClick={() => handleSwapBerths(false)}
                  title="Swap berths"
                  className="w-10 h-10 rounded-full bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 flex items-center justify-center transition cursor-pointer active:scale-95"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              {/* Seat I Want */}
              <div className="md:col-span-3 space-y-1">
                <label className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">
                  Seat I Want
                </label>
                <select
                  value={matchNeed}
                  onChange={(e) => setMatchNeed(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 text-sm font-bold text-slate-900 bg-slate-50/70 focus:bg-white outline-none cursor-pointer"
                >
                  <option value="Lower">Lower Berth</option>
                  <option value="Side Lower">Side Lower</option>
                  <option value="Upper">Upper Berth</option>
                  <option value="Middle">Middle Berth</option>
                  <option value="Side Upper">Side Upper</option>
                  <option value="Any">Any Berth</option>
                </select>
              </div>

              {/* Search CTA */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={checkingMatch}
                  className="w-full py-2.5 px-4 h-[42px] rounded-xl bg-gradient-to-r from-[#0284c7] to-[#1d4ed8] hover:opacity-95 text-white font-black text-xs sm:text-sm shadow-md shadow-sky-500/20 inline-flex items-center justify-center space-x-1.5 transition cursor-pointer disabled:opacity-50"
                >
                  <Search className="w-4 h-4" />
                  <span>{checkingMatch ? 'Finding...' : 'Find Seats'}</span>
                </button>
              </div>
            </div>

            {/* Popular Trains + Coach Layout Map Trigger */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-slate-400 mr-1">Popular:</span>
                {POPULAR_TRAINS.map((t) => (
                  <button
                    key={t.num}
                    type="button"
                    onClick={() => {
                      setMatchTrain(t.num);
                      setActiveTab('search');
                      runSeatSearch({ train: t.num, hold: matchHold, need: matchNeed, date: matchDate });
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                      matchTrain === t.num
                        ? 'bg-sky-600 text-white shadow-2xs'
                        : 'bg-slate-100 hover:bg-sky-50 text-slate-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
                  <input
                    type="date"
                    value={matchDate}
                    onChange={(e) => setMatchDate(e.target.value)}
                    title="Optional Journey Date"
                    className="pl-8 pr-2.5 py-1 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 bg-slate-50 outline-none focus:border-sky-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowBerthMap((v) => !v)}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-50 hover:bg-sky-100 text-[#0284c7] border border-sky-200 text-xs font-extrabold transition cursor-pointer shrink-0"
                >
                  <Armchair className="w-3.5 h-3.5" />
                  <span>{showBerthMap ? 'Hide Seat Map' : 'Visual Seat Map'}</span>
                </button>
              </div>
            </div>

            {/* Interactive Coach Layout Map */}
            {showBerthMap && (
              <div className="pt-2">
                <CoachBerthMap
                  selectedBerth={matchNeed}
                  onSelectBerth={(berth) => {
                    if (berth) {
                      setMatchNeed(berth);
                      runSeatSearch({ train: matchTrain, hold: matchHold, need: berth, date: matchDate });
                    }
                  }}
                />
              </div>
            )}
          </form>
        </div>

        {/* Friendly Guest Prompt Bar */}
        {!isAuthenticated && (
          <div className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-emerald-50 border border-sky-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="text-xs text-slate-700">
              <strong className="text-slate-900">Sign in to post your seat or send swap requests.</strong>{' '}
              <span className="text-slate-500">1-click normal user access available.</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/login?redirect=/trains"
                className="px-4 py-1.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-black transition"
              >
                1-Click User Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition"
              >
                Register Free
              </Link>
            </div>
          </div>
        )}

        {/* Segmented View Tabs + Subtle Admin Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center bg-white p-1.5 rounded-2xl border border-sky-100 shadow-2xs gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('search')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer flex items-center space-x-2 ${
                activeTab === 'search'
                  ? 'bg-[#0284c7] text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Matching Seats</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('my-passes')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer flex items-center space-x-2 ${
                activeTab === 'my-passes'
                  ? 'bg-[#0284c7] text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <QrCode className="w-3.5 h-3.5 text-amber-400" />
              <span>My Seat Offers &amp; Passes {myOffers.length > 0 ? `(${myOffers.length})` : ''}</span>
            </button>
          </div>

          {isAdmin && (
            <Link
              to="/admin/train-swaps"
              className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold border border-amber-300 transition inline-flex items-center space-x-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>Admin Swap Console →</span>
            </Link>
          )}
        </div>

        {/* ── 2. RESULTS AREA ── */}
        {activeTab === 'search' ? (
          <div className="space-y-4">
            {checkingMatch ? (
              <div className="bg-white rounded-3xl border border-sky-100 p-12 text-center space-y-2.5">
                <RefreshCw className="w-7 h-7 text-[#0284c7] animate-spin mx-auto" />
                <p className="text-xs font-bold text-slate-600">
                  Searching co-passengers on Train {matchTrain}...
                </p>
              </div>
            ) : matchResult ? (
              matchResult.found ? (
                <div className="space-y-5">
                  <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">
                          Instant Match Available
                        </span>
                        <h2 className="font-black text-sm sm:text-base text-slate-900">
                          {matchResult.count || matchResult.matches?.length} {matchNeed} berth offer(s) ready on Train {matchTrain}
                        </h2>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => playTrainSeatAnnouncement(matchTrain, matchNeed)}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer self-start sm:self-auto"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Play Station Chime</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {matchResult.matches.map((offer) => (
                      <TrainOfferCard
                        key={offer.id}
                        offer={offer}
                        onRequestSwap={(item) => setSwapModalOffer(item)}
                        onViewPass={(item) => setSwapPassOffer(item)}
                        onEdit={(item) => {
                          setOfferToEdit(item);
                          setCreateModalOpen(true);
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-amber-200 p-8 sm:p-10 text-center space-y-4 max-w-2xl mx-auto shadow-xs">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-black text-lg text-slate-900">
                      No {matchNeed} Berth Listed Yet on Train {matchTrain}
                    </h2>
                    <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
                      Post your seat offer so fellow confirmed passengers on Train {matchTrain} can find you right away, or try checking the opposite direction.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSwapBerths(true)}
                      className="px-5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0284c7] border border-sky-200 font-extrabold text-xs inline-flex items-center space-x-1.5 cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>Try Opposite ({matchNeed} → {matchHold})</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePublishClick}
                      className="px-5 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-black text-xs inline-flex items-center space-x-1.5 shadow-sm cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Post My Seat Offer</span>
                    </button>
                  </div>
                </div>
              )
            ) : null}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-3xl border border-sky-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-base font-black text-slate-900 flex items-center space-x-2">
                <Armchair className="w-5 h-5 text-[#0284c7]" />
                <span>Your Published Seat Offers &amp; QR Passes ({myOffers.length})</span>
              </h2>
              <button
                type="button"
                onClick={handlePublishClick}
                className="px-3.5 py-1.5 rounded-xl bg-[#0284c7] text-white text-xs font-bold inline-flex items-center space-x-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Offer</span>
              </button>
            </div>

            {loadingMy ? (
              <div className="py-10 text-center text-xs text-slate-400">Loading your seat offers...</div>
            ) : !isAuthenticated ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-xs text-slate-500">Sign in to view your published offers and QR swap passes.</p>
                <Link
                  to="/login?redirect=/trains"
                  className="inline-block px-5 py-2 rounded-xl bg-[#0284c7] text-white text-xs font-black"
                >
                  Login Now →
                </Link>
              </div>
            ) : myOffers.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400">
                You haven&apos;t published a seat offer yet. Click &ldquo;Add New Offer&rdquo; above!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myOffers.map((offer) => (
                  <TrainOfferCard
                    key={offer.id}
                    offer={offer}
                    onRequestSwap={(item) => setSwapModalOffer(item)}
                    onViewPass={(item) => setSwapPassOffer(item)}
                    onEdit={(item) => {
                      setOfferToEdit(item);
                      setCreateModalOpen(true);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── 3. Helpful Railway Companion Bar ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <Link
            to="/pnr-status"
            className="flex items-center space-x-3 p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition shadow-2xs group"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <TicketCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-sky-700">PNR Confirmation</div>
              <div className="text-[11px] text-slate-500">Check live waitlist status</div>
            </div>
          </Link>

          <Link
            to="/live-train-status"
            className="flex items-center space-x-3 p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition shadow-2xs group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-indigo-700">Live Train Status</div>
              <div className="text-[11px] text-slate-500">Running delay &amp; platform</div>
            </div>
          </Link>

          <Link
            to="/train-food-share"
            className="flex items-center space-x-3 p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition shadow-2xs group"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-orange-700">Food &amp; Chai Pool</div>
              <div className="text-[11px] text-slate-500">Order warm meals on board</div>
            </div>
          </Link>
        </div>

        <RailwayDisclaimer compact={true} />
      </div>

      {/* Create / Edit Offer Modal */}
      <CreateTrainOfferModal
        isOpen={createModalOpen}
        onClose={() => {
          setCreateModalOpen(false);
          setOfferToEdit(null);
        }}
        onSuccess={() => {
          fetchMyOffers();
          runSeatSearch();
          setOfferToEdit(null);
        }}
        initialTrainNumber={matchTrain || '12951'}
        initialCurrentBerth={matchHold || 'Upper'}
        initialDesiredBerth={matchNeed || 'Lower'}
        offerToEdit={offerToEdit}
      />

      {/* Swap Request Modal */}
      {swapModalOffer && (
        <RequestSwapModal
          isOpen={!!swapModalOffer}
          onClose={() => setSwapModalOffer(null)}
          offer={swapModalOffer}
          onSuccess={() => {
            fetchMyOffers();
            runSeatSearch();
          }}
          onViewPass={(item) => setSwapPassOffer(item)}
        />
      )}

      {/* TTE Swap Pass Modal */}
      <TteSwapPassModal
        isOpen={!!swapPassOffer}
        onClose={() => setSwapPassOffer(null)}
        offer={swapPassOffer}
      />

      {/* Direct Pass & PNR Verifier Modal */}
      <DirectVerifyModal
        isOpen={verifyModalOpen}
        onClose={() => setVerifyModalOpen(false)}
      />
    </div>
  );
}
