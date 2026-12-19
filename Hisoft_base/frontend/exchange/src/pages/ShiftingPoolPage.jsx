import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Calendar, 
  Users, 
  Plus, 
  Share2, 
  ShieldCheck, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCommunityPool } from '../hooks/useCommunityPool';

const INITIAL_POOLS = [
  {
    id: 1,
    creatorName: 'Aman Deep',
    creatorPhone: '+91 98450 11223',
    city: 'Bengaluru',
    fromLocality: 'HSR Layout Sector 2',
    toLocality: 'Whitefield ITPL Main Road',
    shiftingDate: '2026-11-29',
    vehicleType: 'Tata Ace (Chota Hathi)',
    estimatedCost: 2400,
    itemsToMove: '1 Mattress, 4 Carton Boxes, 1 Gaming Chair, 1 Bicycle',
    spaceAvailable: '50% Truck Space Available',
    costPerPerson: 1200,
    status: 'Looking for 1 Shifting Partner',
    verified: true
  },
  {
    id: 2,
    creatorName: 'Sneha Kulkarni',
    creatorPhone: '+91 98221 44556',
    city: 'Pune',
    fromLocality: 'Hinjewadi Phase 1',
    toLocality: 'Wakad Dutta Mandir Road',
    shiftingDate: '2026-11-30',
    vehicleType: 'Porter 3-Wheeler Mini',
    estimatedCost: 1400,
    itemsToMove: '3 Suitcases, 2 Cartons, 1 Folding Table',
    spaceAvailable: '60% Space Available',
    costPerPerson: 700,
    status: 'Looking for 1 Co-Mover',
    verified: true
  },
  {
    id: 3,
    creatorName: 'Vikram Rajput',
    creatorPhone: '+91 98118 77665',
    city: 'Delhi-NCR',
    fromLocality: 'Noida Sector 62',
    toLocality: 'Indirapuram Ghaziabad',
    shiftingDate: '2026-12-01',
    vehicleType: 'Mahindra Bolero Maxi Truck',
    estimatedCost: 2800,
    itemsToMove: 'Double Bed dismantle, Fridge, 6 Cartons',
    spaceAvailable: '40% Space Available',
    costPerPerson: 1400,
    status: 'Looking for 1 Co-Mover',
    verified: true
  }
];

