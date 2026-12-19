import React, { useState } from 'react';
import { Award, Download, Smartphone, X } from 'lucide-react';

export default function KarmaCertificateModal({ isOpen, onClose, userName, trainDetails }) {
  const [certId] = useState(() => `KARMA-2026-${Math.random().toString(36).substring(2, 6).toUpperCase()}`);

  if (!isOpen) return null;

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 540;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 800, 540);

    // Golden border
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 6;
    ctx.strokeRect(16, 16, 768, 508);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 752, 492);

    // Title
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INDIAN RAILWAYS BONAFIDE PASSENGER RECOGNITION', 400, 70);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px serif';
    ctx.fillText('GOOD SAMARITAN KARMA CERTIFICATE', 400, 115);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'italic 14px serif';
    ctx.fillText('This certificate of community kindness is honorably conferred upon:', 400, 160);

    // Name
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(userName || 'Kind Co-Traveler', 400, 215);

    // Citation
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '13px sans-serif';
    ctx.fillText(`For voluntarily offering mutual seat accommodation to a senior citizen / medical passenger`, 400, 270);
    ctx.fillText(`on Train ${trainDetails?.train_number || '12951'} (${trainDetails?.train_name || 'Express'}), Coach ${trainDetails?.coach || 'B4'}.`, 400, 295);

    // Statutory Note
    ctx.fillStyle = '#64748b';
    ctx.font = '11px sans-serif';
    ctx.fillText('Complies with Indian Railways Act 1989 Section 53 (Mutual Passenger Assistance).', 400, 350);

    // Golden Seal
    ctx.beginPath();
    ctx.arc(400, 420, 35, 0, Math.PI * 2);
    ctx.fillStyle = '#d97706';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('★ KARMA ★', 400, 418);
    ctx.fillText('CHAMPION', 400, 430);

    // Footer
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText(`CERTIFICATE ID: ${certId} • HISOFT P2P TRAVEL NETWORK`, 400, 490);

    const link = document.createElement('a');
    link.download = `Karma_Champion_${userName?.replace(/\s+/g, '_') || 'Traveler'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleShare = () => {
    const text = `🏆 *PROUD GOOD SAMARITAN PASSENGER RECOGNITION*
Certificate Ref: ${certId}
I just completed a voluntary seat accommodation swap for an elderly/senior traveler on Train ${trainDetails?.train_number}!
Making train journeys kinder with HiSoft P2P.`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border-2 border-amber-500/80 shadow-2xl text-center space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-400 text-amber-400 flex items-center justify-center shadow-lg">
          <Award className="w-9 h-9" />
        </div>

        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block mb-1">
            Indian Railways Bonafide Passenger Assistance
          </span>
          <h3 className="text-xl font-black text-white font-serif">
            Good Samaritan Karma Champion!
          </h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Thank you for offering your lower berth to an elderly or medical passenger. Your selfless gesture exemplifies the spirit of mutual Indian travel camaraderie.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-amber-500/30 text-xs space-y-1">
          <div className="flex justify-between text-slate-400">
            <span>Honoree:</span>
            <strong className="text-amber-300">{userName || 'Kind Co-Traveler'}</strong>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Train Journey:</span>
            <span className="text-slate-200">{trainDetails?.train_number} ({trainDetails?.coach})</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Recognition ID:</span>
            <span className="font-mono text-[10px] text-amber-400">{certId}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 pt-2">
          <button
            onClick={handleDownload}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs shadow-md shadow-amber-500/25 flex items-center justify-center space-x-1.5 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG Certificate</span>
          </button>
          <button
            onClick={handleShare}
            className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer"
          >
            <Smartphone className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
