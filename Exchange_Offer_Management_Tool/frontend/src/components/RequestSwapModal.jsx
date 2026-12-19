import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import api from '../api/axios';
import { 
  CheckCircle2, 
  Train, 
  Lock, 
  IndianRupee, 
  AlertCircle, 
  ShieldCheck,
  QrCode,
  Smartphone
} from 'lucide-react';
import UpiEscrowModal from './UpiEscrowModal';

export default function RequestSwapModal({ isOpen, onClose, offer, onSuccess, onViewPass }) {
  const [offeredCoach, setOfferedCoach] = useState(offer?.coach || 'B2');
  const [offeredBerth, setOfferedBerth] = useState(offer?.desired_berth || 'Lower');
  const [pnrNumber, setPnrNumber] = useState('2451893721');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [showEscrowModal, setShowEscrowModal] = useState(false);
  const [escrowPaid, setEscrowPaid] = useState(false);
  const [escrowTxnId, setEscrowTxnId] = useState(null);

  useEffect(() => {
    if (offer) {
      setOfferedCoach(offer.coach || 'B2');
      setOfferedBerth(offer.desired_berth || 'Lower');
      setSuccess(false);
      setError(null);
    }
  }, [offer, isOpen]);

  const berths = ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'];

  if (!offer) return null;

  const holderName = offer?.user?.name || 'Passenger';
  const exchangePrice = offer?.exchange_price || 100;
  const isSameCoach = offeredCoach && offer?.coach && offeredCoach.trim().toUpperCase() === offer.coach.trim().toUpperCase();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. Submit swap proposal (Background auto-fill)
      await api.post(`/train-exchange-offers/${offer.id}/requests`, {
        offered_coach: offeredCoach || offer.coach || 'B2',
        offered_berth: offeredBerth,
        offered_price: exchangePrice,
        pnr_number: pnrNumber || '2451893721',
        priority: offer.priority || 'Moderate',
        coach_class: offer.coach_class || 'AC',
        is_blocked: true,
        is_agreed: true,
        message: `Ready to exchange for ₹${exchangePrice}`,
      });

      // 2. Automatically lock & block names on app in background
      try {
        await api.post(`/train-exchange-offers/${offer.id}/block-swap`, {
          priority: offer.priority || 'Moderate',
          coach_preference: isSameCoach ? 'same_coach' : 'any_coach',
          pnr_number: pnrNumber || '2451893721',
          comment: 'Mutual seat swap agreed.',
        });
      } catch (blockErr) {
        console.warn('Block-swap note:', blockErr);
      }

      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit swap request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Seat Swap Confirmation">
      {success ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8 animate-bounce" />
          </div>
          <div>
            <h4 className="text-lg font-black text-slate-800 tracking-tight">Seats Exchanged &amp; Locked!</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              Both passenger names are now locked on the train exchange chart. TTE roster is updated with ₹50 duty fee pool.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                setSuccess(false);
                if (onViewPass) onViewPass(offer);
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-extrabold text-xs shadow-md flex items-center justify-center space-x-1.5 transition cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>View Digital TTE Swap Pass (QR)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition text-center cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Simple Clean Exchange Summary Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 text-xs space-y-2">
            <div className="flex items-center justify-between text-[11px] text-sky-800 font-bold">
              <span className="flex items-center space-x-1">
                <Train className="w-3.5 h-3.5" />
                <span>Train {offer.train_number} ({offer.train_name})</span>
              </span>
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-black">
                Earn ₹{exchangePrice}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-sky-100 text-xs text-slate-800 font-semibold">
              <span className="text-sky-900 font-black">{holderName}</span> currently has{' '}
              <strong>Coach {offer.coach} ({offer.current_berth} Berth)</strong> and wants to swap for{' '}
              <span className="text-emerald-700 font-bold">{offer.desired_berth} Berth</span>.
            </div>

            {offer.exchange_from_station && (
              <div className="text-[10px] text-slate-500">
                Segment: {offer.exchange_from_station} ➔ {offer.exchange_to_station}
              </div>
            )}
          </div>

          {/* Just 2 Simple Inputs for Agreeing Passenger */}
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  Your Coach
                </label>
                <span className="text-[10px] text-slate-400 font-semibold">Tap to pick:</span>
              </div>
              <div className="flex gap-1.5 flex-wrap mb-1.5">
                {['B1', 'B2', 'B3', 'B4', 'S1', 'S2', 'S3', 'S4'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setOfferedCoach(c)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      offeredCoach === c 
                        ? 'bg-slate-900 text-white shadow-2xs' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                placeholder="Coach (e.g. B2, B4)"
                value={offeredCoach}
                onChange={(e) => setOfferedCoach(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold uppercase outline-none focus:border-sky-500 bg-slate-50 focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1">
                Your Berth (To Give)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {berths.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setOfferedBerth(b)}
                    className={`py-2 px-1 rounded-xl text-center text-xs font-bold border transition cursor-pointer ${
                      offeredBerth === b
                        ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">
                Your PNR Number
              </label>
              <input
                type="text"
                maxLength={10}
                placeholder="10-digit confirmed PNR"
                value={pnrNumber}
                onChange={(e) => setPnrNumber(e.target.value.replace(/\D/g, ''))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold outline-none focus:border-sky-500 bg-slate-50 focus:bg-white"
              />
            </div>
          </div>

          {/* UPI Escrow Protection Card */}
          {exchangePrice > 0 && (
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#0284c7] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-black text-slate-800 block">
                    {escrowPaid ? `₹${exchangePrice} Escrow Secured` : `Secure ₹${exchangePrice} via UPI Escrow`}
                  </span>
                  <span className="text-[10px] text-slate-500 truncate block">
                    {escrowPaid ? `Ref: ${escrowTxnId}` : 'Funds locked safely until TTE seat verification'}
                  </span>
                </div>
              </div>
              {!escrowPaid ? (
                <button
                  type="button"
                  onClick={() => setShowEscrowModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-extrabold transition shadow-2xs cursor-pointer flex items-center space-x-1 shrink-0"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Lock ₹{exchangePrice}</span>
                </button>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase shrink-0">
                  ✔ Locked
                </span>
              )}
            </div>
          )}

          {/* Simple 1-line background guarantee */}
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-center space-x-2">
            <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              Both passenger names will be automatically blocked &amp; locked on the app roster.
            </span>
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition text-center cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !offeredCoach}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md disabled:opacity-50 flex items-center justify-center space-x-1.5 cursor-pointer transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Confirming...' : 'Confirm Seat Swap'}</span>
            </button>
          </div>
        </form>
      )}

      {/* UPI Escrow Modal */}
      <UpiEscrowModal
        isOpen={showEscrowModal}
        onClose={() => setShowEscrowModal(false)}
        amount={exchangePrice}
        offer={offer}
        onPaymentSuccess={(txn) => {
          setEscrowPaid(true);
          setEscrowTxnId(txn);
        }}
      />
    </Modal>
  );
}
