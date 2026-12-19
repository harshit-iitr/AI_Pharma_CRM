import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Train, 
  Calendar, 
  ArrowRight, 
  ArrowLeftRight, 
  Sparkles, 
  CheckCircle2, 
  MessageSquare, 
  Printer, 
  Star, 
  Smartphone, 
  Armchair, 
  Car, 
  Award, 
  Heart, 
  ShieldAlert, 
  Utensils, 
  Share2, 
  Plus, 
  ShieldCheck 
} from 'lucide-react';
import api from '../api/axios';
import RailwayDisclaimer from '../components/RailwayDisclaimer';
import RequestSwapModal from '../components/RequestSwapModal';
import CreateTrainOfferModal from '../components/CreateTrainOfferModal';
import TteSwapPassModal from '../components/TteSwapPassModal';
import ReviewModal from '../components/ReviewModal';
import InteractiveCoachGrid from '../components/InteractiveCoachGrid';
import KarmaCertificateModal from '../components/KarmaCertificateModal';
import StationCabPoolModal from '../components/StationCabPoolModal';
import TravelSafetyModal from '../components/TravelSafetyModal';
import TrainLiveTracker from '../components/TrainLiveTracker';
import StoryCardModal from '../components/StoryCardModal';
import { notify } from '../utils/notify';
import { useLanguage } from '../context/LanguageContext';
import { useSelector } from 'react-redux';

