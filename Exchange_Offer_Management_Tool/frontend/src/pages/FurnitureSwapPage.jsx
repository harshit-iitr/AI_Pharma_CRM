import React, { useState } from 'react';
import { 
  Armchair, 
  MapPin, 
  Tag, 
  Search, 
  Plus, 
  Share2, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCommunityPool } from '../hooks/useCommunityPool';

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Featherlite Ergonomic High-Back Office Chair',
    sellerName: 'Rohan Mehra (Moving out to London)',
    sellerPhone: '+91 98450 88991',
    city: 'Bengaluru',
    locality: 'Koramangala 5th Block (Near Sony Signal)',
    condition: 'Like New (8 Months Used)',
    category: 'Work From Home',
    sellingPrice: 2800,
    originalPrice: 9500,
    savingsPercent: '71%',
    availableTill: '2026-11-30',
    description: 'Adjustable lumbar support, pneumatic gas lift, 3D armrests. Super comfortable for 9-hour coding shifts. Moving abroad next week.',
    verified: true
  },
  {
    id: 2,
    title: 'Wakefit Orthopedic Dual Comfort 6-inch Mattress',
    sellerName: 'Sneha Rao (Relocating to Pune)',
    sellerPhone: '+91 98221 33445',
    city: 'Bengaluru',
    locality: 'HSR Layout Sector 1 (27th Main)',
    condition: 'Clean & Sanitized (1 Year Used)',
    category: 'Bedroom',
    sellingPrice: 3200,
    originalPrice: 11000,
    savingsPercent: '71%',
    availableTill: '2026-11-28',
    description: 'Always used with waterproof protector. Zero sagging, fresh and sanitized. Includes 1 free memory foam pillow.',
    verified: true
  },
  {
    id: 3,
    title: 'Godrej 99L Single Door Direct Cool Mini Refrigerator',
    sellerName: 'Aditya Sen (Graduating from college)',
    sellerPhone: '+91 98118 44556',
    city: 'Pune',
    locality: 'Viman Nagar (Near Symbiosis Campus)',
    condition: 'Perfect Working Condition',
    category: 'Appliances',
    sellingPrice: 4500,
    originalPrice: 13500,
    savingsPercent: '67%',
    availableTill: '2026-12-05',
    description: 'Cools water and beer cans in 20 minutes. Silent compressor, 4-star energy rating. Perfect for PG and 1BHK.',
    verified: true
  },
  {
    id: 4,
    title: 'Engineered Wood Study Desk with Book Shelf',
    sellerName: 'Divya Sharma (Flat lease expired)',
    sellerPhone: '+91 98112 77889',
    city: 'Delhi-NCR',
    locality: 'Noida Sector 76',
    condition: 'Good (Minor cosmetic scratches)',
    category: 'Study',
    sellingPrice: 1500,
    originalPrice: 5500,
    savingsPercent: '73%',
    availableTill: '2026-11-29',
    description: 'Spacious 4ft desk with 2 storage shelves and cable pass grommet. Pick up directly from flat.',
    verified: true
  }
];

export default function FurnitureSwapPage() {
  const { items, createShare: createFurnitureShare } = useCommunityPool('furniture_swap', INITIAL_ITEMS);
  const [searchCity, setSearchCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    sellerName: '',
    sellerPhone: '',
    city: 'Bengaluru',
    locality: '',
    category: 'Work From Home',
    sellingPrice: 2000,
    originalPrice: 6000,
    condition: 'Like New',
    description: ''
  });

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.locality || !formData.sellerName) {
      alert('Please fill the item title, locality, and your name.');
      return;
    }

    const newItem = {
      ...formData,
      savingsPercent: `${Math.round(((formData.originalPrice - formData.sellingPrice) / formData.originalPrice) * 100)}%`,
      availableTill: 'Available This Week',
      verified: true
    };

    await createFurnitureShare(newItem, {
      title: formData.title,
      location_or_route: `${formData.locality}, ${formData.city}`,
      contact_info: formData.sellerPhone,
      cost_or_share: `₹${formData.sellingPrice}`,
    });
    setShowAddModal(false);
  };

  const handleWhatsAppChat = (item) => {
    const text = `Hi ${item.sellerName}! I saw your *${item.title}* listed for ₹${item.sellingPrice} on Unified Sharing at *${item.locality}*.
I am interested in buying it. When can I inspect and pick it up?`;

    window.open(`https://api.whatsapp.com/send?phone=${item.sellerPhone.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredItems = items.filter(item => {
    const matchCity = !searchCity || item.city.toLowerCase().includes(searchCity.toLowerCase()) || item.locality.toLowerCase().includes(searchCity.toLowerCase());
    const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchCity && matchCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-sky-700 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-purple-200 text-xs font-bold mb-4">
              <TrendingDown className="w-4 h-4 text-emerald-300" />
              <span>Save 70% on Moving-Out Furniture &amp; Appliances</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Flatmate Furniture &amp; Appliance Swap
            </h1>
            <p className="mt-2 text-sm sm:text-base text-purple-100 leading-relaxed">
              Moving out? Don't throw away your study desks, chairs, fridges, or mattresses. Sell or swap directly with incoming flatmates in your neighborhood at 70% off retail prices!
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="px-5 py-3 rounded-2xl bg-white text-purple-800 hover:bg-purple-50 font-black text-xs shadow-lg flex items-center space-x-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-purple-600" />
                <span>Sell Moving-Out Furniture</span>
              </button>
              <Link
                to="/item-sharing"
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2"
              >
                <Armchair className="w-4 h-4" />
                <span>Borrow Society Tools</span>
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <Armchair className="w-96 h-96" />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {['All', 'Work From Home', 'Bedroom', 'Appliances', 'Study'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-purple-600 text-white shadow-xs' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search locality (Koramangala, HSR, Viman Nagar)..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-purple-500 text-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Furniture Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[11px] font-black uppercase">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{item.category}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                    {item.condition}
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-900 dark:text-white line-clamp-2 leading-tight">
                  {item.title}
                </h3>

                {/* Locality */}
                <div className="flex items-start space-x-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{item.locality} ({item.city})</span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 italic">
                  "{item.description}"
                </p>

                <div className="text-[11px] text-slate-400 font-medium">
                  {item.sellerName}
                </div>

              </div>

              {/* Bottom Price & WhatsApp Action */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Deal Price:</span>
                    <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
                      ₹{item.sellingPrice.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 line-through">₹{item.originalPrice.toLocaleString('en-IN')} New</span>
                    <div className="text-xs font-bold text-emerald-600">Save {item.savingsPercent}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleWhatsAppChat(item)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-emerald-500/20 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chat &amp; Buy on WhatsApp</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Sell Furniture Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Armchair className="w-5 h-5 text-purple-600" />
                <span>Sell Moving-Out Furniture</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Item Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Featherlite Ergonomic Chair / Wakefit Mattress"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rohan Mehra"
                    value={formData.sellerName}
                    onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">WhatsApp Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.sellerPhone}
                    onChange={(e) => setFormData({ ...formData, sellerPhone: e.target.value })}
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
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Locality</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Koramangala 5th Block"
                    value={formData.locality}
                    onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={formData.sellingPrice}
                    onChange={(e) => setFormData({ ...formData, sellingPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Item Description &amp; Moving Reason</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Moving out next Friday. Used carefully, pick up directly from apartment."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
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
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black shadow-md cursor-pointer"
                >
                  Post Furniture Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