export default function ShiftingPoolPage() {
  const { items: pools, createShare: createShiftShare } = useCommunityPool('shifting_pool', INITIAL_POOLS);
  const [searchCity, setSearchCity] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    creatorName: '',
    creatorPhone: '',
    city: 'Bengaluru',
    fromLocality: '',
    toLocality: '',
    shiftingDate: '2026-12-01',
    vehicleType: 'Tata Ace (Chota Hathi)',
    estimatedCost: 2200,
    itemsToMove: '',
    spaceAvailable: '50% Space Free'
  });

  const handleCreatePool = async (e) => {
    e.preventDefault();
    if (!formData.creatorName || !formData.fromLocality || !formData.toLocality) {
      alert('Please fill all mandatory locality and contact details.');
      return;
    }

    const newPool = {
      ...formData,
      costPerPerson: Math.round(formData.estimatedCost / 2),
      status: 'Open for Co-Shifting',
      verified: true
    };

    await createShiftShare(newPool, {
      title: `${formData.fromLocality} ➔ ${formData.toLocality}`,
      location_or_route: `${formData.fromLocality} ➔ ${formData.toLocality} (${formData.city})`,
      target_date: formData.shiftingDate,
      contact_info: formData.creatorPhone,
      cost_or_share: `₹${newPool.costPerPerson}/person`,
    });
    setShowModal(false);
    setFormData({
      creatorName: '',
      creatorPhone: '',
      city: 'Bengaluru',
      fromLocality: '',
      toLocality: '',
      shiftingDate: '2026-12-01',
      vehicleType: 'Tata Ace (Chota Hathi)',
      estimatedCost: 2200,
      itemsToMove: '',
      spaceAvailable: '50% Space Free'
    });
  };

  const handleWhatsAppContact = (pool) => {
    const text = `Hi ${pool.creatorName}! I saw your shifting pool on Unified Sharing from *${pool.fromLocality}* to *${pool.toLocality}* on *${pool.shiftingDate}*.
I am also shifting along this corridor and want to share the ${pool.vehicleType} (Estimated ₹${pool.costPerPerson} each). Can we coordinate?`;

    window.open(`https://api.whatsapp.com/send?phone=${pool.creatorPhone.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredPools = pools.filter(p => 
    !searchCity || p.city.toLowerCase().includes(searchCity.toLowerCase()) || p.fromLocality.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-sky-200 text-xs font-bold mb-4">
              <TrendingDown className="w-4 h-4 text-emerald-300" />
              <span>Save 50% on Moving &amp; Tata Ace / Porter Costs</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Flat Shifting &amp; Tempo Pooling
            </h1>
            <p className="mt-2 text-sm sm:text-base text-sky-100 leading-relaxed">
              Moving flats on the 1st of the month? Don't pay full fare for empty tempo space. Share a mini-truck route with nearby students or roommates and cut moving expenses in half!
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-lg shadow-emerald-500/25 flex items-center space-x-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Post Your Shifting Route</span>
              </button>
              <Link
                to="/calculator"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <span>Split Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <Truck className="w-96 h-96" />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by city (Bengaluru, Pune, Delhi)..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-sky-500 text-slate-800 dark:text-white"
            />
          </div>
          <div className="text-xs text-slate-500 font-bold">
            Showing <span className="text-sky-600 dark:text-sky-400">{filteredPools.length}</span> Active Shifting Routes
          </div>
        </div>

        {/* Active Shifting Pool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPools.map((pool) => (
            <div
              key={pool.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-[11px] font-black uppercase">
                    <Truck className="w-3.5 h-3.5" />
                    <span>{pool.vehicleType}</span>
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Mover</span>
                  </span>
                </div>

                {/* Route */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-start space-x-2 text-xs">
                    <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Pickup Location</div>
                      <div className="font-bold text-slate-900 dark:text-white">{pool.fromLocality} ({pool.city})</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2 text-xs">
                    <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Destination Drop</div>
                      <div className="font-bold text-slate-900 dark:text-white">{pool.toLocality}</div>
                    </div>
                  </div>
                </div>

                {/* Items & Capacity */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Items &amp; Space Available</div>
                  <div className="font-medium text-slate-700 dark:text-slate-300 text-[11px] line-clamp-2">
                    {pool.itemsToMove}
                  </div>
                  <div className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px] pt-1">
                    ✓ {pool.spaceAvailable}
                  </div>
                </div>

              </div>

              {/* Bottom Pricing & WhatsApp Action */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Your Share:</span>
                    <div className="text-2xl font-black text-slate-900 dark:text-white">
                      ₹{pool.costPerPerson}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 line-through">Total ₹{pool.estimatedCost}</span>
                    <div className="text-xs font-bold text-emerald-600">Save 50%</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{pool.shiftingDate}</span>
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">By {pool.creatorName}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleWhatsAppContact(pool)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-emerald-500/20 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Connect &amp; Share Tempo</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Post Shifting Route Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Truck className="w-5 h-5 text-sky-600" />
                <span>Post Shifting Tempo Pool</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePool} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.creatorName}
                    onChange={(e) => setFormData({ ...formData, creatorName: e.target.value })}
                    placeholder="e.g. Aman Deep"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">WhatsApp Phone</label>
                  <input
                    type="text"
                    required
                    value={formData.creatorPhone}
                    onChange={(e) => setFormData({ ...formData, creatorPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">City</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Pune">Pune</option>
                    <option value="Delhi-NCR">Delhi-NCR</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Shifting Date</label>
                  <input
                    type="date"
                    required
                    value={formData.shiftingDate}
                    onChange={(e) => setFormData({ ...formData, shiftingDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">From (Locality)</label>
                  <input
                    type="text"
                    required
                    value={formData.fromLocality}
                    onChange={(e) => setFormData({ ...formData, fromLocality: e.target.value })}
                    placeholder="e.g. HSR Sector 2"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">To (Destination)</label>
                  <input
                    type="text"
                    required
                    value={formData.toLocality}
                    onChange={(e) => setFormData({ ...formData, toLocality: e.target.value })}
                    placeholder="e.g. Whitefield ITPL"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Vehicle &amp; Total Cost</label>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={formData.vehicleType}
                    onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  >
                    <option value="Tata Ace (Chota Hathi)">Tata Ace (Chota Hathi)</option>
                    <option value="Porter 3-Wheeler">Porter 3-Wheeler</option>
                    <option value="Mahindra Bolero Pickup">Mahindra Bolero Pickup</option>
                  </select>
                  <input
                    type="number"
                    value={formData.estimatedCost}
                    onChange={(e) => setFormData({ ...formData, estimatedCost: parseFloat(e.target.value) || 0 })}
                    placeholder="Total ₹ cost"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Items to Move &amp; Space Left</label>
                <input
                  type="text"
                  value={formData.itemsToMove}
                  onChange={(e) => setFormData({ ...formData, itemsToMove: e.target.value })}
                  placeholder="e.g. 1 Bed, 4 Cartons, 50% tempo space available for partner"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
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
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-md cursor-pointer"
                >
                  Publish Shifting Route
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
