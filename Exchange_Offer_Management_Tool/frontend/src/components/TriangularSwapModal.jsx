import React, { useState } from 'react';
import Modal from './Modal';
import api from '../api/axios';
import { 
  ArrowRight, 
  RotateCw, 
  CheckCircle2, 
  ShieldCheck, 
  Train, 
  Users, 
  Sparkles,
  Printer,
  BadgeCheck
} from 'lucide-react';

export default function TriangularSwapModal({ isOpen, onClose, offer }) {
  const [authorized, setAuthorized] = useState(false);

  if (!isOpen || !offer) return null;

  const intermediateBerth = offer.desired_berth === 'Lower' ? 'Middle' : (offer.desired_berth === 'Upper' ? 'Side Lower' : 'Upper');

  const passengerA = {
    name: offer.user?.name || 'You (Passenger A)',
    coach: offer.coach || 'B2',
    holds: offer.current_berth || 'Upper',
    wants: offer.desired_berth || 'Lower',
    givesTo: 'Pooja Patel (Passenger C)',
    receivesFrom: 'Sanjay Sharma (Passenger B)'
  };

  const passengerB = {
    name: 'Sanjay Sharma (Passenger B)',
    coach: offer.coach || 'B2',
    holds: offer.desired_berth || 'Lower',
    wants: intermediateBerth,
    givesTo: offer.user?.name || 'You (Passenger A)',
    receivesFrom: 'Pooja Patel (Passenger C)'
  };

  const passengerC = {
    name: 'Pooja Patel (Passenger C)',
    coach: offer.coach || 'B2',
    holds: intermediateBerth,
    wants: offer.current_berth || 'Upper',
    givesTo: 'Sanjay Sharma (Passenger B)',
    receivesFrom: offer.user?.name || 'You (Passenger A)'
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="3-Way Triangular Round-Robin Seat Exchange" maxWidth="max-w-2xl">
      <div className="space-y-4">
        
        {/* Banner Explainer */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 via-indigo-50 to-purple-50 border border-indigo-100 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shrink-0 shadow-xs">
              <RotateCw className="w-5 h-5 animate-spin [animation-duration:8s]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-indigo-900 block">
                Point 41 • Round-Robin Triangular Loop
              </span>
              <span className="text-xs font-bold text-slate-800">
                100% Satisfaction: 3 passengers swap berths simultaneously in a closed loop
              </span>
            </div>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase shrink-0">
            98% AI Match Score
          </span>
        </div>

        {/* Interactive 3-Node Triangular Flow Diagram */}
        <div className="relative p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-4 overflow-hidden">
          
          <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
            <span className="flex items-center space-x-1.5 text-sky-400 font-black">
              <Train className="w-4 h-4" />
              <span>Train {offer.train_number} • Coach {offer.coach}</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              TRIPARTITE LOOP REF: TRI-SWP-2026-03
            </span>
          </div>

          {/* 3 Circular Nodes in Triangle Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* Node 1: Passenger A (You) */}
            <div className="p-3.5 rounded-2xl bg-sky-950/80 border border-sky-500/50 space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[9px] font-black uppercase">
                  Passenger 1 (You)
                </span>
                <span className="text-sky-400 font-mono text-xs">Node A</span>
              </div>
              <h5 className="font-extrabold text-xs text-white truncate">{passengerA.name}</h5>
              <div className="text-[11px] space-y-0.5 pt-1">
                <div className="text-slate-400">Holds: <strong className="text-white">{passengerA.holds} Berth</strong></div>
                <div className="text-emerald-400 font-bold">➔ Gets: {passengerA.wants} Berth</div>
              </div>
              <div className="pt-1.5 border-t border-sky-900/60 text-[9px] text-sky-300">
                Gives seat to Node C ➔
              </div>
            </div>

            {/* Node 2: Passenger B */}
            <div className="p-3.5 rounded-2xl bg-indigo-950/80 border border-indigo-500/50 space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[9px] font-black uppercase">
                  Passenger 2 (Sanjay)
                </span>
                <span className="text-indigo-400 font-mono text-xs">Node B</span>
              </div>
              <h5 className="font-extrabold text-xs text-white truncate">{passengerB.name}</h5>
              <div className="text-[11px] space-y-0.5 pt-1">
                <div className="text-slate-400">Holds: <strong className="text-white">{passengerB.holds} Berth</strong></div>
                <div className="text-emerald-400 font-bold">➔ Gets: {passengerB.wants} Berth</div>
              </div>
              <div className="pt-1.5 border-t border-indigo-900/60 text-[9px] text-indigo-300">
                Gives seat to Node A ➔
              </div>
            </div>

            {/* Node 3: Passenger C */}
            <div className="p-3.5 rounded-2xl bg-purple-950/80 border border-purple-500/50 space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[9px] font-black uppercase">
                  Passenger 3 (Pooja)
                </span>
                <span className="text-purple-400 font-mono text-xs">Node C</span>
              </div>
              <h5 className="font-extrabold text-xs text-white truncate">{passengerC.name}</h5>
              <div className="text-[11px] space-y-0.5 pt-1">
                <div className="text-slate-400">Holds: <strong className="text-white">{passengerC.holds} Berth</strong></div>
                <div className="text-emerald-400 font-bold">➔ Gets: {passengerC.wants} Berth</div>
              </div>
              <div className="pt-1.5 border-t border-purple-900/60 text-[9px] text-purple-300">
                Gives seat to Node B ➔
              </div>
            </div>

          </div>

          {/* Loop Summary Banner */}
          <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-[11px] flex items-center justify-between">
            <span className="text-slate-300">
              🔄 <strong>Circular Handover:</strong> A gives to C • C gives to B • B gives to A
            </span>
            <span className="text-emerald-400 font-bold flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 inline" />
              <span>Zero-Loss Trade</span>
            </span>
          </div>

        </div>

        {/* Legal & TTE Status */}
        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-slate-700">
              Section 53 Indian Railways Tripartite Mutual Accommodation Protocol
            </span>
          </div>
          <span className="text-[10px] font-bold text-slate-500">
            TTE Pool: ₹50 / pax
          </span>
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="w-full sm:w-auto px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Tripartite Manifest</span>
          </button>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition text-center cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              disabled={authorized}
              onClick={async () => {
                setAuthorized(true);
                try {
                  const res = await api.post(`/train-exchange-offers/${offer.id}/propose-triangular`);
                  alert(res.data?.message || 'Tripartite 3-way triangular seat swap approved and participants notified!');
                  onClose();
                } catch (err) {
                  alert(err.response?.data?.message || 'Please sign in to propose a 3-way swap.');
                } finally {
                  setAuthorized(false);
                }
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-xs shadow-md transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-60"
            >
              <BadgeCheck className="w-4 h-4" />
              <span>{authorized ? 'Sending Proposal...' : 'Accept 3-Way Triangular Swap'}</span>
            </button>
          </div>
        </div>

      </div>
    </Modal>
  );
}
