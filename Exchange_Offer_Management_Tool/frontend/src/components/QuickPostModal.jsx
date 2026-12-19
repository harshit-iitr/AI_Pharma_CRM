import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingBag, Train, Building2, LogIn, ArrowRight } from 'lucide-react';
import Modal from './Modal';
import PostBuySellModal from './PostBuySellModal';
import PostRentAdModal from './PostRentAdModal';
import CreateTrainOfferModal from './CreateTrainOfferModal';

export default function QuickPostModal({ isOpen, onClose }) {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [activeType, setActiveType] = useState(null); // 'buy-sell' | 'train' | 'rent'

  const handleSelect = (type) => {
    if (!isAuthenticated) {
      onClose();
      navigate('/login');
      return;
    }
    setActiveType(type);
  };

  const handleSubClose = () => {
    setActiveType(null);
    onClose();
  };

  if (activeType === 'buy-sell') {
    return (
      <PostBuySellModal
        isOpen={true}
        onClose={handleSubClose}
        onSuccess={() => {
          handleSubClose();
          navigate('/buy-sell');
        }}
      />
    );
  }

  if (activeType === 'rent') {
    return (
      <PostRentAdModal
        isOpen={true}
        onClose={handleSubClose}
        onSuccess={() => {
          handleSubClose();
          navigate('/flats');
        }}
      />
    );
  }

  if (activeType === 'train') {
    return (
      <CreateTrainOfferModal
        isOpen={true}
        onClose={handleSubClose}
        onSuccess={() => {
          handleSubClose();
          navigate('/trains');
        }}
      />
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="What would you like to post?" maxWidth="max-w-xl">
      <div className="space-y-3">
        {!isAuthenticated && (
          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-sky-900">
              Sign in (1 click) to publish your ad or berth offer.
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/login');
              }}
              className="px-3.5 py-1.5 rounded-xl bg-[#0284c7] text-white text-xs font-black inline-flex items-center space-x-1 shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => handleSelect('buy-sell')}
          className="w-full p-4 rounded-2xl border border-amber-200 bg-amber-50/70 hover:bg-amber-100/80 transition flex items-center justify-between gap-4 text-left cursor-pointer group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900">Sell Used Item (OLX Style)</div>
              <div className="text-xs text-slate-600">Mobile, Laptop, Bike, Furniture, Home Appliances</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-800 group-hover:translate-x-1 transition-transform shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => handleSelect('train')}
          className="w-full p-4 rounded-2xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 transition flex items-center justify-between gap-4 text-left cursor-pointer group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Train className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900">Swap Train Seat</div>
              <div className="text-xs text-slate-600">Exchange Upper/Middle berth for Lower or Side Lower</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-blue-700 group-hover:translate-x-1 transition-transform shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => handleSelect('rent')}
          className="w-full p-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/80 transition flex items-center justify-between gap-4 text-left cursor-pointer group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900">Rent Flat, Room, PG or Office</div>
              <div className="text-xs text-slate-600">Zero brokerage direct owner rental listing</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-1 transition-transform shrink-0" />
        </button>
      </div>
    </Modal>
  );
}
