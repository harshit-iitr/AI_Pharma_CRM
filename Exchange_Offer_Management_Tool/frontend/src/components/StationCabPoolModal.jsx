import React, { useState } from 'react';
import { Car, Users, X, Smartphone, Plus } from 'lucide-react';

export default function StationCabPoolModal({ isOpen, onClose, destinationStation = 'New Delhi (NDLS)' }) {
  const [activePools, setActivePools] = useState([
    {
      id: 1,
      route: 'Noida Sector 62 / Indirapuram',
      vehicle: 'Uber XL (Ertiga 6-Seater)',
      hostName: 'Kunal M. (Coach B4)',
      seatsFilled: 2,
      totalSeats: 4,
      costPerSeat: 180,
      departureTime: '15 mins after train arrival',
    },
    {
      id: 2,
      route: 'Gurgaon Cyber City / Golf Course Rd',
      vehicle: 'Ola Prime Sedan',
      hostName: 'Priya S. (Coach B2)',
      seatsFilled: 3,
      totalSeats: 4,
      costPerSeat: 220,
      departureTime: '20 mins after train arrival',
    },
    {
      id: 3,
      route: 'South Delhi / AIIMS / Saket',
      vehicle: 'Prepaid Delhi Taxi / XL',
      hostName: 'Vikram T. (Coach S3)',
      seatsFilled: 1,
      totalSeats: 3,
      costPerSeat: 140,
      departureTime: '10 mins after train arrival',
    },
  ]);

  const [joinedId, setJoinedId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newDestination, setNewDestination] = useState('');
  const [newVehicle, setNewVehicle] = useState('Uber XL (6 Seater)');
  const [newSeats, setNewSeats] = useState(3);

  if (!isOpen) return null;

  const handleJoin = (pool) => {
    setJoinedId(pool.id);
    const msg = `🚕 *STATION CAB POOL JOIN REQUEST*
Hi ${pool.hostName}! I am arriving on the same train at ${destinationStation}. I would like to share the ride to *${pool.route}* (${pool.vehicle}). Please add me to the cab split!`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCreatePool = (e) => {
    e.preventDefault();
    if (!newDestination.trim()) return;

    const newEntry = {
      id: Date.now(),
      route: newDestination,
      vehicle: newVehicle,
      hostName: 'You (Host)',
      seatsFilled: 1,
      totalSeats: Number(newSeats) + 1,
      costPerSeat: 160,
      departureTime: '15 mins after train arrival',
    };

    setActivePools([newEntry, ...activePools]);
    setShowCreateForm(false);
    setNewDestination('');
    alert('Your Station Cab Pool has been created! Other co-passengers on this train can now join.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 overflow-hidden space-y-5 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-md shrink-0">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400 block">
                Last-Mile Journey Sharing
              </span>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Station-to-City Cab & Auto Pool
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Arriving at <strong className="text-slate-800 dark:text-slate-200">{destinationStation}</strong>? Share an Uber / Ola with co-passengers and save 75% on fares.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cost Savings Callout */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-black">
              ₹
            </span>
            <div>
              <strong className="text-emerald-900 dark:text-emerald-200 block text-xs">Average Fare Comparison:</strong>
              <span className="text-emerald-700 dark:text-emerald-400 text-[11px]">Solo Private Cab: ₹850 ➔ 4-Way Shared Pool: ₹180 / person.</span>
            </div>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs self-start sm:self-auto flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showCreateForm ? 'View Active Pools' : 'Create New Cab Pool'}</span>
          </button>
        </div>

        {/* Create Form */}
        {showCreateForm ? (
          <form onSubmit={handleCreatePool} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-black uppercase text-slate-700 dark:text-slate-200">
              Host a Cab Pool for Arriving Passengers
            </h4>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Destination Locality / City Hub</label>
                <input
                  type="text"
                  required
                  value={newDestination}
                  onChange={(e) => setNewDestination(e.target.value)}
                  placeholder="e.g. Noida Sector 18 / Indirapuram / Hinjewadi Phase 1"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none bg-white dark:bg-slate-900"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Vehicle Type</label>
                  <select
                    value={newVehicle}
                    onChange={(e) => setNewVehicle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none bg-white dark:bg-slate-900 font-medium"
                  >
                    <option value="Uber XL (6 Seater)">Uber XL (Ertiga / Innova)</option>
                    <option value="Ola Prime Sedan">Ola Prime Sedan (Dzire)</option>
                    <option value="Prepaid Auto">Prepaid Auto-Rickshaw (3 Seater)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Available Passenger Seats</label>
                  <select
                    value={newSeats}
                    onChange={(e) => setNewSeats(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none bg-white dark:bg-slate-900 font-medium"
                  >
                    <option value={1}>1 Seat Available</option>
                    <option value={2}>2 Seats Available</option>
                    <option value={3}>3 Seats Available</option>
                    <option value={4}>4 Seats Available</option>
                  </select>
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black text-xs shadow-md"
            >
              Publish Station Cab Pool
            </button>
          </form>
        ) : (
          /* Active Cab Pools List */
          <div className="space-y-3">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
              Active Co-Passenger Pools on This Train ({activePools.length})
            </span>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              {activePools.map((pool) => (
                <div key={pool.id} className="p-4 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {pool.route}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                        {pool.vehicle}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span>Host: <strong className="text-slate-700 dark:text-slate-200">{pool.hostName}</strong></span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 text-emerald-600 font-bold">
                        <Users className="w-3.5 h-3.5" />
                        <span>{pool.seatsFilled}/{pool.totalSeats} seats filled</span>
                      </span>
                      <span>•</span>
                      <span className="text-slate-400 text-[11px]">{pool.departureTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 self-end sm:self-auto">
                    <div className="text-right">
                      <div className="text-base font-black text-slate-900 dark:text-white">
                        ₹{pool.costPerSeat}
                      </div>
                      <span className="text-[10px] text-slate-400 block">per seat</span>
                    </div>

                    <button
                      onClick={() => handleJoin(pool)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs shadow-sm flex items-center space-x-1.5 transition cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{joinedId === pool.id ? 'Connecting...' : 'Join Ride'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trust disclaimer */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 text-center">
          Ride coordination is managed voluntary by confirmed co-passengers. Always meet at official station prepaid taxi booths or designated app pick-up zones.
        </div>

      </div>
    </div>
  );
}
