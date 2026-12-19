import React, { useState } from 'react';
import {
  Heart,
  Dog,
  Cat,
  Trees,
  Fish,
  Calendar,
  ShieldCheck,
  Star,
  MessageCircle,
  PlusCircle,
  Clock,
  Sparkles,
  Award
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useCommunityPool } from '../hooks/useCommunityPool';

export default function PetSittingPage() {
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('browse'); // 'browse' | 'request' | 'offer'
  const [categoryFilter, setCategoryFilter] = useState('all');

  const { items: sitters, createShare: createPetCareShare } = useCommunityPool('pet_sitting', [
    {
      id: 1,
      name: 'Ananya Deshmukh',
      flat: 'Wing B - Flat 704, Godrej Woods',
      category: 'dog',
      badge: 'Certified Dog Lover',
      experience: 'Experienced with Golden Retrievers & Beagles',
      karmaPoints: 480,
      reviewsCount: 14,
      availability: 'Available Evenings & Weekends',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      phone: '9876543210'
    },
    {
      id: 2,
      name: 'Rohan & Preeti',
      flat: 'Tower 4 - Flat 1202, Prestige Green',
      category: 'plant',
      badge: 'Master Urban Gardener',
      experience: 'Cares for 40+ balcony plants, bonsais & orchids',
      karmaPoints: 350,
      reviewsCount: 9,
      availability: 'Daily Morning Watering (7:30 AM)',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      phone: '9812345678'
    },
    {
      id: 3,
      name: 'Dr. Vivek Menon',
      flat: 'Block C - Flat 301, Silver Residency',
      category: 'cat',
      badge: 'Vet Tech & Cat Whisperer',
      experience: 'Persian, Indie & Siamese friendly with daily litter care',
      karmaPoints: 620,
      reviewsCount: 22,
      availability: 'Flexible (Work From Home)',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      phone: '9822334455'
    },
    {
      id: 4,
      name: 'Kavita Sundaram',
      flat: 'Wing A - Flat 502, Palm Grove',
      category: 'bird_fish',
      badge: 'Aquarium & Aviary Enthusiast',
      experience: 'Precise fish pellet rationing & lovebird maintenance',
      karmaPoints: 210,
      reviewsCount: 6,
      availability: 'Alternate Days or Long Weekends',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      phone: '9833445566'
    }
  ]);

  // Request Form
  const [requestForm, setRequestForm] = useState({
    petType: 'dog',
    petName: 'Bruno',
    breedOrSpecies: 'Golden Retriever (2 yrs old)',
    societyName: 'Godrej Woods, Sector 43',
    flatNo: 'Wing B, Flat 402',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    careNotes: 'Needs 2 walks daily (7:30 AM & 8:00 PM), pedigree chicken kibble twice daily. Friendly with humans.',
    emergencyVetPhone: '+91 98111 22233',
    karmaReward: 100
  });

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    await createPetCareShare({
      name: `Care Needed: ${requestForm.petName} (${requestForm.petType})`,
      title: `Care Needed: ${requestForm.petName}`,
      flat: `${requestForm.flatNo}, ${requestForm.societyName}`,
      category: requestForm.petType,
      badge: `${requestForm.karmaReward} Karma Reward`,
      experience: requestForm.careNotes,
      karmaPoints: requestForm.karmaReward,
      reviewsCount: 0,
      availability: `${requestForm.startDate} to ${requestForm.endDate}`,
      avatar: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=150&auto=format&fit=crop&q=80',
      phone: requestForm.emergencyVetPhone.replace(/[^0-9]/g, '').slice(-10) || '9811122233',
    }, {
      title: `Pet/Plant Care: ${requestForm.petName}`,
      location_or_route: `${requestForm.flatNo}, ${requestForm.societyName}`,
      target_date: `${requestForm.startDate} to ${requestForm.endDate}`,
      contact_info: requestForm.emergencyVetPhone,
      cost_or_share: `${requestForm.karmaReward} Karma`,
    });
    addToast(`Care swap request saved for ${requestForm.petName}! Society neighbors will be notified.`, 'success');
    setActiveTab('browse');
  };

  const filteredSitters = sitters.filter((s) => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'dog' && s.category === 'dog') return true;
    if (categoryFilter === 'cat' && s.category === 'cat') return true;
    if (categoryFilter === 'plant' && s.category === 'plant') return true;
    if (categoryFilter === 'bird_fish' && s.category === 'bird_fish') return true;
    return false;
  });

  const handleConnect = (sitter) => {
    const text = `Hi ${sitter.name}, I found your profile on the Society Pet & Plant Sitting Swap network (${sitter.flat}). Are you available to help look after my pets/plants during my upcoming trip?`;
    window.open(`https://wa.me/91${sitter.phone}?text=${encodeURIComponent(text)}`, '_blank');
    addToast(`Connecting with ${sitter.name} on WhatsApp...`, 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold uppercase tracking-wider">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            Zero Commercial Fees • 100% Neighbor Trust
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-pink-300 to-amber-300 bg-clip-text text-transparent">
            Society Pet & Plant Sitting Swap
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Never worry about boarding kennels or dried balcony plants when traveling. Swap loving care with trusted, verified neighbors inside your own apartment society.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center">
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-2xl inline-flex gap-1 shadow-lg">
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'browse'
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🐾 Browse Verified Sitters
            </button>
            <button
              onClick={() => setActiveTab('request')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'request'
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ➕ Post Travel Swap Request
            </button>
          </div>
        </div>

        {activeTab === 'browse' && (
          <div className="space-y-6">
            {/* Filter Chips */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filter Category:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Helpers', icon: Sparkles },
                  { id: 'dog', label: 'Dogs', icon: Dog },
                  { id: 'cat', label: 'Cats', icon: Cat },
                  { id: 'plant', label: 'Balcony Plants', icon: Trees },
                  { id: 'bird_fish', label: 'Birds & Fish', icon: Fish }
                ].map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                        categoryFilter === cat.id
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : 'bg-slate-800/60 text-slate-400 hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sitter Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredSitters.map((sitter) => (
                <div
                  key={sitter.id}
                  className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 transition-all hover:shadow-xl hover:shadow-rose-950/20"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={sitter.avatar}
                      alt={sitter.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-rose-500/30"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white truncate">{sitter.name}</h3>
                        <span className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                          <Award className="w-3.5 h-3.5" /> {sitter.karmaPoints} Karma
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{sitter.flat}</p>
                      <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" /> {sitter.badge}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                    "{sitter.experience}"
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Clock className="w-3.5 h-3.5" /> {sitter.availability}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {sitter.reviewsCount} Swaps Completed
                    </span>
                  </div>

                  <button
                    onClick={() => handleConnect(sitter)}
                    className="w-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold py-2 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md shadow-rose-900/30 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" /> Connect via WhatsApp
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'request' && (
          <div className="max-w-2xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-rose-400" />
                Post a Pet or Plant Care Request
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Neighbors in your society will see this and can volunteer to help while you are out of station.
              </p>
            </div>

            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">What needs care?</label>
                  <select
                    value={requestForm.petType}
                    onChange={(e) => setRequestForm({ ...requestForm, petType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="dog">🐕 Dog / Puppy</option>
                    <option value="cat">🐈 Cat / Kitten</option>
                    <option value="plant">🪴 Balcony / Indoor Plants</option>
                    <option value="bird_fish">🐦 Birds / 🐠 Fish</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Pet Name or Plant Count</label>
                  <input
                    type="text"
                    value={requestForm.petName}
                    onChange={(e) => setRequestForm({ ...requestForm, petName: e.target.value })}
                    placeholder="e.g. Bruno (or 15 potted plants)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">From Date</label>
                  <input
                    type="date"
                    value={requestForm.startDate}
                    onChange={(e) => setRequestForm({ ...requestForm, startDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">To Date</label>
                  <input
                    type="date"
                    value={requestForm.endDate}
                    onChange={(e) => setRequestForm({ ...requestForm, endDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Apartment / Society Name</label>
                  <input
                    type="text"
                    value={requestForm.societyName}
                    onChange={(e) => setRequestForm({ ...requestForm, societyName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Flat / Wing No</label>
                  <input
                    type="text"
                    value={requestForm.flatNo}
                    onChange={(e) => setRequestForm({ ...requestForm, flatNo: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Care & Feeding Instructions</label>
                <textarea
                  rows="3"
                  value={requestForm.careNotes}
                  onChange={(e) => setRequestForm({ ...requestForm, careNotes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Emergency Vet / Contact</label>
                  <input
                    type="text"
                    value={requestForm.emergencyVetPhone}
                    onChange={(e) => setRequestForm({ ...requestForm, emergencyVetPhone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Karma Points Offered</label>
                  <input
                    type="number"
                    value={requestForm.karmaReward}
                    onChange={(e) => setRequestForm({ ...requestForm, karmaReward: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-rose-900/30 transition-all text-sm"
              >
                <Heart className="w-4 h-4 fill-white" /> Post Swap Request to Society
              </button>
            </form>
          </div>
        )}

        {/* Community Trust Banner */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-rose-400" /> Safe & Verified Community
          </p>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            All sitters must verify resident status via building WhatsApp groups or society maintenance receipts before accepting pet access keys.
          </p>
        </div>

      </div>
    </div>
  );
}
