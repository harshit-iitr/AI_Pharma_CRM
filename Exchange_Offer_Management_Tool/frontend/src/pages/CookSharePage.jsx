import React, { useState } from 'react';
import { 
  Utensils, 
  MapPin, 
  Star, 
  Users, 
  Clock, 
  ShieldCheck, 
  Share2, 
  Plus, 
  Search, 
  CheckCircle2, 
  Sparkles,
  PhoneCall,
  DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCommunityPool } from '../hooks/useCommunityPool';

const INITIAL_COOKS = [
  {
    id: 1,
    name: 'Suman Devi',
    phone: '+91 98450 33441',
    city: 'Bengaluru',
    localities: 'HSR Layout Sectors 1-4, Green Glen Bellandur',
    experienceYears: 7,
    rating: 4.9,
    reviewsCount: 38,
    cuisineSpecialties: ['North Indian', 'Phulka Rotis', 'Dal Tadka', 'Paneer Gravy', 'Khichdi'],
    dietTypes: 'Pure Veg & Egg-friendly Kitchens',
    monthlyChargeSingleFlat: 3600,
    twoFlatSplitPerFlat: 1800,
    timingSlots: 'Morning 7:30 AM & Evening 7:00 PM',
    verifiedId: true,
    bio: 'Punctual, hygienic, makes soft rotis and home-style nutritious food. Trusted across 3 apartment societies in HSR.'
  },
  {
    id: 2,
    name: 'Lakshmi Amma',
    phone: '+91 98220 77889',
    city: 'Bengaluru',
    localities: 'Koramangala 4th-6th Block, Ejipura',
    experienceYears: 10,
    rating: 4.8,
    reviewsCount: 44,
    cuisineSpecialties: ['South Indian Breakfast', 'Sambar/Rasam', 'Lemon Rice', 'North Veg'],
    dietTypes: 'Strict Vegetarian (Separate Utensils)',
    monthlyChargeSingleFlat: 3400,
    twoFlatSplitPerFlat: 1700,
    timingSlots: 'Morning 8:00 AM & Afternoon 1:00 PM',
    verifiedId: true,
    bio: 'Specialist in healthy south Indian meal preps, batter preparation, and clean kitchen maintenance.'
  },
  {
    id: 3,
    name: 'Rameshwar Yadav',
    phone: '+91 98112 55667',
    city: 'Pune',
    localities: 'Hinjewadi Phase 1 & 2, Wakad',
    experienceYears: 6,
    rating: 4.9,
    reviewsCount: 29,
    cuisineSpecialties: ['North Indian', 'Bihari Champaran Style', 'Biryani', 'Chai & Snacks'],
    dietTypes: 'Veg & Non-Veg Specialist',
    monthlyChargeSingleFlat: 4000,
    twoFlatSplitPerFlat: 2000,
    timingSlots: 'Morning 8:30 AM & Evening 8:00 PM',
    verifiedId: true,
    bio: 'Excellent non-veg curry and North Indian thali cook. Works for IT bachelors in Hinjewadi.'
  }
];

