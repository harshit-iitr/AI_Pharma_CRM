import React, { useState } from 'react';
import {
  Moon,
  Clock,
  PhoneCall,
  MapPin,
  Search,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  AlertTriangle,
  Building,
  Sparkles,
  HeartPulse
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function NightChemistPage() {
  const { addToast } = useToast();

  const [selectedCity, setSelectedCity] = useState('blr');
  const [searchQuery, setSearchQuery] = useState('');

  const chemists = [
    {
      id: 1,
      city: 'blr',
      name: 'Apollo Pharmacy 24x7 Emergency',
      locality: 'Koramangala 5th Block, Bengaluru',
      address: '100 Feet Road, Near Sony World Signal, Koramangala',
      phone: '08025531234',
      openHours: '24 Hours Open (Night Doorbell Available)',
      distance: '1.2 km away',
      hasHomeDelivery: true,
      popularItems: 'Asthma Inhalers, Fever Syrups, Pain Sprays, ORS'
    },
    {
      id: 2,
      city: 'blr',
      name: 'MedPlus 24-Hour Medical Store',
      locality: 'Indiranagar 100ft Road, Bengaluru',
      address: 'Opp. BDA Complex, Near Indiranagar Metro Station',
      phone: '08025219876',
      openHours: 'Open All Night',
      distance: '2.8 km away',
      hasHomeDelivery: true,
      popularItems: 'Insulin, Digital Thermometers, BP Cuffs, Baby Food'
    },
    {
      id: 3,
      city: 'delhi',
      name: 'AIIMS 24x7 Super Specialty Chemist',
      locality: 'Ansari Nagar, New Delhi',
      address: 'Gate No. 2, Aurobindo Marg, AIIMS Campus, New Delhi',
      phone: '01126588500',
      openHours: '24 Hours Open (Government Subsidised Rates)',
      distance: '0.8 km from Station/Campus',
      hasHomeDelivery: false,
      popularItems: 'Critical Care Injections, Cardiac Medicines, Surgical First-Aid'
    },
    {
      id: 4,
      city: 'delhi',
      name: 'Fortis Escorts Emergency Pharmacy',
      locality: 'Okhla Road, South Delhi',
      address: 'Okhla Road, New Friends Colony, New Delhi',
      phone: '01147135000',
      openHours: '24 Hours Open',
      distance: '3.1 km away',
      hasHomeDelivery: true,
      popularItems: 'Nebulizer Pipettes, Oxygen Cans, Antibiotics'
    },
    {
      id: 5,
      city: 'mum',
      name: 'KEM Hospital All-Night Drug Store',
      locality: 'Parel, Mumbai',
      address: 'Acharya Donde Marg, Parel East, Mumbai',
      phone: '02224107000',
      openHours: 'Open 24/7 All 365 Days',
      distance: '1.5 km away',
      hasHomeDelivery: false,
      popularItems: 'Emergency Anti-venom, IV Fluids, Sterile Gauze, ORS'
    },
    {
      id: 6,
      city: 'pune',
      name: 'Ruby Hall Clinic 24x7 Medical Depot',
      locality: 'Sassoon Road, Pune Station Area',
      address: '40 Sassoon Road, Near Pune Railway Station',
      phone: '02066455100',
      openHours: '24 Hours Open',
      distance: '0.6 km from Pune Junction',
      hasHomeDelivery: true,
      popularItems: 'Travel First-Aid, Painkiller Injections, Glucose, BP Pills'
    }
  ];

  const filteredChemists = chemists.filter((c) => {
    const matchesCity = selectedCity === 'all' || c.city === selectedCity;
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  const handleCall = (phone) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleDirections = (chemist) => {
    const query = encodeURIComponent(`${chemist.name}, ${chemist.address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Moon className="w-4 h-4 text-indigo-400" />
            24x7 Night Emergency Directory • Verified Open All Night
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300 bg-clip-text text-transparent">
            24x7 Midnight Chemist & Pharmacy Finder
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Sudden fever, severe headache, or asthma attack at 3 AM? Find verified pharmacies open all night near railway stations, tech hubs, and major residential neighborhoods.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 p-4 rounded-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pharmacy, locality, hospital..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Cities' },
              { id: 'blr', label: 'Bengaluru' },
              { id: 'delhi', label: 'Delhi-NCR' },
              { id: 'mum', label: 'Mumbai' },
              { id: 'pune', label: 'Pune' }
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCity(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCity === c.id
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                    : 'bg-slate-800/60 text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chemist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredChemists.map((c) => (
            <div
              key={c.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 transition-all hover:shadow-xl hover:shadow-indigo-950/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">{c.locality}</span>
                  <h3 className="text-base font-bold text-white mt-1">{c.name}</h3>
                </div>
                <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 24x7 Open
                </span>
              </div>

              <div className="bg-slate-950/60 rounded-xl p-3 space-y-1.5 text-xs border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{c.address}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400 pt-1">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <Clock className="w-3.5 h-3.5" /> {c.openHours}
                  </span>
                  <span className="text-indigo-300 font-semibold">{c.distance}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60">
                <strong className="text-slate-300">Stocked: </strong>{c.popularItems}
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCall(c.phone)}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-950/40 transition-all"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Call Store ({c.phone})
                </button>
                <button
                  type="button"
                  onClick={() => handleDirections(c)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-cyan-400" /> Google Maps
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
