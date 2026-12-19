import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Train,
  MapPin,
  Star,
  Search,
  Share2,
  Copy,
  Coffee,
  CheckCircle2,
  Award,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function StationFoodPage() {
  const { addToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('all');

  const foodStations = [
    {
      id: 1,
      stationName: 'Ratlam Junction (RTM)',
      zone: 'west',
      specialty: 'Ratlami Sev & Garma-Garam Poha',
      platform: 'Platform 2 & 3',
      stallName: 'Official Ratlam Sev Kendra & Jain Poha Stall',
      priceRange: '₹30 – ₹70 per packet',
      rating: 4.9,
      vegOnly: true,
      description: 'World-famous clove-infused spicy sev that has been an IRCTC traveler tradition for over 80 years. Freshly made during train halts.',
      timing: '24 Hours Available'
    },
    {
      id: 2,
      stationName: 'Agra Cantt (AGC)',
      zone: 'north',
      specialty: 'Authentic Panchhi Petha (Kesar & Angoori)',
      platform: 'Platform 1 (Near Main Concourse)',
      stallName: 'Authorised Panchhi Petha Depot',
      priceRange: '₹120 – ₹250 (1/2 kg box)',
      rating: 4.8,
      vegOnly: true,
      description: 'Translucent ash gourd delicacy dipped in aromatic saffron syrup. Sealed travel packs perfect for carrying home as gift.',
      timing: '6:00 AM – 11:30 PM'
    },
    {
      id: 3,
      stationName: 'Nagpur Junction (NGP)',
      zone: 'central',
      specialty: 'Nagpuri Santra (Orange) Barfi & Spicy Tarri Poha',
      platform: 'Platform 1 & 2',
      stallName: 'Haldiram\'s Express & Nagpuri Tarri Poha Center',
      priceRange: '₹40 (Poha) | ₹180 (Barfi Box)',
      rating: 4.9,
      vegOnly: true,
      description: 'Tangy-sweet citrus orange fudge barfi made from Vidarbha organic oranges, paired with hot spicy chana tarri poha for breakfast.',
      timing: '24 Hours Available'
    },
    {
      id: 4,
      stationName: 'Surat (ST)',
      zone: 'west',
      specialty: 'Surati Steamed Locho & Mawa Ghari',
      platform: 'Platform 1 (Near Foot Overbridge)',
      stallName: 'Surati Farsan Mart',
      priceRange: '₹50 – ₹100 per plate',
      rating: 4.7,
      vegOnly: true,
      description: 'Soft steaming spiced gram-flour locho garnished with butter, sev, and spicy green chutney. A Gujarati culinary masterpiece.',
      timing: '7:00 AM – 10:00 PM'
    },
    {
      id: 5,
      stationName: 'Jaipur Junction (JP)',
      zone: 'north',
      specialty: 'Royal Pyaaz Ki Kachori & Mawa Samosa',
      platform: 'Platform 1 & 2',
      stallName: 'Rawat Sweets Authorised Counter',
      priceRange: '₹35 – ₹50 per piece',
      rating: 4.9,
      vegOnly: true,
      description: 'Flaky, crisp golden pastry filled with spiced caramelized onions and garlic, served with tangy sweet tamarind chutney.',
      timing: '6:30 AM – 11:00 PM'
    },
    {
      id: 6,
      stationName: 'Gwalior Junction (GWL)',
      zone: 'north',
      specialty: 'Bedai Puri & Crisp Syrupy Jalebi',
      platform: 'Platform 1 (Exit Side)',
      stallName: 'Gwalior Traditional Halwai Stall',
      priceRange: '₹40 per plate (2 Bedai + Aloo Sabzi)',
      rating: 4.8,
      vegOnly: true,
      description: 'Crispy urad-dal stuffed puris paired with fiery asafoetida (hing) potato curry and golden juicy jalebis.',
      timing: '6:00 AM – 2:00 PM'
    },
    {
      id: 7,
      stationName: 'Kharagpur Junction (KGP)',
      zone: 'east',
      specialty: 'Baked Mihidana & Chhena Poda',
      platform: 'Platform 1 (World\'s Longest PF concourse)',
      stallName: 'Bengal Sweets & Tea Lounge',
      priceRange: '₹60 – ₹150 per box',
      rating: 4.7,
      vegOnly: true,
      description: 'Caramelized roasted cottage cheese dessert baked with cardamom and sugar syrup, fresh from Odisha and Bengal confectioners.',
      timing: '24 Hours Available'
    },
    {
      id: 8,
      stationName: 'Pune Junction (PUNE)',
      zone: 'central',
      specialty: 'Chitale Bandhu Bakarwadi & Amrutulya Chai',
      platform: 'Platform 1 & 2',
      stallName: 'Chitale Express & Pune Amrutulya Tea Stall',
      priceRange: '₹15 (Kullhad Chai) | ₹120 (Bakarwadi)',
      rating: 4.9,
      vegOnly: true,
      description: 'Crispy spiral dough rolls filled with a pungent, sweet-tangy spice mix, accompanied by thick cardamon-scented hot tea.',
      timing: '24 Hours Available'
    }
  ];

  const filteredStations = foodStations.filter((s) => {
    const matchesZone = selectedZone === 'all' || s.zone === selectedZone;
    const matchesSearch =
      s.stationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.stallName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesZone && matchesSearch;
  });

  const handleShareSnackPool = (station) => {
    const text = `🍱 TRAIN STATION FOOD ALERT!
Our train will halt at ${station.stationName}.
Famous Specialty: ${station.specialty}
Where to get: ${station.platform} (${station.stallName})
Price: ${station.priceRange}
Who in our coach wants a packet? Reply to pool together!`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <UtensilsCrossed className="w-4 h-4 text-amber-400" />
            Culinary Heritage of Indian Railways • Platform Flavours
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-300 bg-clip-text text-transparent">
            Famous Railway Station Food & Chai Guide
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Never miss iconic station delicacies again! Find authentic Ratlami Sev, Agra Petha, Surati Locho, or Chitale Bakarwadi on exact platform numbers during your train halt.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 p-4 rounded-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search station (Ratlam, Agra, Jaipur, Nagpur) or snack..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Railway Zones' },
              { id: 'north', label: 'North India' },
              { id: 'west', label: 'West India' },
              { id: 'central', label: 'Central India' },
              { id: 'east', label: 'East India' }
            ].map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setSelectedZone(z.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedZone === z.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-slate-800/60 text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        {/* Station Food Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredStations.map((s) => (
            <div
              key={s.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 transition-all hover:shadow-xl hover:shadow-amber-950/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Train className="w-4 h-4 text-amber-400" />
                    <h3 className="text-base font-bold text-white">{s.stationName}</h3>
                  </div>
                  <p className="text-sm font-extrabold text-amber-400 mt-1">{s.specialty}</p>
                </div>
                <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full text-xs font-bold text-amber-300 shrink-0">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {s.rating}
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                "{s.description}"
              </p>

              {/* Platform & Stall Metadata */}
              <div className="bg-slate-950/80 rounded-xl p-3 space-y-1.5 text-xs border border-slate-800">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-1.5 font-semibold text-cyan-400">
                    <MapPin className="w-3.5 h-3.5" /> {s.platform}
                  </span>
                  <span className="text-slate-400">{s.timing}</span>
                </div>
                <div className="text-slate-400">
                  Authorised Stall: <strong className="text-white">{s.stallName}</strong>
                </div>
                <div className="flex items-center justify-between text-slate-400 pt-1 border-t border-slate-800/80">
                  <span>Price Range: <strong className="text-amber-300">{s.priceRange}</strong></span>
                  {s.vegOnly && (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span> 100% Pure Veg
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleShareSnackPool(s)}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-semibold py-2 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md shadow-amber-950/30 transition-all"
              >
                <ShoppingBag className="w-4 h-4" /> Pool Snack Order with Coach Co-Passengers
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
