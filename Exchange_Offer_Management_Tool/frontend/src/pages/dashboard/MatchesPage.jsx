import React, { useState, useEffect } from 'react';
import { Sparkles, Train, Users, Home, CheckCircle2, ArrowRight } from 'lucide-react';
import api from '../../api/axios';
import { Link } from 'react-router-dom';

export default function MatchesPage() {
  const [matches, setMatches] = useState({ trains: [], flatmates: [], accommodations: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await api.get('/matches');
        setMatches(res.data.matches || {});
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const scoreBadgeColors = {
    'Excellent Match': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Good Match': 'bg-sky-100 text-sky-800 border-sky-200',
    'Partial Match': 'bg-amber-100 text-amber-800 border-amber-200',
  };

  return (
    <div className="space-y-8">
      
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Category-Specific Smart Matching Engine</span>
        </div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">
          Recommended Matches for You
        </h1>
        <p className="text-xs text-slate-500">
          Intelligent cross-category recommendations matching your train journeys, lifestyle preferences, and city locality.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 text-xs">Computing compatibility matches...</div>
      ) : (
        <div className="space-y-8">
          
          {/* Section 1: Train Seat Reciprocal Matches */}
          <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-4">
            <div className="flex items-center space-x-2">
              <Train className="w-5 h-5 text-sky-600" />
              <h2 className="text-base font-extrabold text-slate-800">
                Train Seat Reciprocal Matches
              </h2>
            </div>
            
            {matches.trains && matches.trains.length > 0 ? (
              <div className="space-y-4">
                {matches.trains.map((group, gIdx) => (
                  <div key={gIdx} className="space-y-2">
                    <div className="text-xs font-bold text-slate-700 bg-sky-50/70 p-2.5 rounded-xl border border-sky-100">
                      Your Train: {group.my_offer.train_number} ({group.my_offer.train_name}) • Holds {group.my_offer.current_berth} &rarr; Wants {group.my_offer.desired_berth}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {group.matches.map((m, mIdx) => (
                        <div key={mIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="font-bold text-xs text-slate-800">
                                Passenger holds: {m.candidate.current_berth} (Coach {m.candidate.coach})
                              </span>
                              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                                scoreBadgeColors[m.match_level] || 'bg-sky-100 text-sky-800'
                              }`}>
                                {m.score}% {m.match_level}
                              </span>
                            </div>
                            <ul className="text-xs text-slate-500 space-y-1">
                              {m.reasons.map((r, rIdx) => (
                                <li key={rIdx} className="flex items-center space-x-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <Link
                            to={`/trains/${m.candidate.id}`}
                            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold text-center"
                          >
                            Coordinate Swap &rarr;
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl">
                No reciprocal seat matches found. Post a train seat exchange offer to trigger automatic pairing!
              </div>
            )}
          </div>

          {/* Section 2: Roommate Lifestyle Compatibility */}
          <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-extrabold text-slate-800">
                Roommate Compatibility Matches
              </h2>
            </div>

            {matches.flatmates && matches.flatmates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matches.flatmates.map((fm, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-extrabold text-sm text-slate-800">
                          {fm.profile.user?.name}
                        </span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                          scoreBadgeColors[fm.match_level] || 'bg-sky-100 text-sky-800'
                        }`}>
                          {fm.score}% {fm.match_level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">
                        City: {fm.profile.preferred_city} • Budget: ₹{fm.profile.budget_min} - ₹{fm.profile.budget_max}
                      </p>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-100 text-xs space-y-1">
                        <span className="font-bold text-slate-700 block text-[11px]">Why You Match:</span>
                        {fm.reasons.map((r, rIdx) => (
                          <div key={rIdx} className="flex items-center space-x-1 text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/flatmates"
                      className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold text-center"
                    >
                      View Profile & Connect
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl">
                Update your lifestyle habits in Profile to get tailored roommate compatibility scores!
              </div>
            )}
          </div>

          {/* Section 3: Recommended Accommodation Stays */}
          <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-4">
            <div className="flex items-center space-x-2">
              <Home className="w-5 h-5 text-teal-600" />
              <h2 className="text-base font-extrabold text-slate-800">
                Recommended Stays in Your Base City
              </h2>
            </div>

            {matches.accommodations && matches.accommodations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matches.accommodations.map((acc, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-extrabold text-sm text-slate-800">
                          {acc.listing.title}
                        </span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {acc.score}% Match
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {acc.listing.locality}, {acc.listing.city} • ₹{acc.listing.price}/mo
                      </p>
                    </div>
                    <Link
                      to={`/listings/${acc.listing.id}`}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold text-center shadow-sm"
                    >
                      View Details & Schedule Visit
                    </Link>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

        </div>
      )}

    </div>
  );
}
