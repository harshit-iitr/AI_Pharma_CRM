import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  MapPin,
  Eye,
  BedDouble,
  ShieldCheck,
  Sparkles,
  Maximize2,
  Car,
  Camera,
  GitCompareArrows,
  ShoppingBag,
  Tag,
  Receipt,
  Calendar,
} from 'lucide-react';
import api from '../api/axios';
import { useSelector } from 'react-redux';
import { notify } from '../utils/notify';
import {
  isBuySellListing,
  ITEM_CONDITION_LABELS,
  ITEM_CONDITION_BADGE,
  formatINR,
} from '../utils/marketplaceHelpers';

export default function ListingCard({
  listing,
  onWishlistChange,
  viewMode = 'grid',
  isCompared = false,
  onToggleCompare = null,
}) {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [isSaved, setIsSaved] = useState(listing.is_saved || false);
  const [loadingSave, setLoadingSave] = useState(false);

  const toggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      notify.info('Please log in to save listings to your wishlist.', 'Sign In Required');
      return;
    }
    setLoadingSave(true);
    try {
      const res = await api.post(`/wishlist/${listing.id}`);
      setIsSaved(res.data.is_saved);
      notify.success(res.data.is_saved ? 'Saved to your wishlist' : 'Removed from wishlist');
      if (onWishlistChange) onWishlistChange(listing.id, res.data.is_saved);
    } catch (err) {
      console.error('Wishlist error:', err);
    } finally {
      setLoadingSave(false);
    }
  };

  const isBuySell = isBuySellListing(listing);
  const isSold = listing.status === 'sold';

  const primaryImage =
    listing.primary_image?.image_url ||
    listing.images?.[0]?.image_url ||
    (isBuySell
      ? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
      : 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80');

  const photoCount = listing.images?.length || 1;
  const pricePerSqft =
    !isBuySell && listing.carpet_area_sqft && Number(listing.carpet_area_sqft) > 0
      ? Math.round(Number(listing.price) / Number(listing.carpet_area_sqft))
      : null;

  const formatPrice = formatINR;

  const policyLabels = {
    men_only: 'Boys Only',
    women_only: 'Girls Only',
    mixed: 'Co-Living / Unisex',
    no_preference: 'All Welcome',
    family_only: 'Family Only',
  };

  const isList = viewMode === 'list';

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden border border-[#bae6fd]/80 hisoft-card flex group relative transition-all duration-300 ${isList ? 'flex-col sm:flex-row' : 'flex-col'
        }`}
    >
      {/* Image Container */}
      <div
        className={`relative overflow-hidden bg-slate-100 shrink-0 ${isList ? 'aspect-[16/9] sm:aspect-auto sm:w-64' : 'aspect-[16/9] w-full'
          }`}
      >
        <img
          src={primaryImage}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent opacity-80" />

        {/* Category & Policy Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pr-10">
          {isSold && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-rose-600 text-white shadow-sm uppercase">
              SOLD
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-white/95 text-slate-800 shadow-sm backdrop-blur-sm">
            {isBuySell ? (listing.item_category || 'Buy & Sell') : (listing.category?.name || 'Stay')}
          </span>
          {isBuySell && listing.item_condition && (
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black shadow-sm ${ITEM_CONDITION_BADGE[listing.item_condition] || 'bg-sky-600 text-white'}`}>
              {ITEM_CONDITION_LABELS[listing.item_condition] || listing.item_condition}
            </span>
          )}
          {!isBuySell && listing.bhk_type && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-sky-600 text-white shadow-sm">
              {listing.bhk_type}
            </span>
          )}
          {listing.listed_by && (
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-black shadow-sm capitalize ${listing.listed_by === 'owner'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-white'
                }`}
            >
              {listing.listed_by === 'owner' ? 'By Owner' : `By ${listing.listed_by}`}
            </span>
          )}
          {!isBuySell && !listing.bhk_type && listing.occupancy_policy && (
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-black shadow-sm backdrop-blur-sm ${listing.occupancy_policy === 'women_only'
                  ? 'bg-rose-500 text-white'
                  : listing.occupancy_policy === 'men_only'
                    ? 'bg-blue-600 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
            >
              {policyLabels[listing.occupancy_policy] || listing.occupancy_policy}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          disabled={loadingSave}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-slate-600 hover:text-rose-500 shadow-md backdrop-blur-sm transition z-10 cursor-pointer"
          title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 left-3 text-white z-10">
          <div className="text-xl font-black tracking-tight drop-shadow-md flex items-center gap-2">
            <span>{formatPrice(listing.price)}</span>
            {isBuySell ? (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${listing.is_negotiable !== false ? 'bg-emerald-500/90 text-white' : 'bg-slate-800/80 text-slate-200'}`}>
                {listing.is_negotiable !== false ? 'Negotiable' : 'Fixed Price'}
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-200"> / month</span>
            )}
          </div>
          {pricePerSqft && (
            <div className="text-[10px] font-bold text-sky-200">
              ₹{pricePerSqft}/sq.ft {(!listing.deposit || Number(listing.deposit) === 0) ? '• Zero Deposit' : ''}
            </div>
          )}
        </div>

        {/* Photo count + Featured */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
          {photoCount > 1 && (
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-slate-900/75 text-white text-[10px] font-bold backdrop-blur-sm">
              <Camera className="w-3 h-3" />
              <span>{photoCount}</span>
            </span>
          )}
          {listing.is_featured && (
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-400 text-amber-950 text-[10px] font-black shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>Featured</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Location & Views */}
          <div className="flex items-center justify-between gap-2 text-slate-500 text-xs font-semibold mb-1">
            <div className="flex items-center space-x-1 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
              <span className="truncate">{listing.locality || listing.address}, {listing.city}</span>
            </div>
            <span className="inline-flex items-center space-x-1 text-[10px] text-slate-400 shrink-0">
              <Eye className="w-3 h-3" />
              <span>{listing.views_count || 0}</span>
            </span>
          </div>

          {/* Title */}
          <Link to={`/listings/${listing.id}`}>
            <h3 className="font-black text-slate-900 text-base group-hover:text-[#0284c7] transition-colors line-clamp-1 mb-2">
              {listing.title}
            </h3>
          </Link>

          {isList && listing.description && (
            <p className="text-xs text-slate-500 line-clamp-2 mb-2.5">
              {listing.description}
            </p>
          )}

          {/* Highlights / Features */}
          {isBuySell ? (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-3 pt-1 border-t border-slate-100">
              <span className="flex items-center space-x-1 font-bold">
                <ShoppingBag className="w-3.5 h-3.5 text-[#0284c7]" />
                <span>{listing.brand_model || listing.item_category || 'Pre-loved Item'}</span>
              </span>
              {listing.purchase_year && (
                <>
                  <span>•</span>
                  <span className="flex items-center space-x-1 font-semibold text-slate-500">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{listing.purchase_year}</span>
                  </span>
                </>
              )}
              {listing.bill_available && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center space-x-0.5 font-semibold text-emerald-700">
                    <Receipt className="w-3 h-3" />
                    <span>With Bill</span>
                  </span>
                </>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-3 pt-1 border-t border-slate-100">
              <span className="flex items-center space-x-1 font-bold capitalize">
                <BedDouble className="w-3.5 h-3.5 text-[#0284c7]" />
                <span>{listing.bhk_type || listing.property?.property_type?.replace('_', ' ') || 'Private Room'}</span>
              </span>
              {listing.carpet_area_sqft && (
                <>
                  <span>•</span>
                  <span className="flex items-center space-x-1 font-semibold text-slate-600">
                    <Maximize2 className="w-3 h-3 text-slate-400" />
                    <span>{listing.carpet_area_sqft} sq.ft</span>
                  </span>
                </>
              )}
              <span>•</span>
              <span className="capitalize font-semibold text-slate-500">
                {(listing.furnishing_status || listing.property?.furnishing_status || 'furnished').replace('_', ' ')}
              </span>
              {listing.parking_available && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center space-x-0.5 font-semibold text-emerald-700">
                    <Car className="w-3 h-3" />
                    <span>Parking</span>
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Action Row */}
        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified</span>
            </span>

            {onToggleCompare && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleCompare(listing);
                }}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center space-x-1 transition cursor-pointer ${isCompared
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
                  }`}
              >
                <GitCompareArrows className="w-3 h-3" />
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            )}
          </div>

          <Link
            to={`/listings/${listing.id}`}
            className="px-4 py-1.5 rounded-full hisoft-btn-primary text-xs font-black shadow-sm flex items-center space-x-1"
          >
            <span>View Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
