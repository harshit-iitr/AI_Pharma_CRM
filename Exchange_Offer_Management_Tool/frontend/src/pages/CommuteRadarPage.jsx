import React, { useState } from 'react';
import { 
  Train, 
  MapPin, 
  Building, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  TrendingDown, 
  Navigation, 
  Home, 
  Users, 
  Share2, 
  Compass
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TECH_HUBS = [
  {
    id: 'blr-manyata',
    city: 'Bengaluru',
    name: 'Manyata Tech Park',
    zone: 'Hebbal / Nagawara Outer Ring Road',
    companies: 'IBM, Cognizant, Target, Philips, Rolls-Royce',
    metroLine: 'Pink / Blue Line Corridor',
    nearbyStations: [
      { station: 'Nagawara Metro Station', distance: '0.8 km', travelMins: 4, avgRent: 19000 },
      { station: 'Hennur Cross Station', distance: '2.5 km', travelMins: 9, avgRent: 15500 },
      { station: 'Kalyan Nagar Station', distance: '4.2 km', travelMins: 14, avgRent: 13000 },
      { station: 'Kammanahalli Metro Link', distance: '5.8 km', travelMins: 18, avgRent: 11500 },
    ],
    metroMonthlyCost: 1150,
    cabMonthlyCost: 7200,
  },
  {
    id: 'blr-ecity',
    city: 'Bengaluru',
    name: 'Electronic City Phase 1 & 2',
    zone: 'Hosur Road Tech Hub',
    companies: 'Infosys, Wipro, HCL, Tech Mahindra, Siemens',
    metroLine: 'Yellow Line (RV Road to Bommasandra)',
    nearbyStations: [
      { station: 'Infosys Foundation E-City', distance: '0.5 km', travelMins: 3, avgRent: 18000 },
      { station: 'Hosa Road Station', distance: '3.1 km', travelMins: 10, avgRent: 14000 },
      { station: 'Singasandra Station', distance: '5.2 km', travelMins: 16, avgRent: 11800 },
      { station: 'Bommanahalli Junction', distance: '7.8 km', travelMins: 22, avgRent: 10500 },
    ],
    metroMonthlyCost: 1080,
    cabMonthlyCost: 6800,
  },
  {
    id: 'ncr-cybercity',
    city: 'Delhi-NCR',
    name: 'DLF Cyber City Gurgaon',
    zone: 'Rapid Metro / Sector 24-25A Gurugram',
    companies: 'Google, Microsoft, Deloitte, KPMG, American Express',
    metroLine: 'Rapid Metro & Delhi Yellow Line',
    nearbyStations: [
      { station: 'Cyber City Rapid Metro', distance: '0.3 km', travelMins: 2, avgRent: 24000 },
      { station: 'Moulsari Avenue', distance: '1.8 km', travelMins: 6, avgRent: 18500 },
      { station: 'Sikanderpur Interchange', distance: '3.4 km', travelMins: 11, avgRent: 14500 },
      { station: 'MG Road Metro Station', distance: '5.1 km', travelMins: 17, avgRent: 12500 },
    ],
    metroMonthlyCost: 1250,
    cabMonthlyCost: 8500,
  },
  {
    id: 'ncr-noida62',
    city: 'Delhi-NCR',
    name: 'Sector 62 IT & Media Hub',
    zone: 'Noida Electronic City Corridor',
    companies: 'Barclays, Samsung, HCL Technologies, Tech Mahindra',
    metroLine: 'Delhi Blue Line Extension',
    nearbyStations: [
      { station: 'Noida Electronic City', distance: '0.6 km', travelMins: 3, avgRent: 16000 },
      { station: 'Sector 62 Metro Station', distance: '1.2 km', travelMins: 5, avgRent: 14000 },
      { station: 'Sector 59 Metro Station', distance: '2.8 km', travelMins: 9, avgRent: 11500 },
      { station: 'Noida City Centre', distance: '6.2 km', travelMins: 18, avgRent: 9500 },
    ],
    metroMonthlyCost: 950,
    cabMonthlyCost: 5900,
  },
  {
    id: 'mum-bkc',
    city: 'Mumbai',
    name: 'Bandra Kurla Complex (BKC)',
    zone: 'Central Financial & IT Hub, Mumbai',
    companies: 'Amazon, ICICI Bank, Standard Chartered, Jio World',
    metroLine: 'Aqua Line (Metro 3 Underground)',
    nearbyStations: [
      { station: 'BKC Underground Station', distance: '0.4 km', travelMins: 3, avgRent: 28000 },
      { station: 'Kurla West Link', distance: '2.1 km', travelMins: 8, avgRent: 21000 },
      { station: 'Santacruz East Station', distance: '3.9 km', travelMins: 14, avgRent: 16500 },
      { station: 'Ghatkopar Metro Interchange', distance: '6.5 km', travelMins: 21, avgRent: 13500 },
    ],
    metroMonthlyCost: 1350,
    cabMonthlyCost: 9200,
  },
  {
    id: 'pune-hinjewadi',
    city: 'Pune',
    name: 'Hinjewadi Infotech Park Phase 1-3',
    zone: 'Maan / Hinjewadi IT Corridor',
    companies: 'TCS, Infosys, Cognizant, Tech Mahindra, Capgemini',
    metroLine: 'Pune Metro Line 3 (Hinjewadi to Shivajinagar)',
    nearbyStations: [
      { station: 'Megapolis Circle Phase 3', distance: '0.5 km', travelMins: 3, avgRent: 15500 },
      { station: 'Wipro Circle Phase 2', distance: '2.2 km', travelMins: 7, avgRent: 13000 },
      { station: 'Hinjewadi Phase 1 Junction', distance: '4.1 km', travelMins: 13, avgRent: 11000 },
      { station: 'Wakad Bridge Corridor', distance: '6.8 km', travelMins: 20, avgRent: 9000 },
    ],
    metroMonthlyCost: 900,
    cabMonthlyCost: 6100,
  }
];

export default function CommuteRadarPage() {
  const [selectedHubId, setSelectedHubId] = useState(TECH_HUBS[0].id);
  const [activeCity, setActiveCity] = useState('All');

  const selectedHub = TECH_HUBS.find(h => h.id === selectedHubId) || TECH_HUBS[0];
  const primeStation = selectedHub.nearbyStations[0];
  const valueStation = selectedHub.nearbyStations[selectedHub.nearbyStations.length - 1];

  const monthlySavings = primeStation.avgRent - valueStation.avgRent;
  const transitSavings = selectedHub.cabMonthlyCost - selectedHub.metroMonthlyCost;
  const totalMonthlySavings = monthlySavings + transitSavings;

  const filteredHubs = activeCity === 'All' 
    ? TECH_HUBS 
    : TECH_HUBS.filter(h => h.city === activeCity);

  const handleShareOnWhatsApp = () => {
    const msg = `🚇 *OFFICE COMMUTE & RENT RADAR*
📍 Workplace: *${selectedHub.name} (${selectedHub.city})*
🚆 Metro Corridor: ${selectedHub.metroLine}
💡 *Smart Rent Tip:* Living near *${valueStation.station}* (${valueStation.travelMins} mins away) saves ₹${monthlySavings.toLocaleString('en-IN')}/month compared to staying right next to the office!
💰 Total Monthly Savings (Rent + Metro vs Cab): *₹${totalMonthlySavings.toLocaleString('en-IN')}/mo*
Find verified flatmates & rooms: https://sharingmarketplace.com/commute-radar`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Top Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 text-xs font-black">
            <Compass className="w-4 h-4 text-sky-600" />
            <span>Tech-Park &amp; College Commute Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Metro Commute &amp; Rent Savings Radar
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Find the sweet spot between commute time and rent expenses. Living just 2 to 3 metro stops away from your office saves ₹8,000+ per month!
          </p>

          {/* City Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {['All', 'Bengaluru', 'Delhi-NCR', 'Mumbai', 'Pune'].map(city => (
              <button
                key={city}
                onClick={() => setActiveCity(city)}
                className={`px-4 py-1.5 rounded-full text-xs font-black transition cursor-pointer ${
                  activeCity === city
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Workplace Hub Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredHubs.map(hub => {
            const isSelected = hub.id === selectedHub.id;
            return (
              <button
                key={hub.id}
                onClick={() => setSelectedHubId(hub.id)}
                className={`p-4 rounded-3xl text-left border transition cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 border-sky-500 ring-2 ring-sky-500/30 shadow-lg'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-sky-300 opacity-90'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 px-3 py-1 bg-sky-600 text-white text-[9px] font-black uppercase rounded-bl-xl tracking-wider">
                    Selected Radar
                  </div>
                )}
                <div className="flex items-center space-x-2 text-xs font-black text-sky-600 dark:text-sky-400 mb-1">
                  <Building className="w-3.5 h-3.5" />
                  <span>{hub.city}</span>
                </div>
                <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                  {hub.name}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                  {hub.zone}
                </p>
                <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-500 dark:text-slate-400">Metro Line:</span>
                  <span className="font-mono text-slate-700 dark:text-slate-200 truncate max-w-[170px]">{hub.metroLine}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Deep-Dive Radar Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-slate-800 p-6 sm:p-8 card-shadow space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-black text-sky-600 dark:text-sky-400 mb-1">
                <Navigation className="w-3.5 h-3.5" />
                <span>Active Commute Radar Profile</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {selectedHub.name} ({selectedHub.city})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Major Employers: <strong>{selectedHub.companies}</strong>
              </p>
            </div>

            <button
              onClick={handleShareOnWhatsApp}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-600/20 flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Insights on WhatsApp</span>
            </button>
          </div>

          {/* Savings Highlight Hero Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-3xl bg-gradient-to-r from-sky-50 via-indigo-50 to-emerald-50 dark:from-slate-800/80 dark:to-slate-800/40 border border-sky-100 dark:border-slate-700">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300 block">
                Monthly Rent Saved
              </span>
              <div className="text-2xl font-black text-slate-900 dark:text-white flex items-center space-x-1">
                <TrendingDown className="w-5 h-5 text-emerald-600" />
                <span>₹{monthlySavings.toLocaleString('en-IN')}</span>
                <span className="text-xs font-bold text-slate-500">/mo</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Living at {valueStation.station} vs prime hub
              </p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                Transit Fuel / Cab Savings
              </span>
              <div className="text-2xl font-black text-slate-900 dark:text-white">
                ₹{transitSavings.toLocaleString('en-IN')}
                <span className="text-xs font-bold text-slate-500">/mo</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Metro (₹{selectedHub.metroMonthlyCost}) vs Cab (₹{selectedHub.cabMonthlyCost})
              </p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block">
                Total Annual Cash Saved
              </span>
              <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
                ₹{(totalMonthlySavings * 12).toLocaleString('en-IN')}
                <span className="text-xs font-bold text-slate-500">/year</span>
              </div>
              <p className="text-[11px] text-emerald-800 dark:text-emerald-300 font-bold">
                Smart lifestyle decision!
              </p>
            </div>
          </div>

          {/* Metro Corridor Station Ladder */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Train className="w-4 h-4 text-sky-600" />
                <span>Station Ladder along {selectedHub.metroLine}</span>
              </h3>
              <span className="text-xs font-bold text-slate-400">Sorted by Commute Time</span>
            </div>

            <div className="space-y-3">
              {selectedHub.nearbyStations.map((station, idx) => {
                const isPrime = idx === 0;
                const isSweetSpot = idx === 2;
                return (
                  <div
                    key={station.station}
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                      isSweetSpot 
                        ? 'bg-amber-50/60 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900 ring-1 ring-amber-400/50' 
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                        isPrime 
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' 
                          : isSweetSpot 
                            ? 'bg-amber-500 text-white shadow-xs' 
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}>
                        #{idx + 1}
                      </div>

                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-black text-slate-900 dark:text-white">
                            {station.station}
                          </h4>
                          {isPrime && (
                            <span className="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-black uppercase">
                              Prime Hub (Expensive)
                            </span>
                          )}
                          {isSweetSpot && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase flex items-center space-x-1">
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>Sweet Spot Radar</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-3 text-xs text-slate-400 mt-0.5">
                          <span>{station.distance} away</span>
                          <span>•</span>
                          <span className="flex items-center space-x-1 text-sky-600 dark:text-sky-400 font-bold">
                            <Clock className="w-3 h-3" />
                            <span>{station.travelMins} mins commute</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end space-x-4">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-black block">Average Room Rent</span>
                        <span className="text-base font-black text-slate-900 dark:text-white">
                          ₹{station.avgRent.toLocaleString('en-IN')}/mo
                        </span>
                      </div>

                      <Link
                        to={`/rooms?city=${encodeURIComponent(selectedHub.city)}&search=${encodeURIComponent(station.station.split(' ')[0])}`}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-sky-600 font-bold text-xs flex items-center space-x-1 transition shadow-xs"
                      >
                        <span>View Rooms</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Action Banner */}
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-200">
              <Users className="w-4 h-4 text-sky-600" />
              <span>Looking to split an apartment with a colleague working in {selectedHub.name}?</span>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <Link
                to={`/flatmates?city=${encodeURIComponent(selectedHub.city)}`}
                className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 border border-slate-200 dark:border-slate-700 font-bold hover:bg-sky-50 shadow-2xs"
              >
                Find Compatible Flatmate
              </Link>
              <Link
                to="/calculator"
                className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold hover:bg-sky-700 shadow-2xs"
              >
                Split Khata Calculator
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
