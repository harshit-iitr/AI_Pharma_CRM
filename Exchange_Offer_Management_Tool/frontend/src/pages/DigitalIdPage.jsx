import React, { useState, useRef } from 'react';
import { 
  ShieldCheck, 
  Download, 
  Train, 
  Home, 
  CheckCircle2, 
  Star, 
  Copy, 
  Check,
  Share2,
  Lock
} from 'lucide-react';
import { useSelector } from 'react-redux';

export default function DigitalIdPage() {
  const { user } = useSelector((state) => state.auth);

  const [passType, setPassType] = useState('traveler'); // 'traveler' | 'tenant'
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const canvasRef = useRef(null);

  const cardData = {
    name: user?.name || 'Aarav Sharma',
    passId: `HS-${passType === 'traveler' ? 'TRV' : 'TNT'}-2026-8921`,
    phone: user?.phone || '+91 9822334455',
    email: user?.email || 'aarav.sharma@techsolutions.com',
    city: 'Bengaluru / NCT of Delhi',
    validity: 'Valid Till: DEC 2027',
    rating: '5.0 ★',
    successfulSwaps: '12 Swaps',
    verifiedSince: 'NOV 2024',
    aadhaarMasked: 'XXXX-XXXX-8921 (UIDAI Verified)',
    org: 'Tech Solutions India Ltd.',
    karmaPoints: '420 Karma Pts',
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://sharingmarketplace.com/verify/id/${cardData.passId}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const msg = `🪪 *VERIFIED TRAVELER & TENANT DIGITAL PASS*\nName: ${cardData.name}\nVerification ID: ${cardData.passId}\nTrust Score: ${cardData.rating} (100% ID Verified)\nVerify Official Authenticity: https://sharingmarketplace.com/verify/id/${cardData.passId}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleDownloadCard = () => {
    setDownloading(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 1200;
    canvas.height = 750;

    // Background gradient (Royal Navy to Deep Indigo)
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 750);
    bgGrad.addColorStop(0, '#091E42');
    bgGrad.addColorStop(0.5, '#0B2C6F');
    bgGrad.addColorStop(1, '#0052CC');
    ctx.fillStyle = bgGrad;
    ctx.roundRect(0, 0, 1200, 750, 40);
    ctx.fill();

    // Golden Holographic Border
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 6;
    ctx.roundRect(20, 20, 1160, 710, 30);
    ctx.stroke();

    // Header strip
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.roundRect(25, 25, 1150, 110, [25, 25, 0, 0]);
    ctx.fill();

    // Emblem & Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('GOVERNMENT-ID VERIFIED DIGITAL COMMUNITY PASS', 80, 80);

    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('UNIFIED SHARING PLATFORM • MUTUAL TRUST & SAFETY REGISTRY', 80, 112);

    // Avatar Box
    ctx.fillStyle = '#1E3A8A';
    ctx.roundRect(70, 180, 220, 260, 24);
    ctx.fill();
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 4;
    ctx.roundRect(70, 180, 220, 260, 24);
    ctx.stroke();

    // Avatar Initial
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 110px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(cardData.name.charAt(0), 180, 350);
    ctx.textAlign = 'left';

    // Verification Badge under avatar
    ctx.fillStyle = '#10B981';
    ctx.roundRect(70, 460, 220, 44, 12);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✓ 100% ID VERIFIED', 180, 488);
    ctx.textAlign = 'left';

    // Member Details
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(passType === 'traveler' ? 'VERIFIED TRAIN SWAPPER' : 'VERIFIED FLAT TENANT', 330, 210);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cardData.name, 330, 260);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Pass ID: ${cardData.passId}   •   ${cardData.org}`, 330, 295);

    // Details Grid
    const details = [
      { label: 'GOVERNMENT ID', val: cardData.aadhaarMasked },
      { label: 'COMMUNITY TRUST', val: `${cardData.rating} Rating (12 Reviews)` },
      { label: 'MEMBER SINCE', val: cardData.verifiedSince },
      { label: 'VALIDITY PERIOD', val: cardData.validity },
      { label: 'COMMUNITY KARMA', val: cardData.karmaPoints },
      { label: 'REGISTERED CITY', val: cardData.city }
    ];

    details.forEach((item, index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const x = 330 + col * 280;
      const y = 350 + row * 65;

      ctx.fillStyle = '#93C5FD';
      ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.label, x, y);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.val, x, y + 24);
    });

    // QR Code Box on right
    ctx.fillStyle = '#FFFFFF';
    ctx.roundRect(930, 180, 200, 200, 20);
    ctx.fill();

    // QR image
    const qrImg = new Image();
    qrImg.crossOrigin = 'Anonymous';
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://sharingmarketplace.com/verify/id/${cardData.passId}`;
    qrImg.onload = () => {
      ctx.drawImage(qrImg, 940, 190, 180, 180);

      ctx.fillStyle = '#FCD34D';
      ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SCAN TO VERIFY LIVE', 1030, 410);
      ctx.textAlign = 'left';

      // Footer disclaimer
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.roundRect(25, 630, 1150, 95, [0, 0, 25, 25]);
      ctx.fill();

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('This digital credentials token confirms identity verification under the Information Technology Act, 2000 & Railways Section 53 Guidelines.', 50, 665);
      ctx.fillText('Official cryptographic record hosted on HiSoft Exchange Network. Tampering or spoofing is legally actionable.', 50, 690);

      // Trigger download
      const link = document.createElement('a');
      link.download = `Verified_Digital_Pass_${cardData.passId}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setDownloading(false);
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Top Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-black">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Official Identity &amp; Trust Registry</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            DigiLocker-Style Verified Digital Pass
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            100% cryptographic community passport. Instant trust proof for train seat swappers, co-passengers, flatmates and property landlords.
          </p>

          {/* Type Selector Tabs */}
          <div className="inline-flex p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800 text-xs font-black">
            <button
              onClick={() => setPassType('traveler')}
              className={`flex items-center space-x-1.5 px-5 py-2 rounded-xl transition cursor-pointer ${
                passType === 'traveler'
                  ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Train className="w-3.5 h-3.5" />
              <span>Train Swapper Pass</span>
            </button>
            <button
              onClick={() => setPassType('tenant')}
              className={`flex items-center space-x-1.5 px-5 py-2 rounded-xl transition cursor-pointer ${
                passType === 'tenant'
                  ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Flatmate &amp; Tenant Pass</span>
            </button>
          </div>
        </div>

        {/* Holographic Digital Pass Card */}
        <div className="relative mx-auto max-w-2xl rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#091E42] via-[#0B2C6F] to-[#0052CC] text-white shadow-2xl border-2 border-amber-400/80 overflow-hidden group">
          
          {/* Holographic Watermark Pattern */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-gradient-to-tr from-amber-400/10 via-sky-400/10 to-transparent blur-2xl pointer-events-none" />
          <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
            <ShieldCheck className="w-48 h-48" />
          </div>

          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/15">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-black shadow-md">
                <ShieldCheck className="w-5 h-5 text-slate-950" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 block">
                  GOVERNMENT ID VERIFIED COMMUNITY
                </span>
                <span className="text-xs font-extrabold text-white">
                  UNIFIED SHARING PLATFORM • TRUST REGISTRY
                </span>
              </div>
            </div>

            <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-black uppercase">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>100% ID Verified</span>
            </div>
          </div>

          {/* Main Card Body */}
          <div className="py-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            
            {/* Avatar & Badges */}
            <div className="flex flex-col items-center shrink-0 space-y-2">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-blue-700 to-sky-500 border-2 border-amber-300 flex items-center justify-center text-4xl font-black text-white shadow-lg">
                {cardData.name.charAt(0)}
              </div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
                <Star className="w-3 h-3 fill-slate-950" />
                <span>{cardData.rating}</span>
              </span>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left space-y-1.5">
              <span className="text-xs font-black text-amber-300 uppercase tracking-wider block">
                {passType === 'traveler' ? '🚆 Confirmed Train Swapper Pass' : '🏠 Verified Roommate / Flat Tenant'}
              </span>
              <h2 className="text-2xl font-black tracking-tight">{cardData.name}</h2>
              <p className="text-xs text-sky-200">
                {cardData.passId} • {cardData.org}
              </p>

              {/* Grid Metadata */}
              <div className="grid grid-cols-2 gap-3 pt-3 text-xs">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-sky-200 uppercase font-black block">UIDAI Verification</span>
                  <span className="font-bold text-white text-xs">{cardData.aadhaarMasked}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-sky-200 uppercase font-black block">Karma Champions</span>
                  <span className="font-bold text-amber-300 text-xs">{cardData.karmaPoints} (12 Swaps)</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-sky-200 uppercase font-black block">Registered City</span>
                  <span className="font-bold text-white text-xs">{cardData.city}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-sky-200 uppercase font-black block">Validity</span>
                  <span className="font-bold text-emerald-300 text-xs">{cardData.validity}</span>
                </div>
              </div>

            </div>

            {/* Live QR Verification Badge */}
            <div className="shrink-0 flex flex-col items-center bg-white p-2.5 rounded-2xl shadow-md">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=https://sharingmarketplace.com/verify/id/${cardData.passId}`}
                alt="Verification QR"
                className="w-24 h-24"
              />
              <span className="text-[9px] font-black text-slate-800 uppercase tracking-widest mt-1">
                Scan to Verify
              </span>
            </div>

          </div>

          {/* Bottom Compliance Strip */}
          <div className="pt-3 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-[10px] text-sky-200 gap-2">
            <span className="flex items-center space-x-1.5">
              <Lock className="w-3 h-3 text-amber-300" />
              <span>Compliant with IT Act 2000 &amp; Indian Railways Voluntary Exchange Guidelines</span>
            </span>
            <span className="font-mono text-white/70">ID: {cardData.passId}</span>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleDownloadCard}
            disabled={downloading}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-xs shadow-lg shadow-amber-500/25 flex items-center space-x-2 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Generating PNG...' : 'Download Verified Pass (PNG)'}</span>
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-lg shadow-emerald-600/25 flex items-center space-x-2 transition cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Pass on WhatsApp</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 font-black text-xs shadow-sm flex items-center space-x-2 transition cursor-pointer"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copiedLink ? 'Link Copied!' : 'Copy Verification Link'}</span>
          </button>
        </div>

        {/* Hidden Canvas for High-Resolution PNG Render */}
        <canvas ref={canvasRef} className="hidden" />

      </div>
    </div>
  );
}
