import React, { useState } from 'react';
import { 
  Zap, 
  MapPin, 
  BatteryCharging, 
  ShieldCheck, 
  Plus, 
  Share2, 
  Search, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCommunityPool } from '../hooks/useCommunityPool';

const INITIAL_SOCKETS = [
  {
    id: 1,
    hostName: 'Karthik Rao',
    hostPhone: '+91 98451 22334',
    city: 'Bengaluru',
    societyAddress: 'Prestige Falcon City, Kanakapura Road',
    parkingSlot: 'Basement B1, Slot 142 (Opposite Tower 4 Lift)',
    plugType: '15A Standard 3-Pin Heavy Duty Socket (Surge Protected)',
    powerKw: '3.3 kW AC',
    hourlyRate: 18,
    perUnitRate: 10,
    vehicleSupport: ['Ola S1 Pro / Air', 'Ather 450X', 'TVS iQube', 'Simple One', 'EV Cycles'],
    availability: 'Open 24x7 (Security Gate Access)',
    verified: true,
    bio: 'Dedicated EV socket with sub-meter. Safe underground parking with CCTV monitoring.'
  },
  {
    id: 2,
    hostName: 'Deepak Mehrotra',
    hostPhone: '+91 98223 99881',
    city: 'Bengaluru',
    societyAddress: 'Sobha Dream Acres, Panathur / Balagere Road',
    parkingSlot: 'Covered Stilt Parking Slot S-28',
    plugType: '16A Smart Wi-Fi Timer Socket (Auto Cut-off)',
    powerKw: '3.3 kW AC',
    hourlyRate: 15,
    perUnitRate: 9.5,
    vehicleSupport: ['Ather 450X', 'Ola S1', 'Bajaj Chetak', 'Vida V1', 'Revolt RV400'],
    availability: 'Daily 6:00 AM - 11:30 PM',
    verified: true,
    bio: 'Installed smart socket that automatically cuts power once your scooter reaches 100% battery.'
  },
  {
    id: 3,
    hostName: 'Sameer Joshi',
    hostPhone: '+91 98114 66778',
    city: 'Pune',
    societyAddress: 'Megapolis Mystic, Phase 3 Hinjewadi IT Park',
    parkingSlot: 'Podium 2 Parking Bay 88',
    plugType: '15A Weatherproof Outdoor Socket',
    powerKw: '3.3 kW AC',
    hourlyRate: 16,
    perUnitRate: 9,
    vehicleSupport: ['Ola S1', 'Ather', 'TVS iQube', 'Ultraviolette F77'],
    availability: 'Open 24x7',
    verified: true,
    bio: 'Perfect for IT professionals working late shifts in Hinjewadi. Plug in before work, pick up fully charged.'
  }
];

