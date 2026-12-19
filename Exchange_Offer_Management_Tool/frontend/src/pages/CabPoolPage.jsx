import React, { useState } from 'react';
import { 
  Car, 
  MapPin, 
  Users, 
  Clock, 
  Plus, 
  Share2, 
  Search, 
  ShieldCheck, 
  TrendingDown, 
  Sparkles, 
  ArrowRight,
  Train
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCommunityPool } from '../hooks/useCommunityPool';

const INITIAL_CAB_POOLS = [
  {
    id: 1,
    trainNumber: '12951 Mumbai Rajdhani',
    station: 'New Delhi (NDLS)',
    arrivalDate: '2026-11-25',
    arrivalTime: '08:35 AM',
    destinationArea: 'Noida Sector 62 / Indirapuram',
    vehicleType: 'Uber XL (Ertiga 6-Seater)',
    hostName: 'Kunal Malhotra (Coach B4)',
    hostPhone: '+91 98112 33445',
    seatsAvailable: 2,
    totalSeats: 4,
    farePerPerson: 180,
    soloCabCost: 720,
    savingsPercent: '75%',
    verified: true
  },
  {
    id: 2,
    trainNumber: '22692 KSR Bengaluru Rajdhani',
    station: 'KSR Bengaluru City (SBC)',
    arrivalDate: '2026-11-26',
    arrivalTime: '06:45 AM',
    destinationArea: 'Whitefield ITPL / Hope Farm Junction',
    vehicleType: 'Ola Prime SUV (Innova)',
    hostName: 'Priya Sundaram (Coach B2)',
    hostPhone: '+91 98450 77889',
    seatsAvailable: 2,
    totalSeats: 4,
    farePerPerson: 220,
    soloCabCost: 880,
    savingsPercent: '75%',
    verified: true
  },
  {
    id: 3,
    trainNumber: '12951 Mumbai Central Rajdhani',
    station: 'New Delhi (NDLS)',
    arrivalDate: '2026-11-25',
    arrivalTime: '08:35 AM',
    destinationArea: 'DLF Cyber City / Golf Course Road Gurugram',
    vehicleType: 'Prepaid Delhi Taxi / Sedan',
    hostName: 'Sameer Joshi (Coach A1)',
    hostPhone: '+91 98114 99001',
    seatsAvailable: 1,
    totalSeats: 3,
    farePerPerson: 250,
    soloCabCost: 750,
    savingsPercent: '67%',
    verified: true
  },
  {
    id: 4,
    trainNumber: '12158 Hutatma Express',
    station: 'Pune Junction (PUNE)',
    arrivalDate: '2026-11-25',
    arrivalTime: '10:15 PM',
    destinationArea: 'Hinjewadi Phase 1 & 2 Tech Park',
    vehicleType: 'Ola Auto / Shared Cab',
    hostName: 'Amit Deshmukh (Coach S2)',
    hostPhone: '+91 98224 55667',
    seatsAvailable: 2,
    totalSeats: 3,
    farePerPerson: 120,
    soloCabCost: 450,
    savingsPercent: '73%',
    verified: true
  }
];

