import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Heart,
  Share2,
  ShieldCheck,
  Calendar,
  Eye,
  Check,
  Send,
  MessageSquare,
  Star,
  Phone,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Users,
  Calculator,
  Flag,
  Tag,
  Receipt,
  BadgeCheck,
} from 'lucide-react';
import { isBuySellListing, ITEM_CONDITION_LABELS } from '../utils/marketplaceHelpers';
import api from '../api/axios';
import EnquiryModal from '../components/EnquiryModal';
import Modal from '../components/Modal';
import ReviewModal from '../components/ReviewModal';
import ListingCard from '../components/ListingCard';
import PropertyFlyerModal from '../components/PropertyFlyerModal';
import RoomBedMap from '../components/RoomBedMap';
import { useSelector } from 'react-redux';
import { notify } from '../utils/notify';

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [listing, setListing] = useState(null);
  const [similarListings, setSimilarListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [flyerOpen, setFlyerOpen] = useState(false);
  const [splitCount, setSplitCount] = useState(1);
  const [enquiryDefaultMessage, setEnquiryDefaultMessage] = useState('');

  // Report modal state
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Fake / Misleading Photos');
  const [reportDetails, setReportDetails] = useState('');
  const [submittingReport, setSubmittingReport] = useState(false);

  // Modals
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [startingChat, setStartingChat] = useState(false);
  const [trustMetrics, setTrustMetrics] = useState(null);

  // Visit form state
  const [visitDate, setVisitDate] = useState('');
  const [visitTimeSlot, setVisitTimeSlot] = useState('10:00 AM - 11:00 AM');
  const [visitNotes, setVisitNotes] = useState('');
  const [schedulingVisit, setSchedulingVisit] = useState(false);

  const [isSaved, setIsSaved] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const fetchListing = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/listings/${id}`);
      setListing(res.data.listing);
      setSimilarListings(res.data.similar_listings || []);
      setActiveImage(0);
      setIsSaved(res.data.listing?.is_saved || false);
      // Increment view
      api.post(`/listings/${id}/view`).catch(() => { });
      if (res.data.listing?.user_id) {
        fetchTrustMetrics(res.data.listing.user_id);
      }
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const fetchTrustMetrics = async (userId) => {
    try {
      const res = await api.get(`/users/${userId}/reviews`);
      setTrustMetrics(res.data.metrics);
    } catch (err) {
      // ignore
    }
  };

  const handleStartHostChat = async () => {
    if (!isAuthenticated) {
      alert('Please sign in to message this host.');
      navigate('/login');
      return;
    }
    if (!listing) return;

    setStartingChat(true);
    try {
      const res = await api.post('/conversations', {
        recipient_id: listing.user_id,
        listing_id: listing.id,
        initial_message: `Hi ${listing.user?.name || 'there'}! I am interested in your property listing: "${listing.title}". Could we connect regarding availability and rental terms?`,
      });
      navigate(`/dashboard/messages?c=${res.data.conversation.id}`);
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to start chat session.');
    } finally {
      setStartingChat(false);
    }
  };

  useEffect(() => {
    fetchListing();
  }, [id]);

  const toggleWishlist = async () => {
    if (!isAuthenticated) {
      notify.info('Please log in to save listings.');
      return;
    }
    try {
      const res = await api.post(`/wishlist/${listing.id}`);
      setIsSaved(res.data.is_saved);
      notify.success(res.data.is_saved ? 'Added to wishlist' : 'Removed from wishlist');
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    notify.success('Ad link copied to clipboard!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleWhatsAppDirectShare = () => {
    if (!listing) return;
    const priceLabel = isBuySell ? formatPrice(listing.price) : `${formatPrice(listing.price)}/month`;
    const msg = `Check this on Unified Sharing:\n*${listing.title}*\nPrice: ${priceLabel}\nLocation: ${listing.locality ? `${listing.locality}, ` : ''}${listing.city}\n${window.location.href}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleScheduleVisitSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      notify.info('Please log in to schedule a property visit.');
      return;
    }
    setSchedulingVisit(true);
    try {
      await api.post(`/listings/${listing.id}/visits`, {
        visit_date: visitDate,
        time_slot: visitTimeSlot,
        notes: visitNotes,
      });
      notify.success('Property visit requested! The owner will review your preferred time slot.');
      setVisitModalOpen(false);
      setVisitDate('');
      setVisitNotes('');
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to request visit.');
    } finally {
      setSchedulingVisit(false);
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      notify.info('Please sign in to report a listing.');
      return;
    }
    setSubmittingReport(true);
    try {
      const res = await api.post('/reports', {
        listing_id: listing.id,
        reason: reportReason,
        details: reportDetails,
      });
      notify.success(res.data.message || 'Report submitted!');
      setReportModalOpen(false);
      setReportDetails('');
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to submit report.');
    } finally {
      setSubmittingReport(false);
    }
  };

  if (loading) {
    return <div className="py-24 text-center text-slate-400">Loading listing details...</div>;
  }

  if (!listing) {
    return <div className="py-24 text-center text-slate-400">Listing not found.</div>;
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const images = listing.images && listing.images.length > 0
    ? listing.images.map(i => i.image_url)
    : ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'];

  const isOwner = user && user.id === listing.user_id;
  const isBuySell = isBuySellListing(listing);

  const handleToggleSold = async () => {
    const nextStatus = listing.status === 'sold' ? 'active' : 'sold';
    try {
      await api.put(`/listings/${listing.id}`, { status: nextStatus });
      notify.success(nextStatus === 'sold' ? 'Item marked as Sold!' : 'Item re-listed as Available!');
      fetchListing();
    } catch (err) {
      notify.error('Failed to update sold status');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-4 flex items-center space-x-1.5">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to={isBuySell ? '/buy-sell' : `/explore?category=${listing.category?.slug}`} className="hover:text-blue-600">
            {isBuySell ? 'Buy & Sell' : (listing.category?.name || 'Stays')}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-bold truncate max-w-xs">{listing.title}</span>
        </div>

        {/* Title & Location Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between pb-6 gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
                {isBuySell ? (listing.item_category || 'Buy & Sell') : listing.category?.name}
              </span>
              {isBuySell ? (
                <>
                  {listing.item_condition && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                      {ITEM_CONDITION_LABELS[listing.item_condition] || listing.item_condition}
                    </span>
                  )}
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${listing.is_negotiable !== false ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>
                    {listing.is_negotiable !== false ? 'Negotiable' : 'Fixed Price'}
                  </span>
                  {listing.bill_available && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">
                      Original Bill Available
                    </span>
                  )}
                </>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 capitalize">
                  Policy: {listing.occupancy_policy?.replace('_', ' ')}
                </span>
              )}
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${listing.status === 'sold' ? 'bg-rose-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
                {listing.status === 'sold' ? 'SOLD' : `Status: ${listing.status}`}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              {listing.title}
            </h1>

            <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500">
              <MapPin className="w-4 h-4 text-sky-500 shrink-0" />
              <span>{listing.approx_address || listing.locality}, {listing.city}</span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                <span>{listing.views_count} views</span>
              </span>
            </div>
          </div>

          <div className="text-left md:text-right shrink-0">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
              {isBuySell ? 'Asking Price' : 'Monthly Rent'}
            </span>
            <div className="text-3xl font-black text-slate-900">
              {formatPrice(listing.price)}
              {!isBuySell && <span className="text-xs font-normal text-slate-500"> / month</span>}
            </div>
            {!isBuySell && listing.deposit && (
              <span className="text-xs text-slate-500 font-medium block mt-0.5">
                Deposit: {formatPrice(listing.deposit)}
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-3 md:justify-end">
              <button
                onClick={toggleWishlist}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer ${isSaved
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isSaved ? 'Saved in Wishlist' : 'Save'}</span>
              </button>

              <button
                onClick={handleShare}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-slate-300 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppDirectShare}
                className="px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => setFlyerOpen(true)}
                className="px-3 py-1.5 rounded-xl border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-sky-600" />
                <span>Flyer</span>
              </button>

              {!isOwner && (
                <button
                  onClick={() => {
                    if (!isAuthenticated) {
                      notify.info('Please sign in to report suspicious listings.');
                      return;
                    }
                    setReportModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
                  title="Report fake or fraudulent ad"
                >
                  <Flag className="w-3.5 h-3.5 text-rose-600" />
                  <span>Report</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Image Gallery (Click to Open Lightbox) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">

          <div
            onClick={() => setLightboxOpen(true)}
            className="md:col-span-2 aspect-[16/10] bg-slate-100 rounded-3xl overflow-hidden shadow-sm relative group cursor-zoom-in"
          >
            <img
              src={images[activeImage] || images[0]}
              alt={listing.title}
              className="w-full h-full object-cover transition-all group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-slate-900/75 text-white text-xs font-bold inline-flex items-center space-x-1.5 backdrop-blur-sm">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Full Gallery ({images.length})</span>
            </span>
          </div>

          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible">
            {images.slice(0, 3).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-[16/10] md:h-full rounded-2xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-sky-500 shadow-md' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Info Col (2 cols) */}
          <div className="lg:col-span-2 space-y-8">

            {/* Quick Specs Cards */}
            {isBuySell ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Category</span>
                  <span className="font-extrabold text-sm text-slate-800">{listing.item_category || 'Classifieds'}</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Condition</span>
                  <span className="font-extrabold text-sm text-emerald-700">
                    {ITEM_CONDITION_LABELS[listing.item_condition] || 'Pre-loved'}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Brand / Model</span>
                  <span className="font-extrabold text-sm text-slate-800">{listing.brand_model || 'Verified'}</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Year &amp; Bill</span>
                  <span className="font-extrabold text-sm text-slate-800">
                    {listing.purchase_year || 'N/A'} {listing.bill_available ? '• With Bill' : ''}
                  </span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    {listing.bhk_type ? 'Configuration' : 'Occupancy'}
                  </span>
                  <span className="font-extrabold text-sm text-slate-800 capitalize">
                    {listing.bhk_type || listing.occupancy_type?.replace('_', ' ')}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Furnishing</span>
                  <span className="font-extrabold text-sm text-slate-800 capitalize">
                    {listing.furnishing_status?.replace('_', ' ')}
                  </span>
                </div>

                {listing.carpet_area_sqft ? (
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Carpet Area</span>
                    <span className="font-extrabold text-sm text-slate-800">
                      {listing.carpet_area_sqft} sq.ft
                    </span>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Available From</span>
                    <span className="font-extrabold text-sm text-slate-800">
                      {listing.available_from ? new Date(listing.available_from).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Immediate'}
                    </span>
                  </div>
                )}

                {listing.floor_number || listing.listed_by ? (
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                      {listing.floor_number ? 'Floor / Parking' : 'Listed By'}
                    </span>
                    <span className="font-extrabold text-sm text-slate-800 capitalize">
                      {listing.floor_number
                        ? `${listing.floor_number}${listing.parking_available ? ' • Parking' : ''}`
                        : listing.listed_by || 'Owner'}
                    </span>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/80 card-shadow text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Min Stay</span>
                    <span className="font-extrabold text-sm text-slate-800">
                      {listing.minimum_stay_months} Month(s)
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Description */}
            <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6">
              <h2 className="text-base font-extrabold text-slate-800 mb-3">
                {isBuySell ? 'About This Item' : 'About This Accommodation'}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {listing.description}
              </p>
            </div>

            {/* Amenities Grid */}
            {listing.amenities && listing.amenities.length > 0 && (
              <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6">
                <h2 className="text-base font-extrabold text-slate-800 mb-4">Amenities & Facilities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {listing.amenities.map((a) => (
                    <div key={a.id} className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-50 text-xs font-semibold text-slate-700 border border-slate-100">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{a.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2D Room & Bed Availability Map (for PGs, Hostels, Shared Rooms) */}
            {['room-sharing', 'pg', 'hostel'].includes(listing.category?.slug) &&
              listing.property?.rooms?.length > 0 && (
                <RoomBedMap
                  rooms={listing.property.rooms}
                  isOwner={isOwner}
                  onBedStatusUpdated={() => fetchListing()}
                  onSelectBedForEnquiry={(roomName, bedLabel) => {
                    if (!isAuthenticated) {
                      alert('Please sign in to send an enquiry for this bed.');
                      return;
                    }
                    setEnquiryDefaultMessage(
                      `Hi ${listing.user?.name || 'there'}! I would like to book ${bedLabel} in ${roomName} for "${listing.title}". Please share availability.`
                    );
                    setEnquiryModalOpen(true);
                  }}
                />
              )}

            {/* Property Specifics: Warden, Curfew, Food */}
            {listing.property && (
              <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6">
                <h2 className="text-base font-extrabold text-slate-800 mb-4">Property Policies & Management</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-100">
                    <span className="font-bold text-slate-700 block mb-0.5">Food Provision:</span>
                    <span className="text-slate-600 capitalize">
                      {listing.property.food_provided?.replace('_', ' ')} ({listing.property.food_type})
                    </span>
                  </div>

                  {listing.property.curfew_time && (
                    <div className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-100">
                      <span className="font-bold text-slate-700 block mb-0.5">Curfew Policy:</span>
                      <span className="text-slate-600">{listing.property.curfew_time}</span>
                    </div>
                  )}

                  <div className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-100">
                    <span className="font-bold text-slate-700 block mb-0.5">Warden Oversight:</span>
                    <span className="text-slate-600">
                      {listing.property.warden_available ? 'Resident Warden Available' : 'Independent Living'}
                    </span>
                  </div>

                  {listing.property.visitor_policy && (
                    <div className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-100">
                      <span className="font-bold text-slate-700 block mb-0.5">Visitor Policy:</span>
                      <span className="text-slate-600">{listing.property.visitor_policy}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Accommodation Rules */}
            {listing.rules && (
              <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6">
                <h2 className="text-base font-extrabold text-slate-800 mb-4">House Rules & Permitted Standards</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className={`p-2.5 rounded-xl font-medium border ${listing.rules.smoking_allowed ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                    Smoking: {listing.rules.smoking_allowed ? 'Allowed' : 'Not Allowed'}
                  </div>
                  <div className={`p-2.5 rounded-xl font-medium border ${listing.rules.pets_allowed ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                    Pets: {listing.rules.pets_allowed ? 'Allowed' : 'Not Allowed'}
                  </div>
                  <div className={`p-2.5 rounded-xl font-medium border ${listing.rules.alcohol_allowed ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                    Alcohol: {listing.rules.alcohol_allowed ? 'Allowed' : 'Restricted'}
                  </div>
                  <div className={`p-2.5 rounded-xl font-medium border ${listing.rules.late_entry_allowed ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                    Late Entry: {listing.rules.late_entry_allowed ? 'Allowed' : 'Restricted'}
                  </div>
                </div>
                {listing.rules.custom_rules && (
                  <p className="mt-3 text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{listing.rules.custom_rules}"
                  </p>
                )}
              </div>
            )}

            {/* Move-In Cost & Roommate Split Estimator (rentals only) */}
            {!isBuySell && (
            <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-800 flex items-center space-x-2">
                    <Calculator className="w-4 h-4 text-sky-600" />
                    <span>Move-In Cost &amp; Sharing Estimator</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Estimate upfront move-in total and monthly share if splitting with roommates or co-founders.
                  </p>
                </div>

                <div className="inline-flex items-center space-x-1 bg-sky-50 p-1 rounded-xl border border-sky-100">
                  <Users className="w-3.5 h-3.5 text-sky-600 ml-2 mr-1" />
                  {[1, 2, 3, 4].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setSplitCount(cnt)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-black transition cursor-pointer ${splitCount === cnt
                          ? 'bg-sky-600 text-white shadow-2xs'
                          : 'text-slate-600 hover:text-sky-700'
                        }`}
                    >
                      {cnt}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">
                    Monthly Rent ({splitCount === 1 ? 'Total' : `Per Person / ${splitCount}`})
                  </span>
                  <span className="text-lg font-black text-sky-700">
                    {formatPrice(Math.round(Number(listing.price || 0) / splitCount))}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">
                    Deposit ({splitCount === 1 ? 'Total' : `Per Person / ${splitCount}`})
                  </span>
                  <span className="text-lg font-black text-slate-800">
                    {listing.deposit && Number(listing.deposit) > 0
                      ? formatPrice(Math.round(Number(listing.deposit) / splitCount))
                      : '₹0 (Zero Deposit)'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                  <span className="text-[10px] font-bold uppercase text-emerald-700 block">
                    First-Month Move-In Total
                  </span>
                  <span className="text-lg font-black text-emerald-800">
                    {formatPrice(
                      Math.round((Number(listing.price || 0) + Number(listing.deposit || 0)) / splitCount)
                    )}
                  </span>
                </div>
              </div>
            </div>
            )}

            {/* Neighborhood & Map Preview Card */}
            <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-800 flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-sky-600" />
                    <span>Neighborhood &amp; Map Location</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    {listing.approx_address || listing.locality}, {listing.city}
                  </p>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${listing.approx_address || listing.locality}, ${listing.city}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-black inline-flex items-center space-x-1.5 self-start sm:self-auto"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-56">
                <iframe
                  title="Property Location Map"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    `${listing.locality}, ${listing.city}`
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                />
              </div>
            </div>

          </div>

          {/* Sidebar Action Card (1 col) */}
          <div className="space-y-6">

            <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 sticky top-24 space-y-5">

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  {isBuySell ? 'Seller Price' : 'Price Breakdown'}
                </span>
                <div className="text-2xl font-black text-slate-900 mt-1 flex items-center gap-2">
                  <span>{formatPrice(listing.price)}</span>
                  {isBuySell ? (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${listing.is_negotiable !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
                      {listing.is_negotiable !== false ? 'Negotiable' : 'Fixed'}
                    </span>
                  ) : (
                    <span className="text-xs font-normal text-slate-500"> / month</span>
                  )}
                </div>
                {!isBuySell && listing.deposit && (
                  <p className="text-xs text-slate-500 mt-0.5">
                    Security Deposit: {formatPrice(listing.deposit)} (Refundable)
                  </p>
                )}
              </div>

              {/* Owner info */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-sm flex items-center justify-center">
                    {listing.user?.name?.charAt(0) || 'O'}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-800">
                      {listing.user?.name}
                    </h4>
                    <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-600">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{trustMetrics?.trust_badge || 'Verified Owner / Host'}</span>
                    </span>
                  </div>
                </div>
                {trustMetrics && (
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-xs font-black text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{trustMetrics.average_rating}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">({trustMetrics.total_reviews} reviews)</span>
                  </div>
                )}
              </div>

              {/* Buttons */}
              {!isOwner ? (
                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        notify.info(isBuySell ? 'Please sign in to make an offer.' : 'Please sign in to send an enquiry.');
                        return;
                      }
                      setEnquiryModalOpen(true);
                    }}
                    disabled={isBuySell && listing.status === 'sold'}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-sky-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isBuySell ? <Tag className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                    <span>
                      {isBuySell
                        ? listing.status === 'sold'
                          ? 'Item Marked as Sold'
                          : 'Make an Offer (Bargain)'
                        : 'Send Rental Enquiry'}
                    </span>
                  </button>

                  <button
                    onClick={handleStartHostChat}
                    disabled={startingChat}
                    className="w-full py-2.5 px-4 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-xs flex items-center justify-center space-x-2 transition"
                  >
                    <MessageSquare className="w-4 h-4 text-sky-600" />
                    <span>{startingChat ? 'Starting Session...' : isBuySell ? 'Chat with Seller' : 'Chat with Host'}</span>
                  </button>

                  {listing.contact_phone && (
                    <a
                      href={`tel:${listing.contact_phone}`}
                      className="w-full py-2.5 px-4 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center space-x-2 transition"
                    >
                      <Phone className="w-4 h-4 text-emerald-600" />
                      <span>Call: {listing.contact_phone}</span>
                    </a>
                  )}

                  <div className={`grid ${isBuySell ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
                    {!isBuySell && (
                      <button
                        onClick={() => {
                          if (!isAuthenticated) {
                            notify.info('Please sign in to schedule a property visit.');
                            return;
                          }
                          setVisitModalOpen(true);
                        }}
                        className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 flex items-center justify-center space-x-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Schedule Visit</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        if (!isAuthenticated) {
                          notify.info(isBuySell ? 'Please sign in to rate this seller.' : 'Please sign in to rate this host.');
                          return;
                        }
                        setReviewModalOpen(true);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs border border-amber-200 flex items-center justify-center space-x-1.5"
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      <span>{isBuySell ? 'Rate Seller' : 'Rate Host'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-sky-50 text-sky-800 text-xs text-center font-bold">
                    {isBuySell ? 'You are the seller of this item.' : 'You are the owner of this listing.'}
                  </div>
                  {isBuySell && (
                    <button
                      type="button"
                      onClick={handleToggleSold}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-black inline-flex items-center justify-center space-x-1.5 cursor-pointer ${listing.status === 'sold'
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-rose-600 text-white hover:bg-rose-700'
                        }`}
                    >
                      <BadgeCheck className="w-4 h-4" />
                      <span>{listing.status === 'sold' ? 'Re-list Item as Available' : 'Mark Item as Sold'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Terms disclaimer */}
              <div className="text-[11px] text-slate-400 text-center leading-relaxed border-t border-slate-100 pt-3">
                {isBuySell
                  ? 'Meet in a safe public place, inspect the item and original bill in person, and pay only upon handover.'
                  : 'Platform coordinates mutual discovery. Do not transfer rental deposits without an in-person visit and signed lease agreement.'}
              </div>

            </div>

            {/* Smart Toolkit (Rentals vs OLX Buyer Safety) */}
            {isBuySell ? (
              <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <h4 className="font-black text-xs uppercase tracking-wider text-slate-800">
                    Safe Buying Tips
                  </h4>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                  <li>Verify serial number / IMEI &amp; original invoice before payment.</li>
                  <li>Inspect the item physically at a public metro/cafe spot.</li>
                  <li>Never pay advance token money via QR code without inspecting.</li>
                </ul>
              </div>
            ) : (
            <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-5 space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-base">🛡️</span>
                <h4 className="font-black text-xs uppercase tracking-wider text-slate-800">
                  Smart Tenant Checklist
                </h4>
              </div>

              <div className="space-y-2">
                <Link
                  to="/room-inventory"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 border border-slate-100 transition group"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">📋</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">Room Inventory Audit</div>
                      <div className="text-[10px] text-slate-400">Safeguard ₹{listing.deposit || '20000'} deposit</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-emerald-600">➔</span>
                </Link>

                <Link
                  to={`/agreement?address=${encodeURIComponent(
                    `${listing.approx_address || listing.locality} (${listing.title})`
                  )}&city=${encodeURIComponent(listing.city || '')}&rent=${encodeURIComponent(
                    listing.price || ''
                  )}&deposit=${encodeURIComponent(listing.deposit || 0)}&owner=${encodeURIComponent(
                    listing.user?.name || ''
                  )}&phone=${encodeURIComponent(listing.contact_phone || '')}`}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-sky-50 hover:border-sky-200 border border-slate-100 transition group"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">📜</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-sky-700">Rental Deed Generator</div>
                      <div className="text-[10px] text-slate-400">Pre-filled for this property</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-sky-600">➔</span>
                </Link>

                <Link
                  to="/calculator"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 border border-slate-100 transition group"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">💰</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-indigo-700">Split Rent &amp; Bills</div>
                      <div className="text-[10px] text-slate-400">Share ₹{listing.price || '12000'}/mo fairly</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-indigo-600">➔</span>
                </Link>

                <Link
                  to={`/rent-receipts?landlord=${encodeURIComponent(
                    listing.user?.name || ''
                  )}&address=${encodeURIComponent(
                    `${listing.approx_address || listing.locality}, ${listing.city}`
                  )}&rent=${encodeURIComponent(listing.price || '')}`}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 hover:border-teal-200 border border-slate-100 transition group"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">🧾</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-teal-700">HRA Rent Receipts</div>
                      <div className="text-[10px] text-slate-400">Pre-filled for ₹{listing.price || '12000'}/mo</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-teal-600">➔</span>
                </Link>

                <Link
                  to="/roommate-quiz"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-purple-50 hover:border-purple-200 border border-slate-100 transition group"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">🧠</span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-purple-700">Lifestyle Match Quiz</div>
                      <div className="text-[10px] text-slate-400">60-sec compatibility test</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-purple-600">➔</span>
                </Link>
              </div>
            </div>
            )}

          </div>

        </div>

        {/* Similar Properties Nearby */}
        {similarListings.length > 0 && (
          <div className="mt-12 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  Similar Properties Nearby
                </h2>
                <p className="text-xs text-slate-500">
                  More verified {listing.category?.name?.toLowerCase() || 'rental'} options in {listing.city}
                </p>
              </div>
              <Link
                to={`/explore?category=${listing.category?.slug || ''}`}
                className="text-xs font-black text-sky-600 hover:text-sky-800"
              >
                Explore All &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarListings.map((sim) => (
                <ListingCard key={sim.id} listing={sim} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Full-Screen Photo Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImage((prev) => (prev - 1 + images.length) % images.length);
              }}
              className="absolute left-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[activeImage] || images[0]}
              alt={listing.title}
              className="max-h-[80vh] mx-auto rounded-2xl object-contain shadow-2xl"
            />
            <div className="text-xs font-bold text-slate-300 mt-3">
              Photo {activeImage + 1} of {images.length} — {listing.title}
            </div>
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImage((prev) => (prev + 1) % images.length);
              }}
              className="absolute right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      )}

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => {
          setEnquiryModalOpen(false);
          setEnquiryDefaultMessage('');
        }}
        listing={listing}
        defaultMessage={enquiryDefaultMessage}
        onSuccess={() => fetchListing()}
      />

      {/* Schedule Visit Modal */}
      <Modal
        isOpen={visitModalOpen}
        onClose={() => setVisitModalOpen(false)}
        title="Schedule In-Person Property Visit"
      >
        <form onSubmit={handleScheduleVisitSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Select Visit Date *
            </label>
            <input
              type="date"
              required
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Preferred Time Slot *
            </label>
            <select
              value={visitTimeSlot}
              onChange={(e) => setVisitTimeSlot(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
            >
              <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
              <option value="11:30 AM - 12:30 PM">11:30 AM - 12:30 PM</option>
              <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
              <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
              <option value="05:30 PM - 06:30 PM">05:30 PM - 06:30 PM</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Notes for Owner (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Coming with my parents to view the room."
              value={visitNotes}
              onChange={(e) => setVisitNotes(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
            />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setVisitModalOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={schedulingVisit}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 text-white text-xs font-bold shadow-md shadow-sky-500/20"
            >
              {schedulingVisit ? 'Requesting...' : 'Request Visit'}
            </button>
          </div>
        </form>
      </Modal>

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        targetUser={listing?.user}
        listingId={listing?.id}
        onSuccess={() => fetchTrustMetrics(listing?.user_id)}
      />

      <PropertyFlyerModal
        isOpen={flyerOpen}
        onClose={() => setFlyerOpen(false)}
        listing={listing}
      />

      {/* Report Abuse / Scam Modal */}
      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Report Suspicious / Fraudulent Ad"
      >
        <form onSubmit={handleReportSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Reason *
            </label>
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-rose-500 text-sm outline-none bg-white"
            >
              <option value="Fake / Misleading Photos">Fake / Misleading Photos</option>
              <option value="Broker Pretending as Owner">Broker Pretending as Owner</option>
              <option value="Advance Deposit Scam">Advance Deposit Scam</option>
              <option value="Already Rented / Unavailable">Already Rented / Unavailable</option>
              <option value="Inappropriate Content">Inappropriate Content</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Details *
            </label>
            <textarea
              required
              rows={3}
              minLength={5}
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              placeholder="Explain why you are reporting this property ad..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-rose-500 text-sm outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setReportModalOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submittingReport}
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-sm cursor-pointer"
            >
              {submittingReport ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