export default function CookSharePage() {
  const { items: cooks, createShare: createCookShare } = useCommunityPool('cook_share', INITIAL_COOKS);
  const [searchCity, setSearchCity] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Bengaluru',
    localities: '',
    cuisine: '',
    monthlyCharge: 3600,
    timings: 'Morning & Evening',
    dietTypes: 'Veg / Non-Veg'
  });

  const handleAddCook = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.localities) {
      alert('Please fill the cook name and localities.');
      return;
    }

    const newCook = {
      name: formData.name,
      phone: formData.phone || '+91 98000 00000',
      city: formData.city,
      localities: formData.localities,
      experienceYears: 5,
      rating: 4.9,
      reviewsCount: 1,
      cuisineSpecialties: formData.cuisine.split(',').map(s => s.trim()),
      dietTypes: formData.dietTypes,
      monthlyChargeSingleFlat: formData.monthlyCharge,
      twoFlatSplitPerFlat: Math.round(formData.monthlyCharge / 2),
      timingSlots: formData.timings,
      verifiedId: true,
      bio: 'Recommended by society flatmates for delicious daily home-style food.'
    };

    await createCookShare(newCook, {
      title: `${formData.name} (${formData.city})`,
      location_or_route: `${formData.localities}, ${formData.city}`,
      contact_info: formData.phone,
      cost_or_share: `₹${formData.monthlyCharge}/mo`,
    });
    setShowAddModal(false);
  };

  const handleWhatsAppContact = (cook) => {
    const text = `Hello ${cook.name}! I found your recommendation on Unified Sharing for *${cook.localities}*. 
We want to hire you for daily home cooking (shared across 2 flatmates @ ₹${cook.twoFlatSplitPerFlat}/month each). Are you available for ${cook.timingSlots}?`;

    window.open(`https://api.whatsapp.com/send?phone=${cook.phone.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredCooks = cooks.filter(c => 
    !searchCity || c.city.toLowerCase().includes(searchCity.toLowerCase()) || c.localities.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-100 text-xs font-bold mb-4">
              <Utensils className="w-4 h-4 text-amber-300" />
              <span>Society Cook &amp; Domestic Help Network</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Verified Society Cooks &amp; Maid Sharing
            </h1>
            <p className="mt-2 text-sm sm:text-base text-amber-100 leading-relaxed">
              Find hygienic, trustworthy home cooks recommended by verified flatmates in your building. Share monthly cook charges between 2 flats to cut eating expenses by 50%!
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="px-5 py-3 rounded-2xl bg-white text-orange-700 hover:bg-orange-50 font-black text-xs shadow-lg flex items-center space-x-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-orange-600" />
                <span>Recommend Your Building Cook</span>
              </button>
              <Link
                to="/calculator"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <span>Cook Split Khata</span>
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <Utensils className="w-96 h-96" />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by city or locality (HSR, Koramangala, Wakad)..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-amber-500 text-slate-800 dark:text-white"
            />
          </div>
          <div className="text-xs text-slate-500 font-bold">
            Showing <span className="text-amber-600 dark:text-amber-400">{filteredCooks.length}</span> Verified Society Cooks
          </div>
        </div>

        {/* Cook Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCooks.map((cook) => (
            <div
              key={cook.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Header Profile Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                      <span>{cook.name}</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    </h3>
                    <div className="flex items-center space-x-1.5 mt-0.5 text-xs text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{cook.rating}</span>
                      <span className="text-slate-400 font-normal">({cook.reviewsCount} reviews)</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500">{cook.experienceYears} yrs exp</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-black uppercase">
                    ID Verified
                  </span>
                </div>

                {/* Localities & Timings */}
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-start space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span className="line-clamp-1 font-medium">{cook.localities}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <span>{cook.timingSlots}</span>
                  </div>
                </div>

                {/* Signature Dishes Tags */}
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 mb-1.5">Signature Dishes</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cook.cuisineSpecialties.map((dish, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[10px] font-semibold border border-amber-100 dark:border-amber-900/40"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs text-slate-500 leading-relaxed italic line-clamp-2">
                  "{cook.bio}"
                </p>

              </div>

              {/* Pricing & Contact WhatsApp */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">2-Flat Sharing Rate:</span>
                    <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                      ₹{cook.twoFlatSplitPerFlat} <span className="text-xs text-slate-400 font-normal">/month/flat</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 line-through">₹{cook.monthlyChargeSingleFlat} solo</span>
                    <div className="text-xs font-bold text-amber-600">Save 50%</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleWhatsAppContact(cook)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-emerald-500/20 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Contact Cook on WhatsApp</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Add Cook Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Utensils className="w-5 h-5 text-amber-600" />
                <span>Recommend Your Society Cook</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCook} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Cook Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Suman Devi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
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
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Societies / Localities Serviced</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HSR Sector 2, Green Glen Layout"
                  value={formData.localities}
                  onChange={(e) => setFormData({ ...formData, localities: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Specialty Dishes (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Phulkas, Dal Makhani, Pulao, Paneer"
                  value={formData.cuisine}
                  onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Solo Monthly Charge (₹)</label>
                  <input
                    type="number"
                    value={formData.monthlyCharge}
                    onChange={(e) => setFormData({ ...formData, monthlyCharge: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Available Timings</label>
                  <input
                    type="text"
                    value={formData.timings}
                    onChange={(e) => setFormData({ ...formData, timings: e.target.value })}
                    placeholder="Morning 8 AM & Evening 7 PM"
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
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black shadow-md cursor-pointer"
                >
                  Publish Recommendation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
