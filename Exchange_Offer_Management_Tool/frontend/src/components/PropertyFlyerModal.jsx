import React, { useState } from 'react';
import {
  Share2,
  Printer,
  Copy,
  Check,
  MapPin,
  Car,
  Phone,
  Maximize2,
  Tag,
  Receipt,
  Sparkles,
} from 'lucide-react';
import Modal from './Modal';
import { isBuySellListing, ITEM_CONDITION_LABELS } from '../utils/marketplaceHelpers';
import { notify } from '../utils/notify';

export default function PropertyFlyerModal({ isOpen, onClose, listing }) {
  const [copied, setCopied] = useState(false);

  if (!listing) return null;

  const isBuySell = isBuySellListing(listing);

  const formatPrice = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  const listingUrl = `${window.location.origin}/listings/${listing.id}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(listingUrl)}`;
  const coverImage =
    listing.primary_image?.image_url ||
    listing.images?.[0]?.image_url ||
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80';

  const whatsappText = isBuySell
    ? [
        `🛍️ *${listing.title}*`,
        `📍 *Location:* ${listing.locality || ''}, ${listing.city || ''}`,
        `💰 *Asking Price:* ${formatPrice(listing.price)}${listing.is_negotiable !== false ? ' (Negotiable)' : ''}`,
        listing.item_condition ? `✨ *Condition:* ${ITEM_CONDITION_LABELS[listing.item_condition] || listing.item_condition}` : null,
        listing.brand_model ? `🏷️ *Brand/Model:* ${listing.brand_model}` : null,
        listing.bill_available ? `🧾 *Original Bill:* Available` : null,
        listing.contact_phone ? `📞 *Contact:* ${listing.contact_phone}` : null,
        ``,
        `👉 View Photos & Make Offer: ${listingUrl}`,
      ]
        .filter((line) => line !== null)
        .join('\n')
    : [
        `🏠 *${listing.title}*`,
        `📍 *Location:* ${listing.locality || ''}, ${listing.city || ''}`,
        `💰 *Monthly Rent:* ${formatPrice(listing.price)}/month`,
        `🔒 *Deposit:* ${listing.deposit && Number(listing.deposit) > 0 ? formatPrice(listing.deposit) : 'Zero Deposit'}`,
        listing.bhk_type ? `🏷️ *Type:* ${listing.bhk_type}` : null,
        listing.carpet_area_sqft ? `📐 *Area:* ${listing.carpet_area_sqft} sq.ft` : null,
        `🛋️ *Furnishing:* ${(listing.furnishing_status || 'furnished').replace('_', ' ')}`,
        listing.parking_available ? `🚗 *Parking:* Available` : null,
        listing.listed_by ? `👤 *Listed By:* ${listing.listed_by.toUpperCase()}` : null,
        listing.contact_phone ? `📞 *Contact:* ${listing.contact_phone}` : null,
        ``,
        `👉 View Photos & Schedule Visit: ${listingUrl}`,
      ]
        .filter((line) => line !== null)
        .join('\n');

  const handleCopyText = () => {
    navigator.clipboard.writeText(whatsappText);
    setCopied(true);
    notify.success('Poster text copied! Ready to paste.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isBuySell ? 'QR Poster & WhatsApp Sale Card' : 'QR Property Poster & WhatsApp Brochure'}
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        {/* Printable Visual Flyer Card with Scannable QR */}
        <div className="rounded-3xl overflow-hidden border border-sky-200 bg-white shadow-sm">
          <div className="relative aspect-[16/9] bg-slate-100">
            <img src={coverImage} alt={listing.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-full bg-white text-slate-900 text-[10px] font-black">
                {isBuySell ? (listing.item_category || 'Buy & Sell') : (listing.category?.name || 'For Rent')}
              </span>
              {!isBuySell && listing.bhk_type && (
                <span className="px-2.5 py-1 rounded-full bg-sky-600 text-white text-[10px] font-black">
                  {listing.bhk_type}
                </span>
              )}
              {isBuySell && listing.item_condition && (
                <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10px] font-black">
                  {ITEM_CONDITION_LABELS[listing.item_condition] || listing.item_condition}
                </span>
              )}
            </div>
            <div className="absolute bottom-3 left-4 right-4 text-white flex items-end justify-between gap-2">
              <div>
                <div className="text-2xl font-black tracking-tight">
                  {formatPrice(listing.price)}
                  {!isBuySell && <span className="text-xs font-medium text-slate-200"> / mo</span>}
                </div>
                <div className="text-xs font-semibold text-sky-200">
                  {isBuySell
                    ? (listing.is_negotiable !== false ? 'Price Negotiable' : 'Fixed Price')
                    : `Deposit: ${listing.deposit && Number(listing.deposit) > 0 ? formatPrice(listing.deposit) : 'Zero Deposit'}`}
                </div>
              </div>
              <div className="text-right text-[11px] font-bold text-slate-200">
                ID #{listing.id}
              </div>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <h3 className="text-lg font-black text-slate-900 leading-snug">{listing.title}</h3>
                <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-600">
                  <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{listing.approx_address || listing.locality}, {listing.city}</span>
                </div>
              </div>

              {/* Scannable QR Code for Direct Listing Link */}
              <div className="shrink-0 p-1.5 rounded-xl border border-slate-200 bg-white text-center">
                <img
                  src={qrUrl}
                  alt="Scan to open ad"
                  className="w-16 h-16 object-contain"
                />
                <span className="block text-[9px] font-extrabold text-slate-500 mt-0.5">
                  Scan QR
                </span>
              </div>
            </div>

            {isBuySell ? (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
                <div className="p-2 rounded-xl bg-amber-50/70">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Brand / Model</div>
                  <div className="font-black text-slate-800 truncate">{listing.brand_model || 'Verified'}</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-50/70">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Condition</div>
                  <div className="font-black text-slate-800 flex items-center justify-center space-x-1">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    <span>{ITEM_CONDITION_LABELS[listing.item_condition] || 'Good'}</span>
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-amber-50/70">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Bill</div>
                  <div className="font-black text-slate-800 flex items-center justify-center space-x-1">
                    <Receipt className="w-3 h-3 text-emerald-600" />
                    <span>{listing.bill_available ? 'Included' : 'N/A'}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
                <div className="p-2 rounded-xl bg-sky-50/70">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Area</div>
                  <div className="font-black text-slate-800 flex items-center justify-center space-x-1">
                    <Maximize2 className="w-3 h-3 text-sky-600" />
                    <span>{listing.carpet_area_sqft ? `${listing.carpet_area_sqft} sq.ft` : 'Standard'}</span>
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-sky-50/70">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Furnishing</div>
                  <div className="font-black text-slate-800 capitalize">
                    {(listing.furnishing_status || 'furnished').replace('_', ' ')}
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-sky-50/70">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Parking</div>
                  <div className="font-black text-slate-800 flex items-center justify-center space-x-1">
                    <Car className="w-3 h-3 text-emerald-600" />
                    <span>{listing.parking_available ? 'Yes' : 'On Street'}</span>
                  </div>
                </div>
              </div>
            )}

            {listing.contact_phone && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-black flex items-center justify-center space-x-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Contact: {listing.contact_phone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Share & Print Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs inline-flex items-center justify-center space-x-1.5 shadow-sm cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="py-2.5 px-4 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-black text-xs inline-flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Poster Text'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs inline-flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
