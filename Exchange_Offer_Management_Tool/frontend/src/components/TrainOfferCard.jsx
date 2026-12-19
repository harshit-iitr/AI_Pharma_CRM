import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  Train, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  IndianRupee, 
  Lock, 
  Zap, 
  MapPin,
  QrCode,
  Heart,
  AlertTriangle,
  Users,
  RotateCw,
  Edit3,
  ArrowLeftRight,
  Mail
} from 'lucide-react';
import SubLegRouteTimeline from './SubLegRouteTimeline';
import SeatChatModal from './SeatChatModal';
import TriangularSwapModal from './TriangularSwapModal';
import RequestExpiryCountdown from './RequestExpiryCountdown';
import { notify } from '../utils/notify';

export default function TrainOfferCard({ offer, onRequestSwap, onViewPass, onEdit }) {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [showSeatChat, setShowSeatChat] = useState(false);
  const [showTriangular, setShowTriangular] = useState(false);

  const isMine = user && (
    Number(offer.user_id) === Number(user.id) || 
    (offer.user?.id && Number(offer.user.id) === Number(user.id))
  );

  const cleanBerth = (berth) => {
    if (!berth) return '';
    return berth.replace(/\s*Berth\s*/i, '').trim();
  };

  const formattedDate = offer.journey_date 
    ? new Date(offer.journey_date).toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Fri, 4 Dec 2026';

  const handleMessageClick = () => {
    if (!isAuthenticated) {
      notify.info('Please sign in to message this passenger.', 'Sign In Required');
      navigate('/login');
      return;
    }
    navigate(`/dashboard/messages`);
  };

  const hasSubLeg = offer.exchange_from_station && offer.exchange_to_station && (
    offer.exchange_from_station !== offer.source_station || 
    offer.exchange_to_station !== offer.destination_station
  );

  const isUrgent = offer.priority === 'Urgent' || offer.priority === 'Medical' || offer.priority === 'Senior_Medical';

  return (
    <div className={`bg-white rounded-2xl border p-4 flex flex-col justify-between relative overflow-hidden transition-all shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:shadow-md ${
      isUrgent ? 'border-rose-200' : 'border-slate-200/80'
    }`}>
      
      {/* Top Accent Bar */}
      <div className={`h-1 rounded-t-2xl -mx-4 -mt-4 mb-3 ${
        offer.is_name_blocked
          ? 'bg-gradient-to-r from-amber-400 to-amber-500'
          : isUrgent
            ? 'bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400'
            : 'bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400'
      }`} />

      <div>
        {/* Header: Train Number, Name & Priority Pill */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center space-x-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0369a1] border border-sky-100 flex items-center justify-center shrink-0">
              <Train className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-extrabold text-[13px] text-slate-900 tracking-tight block leading-tight">
                {offer.train_number}
              </span>
              <p className="text-[11px] text-slate-500 font-normal truncate mt-0.5">
                {offer.train_name || 'Express'}
              </p>
            </div>
          </div>

          {/* Right Status Pill (Urgent / Fixed Price) */}
          <div className="flex flex-col items-end gap-1 shrink-0">
            {isUrgent && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>{offer.priority === 'Urgent' ? 'Urgent' : offer.priority.replace('_', ' ')}</span>
              </span>
            )}
            {offer.exchange_price && !isUrgent && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[10px] font-bold flex items-center space-x-0.5 whitespace-nowrap">
                <IndianRupee className="w-2.5 h-2.5 text-emerald-600" />
                <span>₹{offer.exchange_price}</span>
              </span>
            )}
          </div>
        </div>

        {/* Meta Row: Coach · Date · Same Bay */}
        <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-dashed border-slate-200">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0369a1]">
            Coach {offer.coach}{offer.berth_number ? ` · Seat ${offer.berth_number}` : ''}{offer.coach_class ? ` · ${offer.coach_class}` : ''}
          </span>
          <span className="px-2 py-0.5 text-[11px] font-medium text-slate-500">
            {formattedDate}
          </span>
          {offer.coach_preference === 'same_coach' && (
            <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0369a1] text-[10px] font-semibold">
              Same Bay / Coach
            </span>
          )}
          {offer.priority && !isUrgent && offer.priority !== 'Moderate' && (
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[10px] font-semibold">
              <Zap className="w-2.5 h-2.5" />
              <span>{offer.priority.replace('_', ' ')}</span>
            </span>
          )}
          {offer.internal_comment && offer.internal_comment.includes('Family Group') && (
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold">
              <Users className="w-2.5 h-2.5" />
              <span>Family Group</span>
            </span>
          )}
          {offer.is_name_blocked && (
            <>
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                <Lock className="w-2.5 h-2.5" />
                <span>Locked</span>
              </span>
              <RequestExpiryCountdown compact={true} />
            </>
          )}
        </div>

        {/* Visual THEY HOLD ⇄ THEY WANT Comparison Boxes */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 my-2.5">
          <div className="rounded-xl bg-slate-50/90 border border-slate-100 py-1.5 px-2.5 text-center">
            <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">
              THEY HOLD
            </span>
            <span className="text-xs font-extrabold text-slate-900 mt-0.5 block">
              {cleanBerth(offer.current_berth)}
            </span>
          </div>

          <ArrowLeftRight className="w-3 h-3 text-[#0369a1] shrink-0" />

          <div className="rounded-xl bg-sky-50/90 border border-sky-100 py-1.5 px-2.5 text-center">
            <span className="text-[9px] uppercase font-bold tracking-wider text-[#0369a1] block">
              THEY WANT
            </span>
            <span className="text-xs font-extrabold text-[#0369a1] mt-0.5 block">
              {cleanBerth(offer.desired_berth)}
            </span>
          </div>
        </div>

        {/* Route / Sub-Leg Card */}
        <div className="rounded-xl bg-slate-50/80 border border-slate-100 p-2.5 my-2">
          {hasSubLeg ? (
            <SubLegRouteTimeline
              compact={true}
              source={offer.source_station}
              destination={offer.destination_station}
              exchangeFrom={offer.exchange_from_station}
              exchangeTo={offer.exchange_to_station}
            />
          ) : (
            <div>
              <div className="flex items-center justify-between text-[9px] uppercase font-bold text-slate-400 tracking-wider mb-1">
                <span>ORIGIN</span>
                <span>DESTINATION</span>
              </div>
              <div className="flex items-center gap-2 my-1.5">
                <span className="w-2 h-2 rounded-full bg-[#0369a1] shrink-0" />
                <div className="flex-1 border-t border-dashed border-slate-300" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              </div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900">
                <span className="truncate">{offer.source_station || 'Origin'}</span>
                <span className="truncate text-right">{offer.destination_station || 'Destination'}</span>
              </div>
            </div>
          )}

          {offer.internal_comment && (
            <p className="text-[10px] text-rose-500 italic text-center truncate mt-2">
              &quot;{offer.internal_comment}&quot;
            </p>
          )}
        </div>
      </div>

      {/* Bottom Badges + Circular Icons + Main CTA Pill */}
      <div className="pt-1">
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            Confirmed ticket
          </span>
          <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
            Free voluntary swap
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowTriangular(true)}
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-sky-50 border border-slate-200/80 text-slate-600 hover:text-[#0369a1] flex items-center justify-center transition cursor-pointer shrink-0"
            title="3-Way Triangular Loop"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShowSeatChat(true)}
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-sky-50 border border-slate-200/80 text-slate-600 hover:text-[#0369a1] flex items-center justify-center transition cursor-pointer shrink-0"
            title="Seat Chat"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </button>

          {isMine && onEdit ? (
            <button
              type="button"
              onClick={() => onEdit(offer)}
              className="w-8 h-8 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center transition cursor-pointer shrink-0"
              title="Edit Offer"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleMessageClick}
              className="w-8 h-8 rounded-full bg-slate-50 hover:bg-sky-50 border border-slate-200/80 text-slate-600 hover:text-[#0369a1] flex items-center justify-center transition cursor-pointer shrink-0"
              title="Direct Message"
            >
              <Mail className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (offer.is_name_blocked) {
                if (onViewPass) onViewPass(offer);
                else if (onRequestSwap) onRequestSwap(offer);
              } else {
                if (onRequestSwap) onRequestSwap(offer);
              }
            }}
            className={`flex-1 py-2 px-3 rounded-full font-bold text-xs shadow-xs transition text-center cursor-pointer ${
              offer.is_name_blocked
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 flex items-center justify-center space-x-1.5'
                : 'bg-[#0a5c8a] hover:bg-[#0369a1] text-white'
            }`}
          >
            {offer.is_name_blocked ? (
              <>
                <QrCode className="w-3.5 h-3.5 shrink-0" />
                <span>View TTE Pass</span>
              </>
            ) : (
              'Request Swap'
            )}
          </button>
        </div>
      </div>

      {/* Anonymous In-Train Seat Chat Modal */}
      <SeatChatModal
        isOpen={showSeatChat}
        onClose={() => setShowSeatChat(false)}
        offer={offer}
        currentUser={{ name: user?.name || 'You' }}
      />

      {/* Triangular 3-Way Circular Trade Modal */}
      <TriangularSwapModal
        isOpen={showTriangular}
        onClose={() => setShowTriangular(false)}
        offer={offer}
      />
    </div>
  );
}