export default function EvChargingPage() {
  const { items: sockets, createShare: createEvShare } = useCommunityPool('ev_charging', INITIAL_SOCKETS);
  const [searchCity, setSearchCity] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    hostName: '',
    hostPhone: '',
    city: 'Bengaluru',
    societyAddress: '',
    parkingSlot: '',
    plugType: '15A Standard 3-Pin Socket',
    powerKw: '3.3 kW AC',
    hourlyRate: 18,
    availability: '24x7 Access'
  });

  const handleAddSocket = async (e) => {
    e.preventDefault();
    if (!formData.hostName || !formData.societyAddress) {
      alert('Please fill the host name and society address.');
      return;
    }

    const newSocket = {
      ...formData,
      perUnitRate: 10,
      vehicleSupport: ['Ola S1', 'Ather 450X', 'TVS iQube', 'Bhavish EV'],
      verified: true,
      bio: 'Neighbor socket listed on Unified Sharing. 100% genuine power connection.'
    };

    await createEvShare(newSocket, {
      title: `${formData.hostName} EV Point (${formData.city})`,
      location_or_route: `${formData.societyAddress}, ${formData.city}`,
      contact_info: formData.hostPhone,
      cost_or_share: `₹${formData.hourlyRate}/hr`,
    });
    setShowAddModal(false);
  };

  const handleWhatsAppBooking = (socket) => {
    const text = `Hi ${socket.hostName}! I found your EV charging socket on Unified Sharing at *${socket.societyAddress}* (${socket.parkingSlot}).
I want to charge my electric scooter for 2-3 hours (Rate: ₹${socket.hourlyRate}/hr). Is the socket free right now?`;

    window.open(`https://api.whatsapp.com/send?phone=${socket.hostPhone.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredSockets = sockets.filter(s => 
    !searchCity || s.city.toLowerCase().includes(searchCity.toLowerCase()) || s.societyAddress.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-bold mb-4">
              <Zap className="w-4 h-4 text-emerald-300" />
              <span>Peer-to-Peer Green Energy Network</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              EV Scooter &amp; Bike Socket Sharing
            </h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
              Living in a rented flat without an EV charging plug? Charge your Ola, Ather, or TVS iQube at nearby neighbor 15A sockets for just ₹15/hr, or list your own socket to earn passive monthly income!
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="px-5 py-3 rounded-2xl bg-white text-emerald-800 hover:bg-emerald-50 font-black text-xs shadow-lg flex items-center space-x-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-emerald-600" />
                <span>List Your 15A Socket (Earn ₹1,500/mo)</span>
              </button>
              <Link
                to="/item-sharing"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <span>Society Tool Library</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <BatteryCharging className="w-96 h-96" />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by city or society (Bellandur, Hinjewadi, Noida)..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
            />
          </div>
          <div className="text-xs text-slate-500 font-bold">
            Showing <span className="text-emerald-600 dark:text-emerald-400">{filteredSockets.length}</span> Verified EV Charging Points
          </div>
        </div>

        {/* Sockets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSockets.map((socket) => (
            <div
              key={socket.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-black uppercase">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{socket.powerKw}</span>
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>CCTV &amp; Surge Safe</span>
                  </span>
                </div>

                {/* Society & Slot Location */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-start space-x-2 text-xs">
                    <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white line-clamp-1">{socket.societyAddress}</div>
                      <div className="text-slate-500 text-[11px]">{socket.parkingSlot}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <span>{socket.availability}</span>
                  </div>
                </div>

                {/* Plug & Vehicle Compatibility */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-2">
                  <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{socket.plugType}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {socket.vehicleSupport.map((v, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[9px] font-semibold border border-slate-200 dark:border-slate-600"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-500 italic line-clamp-2">
                  "{socket.bio}"
                </p>

              </div>

              {/* Bottom Price & Booking */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Hourly Rate:</span>
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                      ₹{socket.hourlyRate} <span className="text-xs text-slate-400 font-normal">/hour</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400">Or approx</span>
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-300">₹{socket.perUnitRate}/unit EB</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleWhatsAppBooking(socket)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-emerald-500/20 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Book Socket via WhatsApp</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Add EV Socket Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Zap className="w-5 h-5 text-emerald-600" />
                <span>List Your 15A EV Socket</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSocket} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karthik Rao"
                    value={formData.hostName}
                    onChange={(e) => setFormData({ ...formData, hostName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">WhatsApp Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.hostPhone}
                    onChange={(e) => setFormData({ ...formData, hostPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Society / Apartment Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prestige Falcon City, Kanakapura Road"
                  value={formData.societyAddress}
                  onChange={(e) => setFormData({ ...formData, societyAddress: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Parking Bay / Slot</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. B1 Slot 142 near Lift 4"
                    value={formData.parkingSlot}
                    onChange={(e) => setFormData({ ...formData, parkingSlot: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Hourly Charge (₹)</label>
                  <input
                    type="number"
                    value={formData.hourlyRate}
                    onChange={(e) => setFormData({ ...formData, hourlyRate: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black shadow-md cursor-pointer"
                >
                  Publish EV Socket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
