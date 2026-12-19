import React from 'react';
import { Download, Smartphone, X, Trophy } from 'lucide-react';

export default function StoryCardModal({ 
  isOpen, 
  onClose, 
  trainNumber = '12951', 
  trainName = 'Mumbai Tejas Rajdhani Express',
  coach = 'B4',
  berth = '21 (Lower Berth)',
  route = 'New Delhi ➔ Mumbai Central',
  userName = 'Aarav Sharma'
}) {
  if (!isOpen) return null;

  const handleDownloadStory = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background Gradient (Deep Navy to Royal Blue to Gold)
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
    gradient.addColorStop(0, '#090d16');
    gradient.addColorStop(0.5, '#0c2340');
    gradient.addColorStop(1, '#02182b');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1920);

    // Golden Accent Border
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 14;
    ctx.strokeRect(40, 40, 1000, 1840);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 4;
    ctx.strokeRect(60, 60, 960, 1800);

    // Top Platform Brand Tag
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('UNIFIED SHARING MARKETPLACE • HISOFT', 540, 180);

    // Decorative Icon Circle
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(540, 320, 70, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText('🚆', 540, 345);

    // Main Celebration Title
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 68px sans-serif';
    ctx.fillText('BERTH SWAP CONFIRMED!', 540, 470);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText('Mutual Passenger Coordination • Sec 53 Indian Railways', 540, 540);

    // Central Card Box
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.fillRect(100, 620, 880, 680);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 3;
    ctx.strokeRect(100, 620, 880, 680);

    // Train Details inside card
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('TRAIN JOURNEY', 540, 690);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 52px sans-serif';
    ctx.fillText(`${trainNumber} - ${trainName}`, 540, 760);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(route, 540, 830);

    // Dividing Line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.moveTo(180, 890);
    ctx.lineTo(900, 890);
    ctx.stroke();

    // Secured Berth Highlights
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('SECURED BERTH ACCOMMODATION', 540, 960);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 64px sans-serif';
    ctx.fillText(`COACH ${coach} • BERTH ${berth}`, 540, 1040);

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('✓ 100% Voluntary Passenger Agreement', 540, 1120);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'italic 28px sans-serif';
    ctx.fillText(`Coordinated by ${userName}`, 540, 1200);

    // Footer Badges
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px sans-serif';
    ctx.fillText('Travel In Comfort • Zero Agency Fees', 540, 1420);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('Find your co-passenger swap at sharingmarketplace.com', 540, 1490);

    // Download trigger
    const link = document.createElement('a');
    link.download = `Story_Train_${trainNumber}_BerthSwap.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleShareWhatsAppStatus = () => {
    const text = `🎉 *BERTH SWAP CONFIRMED!*
I just coordinated a voluntary berth exchange for Train *${trainNumber} (${trainName})* on Coach *${coach}* (${berth}).
Traveled comfortably without broker fees on HiSoft Unified Sharing Marketplace!`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-sm bg-slate-900 text-white rounded-3xl shadow-2xl border border-amber-500/40 p-6 space-y-5 text-center">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-full text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-500 text-slate-900 flex items-center justify-center mx-auto shadow-md">
          <Trophy className="w-6 h-6" />
        </div>

        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block">
            9:16 Social Story Poster
          </span>
          <h3 className="text-lg font-black text-white">
            Share Your Journey Success
          </h3>
          <p className="text-xs text-slate-400">
            Generate a full HD (1080x1920) mobile story to share on Instagram &amp; WhatsApp!
          </p>
        </div>

        {/* Live Story Preview Card (9:16 aspect ratio box) */}
        <div className="w-full aspect-[9/16] max-h-64 rounded-2xl bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border-2 border-amber-400/50 p-4 flex flex-col justify-between mx-auto shadow-inner text-left">
          <div className="space-y-1">
            <span className="text-[8px] font-black uppercase text-sky-400 block">Unified Sharing</span>
            <strong className="text-xs font-black text-white block">BERTH SWAP CONFIRMED!</strong>
            <span className="text-[9px] text-amber-300 block">{trainNumber} {trainName}</span>
          </div>

          <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-center space-y-0.5">
            <span className="text-[8px] text-slate-400 uppercase font-bold block">Secured Accommodation</span>
            <div className="text-xs font-black text-amber-400">Coach {coach} • {berth}</div>
          </div>

          <div className="text-center text-[8px] text-slate-400">
            Verified on HiSoft Sharing Platform
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={handleDownloadStory}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-black text-xs shadow-md flex items-center justify-center space-x-1.5 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download 9:16 Story Poster (PNG)</span>
          </button>

          <button
            onClick={handleShareWhatsAppStatus}
            className="w-full py-2 rounded-xl border border-emerald-500/50 hover:bg-emerald-950/40 text-emerald-400 font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Post to WhatsApp Status</span>
          </button>
        </div>

      </div>
    </div>
  );
}
