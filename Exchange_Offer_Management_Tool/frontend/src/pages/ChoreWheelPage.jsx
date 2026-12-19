import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCw, 
  Share2, 
  Users, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  Award,
  BellRing
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUtilityRecord } from '../hooks/useUtilityRecord';

const DEFAULT_CHORES = [
  { id: 1, name: 'Dishes & Kitchen Sink 🧼', emoji: '🍽️', color: '#38bdf8' },
  { id: 2, name: 'Trash & Wet Waste Bin 🗑️', emoji: '🚮', color: '#4ade80' },
  { id: 3, name: 'Grocery & Milk Run 🥛', emoji: '🛒', color: '#fbbf24' },
  { id: 4, name: 'Bathroom & Washbasin Deep Clean 🚿', emoji: '🧽', color: '#f87171' },
  { id: 5, name: 'Living Room Sweeping / Mopping 🧹', emoji: '✨', color: '#a855f7' },
  { id: 6, name: 'Electricity / Wi-Fi Bill Payment 💡', emoji: '⚡', color: '#f472b6' }
];

const DEFAULT_ROOMMATES = [
  'Aarav Sharma',
  'Rohan Verma',
  'Priya Patel'
];

export default function ChoreWheelPage() {
  const [roommates, setRoommates] = useState(DEFAULT_ROOMMATES);
  const [newRoommate, setNewRoommate] = useState('');
  const [chores] = useState(DEFAULT_CHORES);
  
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedResult, setSelectedResult] = useState(null);
  const [assignedRoommate, setAssignedRoommate] = useState('');

  const { saveUtility } = useUtilityRecord('chore_wheel', 'Flatmate Chore Wheel Roster', (d) => {
    if (Array.isArray(d.roommates) && d.roommates.length >= 2) {
      setRoommates(d.roommates);
    }
  });

  const handleAddRoommate = (e) => {
    e.preventDefault();
    if (!newRoommate.trim()) return;
    if (roommates.length >= 8) {
      alert('Maximum 8 flatmates allowed on the wheel.');
      return;
    }
    const updated = [...roommates, newRoommate.trim()];
    setRoommates(updated);
    setNewRoommate('');
    saveUtility({ roommates: updated });
  };

  const handleRemoveRoommate = (indexToRemove) => {
    if (roommates.length <= 2) {
      alert('At least 2 flatmates are required to spin.');
      return;
    }
    const updated = roommates.filter((_, idx) => idx !== indexToRemove);
    setRoommates(updated);
    saveUtility({ roommates: updated });
  };

  const spinWheel = () => {
    if (spinning || roommates.length < 2) return;
    setSpinning(true);
    setSelectedResult(null);

    // Pick random chore & random roommate
    const randomChoreIndex = Math.floor(Math.random() * chores.length);
    const randomRoommate = roommates[Math.floor(Math.random() * roommates.length)];
    
    // Calculate rotation: 5 to 8 full spins (360 * 6) + sector offset
    const sliceAngle = 360 / chores.length;
    const extraRounds = 360 * (5 + Math.floor(Math.random() * 3));
    // Invert because wheel spins clockwise and pointer is at top (270 deg)
    const targetSectorAngle = (chores.length - randomChoreIndex - 0.5) * sliceAngle;
    const newTotalRotation = rotation + extraRounds + (targetSectorAngle - (rotation % 360));

    setRotation(newTotalRotation);

    setTimeout(() => {
      setSpinning(false);
      setSelectedResult(chores[randomChoreIndex]);
      setAssignedRoommate(randomRoommate);
    }, 4000);
  };

  const handleSendWhatsAppNotice = () => {
    if (!selectedResult || !assignedRoommate) return;

    const message = `🚨 *OFFICIAL FLAT CHORE WHEEL ASSIGNMENT* 🚨
━━━━━━━━━━━━━━━━━━━━
🏠 *Premises:* Shared Flat Co-Living
📅 *Date:* ${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}

🎯 *Assigned Flatmate:* *${assignedRoommate}*
🧹 *Today's Mandatory Duty:* *${selectedResult.name}*
━━━━━━━━━━━━━━━━━━━━
⚠️ *Rule:* Please finish this task today before 10:00 PM. No excuses! 🤝
Spin generated via HiSoft Roommate Chore Wheel: https://unifiedsharing.in/chore-wheel`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Zero-Dispute Flatmate Harmony Tool</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Roommate Chore &amp; Duty Wheel
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            End the daily arguments over who cleans dishes, takes out garbage, or buys groceries. Spin the wheel to impartially assign daily chores with 1-click WhatsApp reminders!
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Spin Wheel */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col items-center">
            
            {/* Wheel Container */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 my-4">
              
              {/* Pointer at the Top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[28px] border-t-rose-500 filter drop-shadow-md" />

              {/* The Rotating Wheel SVG */}
              <div 
                className="w-full h-full rounded-full shadow-2xl transition-transform duration-[4000ms] ease-[cubic-bezier(0.15,0.9,0.2,1)]"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full rounded-full overflow-hidden">
                  {chores.map((chore, index) => {
                    const sliceAngle = 360 / chores.length;
                    const startAngle = index * sliceAngle;
                    const endAngle = (index + 1) * sliceAngle;
                    
                    const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                    const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
                    const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
                    const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);

                    const textAngle = startAngle + sliceAngle / 2;
                    const textX = 50 + 32 * Math.cos((Math.PI * textAngle) / 180);
                    const textY = 50 + 32 * Math.sin((Math.PI * textAngle) / 180);

                    return (
                      <g key={chore.id}>
                        <path
                          d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                          fill={chore.color}
                          stroke="#ffffff"
                          strokeWidth="0.8"
                        />
                        <text
                          x={textX}
                          y={textY}
                          fill="#0f172a"
                          fontSize="6.5"
                          fontWeight="bold"
                          textAnchor="middle"
                          dominantBaseline="central"
                          transform={`rotate(${textAngle + 90}, ${textX}, ${textY})`}
                        >
                          {chore.emoji}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Center Hub Button */}
              <button
                type="button"
                onClick={spinWheel}
                disabled={spinning}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-sm uppercase shadow-2xl flex flex-col items-center justify-center hover:scale-105 active:scale-95 transition disabled:opacity-50 cursor-pointer z-10 border-4 border-white dark:border-slate-800"
              >
                <RotateCw className={`w-5 h-5 mb-0.5 ${spinning ? 'animate-spin' : ''}`} />
                <span>{spinning ? 'SPIN' : 'SPIN!'}</span>
              </button>

            </div>

            {/* Spin CTA Button */}
            <button
              type="button"
              onClick={spinWheel}
              disabled={spinning}
              className="w-full max-w-sm mt-4 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-black text-sm shadow-xl shadow-orange-500/25 flex items-center justify-center space-x-2 transition disabled:opacity-50 cursor-pointer"
            >
              <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
              <span>{spinning ? 'Wheel is spinning...' : 'Spin for Random Chore & Flatmate!'}</span>
            </button>

            {/* Spin Result Banner */}
            {selectedResult && (
              <div className="w-full mt-6 p-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl animate-in fade-in zoom-in-95 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-100 flex items-center space-x-1.5">
                    <Award className="w-4 h-4" />
                    <span>Selected By Fate</span>
                  </span>
                  <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-bold">Today</span>
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black">{assignedRoommate}</span>
                  <span className="text-sm text-emerald-100">gets</span>
                </div>

                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md text-base font-extrabold flex items-center space-x-2">
                  <span>{selectedResult.emoji}</span>
                  <span>{selectedResult.name}</span>
                </div>

                <button
                  type="button"
                  onClick={handleSendWhatsAppNotice}
                  className="w-full py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 font-black text-xs flex items-center justify-center space-x-2 shadow-md transition cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-emerald-600" />
                  <span>Send WhatsApp Duty Alert to {assignedRoommate}</span>
                </button>
              </div>
            )}

          </div>

          {/* Right Column: Flatmates & Rules Settings */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Flatmate Roster Manager */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-800 dark:text-white flex items-center space-x-2">
                  <Users className="w-4 h-4 text-sky-500" />
                  <span>Flatmate Roster ({roommates.length})</span>
                </h3>
                <span className="text-xs text-slate-400">Min 2, Max 8</span>
              </div>

              {/* Add Roommate Input */}
              <form onSubmit={handleAddRoommate} className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Add flatmate name (e.g. Vikram)..."
                  value={newRoommate}
                  onChange={(e) => setNewRoommate(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-sky-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl hisoft-btn-primary text-xs font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </form>

              {/* Roommate Chips */}
              <div className="space-y-2">
                {roommates.map((name, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-[10px]">
                        {name[0]}
                      </div>
                      <span className="font-bold text-slate-800 dark:text-white">{name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveRoommate(idx)}
                      className="text-slate-400 hover:text-rose-500 p-1 transition cursor-pointer"
                      title="Remove flatmate"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* List of Chores on Wheel */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-black text-slate-800 dark:text-white flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Active Chores on the Wheel (6)</span>
              </h3>
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {chores.map((c) => (
                  <div key={c.id} className="flex items-center space-x-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                    <span className="font-medium">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Co-living Tip Card */}
            <div className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-800 text-xs space-y-1.5 text-sky-900 dark:text-sky-300">
              <div className="font-bold flex items-center space-x-1.5">
                <BellRing className="w-3.5 h-3.5 text-sky-600" />
                <span>Co-Living Harmony Tip</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                Rotating duties weekly or daily keeps living spaces pristine and prevents roommate resentment. Combine with our <Link to="/calculator" className="font-bold text-sky-600 underline">Rent Split Khata</Link> for complete peace of mind!
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