export default function TrainDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [ttePassOpen, setTtePassOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [karmaModalOpen, setKarmaModalOpen] = useState(false);
  const [cabPoolModalOpen, setCabPoolModalOpen] = useState(false);
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);
  const [isWomenOnly, setIsWomenOnly] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [showCoachGrid, setShowCoachGrid] = useState(true);
  const [startingChat, setStartingChat] = useState(false);
  const [trustMetrics, setTrustMetrics] = useState(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/train-exchange-offers/${id}`);
      setData(res.data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchTrustMetrics = useCallback(async (userId) => {
    if (!userId) return;
    try {
      const res = await api.get(`/users/${userId}/reviews`);
      setTrustMetrics(res.data.metrics);
    } catch {
      // ignore
    }
  }, []);

  const handleStartChat = async () => {
    if (!isAuthenticated) {
      notify.info('Please sign in to start a direct message with this traveler.');
      navigate('/login');
      return;
    }
    if (!data?.offer) return;

    setStartingChat(true);
    try {
      const res = await api.post('/conversations', {
        recipient_id: data.offer.user_id,
        exchange_offer_id: data.offer.id,
        initial_message: `Hello ${data.offer.user?.name || 'there'}! I am interested in coordinating a mutual berth swap for Train ${data.offer.train_number} (${data.offer.train_name}) on coach ${data.offer.coach}.`,
      });
      navigate(`/dashboard/messages?c=${res.data.conversation.id}`);
    } catch (err) {
      notify.error(err.response?.data?.message || 'Could not initiate chat at this time.');
    } finally {
      setStartingChat(false);
    }
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    notify.success('Train swap link copied! Share with fellow passengers.');
  };

  const handleWhatsAppQuickConnect = () => {
    if (!data?.offer) return;
    const msg = `Hello ${data.offer.user?.name || 'Fellow Traveler'}! I saw your train berth swap request on HiSoft for Train ${data.offer.train_number} (${data.offer.train_name}) on Coach ${data.offer.coach}. You hold ${data.offer.current_berth} and desire ${data.offer.desired_berth}. I am traveling on the same train and interested in coordinating mutual seat accommodation.`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (data?.offer?.user_id) {
      fetchTrustMetrics(data.offer.user_id);
    }
  }, [data?.offer?.user_id, fetchTrustMetrics]);

  if (loading) {
    return <div className="py-24 text-center text-slate-400">Loading train journey details...</div>;
  }

  if (!data?.offer) {
    return <div className="py-24 text-center text-slate-400">Seat offer not found.</div>;
  }

  const { offer, smart_matches } = data;

  const getBerthDefaultSeat = (type) => {
    switch (type) {
      case 'Lower': return 41;
      case 'Middle': return 42;
      case 'Upper': return 43;
      case 'Side Lower': return 47;
      case 'Side Upper': return 48;
      default: return 41;
    }
  };

  const isOwner = user && String(user.id) === String(offer.user_id);
  const isSeniorPriority = offer?.description?.toLowerCase().includes('senior') ||
                           offer?.description?.toLowerCase().includes('medical') ||
                           offer?.description?.toLowerCase().includes('elder') ||
                           offer?.description?.toLowerCase().includes('senior') ||
      offer?.description?.toLowerCase().includes('elderly') ||
      offer?.description?.toLowerCase().includes('buzurg');

  return (
    <div className="min-h-screen bg-[#F5F8FC] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-4 flex items-center space-x-1.5">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to="/trains" className="hover:text-blue-600">Train Seat Exchange</Link>
          <span>/</span>
          <span className="text-slate-800 font-bold">Train {offer.train_number}</span>
        </div>

        {/* Main Journey Card */}
        <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 sm:p-8 mb-8">
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-6 border-b border-slate-100 gap-4">
            
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20 shrink-0">
                <Train className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center space-x-2.5 mb-1">
                  <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                    Train {offer.train_number}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-800 border border-sky-200">
                    Coach {offer.coach}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 capitalize">
                    {offer.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-500">
                  {offer.train_name}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Journey Date</span>
              <div className="inline-flex items-center space-x-1.5 text-sm font-extrabold text-slate-800 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                <Calendar className="w-4 h-4 text-sky-500" />
                <span>{new Date(offer.journey_date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
            </div>

          </div>

          {/* Senior Citizen / Medical Priority Banner */}
          {isSeniorPriority && (
            <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-orange-500/10 border-2 border-amber-400 dark:border-amber-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black shadow-xs shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-black text-amber-950 dark:text-amber-200 uppercase tracking-wider block">
                    Elderly / Medical Emergency Priority Traveler
                  </span>
                  <p className="text-[11px] text-amber-900 dark:text-amber-300">
                    This passenger is accompanied by a senior citizen in urgent need of lower berth ground access. Help out to earn the Good Samaritan Karma Champion Award.
                  </p>
                </div>
              </div>
              {!isOwner && (
                <button
                  type="button"
                  onClick={() => setKarmaModalOpen(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-xs shadow-xs flex items-center space-x-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                  <span>Offer Kindness Swap</span>
                </button>
              )}
            </div>
          )}

          {/* Route details */}
          <div className="my-6 p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex flex-col sm:flex-row items-center justify-between text-sm">
            <div className="text-center sm:text-left mb-2 sm:mb-0">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Boarding Station</span>
              <span className="font-extrabold text-slate-800 text-base">{offer.source_station}</span>
            </div>

            <div className="px-4 py-1 rounded-full bg-white text-sky-600 text-xs font-bold border border-sky-200 flex items-center space-x-1 shadow-sm">
              <span>Direct Route</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>

            <div className="text-center sm:text-right mt-2 sm:mt-0">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Destination</span>
              <span className="font-extrabold text-slate-800 text-base">{offer.destination_station}</span>
            </div>
          </div>

          {/* Berth Exchange Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Passenger Currently Holds
              </span>
              <div className="text-xl font-extrabold text-slate-800">
                {offer.current_berth} Berth
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Confirmed ticket in Coach {offer.coach}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200">
              <span className="text-[10px] font-bold uppercase text-sky-600 block mb-1">
                Desired Berth Preference
              </span>
              <div className="text-xl font-extrabold text-sky-900">
                {offer.desired_berth} Berth
              </div>
              <p className="text-xs text-sky-700 mt-1">
                Looking for reciprocal mutual swap
              </p>
            </div>

          </div>

          {offer.description && (
            <div className="mb-6 p-4 rounded-xl bg-slate-50 text-xs text-slate-600 leading-relaxed border border-slate-100 italic">
              <span className="font-bold text-slate-700 not-italic block mb-0.5">Passenger Note:</span>
              "{offer.description}"
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Posted by: <strong className="text-slate-800 dark:text-slate-100">{offer.user?.name}</strong></span>
              {trustMetrics && (
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 font-bold text-[11px]">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{trustMetrics.average_rating} ({trustMetrics.total_reviews})</span>
                  <span>•</span>
                  <span className="text-emerald-700 dark:text-emerald-400">{trustMetrics.trust_badge}</span>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => setTtePassOpen(true)}
                className="px-3.5 py-2 rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 text-sky-800 dark:text-sky-300 font-extrabold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                title="Generate printable TTE agreement slip with QR Code"
              >
                <Printer className="w-3.5 h-3.5 text-sky-600" />
                <span>{t('ttePass')}</span>
              </button>

              <button
                type="button"
                onClick={() => setCabPoolModalOpen(true)}
                className="px-3.5 py-2 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-800 dark:text-amber-300 font-extrabold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                title="Share a cab/taxi from station to your city destination"
              >
                <Car className="w-3.5 h-3.5 text-amber-600" />
                <span>Station Cab Pool</span>
              </button>

              <button
                type="button"
                onClick={() => setSafetyModalOpen(true)}
                className="px-3.5 py-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-800 dark:text-rose-300 font-extrabold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                title="Traveler Protection, SOS Beacon & Women-Only Mode"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>{t('travelSafety')}</span>
              </button>

              <Link
                to="/train-food-share"
                className="px-3.5 py-2 rounded-xl border border-orange-300 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/40 hover:bg-orange-100 text-orange-800 dark:text-orange-300 font-extrabold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                title="Order Domino's/Haldiram together or share snacks"
              >
                <Utensils className="w-3.5 h-3.5 text-orange-600" />
                <span>{t('foodShare')}</span>
              </Link>

              <button
                type="button"
                onClick={() => setStoryModalOpen(true)}
                className="px-3.5 py-2 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-800 dark:text-amber-300 font-extrabold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                title="Generate 9:16 story poster for Instagram & WhatsApp"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-600" />
                <span>{t('storyCard')}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCoachGrid(!showCoachGrid)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                  showCoachGrid 
                    ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' 
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
                title="View 72-berth sleeper and 3AC visual seat map"
              >
                <Armchair className="w-3.5 h-3.5 text-blue-600" />
                <span>{showCoachGrid ? 'Hide Coach Map' : '72-Seat Coach Map'}</span>
              </button>

              {!isOwner && data?.is_locked ? (
                <button
                  type="button"
                  onClick={() => {
                    if (!isAuthenticated) {
                      notify.info('Please sign in to publish your berth offer and unlock swap.');
                      navigate('/login');
                      return;
                    }
                    setCreateModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-xs shadow-md shadow-sky-500/25 flex items-center justify-center space-x-1.5 transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Post Berth on Train {offer.train_number} to Unlock Swap</span>
                </button>
              ) : !isOwner && (
                <>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                    title="Copy link to share train swap"
                  >
                    <Share2 className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy Link</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppQuickConnect}
                    className="px-3.5 py-2 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                    title="Connect directly on WhatsApp with passenger"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartChat}
                    disabled={startingChat}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer disabled:opacity-60"
                    title="Start private in-app conversation with this passenger"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
                    <span>{startingChat ? 'Connecting...' : t('chatPassenger')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(true)}
                    className="px-3 py-2 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/30 hover:bg-amber-100 text-amber-800 dark:text-amber-300 font-bold text-xs shadow-xs flex items-center justify-center space-x-1 transition cursor-pointer"
                    title="Leave a trust rating for this swapper"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>{t('rateSwapper')}</span>
                  </button>

                  {offer.status === 'active' && (
                    <button
                      type="button"
                      onClick={() => setSwapModalOpen(true)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-xs shadow-md shadow-sky-500/25 flex items-center justify-center space-x-1.5 transition cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>{t('requestSwap')}</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

        </div>

        {/* Privacy Lock Alert Banner */}
        {data?.is_locked && (
          <div className="mb-8 p-6 rounded-3xl bg-amber-50/70 border-2 border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-black text-amber-950">
                  Seat Exchange Options are Protected Under Railway Co-Passenger Rules
                </h4>
                <p className="text-xs text-amber-900 mt-0.5">
                  {data.lock_reason || `To view where you can swap seats with this passenger and view smart reciprocal matches, please publish your own confirmed seat offer on Train ${offer.train_number}.`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!isAuthenticated) {
                  notify.info('Please sign in to publish your seat offer.');
                  navigate('/login');
                  return;
                }
                setCreateModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black shrink-0 cursor-pointer shadow-sm"
            >
              Post Your Berth Now
            </button>
          </div>
        )}

        {/* Interactive 72-Seat Indian Railway Coach Layout */}
        {showCoachGrid && (
          <div className="mb-8">
            <InteractiveCoachGrid
              coach={offer.coach}
              currentBerthType={offer.current_berth}
              desiredBerthType={offer.desired_berth}
              currentSeatNum={offer.seat_number || getBerthDefaultSeat(offer.current_berth)}
              targetSeatNum={offer.target_seat_number || getBerthDefaultSeat(offer.desired_berth)}
            />
          </div>
        )}

        {/* Disclaimer Notice */}
        <div className="mb-8">
          <RailwayDisclaimer compact={false} />
        </div>

        {/* Live Train Running Status & Optimal Swap Station */}
        <div className="mb-8">
          <TrainLiveTracker
            trainNumber={offer.train_number}
            trainName={offer.train_name}
            coach={offer.coach}
          />
        </div>

        {/* Smart Matches Section */}
        {smart_matches && smart_matches.length > 0 && (
          <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-sky-500" />
              <h3 className="text-lg font-bold text-slate-800">
                Smart Reciprocal Matches on This Train ({smart_matches.length})
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Our matching algorithm automatically discovered confirmed passengers on train {offer.train_number} whose berths correspond to your preferences.
            </p>

            <div className="space-y-4">
              {smart_matches.map((match, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-sky-50/40 border border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-bold text-slate-800 text-sm">
                        Passenger in Coach {match.candidate.coach} ({match.candidate.current_berth} Berth)
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
                        {match.score}% {match.match_level}
                      </span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-0.5">
                      {match.reasons.map((r, rIdx) => (
                        <li key={rIdx} className="flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/trains/${match.candidate.id}`}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-sky-300 font-bold text-xs shadow-sm self-start sm:self-auto"
                  >
                    View Counter Offer
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <RequestSwapModal
        isOpen={swapModalOpen}
        onClose={() => setSwapModalOpen(false)}
        offer={offer}
        onSuccess={() => fetchData()}
      />

      <TteSwapPassModal
        isOpen={ttePassOpen}
        onClose={() => setTtePassOpen(false)}
        offer={offer}
        swapPartner={{ name: 'Mutual Traveler (Seat Swap Partner)' }}
      />

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        targetUser={offer.user}
        onSuccess={() => fetchTrustMetrics(offer.user_id)}
      />

      <KarmaCertificateModal
        isOpen={karmaModalOpen}
        onClose={() => setKarmaModalOpen(false)}
        userName={user?.name || 'Kind Co-Traveler'}
        trainDetails={offer}
      />

      <StationCabPoolModal
        isOpen={cabPoolModalOpen}
        onClose={() => setCabPoolModalOpen(false)}
        destinationStation={offer.destination_station}
      />

      <TravelSafetyModal
        isOpen={safetyModalOpen}
        onClose={() => setSafetyModalOpen(false)}
        trainNumber={offer.train_number}
        trainName={offer.train_name}
        coach={offer.coach}
        currentStation={offer.destination_station}
        isWomenOnlyFilter={isWomenOnly}
        onToggleWomenOnly={() => setIsWomenOnly(!isWomenOnly)}
      />

      <StoryCardModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        trainNumber={offer.train_number}
        trainName={offer.train_name}
        coach={offer.coach}
        berth={`${offer.seat_number || '21'} (${offer.current_berth})`}
        route={`${offer.source_station} ➔ ${offer.destination_station}`}
        userName={offer.user?.name || 'Verified Swapper'}
      />

      <CreateTrainOfferModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSuccess={() => fetchData()}
        initialTrainNumber={offer.train_number}
      />
    </div>
  );
}
