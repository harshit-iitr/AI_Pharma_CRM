import React, { useState } from 'react';
import {
  Wrench,
  Plus,
  Smartphone,
  X
} from 'lucide-react';
import { useCommunityPool } from '../hooks/useCommunityPool';

export default function ItemSharingPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showLendModal, setShowLendModal] = useState(false);

  // Sample society tools and gadgets
  const { items, createShare: createItemShare } = useCommunityPool('equipment_share', [
    {
      id: 1,
      title: 'Bosch 550W Impact Hammer Drill & Bit Set',
      category: 'tools',
      categoryLabel: 'Power Tools 🔨',
      hostName: 'Vikram Singhania (Tower B, Flat 402)',
      availability: 'Available Today',
      borrowFee: 'FREE (Chai Courtesy)',
      securityDeposit: '₹500 (Refundable)',
      maxDuration: 'Up to 4 Hours',
      description: 'Complete with concrete & wood drill bits. Ideal for wall frames and curtain rods.',
    },
    {
      id: 2,
      title: '6-Step Heavy-Duty Foldable Aluminium Ladder',
      category: 'tools',
      categoryLabel: 'Home Utility 🪜',
      hostName: 'Priya Patel (Block 4, Flat 105)',
      availability: 'Available',
      borrowFee: 'FREE',
      securityDeposit: 'ID Card Verification',
      maxDuration: 'Up to 1 Day',
      description: 'Sturdy 6-ft ladder with anti-skid rubber feet for ceiling fan cleaning or painting.',
    },
    {
      id: 3,
      title: 'Quechua 4-Person Waterproof Camping Tent',
      category: 'camping',
      categoryLabel: 'Travel & Camping 🏕️',
      hostName: 'Kunal Verma (Wing A, Flat 801)',
      availability: 'Available for Weekend',
      borrowFee: '₹150 / weekend',
      securityDeposit: '₹1,000 (Refundable)',
      maxDuration: '2 Days',
      description: 'Wind-resistant camping tent with dual vestibules. Clean and disinfected.',
    },
    {
      id: 4,
      title: 'AgriPro 1800W High Pressure Car & Balcony Washer',
      category: 'appliances',
      categoryLabel: 'Car & Balcony 🚗',
      hostName: 'Aarav Sharma (Tower C, Flat 204)',
      availability: 'Available on Sunday',
      borrowFee: '₹50 maintenance split',
      securityDeposit: '₹500 (Refundable)',
      maxDuration: '3 Hours',
      description: 'Ideal for deep cleaning dusty car exteriors, bikes, or garden patio tiles.',
    },
    {
      id: 5,
      title: 'Sony PlayStation 5 DualSense Extra Controller',
      category: 'gaming',
      categoryLabel: 'Gaming & Console 🎮',
      hostName: 'Rohan Verma (Tower B, Flat 301)',
      availability: 'Available',
      borrowFee: 'FREE',
      securityDeposit: 'Society Resident Verification',
      maxDuration: 'Overnight',
      description: 'Extra controller for FIFA or fighting game nights with roommates.',
    }
  ]);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('tools');
  const [formLocation, setFormLocation] = useState('Tower B, Flat 402');
  const [formFee, setFormFee] = useState('FREE');
  const [formDeposit, setFormDeposit] = useState('₹500 (Refundable)');
  const [formDuration, setFormDuration] = useState('Up to 4 Hours');
  const [formDesc, setFormDesc] = useState('');

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(it => it.category === selectedCategory);

  const handleCreateLend = async (e) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const newEntry = {
      title: formTitle,
      category: formCategory,
      categoryLabel: formCategory === 'tools' ? 'Power Tools 🔨' : formCategory === 'camping' ? 'Camping Gear 🏕️' : 'Home Appliances ⚡',
      hostName: `You (${formLocation})`,
      availability: 'Available Now',
      borrowFee: formFee,
      securityDeposit: formDeposit,
      maxDuration: formDuration,
      description: formDesc || 'Ready to lend to confirmed society members.',
    };

    await createItemShare(newEntry, {
      title: formTitle,
      location_or_route: formLocation,
      cost_or_share: formFee,
    });
    setShowLendModal(false);
    setFormTitle('');
    setFormDesc('');
    alert('Your tool has been listed in the society library! Neighbors can now borrow it respectfully.');
  };

  const handleBorrowRequest = (it) => {
    const text = `🛠️ *SOCIETY TOOL BORROW REQUEST*
Hi ${it.hostName}! I live in the apartment community and would like to borrow your *${it.title}* (${it.maxDuration}).
I agree to the return terms and refundable deposit (${it.securityDeposit}). When is a good time to pick it up?`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 text-xs font-black">
            <Wrench className="w-4 h-4" />
            <span>Hyperlocal Society Tool &amp; Gadget Borrowing Hub</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Dost-Library: Borrow Tools &amp; Appliances
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Why spend ₹5,000 on a drill machine or ladder you use once a year? Borrow idle tools from trusted society residents for 2 hours or over the weekend!
          </p>
        </div>

        {/* Filter Pills & Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-slate-800 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Items' },
              { id: 'tools', label: 'Power Tools 🔨' },
              { id: 'camping', label: 'Camping & Travel 🏕️' },
              { id: 'appliances', label: 'Appliances ⚡' },
              { id: 'gaming', label: 'Gaming 🎮' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowLendModal(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-xs shadow-md shadow-blue-500/25 flex items-center space-x-1.5 transition cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Lend an Idle Tool</span>
          </button>
        </div>

        {/* Grid of Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((it) => (
            <div
              key={it.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 card-shadow p-6 space-y-4 flex flex-col justify-between hover:border-sky-300 transition"
            >
              <div className="space-y-3">
                
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-100 text-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
                    {it.categoryLabel}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-600">
                    {it.borrowFee}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    {it.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Owner: <strong className="text-slate-700 dark:text-slate-300">{it.hostName}</strong>
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {it.description}
                </p>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Duration:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{it.maxDuration}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Deposit:</span>
                    <strong className="text-emerald-600">{it.securityDeposit}</strong>
                  </div>
                </div>

              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handleBorrowRequest(it)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs shadow-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Request to Borrow</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Modal: Lend a Tool */}
        {showLendModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      Lend an Idle Tool / Appliance
                    </h3>
                    <p className="text-xs text-slate-400">Share unused household items with society neighbors</p>
                  </div>
                </div>
                <button onClick={() => setShowLendModal(false)} className="p-1.5 rounded-full text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateLend} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Item Title & Model</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Bosch Hammer Drill 550W / 6-Step Ladder"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Category</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-medium"
                    >
                      <option value="tools">Power Tools</option>
                      <option value="camping">Camping & Travel</option>
                      <option value="appliances">Home Appliances</option>
                      <option value="gaming">Gaming & Entertainment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Society Tower / Flat</label>
                    <input
                      type="text"
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Borrow Fee</label>
                    <input
                      type="text"
                      value={formFee}
                      onChange={(e) => setFormFee(e.target.value)}
                      placeholder="e.g. FREE"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Deposit</label>
                    <input
                      type="text"
                      value={formDeposit}
                      onChange={(e) => setFormDeposit(e.target.value)}
                      placeholder="e.g. ₹500"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Max Borrow Time</label>
                    <input
                      type="text"
                      value={formDuration}
                      onChange={(e) => setFormDuration(e.target.value)}
                      placeholder="e.g. 4 Hours"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Brief Description / Conditions</label>
                  <textarea
                    rows={2}
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="e.g. Includes drill bits. Please return in clean condition."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-xs shadow-md mt-2"
                >
                  Publish in Society Tool Library
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
