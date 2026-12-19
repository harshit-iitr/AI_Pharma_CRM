import React, { useState } from 'react';
import Modal from './Modal';
import { 
  ShieldCheck, 
  IndianRupee, 
  CheckCircle2, 
  QrCode, 
  Lock, 
  Smartphone, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function UpiEscrowModal({ 
  isOpen, 
  onClose, 
  amount = 200, 
  offer, 
  onPaymentSuccess 
}) {
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [selectedApp, setSelectedApp] = useState('gpay');

  if (!isOpen || !offer) return null;

  const txnId = `UPI-ESCROW-${offer.id || 905}-${Date.now().toString().slice(-6)}`;

  const handleSimulatePayment = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
      setTimeout(() => {
        if (onPaymentSuccess) onPaymentSuccess(txnId);
        onClose();
        setPaid(false);
      }, 1500);
    }, 1200);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Secure UPI Seat Swap Escrow" maxWidth="max-w-md">
      {paid ? (
        <div className="py-8 text-center space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-9 h-9 animate-bounce" />
          </div>
          <h3 className="text-lg font-black text-slate-800">₹{amount} Locked in Safe Escrow!</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Payment verified. Ref: <strong className="font-mono text-slate-700">{txnId}</strong>.
            Funds will only be released after TTE verifies physical berth occupancy.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          
          {/* Escrow Guarantee Banner */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0284c7] text-white flex items-center justify-center font-black shrink-0 shadow-xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-wider text-sky-800 block">
                  100% Protected Escrow
                </span>
                <span className="text-xs font-bold text-slate-700">
                  Voluntary IRCTC Seat Guarantee
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Amount to Lock</span>
              <span className="text-base font-black text-[#0284c7] flex items-center justify-end">
                <IndianRupee className="w-4 h-4 mr-0.5" />
                <span>{amount}</span>
              </span>
            </div>
          </div>

          {/* Synthetic Dynamic UPI QR Code */}
          <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center space-y-2">
            <div className="w-44 h-44 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center relative">
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900">
                <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                <rect x="5" y="5" width="20" height="20" fill="white" />
                <rect x="10" y="10" width="10" height="10" fill="currentColor" />
                
                <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                <rect x="75" y="5" width="20" height="20" fill="white" />
                <rect x="80" y="10" width="10" height="10" fill="currentColor" />

                <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                <rect x="5" y="75" width="20" height="20" fill="white" />
                <rect x="10" y="80" width="10" height="10" fill="currentColor" />

                <rect x="38" y="12" width="14" height="8" fill="currentColor" />
                <rect x="42" y="28" width="18" height="12" fill="currentColor" />
                <rect x="18" y="44" width="12" height="14" fill="currentColor" />
                <rect x="62" y="44" width="18" height="10" fill="currentColor" />
                <rect x="38" y="58" width="14" height="20" fill="currentColor" />
                <rect x="62" y="68" width="14" height="14" fill="currentColor" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-300 text-[9px] font-black font-mono shadow-xs">
                  UPI • ESCROW
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 font-semibold text-center">
              Scan with any UPI App: GPay, PhonePe, Paytm, or BHIM
            </p>
          </div>

          {/* Supported UPI Apps Pills */}
          <div className="grid grid-cols-4 gap-1.5 text-center">
            {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
              <button
                key={app}
                type="button"
                onClick={() => setSelectedApp(app.toLowerCase())}
                className={`py-1.5 px-1 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  selectedApp === app.toLowerCase()
                    ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {app}
              </button>
            ))}
          </div>

          {/* Escrow Rule Note */}
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[10px] text-slate-600 space-y-1">
            <div className="flex items-center space-x-1 font-bold text-slate-800">
              <Lock className="w-3 h-3 text-[#0284c7]" />
              <span>Escrow Protection Rules:</span>
            </div>
            <p>
              1. Your ₹{amount} is held in bank escrow. Not paid directly to the co-traveler yet.<br />
              2. Money is released only after you meet on the train and TTE verifies the seat exchange.<br />
              3. If train is cancelled or swap is declined, 100% refund is credited back immediately.
            </p>
          </div>

          {/* 1-Click Simulate Button */}
          <div className="pt-1 space-y-2">
            <button
              type="button"
              onClick={handleSimulatePayment}
              disabled={paying}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              <Smartphone className="w-4 h-4" />
              <span>{paying ? 'Verifying UPI Payment...' : `Lock ₹${amount} in Escrow (Simulate)`}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 text-slate-500 hover:text-slate-800 font-bold text-xs transition cursor-pointer"
            >
              Cancel &amp; Pay Later
            </button>
          </div>

        </div>
      )}
    </Modal>
  );
}
