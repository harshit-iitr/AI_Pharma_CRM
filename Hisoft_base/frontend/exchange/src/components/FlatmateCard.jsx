import React from 'react';
import { MapPin, Sparkles, Check, MessageSquare } from 'lucide-react';

export default function FlatmateCard({ profile, onConnect }) {
  const comp = profile.compatibility || {
    score: 85,
    match_level: 'Good Match',
    reasons: ['Compatible budget and location'],
  };

  const scoreBadgeColors = {
    'Excellent Match': 'bg-emerald-50 text-emerald-800 border-emerald-300',
    'Good Match': 'bg-[#f0f9ff] text-[#0284c7] border-[#bae6fd]',
    'Partial Match': 'bg-amber-50 text-amber-800 border-amber-300',
  };

  const lookingTypeLabels = {
    have_room: 'Has a Room (Needs Flatmate)',
    need_room: 'Needs a Room',
    shared_search: 'Looking to Team-Up',
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#bae6fd]/80 hisoft-card p-4 flex flex-col justify-between group relative overflow-hidden transition-all duration-300">
      
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-[#0284c7] to-[#1a56db]" />

      <div>
        {/* Top bar: looking type & compatibility badge */}
        <div className="flex items-start justify-between gap-2 mb-2.5 pt-1">
          <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#f8fafc] text-slate-700 border border-slate-200">
            {lookingTypeLabels[profile.looking_type] || profile.looking_type}
          </span>

          {/* Compatibility Meter */}
          <div className={`px-2.5 py-1 rounded-full text-xs font-black border flex items-center space-x-1 shadow-2xs ${
            scoreBadgeColors[comp.match_level] || 'bg-[#f0f9ff] text-[#0284c7] border-[#bae6fd]'
          }`}>
            <Sparkles className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>{comp.score}% {comp.match_level}</span>
          </div>
        </div>

        {/* User Info Header */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#0284c7] text-white font-black text-base flex items-center justify-center shadow-sm shadow-[#7c3aed]/20 shrink-0 group-hover:scale-105 transition-transform">
            {profile.user?.name?.charAt(0) || 'F'}
          </div>
          <div className="overflow-hidden">
            <h3 className="font-black text-sm text-slate-900 truncate group-hover:text-[#0284c7] transition-colors">
              {profile.user?.name}
            </h3>
            <p className="text-xs text-slate-500 capitalize font-medium">
              {profile.occupation_status?.replace('_', ' ')}
            </p>
          </div>
        </div>

        {/* Budget and Location */}
        <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-[#f0f9ff]/50 border border-[#bae6fd]/60 text-xs mb-3">
          <div>
            <span className="text-[9px] uppercase font-black text-slate-400 block tracking-wider">Budget Range</span>
            <span className="font-black text-[#0f172a] text-xs sm:text-sm">
              {formatPrice(profile.budget_min)} - {formatPrice(profile.budget_max)}
            </span>
          </div>
          <div>
            <span className="text-[9px] uppercase font-black text-slate-400 block tracking-wider">City</span>
            <span className="font-extrabold text-slate-700 flex items-center space-x-1 truncate text-xs sm:text-sm">
              <MapPin className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
              <span>{profile.preferred_city}</span>
            </span>
          </div>
        </div>

        {/* Lifestyle chips */}
        <div className="flex flex-wrap gap-1.5 mb-3.5 text-[10px]">
          <span className="px-2.5 py-1 rounded-full bg-[#f8fafc] border border-slate-200 text-slate-700 font-bold capitalize">
            Cleanliness: {profile.cleanliness_level}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#f8fafc] border border-slate-200 text-slate-700 font-bold capitalize">
            Sleep: {profile.sleep_schedule?.replace('_', ' ')}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#f8fafc] border border-slate-200 text-slate-700 font-bold capitalize">
            Food: {profile.food_preference?.replace('_', ' ')}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#f8fafc] border border-slate-200 text-slate-700 font-bold capitalize">
            Smoking: {profile.smoking_habit}
          </span>
        </div>

        {/* Compatibility reasons preview */}
        {comp.reasons && (
          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 text-[11px] text-emerald-900 mb-3.5 space-y-1">
            <div className="font-black flex items-center space-x-1 text-emerald-950">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Match Breakdown:</span>
            </div>
            <p className="line-clamp-2 text-slate-600 pl-4.5 font-medium leading-relaxed">
              {Array.isArray(comp.reasons) ? comp.reasons.join(' • ') : comp.reasons}
            </p>
          </div>
        )}

        {/* Bio snippet */}
        {profile.bio && (
          <p className="text-xs text-slate-600 italic line-clamp-2 mb-3 bg-[#f8fafc] p-2.5 rounded-xl border border-slate-100">
            "{profile.bio}"
          </p>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-[11px] font-bold text-slate-400">
          Move-in: <strong className="text-slate-700">{profile.move_in_date || 'Flexible'}</strong>
        </span>

        <button
          onClick={() => onConnect && onConnect(profile)}
          className="px-4 py-1.5 rounded-full hisoft-btn-primary text-xs font-black shadow-md flex items-center space-x-1"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Connect</span>
        </button>
      </div>

    </div>
  );
}
