import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import api from '../api/axios';
import { Send, CheckCircle2 } from 'lucide-react';
import { isBuySellListing } from '../utils/marketplaceHelpers';

export default function EnquiryModal({ isOpen, onClose, listing, onSuccess, defaultMessage = '' }) {
  const isBuySell = isBuySellListing(listing);
  const [message, setMessage] = useState(defaultMessage);
  const [moveInDate, setMoveInDate] = useState('');
  const [budgetOffered, setBudgetOffered] = useState(listing?.price || '');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setMessage(defaultMessage || '');
      setBudgetOffered(listing?.price || '');
    }
  }, [isOpen, defaultMessage, listing?.price]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await api.post(`/listings/${listing.id}/enquiries`, {
        message,
        move_in_date: moveInDate || null,
        budget_offered: budgetOffered || listing.price,
      });

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setMessage('');
        onClose();
        if (onSuccess) onSuccess();
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit enquiry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${isBuySell ? 'Make an Offer for' : 'Enquire About'}: ${listing?.title?.slice(0, 30)}...`}
    >
      {success ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
          <h4 className="text-lg font-bold text-slate-800">{isBuySell ? 'Offer Sent to Seller!' : 'Enquiry Sent!'}</h4>
          <p className="text-xs text-slate-500">
            {isBuySell
              ? 'The seller has been notified of your offer and can accept or start a direct chat with you.'
              : 'The property owner has been notified and can shortlist or start a direct chat with you.'}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-xs font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              {isBuySell ? 'Your Message to Seller *' : 'Introduction & Question *'}
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isBuySell
                  ? 'Hi, is this item still available? Would you accept my offer price for pickup today?'
                  : "Hi, I am interested in this stay. I'd like to ask about..."
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm outline-none transition-all"
            />
          </div>

          <div className={`grid ${isBuySell ? 'grid-cols-1' : 'grid-cols-2'} gap-3`}>
            {!isBuySell && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Expected Move-in
                </label>
                <input
                  type="date"
                  value={moveInDate}
                  onChange={(e) => setMoveInDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm outline-none transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                {isBuySell ? 'Your Offer Price (₹)' : 'Budget (₹/mo)'}
              </label>
              <input
                type="number"
                value={budgetOffered}
                onChange={(e) => setBudgetOffered(e.target.value)}
                placeholder={listing?.price}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm font-bold outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-sky-500/20 transition-all flex items-center space-x-1.5 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? 'Submitting...' : isBuySell ? 'Send Offer' : 'Send Enquiry'}</span>
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