export default function CabPoolPage() {
  const { items: pools, createShare: createPoolShare } = useCommunityPool('cab_pool', INITIAL_CAB_POOLS);
  const [selectedStation, setSelectedStation] = useState('All Stations');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    trainNumber: '12951 Mumbai Rajdhani',
    station: 'New Delhi (NDLS)',
    arrivalDate: '2026-11-25',
    arrivalTime: '08:35 AM',
    destinationArea: '',
    vehicleType: 'Uber XL (Ertiga)',
    hostName: '',
    hostPhone: '',
    totalSeats: 4,
    farePerPerson: 180
  });

  const handleCreatePool = async (e) => {
    e.preventDefault();
    if (!formData.hostName || !formData.destinationArea) {
      alert('Please fill your name and destination area.');
      return;
    }

    const newPool = {
      ...formData,
      seatsAvailable: formData.totalSeats - 1,
      soloCabCost: formData.farePerPerson * formData.totalSeats,
      savingsPercent: '75%',
      verified: true
    };

    await createPoolShare(newPool, {
      title: `${formData.station} ➔ ${formData.destinationArea}`,
      location_or_route: `${formData.station} ➔ ${formData.destinationArea}`,
      target_date: formData.arrivalDate,
      contact_info: formData.hostPhone,
      cost_or_share: `₹${formData.farePerPerson}`,
    });
    setShowModal(false);
  };

  const handleWhatsAppJoin = (pool) => {
    const text = `Hi ${pool.hostName}! I am arriving on *${pool.trainNumber}* at *${pool.station}*.
I am also traveling to *${pool.destinationArea}* and want to share your ${pool.vehicleType} (Fare: ₹${pool.farePerPerson}). Can I join your cab pool?`;

    window.open(`https://api.whatsapp.com/send?phone=${pool.hostPhone.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredPools = pools.filter(p => {
    const matchStation = selectedStation === 'All Stations' || p.station.includes(selectedStation);
    const matchQuery = !searchQuery || 
      p.destinationArea.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.trainNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStation && matchQuery;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-700 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-100 text-xs font-bold mb-4">
              <TrendingDown className="w-4 h-4 text-emerald-300" />
              <span>Save ₹500 - ₹700 on Station-to-Home Cab Fares</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Station Cab &amp; Auto Sharing Pool
            </h1>
            <p className="mt-2 text-sm sm:text-base text-amber-100 leading-relaxed">
              Arriving at New Delhi, Bengaluru, or Pune railway station? Don't pay ₹800 alone for an Uber or Ola. Pool a cab with verified co-passengers on your train heading to the same tech park or neighborhood!
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="px-5 py-3 rounded-2xl bg-white text-orange-800 hover:bg-orange-50 font-black text-xs shadow-lg flex items-center space-x-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-orange-600" />
                <span>Create Cab Pool from Station</span>
              </button>
              <Link
                to="/trains"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <Train className="w-4 h-4" />
                <span>Train Seat Exchange</span>
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <Car className="w-96 h-96" />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {['All Stations', 'New Delhi (NDLS)', 'Bengaluru City (SBC)', 'Pune Junction (PUNE)'].map((stn) => (
              <button
                key={stn}
                type="button"
                onClick={() => setSelectedStation(stn)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedStation === stn 
                    ? 'bg-orange-500 text-white shadow-xs' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {stn}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search destination (Noida, Whitefield, Hinjewadi)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-orange-500 text-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Cab Pool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPools.map((pool) => (
            <div
              key={pool.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-[11px] font-black uppercase">
                    <Car className="w-3.5 h-3.5" />
                    <span>{pool.vehicleType}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                    {pool.seatsAvailable} Seats Left
                  </span>
                </div>

                {/* Train & Station */}
                <div className="space-y-1">
                  <div className="text-xs font-black text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <Train className="w-3.5 h-3.5 text-sky-600" />
                    <span>{pool.trainNumber}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>Arrival: {pool.arrivalTime} at {pool.station}</span>
                  </div>
                </div>

                {/* Route Destination */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Shared Drop Destination</div>
                  <div className="font-bold text-slate-900 dark:text-white text-xs flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                    <span className="line-clamp-1">{pool.destinationArea}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 pt-0.5">
                    Hosted by {pool.hostName}
                  </div>
                </div>

              </div>

              {/* Bottom Price & WhatsApp Action */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Your Share:</span>
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                      ₹{pool.farePerPerson} <span className="text-xs text-slate-400 font-normal">/seat</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 line-through">₹{pool.soloCabCost} Solo Cab</span>
                    <div className="text-xs font-bold text-emerald-600">Save {pool.savingsPercent}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleWhatsAppJoin(pool)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-emerald-500/20 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Join Cab Pool on WhatsApp</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Create Cab Pool Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Car className="w-5 h-5 text-orange-600" />
                <span>Create Station Cab Pool</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePool} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Your Name &amp; Coach</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kunal M. (Coach B4)"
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Arrival Station</label>
                  <select
                    value={formData.station}
                    onChange={(e) => setFormData({ ...formData, station: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  >
                    <option value="New Delhi (NDLS)">New Delhi (NDLS)</option>
                    <option value="KSR Bengaluru City (SBC)">Bengaluru City (SBC)</option>
                    <option value="Pune Junction (PUNE)">Pune Junction (PUNE)</option>
                    <option value="Mumbai Central (MMCT)">Mumbai Central (MMCT)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Train Name / No.</label>
                  <input
                    type="text"
                    value={formData.trainNumber}
                    onChange={(e) => setFormData({ ...formData, trainNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Drop Destination Corridor</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Noida Sector 62 / Indirapuram or Whitefield ITPL"
                  value={formData.destinationArea}
                  onChange={(e) => setFormData({ ...formData, destinationArea: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Vehicle Type</label>
                  <select
                    value={formData.vehicleType}
                    onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  >
                    <option value="Uber XL (Ertiga 6-Seater)">Uber XL (Ertiga 6-Seater)</option>
                    <option value="Ola Prime Sedan">Ola Prime Sedan</option>
                    <option value="Prepaid Station Taxi">Prepaid Station Taxi</option>
                    <option value="Auto Rickshaw (3-Seater)">Auto Rickshaw (3-Seater)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Fare Per Seat (₹)</label>
                  <input
                    type="number"
                    value={formData.farePerPerson}
                    onChange={(e) => setFormData({ ...formData, farePerPerson: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black shadow-md cursor-pointer"
                >
                  Publish Cab Pool
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
