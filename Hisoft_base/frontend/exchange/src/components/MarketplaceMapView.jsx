import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ExternalLink, ArrowRight, Navigation } from 'lucide-react';
import { isBuySellListing, formatINR } from '../utils/marketplaceHelpers';

const CITY_COORDS = {
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  bangalore: { lat: 12.9716, lng: 77.5946 },
  mumbai: { lat: 19.076, lng: 72.8777 },
  'new delhi': { lat: 28.6139, lng: 77.209 },
  delhi: { lat: 28.6139, lng: 77.209 },
  pune: { lat: 18.5204, lng: 73.8567 },
  hyderabad: { lat: 17.385, lng: 78.4867 },
  indore: { lat: 22.7196, lng: 75.8577 },
  jaipur: { lat: 26.9124, lng: 75.7873 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  kolkata: { lat: 22.5726, lng: 88.3639 },
  ahmedabad: { lat: 23.0225, lng: 72.5714 },
  noida: { lat: 28.5355, lng: 77.391 },
  gurugram: { lat: 28.4595, lng: 77.0266 },
  chandigarh: { lat: 30.7333, lng: 76.7794 },
};

function getCityBbox(cityName) {
  const key = (cityName || '').trim().toLowerCase();
  const base = CITY_COORDS[key] || { lat: 22.7196, lng: 75.8577 };
  const delta = 0.08;
  return {
    lat: base.lat,
    lng: base.lng,
    bbox: `${(base.lng - delta).toFixed(4)},${(base.lat - delta).toFixed(4)},${(base.lng + delta).toFixed(4)},${(base.lat + delta).toFixed(4)}`,
  };
}

export default function MarketplaceMapView({ listings = [] }) {
  const [selectedId, setSelectedId] = useState(null);

  const selected = useMemo(() => {
    if (listings.length === 0) return null;
    return listings.find((l) => l.id === selectedId) || listings[0];
  }, [listings, selectedId]);

  const mapMeta = useMemo(() => getCityBbox(selected?.city), [selected?.city]);

  if (!selected) return null;

  const isBuySell = isBuySellListing(selected);
  const coverImage =
    selected.primary_image?.image_url ||
    selected.images?.[0]?.image_url ||
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80';

  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(mapMeta.bbox)}&layer=mapnik&marker=${mapMeta.lat},${mapMeta.lng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selected.locality || ''} ${selected.city || 'India'}`)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm">
      {/* Left: Scrollable Listings Picker */}
      <div className="lg:col-span-5 space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
        {listings.map((item) => {
          const active = item.id === selected.id;
          const itemBuySell = isBuySellListing(item);
          const thumb =
            item.primary_image?.image_url ||
            item.images?.[0]?.image_url ||
            'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=300&q=80';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`w-full text-left p-3 rounded-2xl border transition flex items-center space-x-3 cursor-pointer ${
                active
                  ? 'bg-sky-50/90 border-sky-400 shadow-xs'
                  : 'bg-white border-slate-100 hover:border-slate-300'
              }`}
            >
              <img
                src={thumb}
                alt={item.title}
                className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-extrabold text-slate-900 line-clamp-1">
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-sky-500 shrink-0" />
                  <span className="truncate">
                    {item.locality ? `${item.locality}, ` : ''}{item.city}
                  </span>
                </div>
                <div className="text-xs font-black text-[#0284c7] mt-1">
                  {formatINR(item.price)}
                  {!itemBuySell && <span className="text-[10px] font-normal text-slate-400"> /mo</span>}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Interactive OpenStreetMap & Selected Preview Card */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-3">
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-72 sm:h-80">
          <iframe
            title={`Map for ${selected.city || 'Location'}`}
            src={osmUrl}
            className="w-full h-full border-0"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 shadow-xs text-[11px] font-bold text-slate-800 flex items-center space-x-1.5">
            <Navigation className="w-3 h-3 text-[#0284c7]" />
            <span>{selected.locality ? `${selected.locality}, ` : ''}{selected.city}</span>
          </div>
        </div>

        {/* Selected Item Detail Footer Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 min-w-0">
            <img
              src={coverImage}
              alt={selected.title}
              className="w-14 h-14 rounded-xl object-cover shrink-0 bg-white"
            />
            <div className="min-w-0">
              <div className="text-sm font-black text-slate-900 truncate">{selected.title}</div>
              <div className="text-xs text-slate-500 truncate">
                {selected.locality ? `${selected.locality}, ` : ''}{selected.city} •{' '}
                <strong className="text-slate-900">
                  {formatINR(selected.price)}{!isBuySell ? '/mo' : ''}
                </strong>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold inline-flex items-center space-x-1"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link
              to={`/listings/${selected.id}`}
              className="px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-extrabold inline-flex items-center space-x-1.5 shadow-xs"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
