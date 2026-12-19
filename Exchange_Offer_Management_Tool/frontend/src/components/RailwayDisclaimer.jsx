import React, { useState } from 'react';
import { ShieldCheck, ChevronDown, ChevronUp, Info } from 'lucide-react';

export default function RailwayDisclaimer({ compact = false }) {
  const [expanded, setExpanded] = useState(false);

  if (compact) {
    return (
      <div className="bg-sky-50/80 border border-sky-200/80 rounded-xl p-3 flex items-center space-x-2.5 text-xs text-slate-700">
        <Info className="w-4 h-4 text-sky-600 shrink-0" />
        <p className="flex-1 text-[11px] leading-relaxed">
          <strong className="text-slate-900">Railway Compliance Notice:</strong> Voluntary passenger seat swap coordination only. Swaps require mutual agreement and On-Duty TTE authorization aboard the train. No fees or seat sales.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-3.5 shadow-2xs transition-all duration-200">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center space-x-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0369a1] border border-sky-100 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-xs text-slate-900 block">
              Indian Railways Act, 1989 Statutory Notice:
            </span>
            <span className="text-[11px] text-slate-500 font-normal block truncate">
              Free voluntary passenger coordination only. No paid seat sales or PNR disclosures.
            </span>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          type="button"
          className="text-xs font-semibold text-[#0369a1] hover:bg-sky-100 flex items-center space-x-1 shrink-0 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 transition cursor-pointer"
        >
          <span>{expanded ? 'Hide Guidelines' : 'View Guidelines'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-sky-100 text-xs text-slate-600 space-y-1.5 animate-in fade-in duration-150">
          <p className="text-[11px] text-slate-700 leading-relaxed">
            Unified Sharing Marketplace operates exclusively as a peer-to-peer coordination forum to connect confirmed ticket holders travelling on the same train who voluntarily wish to explore mutual berth adjustments (e.g. senior citizens or families seeking lower berths).
          </p>
          <ul className="text-[11px] text-slate-600 list-disc list-inside space-y-0.5 pl-1">
            <li><strong>Strict Non-Commercial Policy:</strong> No berth auctions, monetary trades, or paid exchange priority are permitted.</li>
            <li><strong>Privacy Guaranteed:</strong> Full PNR numbers and complete ticket details are never publicly revealed.</li>
            <li><strong>Railway Authority:</strong> Physical seat swaps aboard the train must always be conducted with mutual consent and subject to the discretion of the On-Duty Train Ticket Examiner (TTE).</li>
          </ul>
        </div>
      )}
    </div>
  );
}
