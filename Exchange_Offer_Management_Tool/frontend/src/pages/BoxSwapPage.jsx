import React, { useState } from 'react';
import {
  Package,
  Layers,
  Recycle,
  Sparkles,
  Search,
  PlusCircle,
  MessageCircle,
  Building,
  CheckCircle2,
  Trees,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useCommunityPool } from '../hooks/useCommunityPool';

export default function BoxSwapPage() {
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('browse'); // 'browse' | 'post'
  const [filterType, setFilterType] = useState('all');

  const { items: boxListings, createShare: createBoxShare } = useCommunityPool('box_swap', [
    {
      id: 1,
      resident: 'Gaurav Singhal',
      flat: 'Tower 3 - Flat 604, Godrej Woods',
      boxType: 'heavy',
      title: '12 Heavy Duty Corrugated Packers Boxes',
      quantity: 12,
      condition: 'Excellent 5-ply cartons, ideal for books & kitchenware',
      includesBubbleWrap: true,
      availableUntil: 'Today & Tomorrow',
      phone: '9876543210'
    },
    {
      id: 2,
      resident: 'Pooja Hegde',
      flat: 'Wing B - Flat 1102, Prestige Green',
      boxType: 'medium',
      title: '8 Medium Amazon & Delivery Boxes',
      quantity: 8,
      condition: 'Clean, folded flat, ready for immediate pickup',
      includesBubbleWrap: false,
      availableUntil: 'Anytime after 6 PM',
      phone: '9812345678'
    },
    {
      id: 3,
      resident: 'Naveen Kumar',
      flat: 'Block A - Flat 301, Silver Residency',
      boxType: 'wrap',
      title: '15-meter Bubble Wrap Roll + 2 Brown Tape Rolls',
      quantity: 1,
      condition: 'Leftover from shifting, pristine condition',
      includesBubbleWrap: true,
      availableUntil: 'Weekend Preferred',
      phone: '9822334455'
    },
    {
      id: 4,
      resident: 'Sneha & Tarun',
      flat: 'Wing C - Flat 803, Palm Grove',
      boxType: 'heavy',
      title: '18 Large Wardrobe & Heavy Moving Cartons',
      quantity: 18,
      condition: 'Double-walled heavy duty, handles cut out',
      includesBubbleWrap: true,
      availableUntil: 'Till Sunday',
      phone: '9833445566'
    }
  ]);

  const [form, setForm] = useState({
    title: '',
    boxType: 'heavy',
    quantity: '10',
    flat: '',
    resident: '',
    condition: '',
    includesBubbleWrap: false,
    phone: '',
    availableUntil: 'Any evening'
  });

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.flat || !form.phone) {
      addToast('Please fill all required fields', 'error');
      return;
    }
    const newEntry = {
      ...form,
      quantity: parseInt(form.quantity) || 1
    };
    const { synced } = await createBoxShare(newEntry, {
      title: form.title,
      location_or_route: form.flat,
      contact_info: form.phone,
    });
    setActiveTab('browse');
    addToast(synced ? 'Cardboard boxes saved to database!' : 'Cardboard boxes posted locally!', 'success');
  };

  const filtered = boxListings.filter((b) => {
    if (filterType === 'all') return true;
    return b.boxType === filterType;
  });

  const handleConnect = (listing) => {
    const text = `Hi ${listing.resident}, I saw your listing on the Society Shifting Box Swap for ${listing.title} (${listing.flat}). Are these still available for pickup?`;
    window.open(`https://wa.me/91${listing.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Recycle className="w-4 h-4 text-emerald-400" />
            100% Free Society Giveaway • Zero Packaging Waste
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
            Society Shifting Cartons & Box Swap
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Moving out? Don't buy expensive cartons for ₹1,500. Moving in? Don't clutter your balcony with empty boxes. Give away or grab sturdy moving boxes from neighbors in your building!
          </p>
        </div>

        {/* Environmental & Savings Metrics Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Cartons Reused</p>
              <p className="text-lg font-bold text-white">420+ Boxes</p>
              <p className="text-xs text-emerald-400">Prevented from Landfill</p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Resident Money Saved</p>
              <p className="text-lg font-bold text-white">₹1,48,000+</p>
              <p className="text-xs text-amber-400">Avg ₹1,200 per Flat</p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Trees className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Trees Protected</p>
              <p className="text-lg font-bold text-white">18 Trees</p>
              <p className="text-xs text-cyan-400">100% Recycled Usage</p>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center">
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-2xl inline-flex gap-1 shadow-lg">
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'browse'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📦 Available Free Boxes
            </button>
            <button
              onClick={() => setActiveTab('post')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'post'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ➕ Give Away My Empty Cartons
            </button>
          </div>
        </div>

        {activeTab === 'browse' && (
          <div className="space-y-6">
            {/* Filter Chips */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filter Packaging:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Packaging' },
                  { id: 'heavy', label: '📦 Heavy 5-Ply Packers Boxes' },
                  { id: 'medium', label: '📦 Medium Delivery Boxes' },
                  { id: 'wrap', label: '🧻 Bubble Wrap & Tapes' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilterType(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      filterType === f.id
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800/60 text-slate-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Boxes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((b) => (
                <div
                  key={b.id}
                  className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 transition-all hover:shadow-xl hover:shadow-emerald-950/20"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                        {b.boxType === 'heavy' && 'Heavy-Duty 5-Ply'}
                        {b.boxType === 'medium' && 'Medium Amazon/Flipkart'}
                        {b.boxType === 'wrap' && 'Protective Wrap & Tape'}
                      </span>
                      <h3 className="text-base font-bold text-white mt-1">{b.title}</h3>
                    </div>
                    <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                      Qty: {b.quantity}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                    "{b.condition}"
                  </p>

                  <div className="bg-slate-950/80 rounded-xl p-3 space-y-1 text-xs border border-slate-800/80">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-cyan-400" /> {b.flat}
                      </span>
                      <span className="text-slate-400">{b.resident}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400 pt-1">
                      <span>Pickup Time: <strong className="text-white">{b.availableUntil}</strong></span>
                      {b.includesBubbleWrap && (
                        <span className="text-cyan-400 font-semibold">Includes Bubble Wrap</span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleConnect(b)}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-2 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md shadow-emerald-900/30 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" /> Message Neighbor to Pickup
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'post' && (
          <div className="max-w-xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-emerald-400" />
                List Empty Cartons for Neighbor Giveaway
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Clear your balcony space and help someone in your apartment building save moving costs.
              </p>
            </div>

            <form onSubmit={handlePostSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Listing Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. 10 Sturdy Packers & Movers Cartons (Clean)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Packaging Type</label>
                  <select
                    value={form.boxType}
                    onChange={(e) => setForm({ ...form, boxType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="heavy">Heavy-Duty 5-Ply Packers Boxes</option>
                    <option value="medium">Medium Amazon / Courier Boxes</option>
                    <option value="wrap">Bubble Wrap / Packing Tapes</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Approx Quantity</label>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Your Name</label>
                  <input
                    type="text"
                    value={form.resident}
                    onChange={(e) => setForm({ ...form, resident: e.target.value })}
                    placeholder="e.g. Gaurav"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Your Flat & Wing</label>
                  <input
                    type="text"
                    value={form.flat}
                    onChange={(e) => setForm({ ...form, flat: e.target.value })}
                    placeholder="Tower 3, Flat 604"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">WhatsApp / Phone</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Pickup Availability</label>
                  <input
                    type="text"
                    value={form.availableUntil}
                    onChange={(e) => setForm({ ...form, availableUntil: e.target.value })}
                    placeholder="e.g. Evenings after 7 PM"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Condition Description</label>
                <textarea
                  rows="2"
                  value={form.condition}
                  onChange={(e) => setForm({ ...form, condition: e.target.value })}
                  placeholder="e.g. Clean, folded flat, dry condition, taped up nicely."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="wrapCheck"
                  checked={form.includesBubbleWrap}
                  onChange={(e) => setForm({ ...form, includesBubbleWrap: e.target.checked })}
                  className="rounded border-slate-800 text-emerald-500 focus:ring-emerald-500 bg-slate-950"
                />
                <label htmlFor="wrapCheck" className="text-xs text-slate-300">
                  Also includes leftover bubble wrap or tape rolls
                </label>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/30 transition-all text-xs"
              >
                <Package className="w-4 h-4" /> Post Free Boxes to Society
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
