import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  ExternalLink,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PLATFORM_APP_GROUPS } from '../utils/appCatalog';

export default function AllAppsPage({ insideDashboard = false }) {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = PLATFORM_APP_GROUPS
    .filter((group) => selectedGroup === 'all' || group.id === selectedGroup)
    .map((group) => ({
      ...group,
      apps: group.apps.filter(
        (app) =>
          !normalizedQuery ||
          app.name.toLowerCase().includes(normalizedQuery) ||
          app.desc.toLowerCase().includes(normalizedQuery) ||
          (app.tag && app.tag.toLowerCase().includes(normalizedQuery))
      ),
    }))
    .filter((group) => group.apps.length > 0);

  return (
    <div className={insideDashboard ? 'space-y-6' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'}>
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#0f172a] via-[#0c4a6e] to-[#0369a1] rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-sky-900/15 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-black uppercase tracking-wider">
              <LayoutGrid className="w-3.5 h-3.5 text-amber-300" />
              <span>Unified Sharing • Complete App Suite</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              All Apps: CMS, Train Exchange, OLX Buy &amp; Sell &amp; Utilities
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              Launch any workspace tool, manage content in CMS Studio, swap railway berths, trade second-hand items, or switch to connected HiSoft apps from one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/dashboard/cms"
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center space-x-1.5 shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open CMS Studio</span>
            </Link>
            <Link
              to="/trains"
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs inline-flex items-center space-x-1.5"
            >
              <span>Train Exchange</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Search & Group Filter Pills */}
      <div className="bg-white rounded-2xl border border-sky-100 card-shadow p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps (CMS, Train, OLX, Split Khata, PNR, Flats)..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${selectedGroup === 'all'
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
              }`}
          >
            All Modules
          </button>
          {PLATFORM_APP_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedGroup(g.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${selectedGroup === g.id
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
                }`}
            >
              {g.title}
            </button>
          ))}
        </div>
      </div>

      {/* App Groups Grid */}
      {filteredGroups.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700">No matching apps found for "{query}"</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedGroup('all');
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold cursor-pointer"
          >
            Show All Apps
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredGroups.map((group) => (
            <section key={group.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <h2 className="text-base sm:text-lg font-black text-slate-900">{group.title}</h2>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase border ${group.accent}`}>
                    {group.badge}
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-400">{group.apps.length} apps</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {group.apps.map((app) => {
                  const Icon = app.icon;
                  const cardContent = (
                    <>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${app.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {app.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-black uppercase">
                            {app.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-sky-700 mb-1 flex items-center gap-1.5">
                        <span>{app.name}</span>
                        {app.external && <ExternalLink className="w-3.5 h-3.5 text-slate-400" />}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed flex-1">
                        {app.desc}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-black text-sky-600 flex items-center justify-between">
                        <span>{app.external ? 'Launch External App' : 'Open Module'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </>
                  );

                  if (app.external) {
                    return (
                      <a
                        key={`${group.id}-${app.name}`}
                        href={app.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-white rounded-2xl border border-sky-100 card-shadow p-4 flex flex-col hover:border-sky-300 transition"
                      >
                        {cardContent}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={`${group.id}-${app.name}`}
                      to={app.path}
                      className="group bg-white rounded-2xl border border-sky-100 card-shadow p-4 flex flex-col hover:border-sky-300 transition"
                    >
                      {cardContent}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
