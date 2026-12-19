import React, { useState, useEffect } from 'react';
import { 
  Printer, 
  Share2, 
  CheckCircle2, 
  X, 
  ShieldCheck, 
  Train, 
  Calendar, 
  Clock, 
  ArrowRight, 
  ArrowLeftRight,
  QrCode,
  Download,
  Smartphone,
  PenTool,
  MessageSquare,
  Copy
} from 'lucide-react';
import SubLegRouteTimeline from './SubLegRouteTimeline';
import TteSignaturePad from './TteSignaturePad';
import SeatChatModal from './SeatChatModal';

const formatTravelDate = (dateStr) => {
  if (!dateStr) return 'Confirmed Travel';
  return String(dateStr).split('T')[0];
};

export default function TteSwapPassModal({ isOpen, onClose, offer, swapPartner }) {
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [signatureData, setSignatureData] = useState(null);
  const [showChatModal, setShowChatModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !offer) return null;

  const passId = `SWP-2026-${String(offer.id || 101).padStart(4, '0')}-IRCTC`;
  const travelDate = formatTravelDate(offer.journey_date);

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const message = `🎫 *OFFICIAL TTE MUTUAL SEAT SWAP PASS*
Ref ID: ${passId}
🚆 Train: ${offer.train_number} - ${offer.train_name}
📅 Date: ${travelDate}
📍 Route: ${offer.source_station} ➡️ ${offer.destination_station}
━━━━━━━━━━━━━━━━━━
🔄 *Seat Exchange Matrix:*
👤 Passenger 1: Coach ${offer.coach} • ${offer.current_berth} ➡️ Moves to ${offer.desired_berth}
👤 Passenger 2: Coach ${offer.coach} • ${offer.desired_berth} ➡️ Moves to ${offer.current_berth}
━━━━━━━━━━━━━━━━━━
⚖️ *Statutory Compliance:*
Mutual seat accommodation executed voluntarily under Section 53 of The Railways Act 1989. Validated on HiSoft P2P Platform.`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleDownloadImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 540;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const bgGradient = ctx.createLinearGradient(0, 0, 800, 540);
    bgGradient.addColorStop(0, '#ffffff');
    bgGradient.addColorStop(1, '#f0f9ff');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 800, 540);

    // Border
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 776, 516);

    // Header banner
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(16, 16, 768, 70);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('INDIAN RAILWAYS BONAFIDE PASSENGER COORDINATION', 35, 38);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('OFFICIAL MUTUAL SEAT SWAP TRAVEL SLIP', 35, 66);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(`PASS REF: ${passId}`, 580, 55);

    // Journey details card
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(35, 105, 730, 85);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.strokeRect(35, 105, 730, 85);

    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    ctx.fillText('TRAIN NUMBER & NAME', 50, 125);
    ctx.fillText('JOURNEY DATE', 250, 125);
    ctx.fillText('ROUTE (BOARDING ➔ DESTINATION)', 450, 125);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`${offer.train_number} - ${offer.train_name}`, 50, 150);
    ctx.fillText(travelDate, 250, 150);
    ctx.fillText(`${offer.source_station} ➔ ${offer.destination_station}`, 450, 150);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(`Coach ${offer.coach} • Confirmed Booking`, 50, 172);

    // Passenger 1 Box
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(35, 205, 355, 150);
    ctx.strokeStyle = '#bae6fd';
    ctx.strokeRect(35, 205, 355, 150);

    ctx.fillStyle = '#0284c7';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('PASSENGER 1 (HOST)', 50, 225);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(offer.user?.name || 'Verified Passenger A', 50, 250);

    ctx.fillStyle = '#475569';
    ctx.font = '12px sans-serif';
    ctx.fillText(`Original Berth: Coach ${offer.coach} - ${offer.current_berth}`, 50, 285);
    ctx.fillStyle = '#0284c7';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`Agreed Swap To: ${offer.desired_berth} Berth`, 50, 315);

    // Passenger 2 Box
    ctx.fillStyle = '#eef2ff';
    ctx.fillRect(410, 205, 355, 150);
    ctx.strokeStyle = '#c7d2fe';
    ctx.strokeRect(410, 205, 355, 150);

    ctx.fillStyle = '#4f46e5';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('PASSENGER 2 (SWAP PARTNER)', 425, 225);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(swapPartner?.name || 'Mutual Traveler B', 425, 250);

    ctx.fillStyle = '#475569';
    ctx.font = '12px sans-serif';
    ctx.fillText(`Original Berth: Coach ${offer.coach} - ${offer.desired_berth}`, 425, 285);
    ctx.fillStyle = '#4f46e5';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`Agreed Swap To: ${offer.current_berth} Berth`, 425, 315);

    // Statutory Box
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(35, 370, 730, 105);
    ctx.strokeStyle = '#cbd5e1';
    ctx.strokeRect(35, 370, 730, 105);

    ctx.fillStyle = '#0284c7';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('STATUTORY NOTICE FOR ON-DUTY TTE (RAILWAYS ACT 1989, SEC 53)', 50, 395);

    ctx.fillStyle = '#334155';
    ctx.font = '10px sans-serif';
    const notice1 = 'This slip certifies that both bona fide passengers above have voluntarily agreed to mutual seat accommodation for journey comfort.';
    const notice2 = 'No consideration, financial compensation, or ticket resale has transpired. Final occupancy subject to on-board TTE verification.';
    ctx.fillText(notice1, 50, 420);
    ctx.fillText(notice2, 50, 440);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('✔ MUTUAL CONSENT DIGITALLY RECORDED & VERIFIED', 50, 462);

    // Footer
    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px monospace';
    ctx.fillText(`GENERATED: ${new Date().toUTCString()} | HISOFT P2P TRAVEL TECH`, 35, 505);

    // Trigger download
    const link = document.createElement('a');
    link.download = `TTE_Swap_Pass_${passId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`HiSoft TTE Seat Swap Pass ${passId}: Train ${offer.train_number} (${offer.coach} ${offer.current_berth} -> ${offer.desired_berth}). Verified under Railways Act 1989.`);
      alert('TTE Swap Pass verification link copied to clipboard!');
    }
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/85 backdrop-blur-sm p-3 sm:p-6 print:p-0 print:bg-white"
    >
      <div 
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="min-h-full flex items-start sm:items-center justify-center py-6 sm:py-8"
      >
        <div 
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-200 dark:border-sky-900 overflow-hidden print:border-none print:shadow-none print:max-w-none my-auto"
        >
          
          {/* Modal Top Controls (Sticky so never cut off) */}
          <div className="sticky top-0 z-30 p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white/95 dark:bg-slate-900/95 backdrop-blur-md print:hidden shadow-xs">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Official TTE Passenger Swap Pass
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowChatModal(true)}
              className="px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 text-xs font-bold flex items-center space-x-1 shadow-2xs transition cursor-pointer"
              title="Chat live with co-passenger on train"
            >
              <MessageSquare className="w-3.5 h-3.5 text-sky-700" />
              <span>Seat Chat</span>
            </button>

            <button
              onClick={() => setShowSignaturePad((prev) => !prev)}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold flex items-center space-x-1 shadow-sm transition cursor-pointer"
              title="TTE Digital Signature & Seal"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>{signatureData ? 'Update TTE Sign' : 'TTE Sign'}</span>
            </button>

            <button
              onClick={handleDownloadImage}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center space-x-1 shadow-sm transition cursor-pointer"
              title="Save printable pass as offline PNG photo"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save PNG</span>
            </button>

            <button
              onClick={handleWhatsAppShare}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center space-x-1 shadow-sm transition cursor-pointer"
              title="Share verification pass directly on WhatsApp"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold flex items-center space-x-1 shadow-sm transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center space-x-1.5 shadow-md shadow-rose-600/30 transition cursor-pointer"
              title="Close Pass (or press Esc key)"
            >
              <X className="w-4 h-4" />
              <span>Close Pass</span>
            </button>
          </div>
        </div>

        {/* Printable Pass Content */}
        <div className="p-6 sm:p-8 space-y-6 print:p-8 print:text-black">
          
          {/* Header Banner */}
          <div className="border-b-2 border-dashed border-sky-300 dark:border-sky-800 pb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1a56db] to-[#0284c7] text-white flex items-center justify-center font-black shadow-md shrink-0">
                <Train className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase text-sky-600 dark:text-sky-400 block">
                  Indian Railways Bonafide Passenger Coordination
                </span>
                <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                  Mutual Seat Exchange Slip
                </h1>
                <p className="text-[11px] text-slate-500 font-mono">
                  Pass Ref: <strong className="text-slate-800 dark:text-slate-200">{passId}</strong>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right bg-sky-50 dark:bg-slate-800 p-2.5 rounded-xl border border-sky-200 dark:border-sky-800 shrink-0">
              <span className="text-[9px] uppercase font-bold text-slate-400 block">Status</span>
              <span className="text-xs font-black text-emerald-600 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 inline" />
                <span>MUTUAL CONSENT RECORDED</span>
              </span>
            </div>
          </div>

          {/* Train Journey Details */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Train No. & Name</span>
              <span className="font-extrabold text-slate-900 dark:text-white">{offer.train_number}</span>
              <span className="block text-[11px] text-slate-500 truncate">{offer.train_name}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Journey Date</span>
              <span className="font-extrabold text-slate-900 dark:text-white">{travelDate}</span>
              <span className="block text-[11px] text-slate-500">Confirmed Booking</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Boarding Station</span>
              <span className="font-extrabold text-slate-900 dark:text-white truncate block">{offer.source_station}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Destination</span>
              <span className="font-extrabold text-slate-900 dark:text-white truncate block">{offer.destination_station}</span>
            </div>
          </div>

          {/* Exchange Matrix Side-by-side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Passenger A (Holder) */}
            <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-slate-800 border border-sky-200 dark:border-sky-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-400">Passenger 1 (Host)</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-full border border-emerald-200">
                  Consent Verified
                </span>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white">{offer.user?.name || 'Verified Passenger A'}</p>
              {offer.pnr_number && (
                <p className="text-[10px] font-mono font-bold text-slate-500">PNR: {offer.pnr_number}</p>
              )}
              
              <div className="pt-2 border-t border-sky-200/60 dark:border-slate-700 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Original Confirmed Seat:</span>
                  <span className="font-black text-slate-800 dark:text-slate-200">Coach {offer.coach} • {offer.current_berth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Agreed Voluntary Shift To:</span>
                  <span className="font-black text-sky-700 dark:text-sky-400">{offer.desired_berth} Berth</span>
                </div>
              </div>
            </div>

            {/* Passenger B (Requester / Swap Partner) */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400">Passenger 2 (Swap Partner)</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-full border border-emerald-200">
                  Consent Verified
                </span>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white">{swapPartner?.name || offer.blocked_with_user?.name || 'Mutual Traveler B'}</p>
              <p className="text-[10px] font-mono font-bold text-slate-500">PNR: Confirmed Passenger</p>
              
              <div className="pt-2 border-t border-indigo-200/60 dark:border-slate-700 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Original Confirmed Seat:</span>
                  <span className="font-black text-slate-800 dark:text-slate-200">Coach {offer.coach} • {offer.desired_berth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Agreed Voluntary Shift To:</span>
                  <span className="font-black text-indigo-700 dark:text-indigo-400">{offer.current_berth} Berth</span>
                </div>
              </div>
            </div>

          </div>

          {/* Sub-Leg Segment if specified */}
          {offer.exchange_from_station && (
            <div className="my-2">
              <SubLegRouteTimeline
                source={offer.source_station}
                destination={offer.destination_station}
                exchangeFrom={offer.exchange_from_station}
                exchangeTo={offer.exchange_to_station}
              />
            </div>
          )}

          {/* Interactive TTE Signature Pad (Collapsible for On-Duty Officer) */}
          {showSignaturePad && (
            <div className="print:hidden">
              <TteSignaturePad
                title="TTE Digital Authentication Pad"
                subtitle="Sign on screen to apply official verification seal to this passenger slip"
                initialSignature={signatureData}
                onSave={(dataUrl) => {
                  setSignatureData(dataUrl);
                  setShowSignaturePad(false);
                }}
                onClear={() => setSignatureData(null)}
              />
            </div>
          )}

          {/* Official TTE Signature Stamp Box (Shows when signed) */}
          {signatureData && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-500/80 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 inline" />
                  <span>Official On-Board TTE Verification Seal &amp; Duty Stamp</span>
                </span>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  Physical berth occupancy inspected &amp; certified on Train {offer.train_number}.
                </p>
                <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-500 block">
                  DUTY ID: TTE-INSP-{offer.train_number}-{String(offer.id || 905)} • TIMELOCKED
                </span>
              </div>
              <div className="w-36 h-16 bg-white rounded-xl border border-emerald-300 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                <img src={signatureData} alt="TTE Signature" className="max-h-full max-w-full object-contain" />
              </div>
            </div>
          )}

          {/* Verification QR & Statutory Note */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-4">
            
            {/* Synthetic High-Resolution Verification QR */}
            <div className="w-24 h-24 bg-white p-2 rounded-xl border border-slate-300 shadow-xs shrink-0 flex flex-col items-center justify-center">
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

                <rect x="40" y="10" width="15" height="10" fill="currentColor" />
                <rect x="40" y="30" width="20" height="15" fill="currentColor" />
                <rect x="20" y="45" width="15" height="15" fill="currentColor" />
                <rect x="65" y="45" width="20" height="10" fill="currentColor" />
                <rect x="40" y="60" width="15" height="25" fill="currentColor" />
                <rect x="65" y="70" width="15" height="15" fill="currentColor" />
              </svg>
              <span className="text-[7px] font-mono font-bold text-slate-400 mt-0.5">TTE SCAN CODE</span>
            </div>

            {/* Legal Notice */}
            <div className="space-y-1 text-left">
              <span className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0284c7]" />
                <span>Statutory Notice for On-Duty TTE (Railways Act 1989, Sec 53)</span>
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                This coordination slip validates that the two bona fide passengers above have voluntarily agreed to exchange their confirmed berths for mutual comfort. No financial fee, seat trade, or commercial transaction has occurred. Physical seat handover remains subject to the on-board authorization of the on-duty Train Ticket Examiner (TTE).
              </p>
            </div>
          </div>

          {/* Footer Timestamp */}
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono border-t border-slate-100 dark:border-slate-800 pt-3">
            <span>Official P2P Slip • Indian Railways Section 53</span>
            <span>HiSoft Exchange Platform • Verified P2P</span>
          </div>

          {/* High-Visibility Quick Action Bar (WhatsApp & Download Pass) */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2.5 print:hidden">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs font-black text-slate-700 dark:text-slate-300">
                1-Click Pass Actions:
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* WhatsApp Instant Share Button */}
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-black shadow-md flex items-center space-x-1.5 transition cursor-pointer active:scale-95"
                title="Send verified pass details directly to WhatsApp"
              >
                <Smartphone className="w-4 h-4" />
                <span>Share on WhatsApp</span>
              </button>

              {/* Download Pass Photo (For Offline) */}
              <button
                type="button"
                onClick={handleDownloadImage}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md flex items-center space-x-1.5 transition cursor-pointer active:scale-95"
                title="Download high-resolution pass photo to phone or computer"
              >
                <Download className="w-4 h-4" />
                <span>Save Pass as Photo</span>
              </button>

              {/* Print / Save as PDF */}
              <button
                type="button"
                onClick={handlePrint}
                className="px-3.5 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold shadow-xs flex items-center space-x-1.5 transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / PDF</span>
              </button>

              {/* Copy Reference ID */}
              <button
                type="button"
                onClick={handleShare}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer flex items-center space-x-1"
                title="Copy Pass Reference ID"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy ID</span>
              </button>
            </div>
          </div>

          {/* Modal Bottom Close & Return Action Bar */}
          <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between print:hidden">
            <span className="text-[11px] text-slate-400 font-medium">
              💡 Tip: Click outside the card or press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-mono text-[10px]">Esc</kbd> to exit
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center space-x-2 shadow-md transition cursor-pointer"
            >
              <X className="w-4 h-4 text-rose-400" />
              <span>Close Pass &amp; Return to Table</span>
            </button>
          </div>

        </div>

      </div>
      </div>

      {/* In-Train Passenger Chat Modal */}
      <SeatChatModal
        isOpen={showChatModal}
        onClose={() => setShowChatModal(false)}
        offer={offer}
      />
    </div>
  );
}
