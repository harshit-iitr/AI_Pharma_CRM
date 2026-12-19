import React, { useState } from 'react';
import {
  HeartPulse,
  Thermometer,
  Activity,
  Wind,
  Bandage,
  Flame,
  Search,
  PlusCircle,
  PhoneCall,
  MessageCircle,
  AlertTriangle,
  ShieldCheck,
  Building,
  Clock,
  Sparkles
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useCommunityPool } from '../hooks/useCommunityPool';

export default function MedicineSwapPage() {
  const { addToast } = useToast();

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const { items: emergencyItems, createShare: createMedicineShare } = useCommunityPool('medicine_swap', [
    {
      id: 1,
      name: 'Dr. Morepen Digital Thermometer',
      category: 'diagnostic',
      flat: 'Wing B - Flat 402, Prestige Green',
      ownerName: 'Vikram Mehta',
      is24x7: true,
      condition: 'Sanitized & Working (Brand New Battery)',
      phone: '9876543210'
    },
    {
      id: 2,
      name: 'Omron Automatic Blood Pressure (BP) Monitor',
      category: 'diagnostic',
      flat: 'Tower 2 - Flat 804, Godrej Woods',
      ownerName: 'Dr. Shalini Iyer',
      is24x7: true,
      condition: 'Cuff Size Medium/Large, calibrated',
      phone: '9812345678'
    },
    {
      id: 3,
      name: 'Philips Compressor Nebulizer Machine',
      category: 'respiratory',
      flat: 'Wing A - Flat 201, Silver Residency',
      ownerName: 'Kunal Joshi',
      is24x7: true,
      condition: 'Child & Adult mask kit available',
      phone: '9822334455'
    },
    {
      id: 4,
      name: 'BPL Pulse Oximeter (SpO2 & Pulse Rate)',
      category: 'diagnostic',
      flat: 'Block C - Flat 503, Palm Grove',
      ownerName: 'Rohit Verma',
      is24x7: false,
      condition: 'Available till 1:00 AM & Morning',
      phone: '9833445566'
    },
    {
      id: 5,
      name: 'First-Aid Kit: Betadine, Cotton, Bandages & Burnol',
      category: 'firstaid',
      flat: 'Tower 4 - Flat 1102, Prestige Green',
      ownerName: 'Priya Nambiar',
      is24x7: true,
      condition: 'Sealed sterile gauze & antiseptic',
      phone: '9844556677'
    },
    {
      id: 6,
      name: 'Electric Heating Gel Bag & Ortho Ice Pack',
      category: 'firstaid',
      flat: 'Wing B - Flat 901, Godrej Woods',
      ownerName: 'Amit Saxena',
      is24x7: true,
      condition: 'Pre-charged heat gel pad for back/knee pain',
      phone: '9855667788'
    }
  ]);

  const [newItem, setNewItem] = useState({
    name: '',
    category: 'diagnostic',
    flat: '',
    ownerName: '',
    is24x7: true,
    condition: '',
    phone: ''
  });

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.flat || !newItem.phone) {
      addToast('Please fill all required fields', 'error');
      return;
    }
    const itemToAdd = {
      ...newItem,
      title: newItem.name
    };
    const { synced } = await createMedicineShare(itemToAdd, {
      title: newItem.name,
      location_or_route: newItem.flat,
      contact_info: newItem.phone,
    });
    setShowAddModal(false);
    setNewItem({
      name: '',
      category: 'diagnostic',
      flat: '',
      ownerName: '',
      is24x7: true,
      condition: '',
      phone: ''
    });
    addToast(synced ? 'Emergency kit saved in database!' : 'Emergency first-aid item listed locally!', 'success');
  };

  const filteredItems = emergencyItems.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.flat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCallNeighbor = (phone) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleWhatsAppNeighbor = (item) => {
    const text = `URGENT MEDICAL BORROW: Hi ${item.ownerName}, I am your neighbor from the same apartment society. Do you currently have the ${item.name} available to borrow for an emergency?`;
    window.open(`https://wa.me/91${item.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold uppercase tracking-wider">
            <HeartPulse className="w-4 h-4 text-rose-400" />
            2:00 AM Midnight Community First-Aid
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-red-300 to-amber-300 bg-clip-text text-transparent">
            Society Midnight First-Aid & Emergency Kit
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            When pharmacies close and emergencies strike at 2 AM, quickly borrow digital thermometers, BP monitors, nebulizers, or sterile bandages from trusted neighbors in your building.
          </p>
        </div>

        {/* Emergency SOS Banner */}
        <div className="bg-gradient-to-r from-red-950/80 via-slate-900 to-red-950/80 border border-red-500/40 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Critical Medical Emergency? Call 112 / 108 Immediately</h4>
              <p className="text-xs text-red-300">This community kit is for borrowing diagnostic devices & first-aid; call ambulance for severe symptoms.</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <a
              href="tel:108"
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-red-900/40"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Call 108 Ambulance
            </a>
          </div>
        </div>

        {/* Filter & Action Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 p-4 rounded-2xl">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search thermometer, nebulizer, BP monitor, flat no..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Items' },
              { id: 'diagnostic', label: '🌡️ Thermometer & BP' },
              { id: 'respiratory', label: '💨 Nebulizer' },
              { id: 'firstaid', label: '🩹 Bandage & Ice Pack' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-slate-800/60 text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Add Item Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-rose-950/30 transition-all shrink-0"
          >
            <PlusCircle className="w-4 h-4" /> List My First-Aid Item
          </button>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 transition-all hover:shadow-xl hover:shadow-rose-950/20"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                    {item.category === 'diagnostic' && 'Diagnostic Device'}
                    {item.category === 'respiratory' && 'Respiratory Device'}
                    {item.category === 'firstaid' && 'First-Aid Kit & Care'}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1">{item.name}</h3>
                </div>
                {item.is24x7 ? (
                  <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold px-2 py-0.5 rounded-full shrink-0">
                    ⚡ 24x7 Available
                  </span>
                ) : (
                  <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full shrink-0">
                    Day / Evening
                  </span>
                )}
              </div>

              <div className="bg-slate-950/60 rounded-xl p-3 space-y-1.5 text-xs border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Building className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="font-semibold text-white">{item.flat}</span>
                </div>
                <div className="text-slate-400">
                  Neighbor: <strong className="text-slate-200">{item.ownerName}</strong>
                </div>
                <div className="text-slate-400 italic">
                  Condition: {item.condition}
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => handleCallNeighbor(item.phone)}
                  className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-rose-900/30"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Call Flat
                </button>
                <button
                  onClick={() => handleWhatsAppNeighbor(item)}
                  className="flex-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 font-semibold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal: Add Item */}
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-rose-400" />
                List Emergency Item to Society Kit
              </h3>
              <p className="text-xs text-slate-400">
                Help your neighbors in midnight emergencies by registering first-aid items or medical devices you own.
              </p>

              <form onSubmit={handleAddItem} className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Item Name</label>
                  <input
                    type="text"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    placeholder="e.g. Omron BP Monitor or Hot Water Bag"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Category</label>
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                    >
                      <option value="diagnostic">Diagnostic (Thermometer, BP, SpO2)</option>
                      <option value="respiratory">Respiratory (Nebulizer, Steamer)</option>
                      <option value="firstaid">First-Aid (Bandages, Ice Pack, Burnol)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Your Flat & Wing</label>
                    <input
                      type="text"
                      value={newItem.flat}
                      onChange={(e) => setNewItem({ ...newItem, flat: e.target.value })}
                      placeholder="Wing B, Flat 402"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Your Name</label>
                    <input
                      type="text"
                      value={newItem.ownerName}
                      onChange={(e) => setNewItem({ ...newItem, ownerName: e.target.value })}
                      placeholder="e.g. Dr. Shalini"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={newItem.phone}
                      onChange={(e) => setNewItem({ ...newItem, phone: e.target.value })}
                      placeholder="9876543210"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Condition & Instructions</label>
                  <input
                    type="text"
                    value={newItem.condition}
                    onChange={(e) => setNewItem({ ...newItem, condition: e.target.value })}
                    placeholder="e.g. Clean & tested, please sanitize before returning"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold py-2 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold py-2 rounded-xl transition-colors shadow-lg shadow-rose-900/30"
                  >
                    Save Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
