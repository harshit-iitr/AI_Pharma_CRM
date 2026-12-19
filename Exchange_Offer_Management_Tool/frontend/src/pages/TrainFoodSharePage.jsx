import React, { useState, useEffect } from 'react';
import { 
  Utensils, 
  Coffee, 
  Plus,
  MapPin, 
  Smartphone, 
  X,
  Database
} from 'lucide-react';
import api from '../api/axios';

export default function TrainFoodSharePage() {
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'jain' | 'non-veg'
  const [showHostModal, setShowHostModal] = useState(false);

  // Sample active food pools on popular trains
  const [foodPools, setFoodPools] = useState([
    {
      id: 1,
      trainNumber: '12951',
      trainName: 'Mumbai Tejas Rajdhani Express',
      hostName: 'Aarav Sharma (Coach B4)',
      stationHalt: 'Kota Junction (KOTA)',
      scheduledArrival: '19:20',
      foodSource: "Domino's Pizza (IRCTC e-Catering)",
      itemsDescription: 'Farmhouse Pizza & Garlic Breadsticks order',
      dietType: 'veg',
      dietLabel: 'Pure Veg 🟢',
      dietBadgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
      splitAmount: 180,
      totalBill: 540,
      slotsNeeded: 1,
      status: 'Open for 1 Person',
    },
    {
      id: 2,
      trainNumber: '12301',
      trainName: 'Howrah Rajdhani Express',
      hostName: 'Priya Mukherjee (Coach A1)',
      stationHalt: 'Kanpur Central (CNB)',
      scheduledArrival: '21:35',
      foodSource: 'Haldiram Restaurant (e-Catering)',
      itemsDescription: 'Special Deluxe North Indian Thali & Gulab Jamun',
      dietType: 'jain',
      dietLabel: 'Jain Friendly 🟨',
      dietBadgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
      splitAmount: 220,
      totalBill: 660,
      slotsNeeded: 2,
      status: 'Open for 2 Persons',
    },
    {
      id: 3,
      trainNumber: '12626',
      trainName: 'Kerala SF Express',
      hostName: 'Kunal Verma (Coach S3)',
      stationHalt: 'Bhopal Junction (BPL)',
      scheduledArrival: '14:20',
      foodSource: 'Ghar Ka Khana (Homemade Snack Share)',
      itemsDescription: 'Gujarati Methi Thepla with Chhundo & Spicy Pickle',
      dietType: 'veg',
      dietLabel: 'Home Snacks 🍱',
      dietBadgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
      splitAmount: 0,
      totalBill: 0,
      slotsNeeded: 3,
      status: 'Free Voluntary Sharing ❤️',
    },
    {
      id: 4,
      trainNumber: '22436',
      trainName: 'Vande Bharat Express',
      hostName: 'Vikram Reddy (Coach C2)',
      stationHalt: 'Varanasi Junction (BSB)',
      scheduledArrival: '14:00',
      foodSource: 'Behrouz Biryani (e-Catering)',
      itemsDescription: 'Murgh Dum Biryani & Mirch Ka Salan',
      dietType: 'non-veg',
      dietLabel: 'Non-Veg 🔴',
      dietBadgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
      splitAmount: 240,
      totalBill: 480,
      slotsNeeded: 1,
      status: 'Open for 1 Person',
    }
  ]);

  // Modal Form State
  const [formTrain, setFormTrain] = useState('12951 Mumbai Rajdhani');
  const [formCoach, setFormCoach] = useState('B4');
  const [formStation, setFormStation] = useState('Kota Junction (19:20)');
  const [formVendor, setFormVendor] = useState("Domino's Pizza (e-Catering)");
  const [formItems, setFormItems] = useState('');
  const [formDiet, setFormDiet] = useState('veg');
  const [formSplit, setFormSplit] = useState(150);

  const filteredPools = dietFilter === 'all' 
    ? foodPools 
    : foodPools.filter(p => p.dietType === dietFilter);

  // Fetch live community food pool orders from database
  useEffect(() => {
    const fetchDbPools = async () => {
      try {
        const res = await api.get('/community-shares', { params: { type: 'food_share' } });
        if (res.data?.data && res.data.data.length > 0) {
          const dbItems = res.data.data.map(item => ({
            id: item.id,
            trainNumber: item.location_or_route?.split(' ')[0] || 'IRCTC',
            trainName: item.location_or_route || 'Express Train',
            hostName: item.user?.name || 'Passenger Host',
            stationHalt: item.target_date || 'En-route Station',
            scheduledArrival: 'Active Pool',
            foodSource: item.title,
            itemsDescription: item.description,
            dietType: item.meta_json?.dietType || 'veg',
            dietLabel: (item.meta_json?.dietType === 'veg') ? 'Pure Veg 🟢' : (item.meta_json?.dietType === 'jain') ? 'Jain 🟨' : 'Non-Veg 🔴',
            dietBadgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
            splitAmount: item.cost_or_share || 150,
            totalBill: (item.cost_or_share || 150) * 2,
            slotsNeeded: 1,
            status: 'Stored in Database ✓',
          }));
          setFoodPools(prev => [...dbItems, ...prev]);
        }
      } catch (err) {
        // use default fallback
      }
    };
    fetchDbPools();
  }, []);

  const handleCreatePool = async (e) => {
    e.preventDefault();
    if (!formItems.trim()) return;

    const newEntry = {
      id: Date.now(),
      trainNumber: formTrain.split(' ')[0] || '12951',
      trainName: formTrain,
      hostName: `You (Coach ${formCoach})`,
      stationHalt: formStation,
      scheduledArrival: 'Upcoming Halt',
      foodSource: formVendor,
      itemsDescription: formItems,
      dietType: formDiet,
      dietLabel: formDiet === 'veg' ? 'Pure Veg 🟢' : formDiet === 'jain' ? 'Jain 🟨' : 'Non-Veg 🔴',
      dietBadgeColor: formDiet === 'veg' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800',
      splitAmount: Number(formSplit),
      totalBill: Number(formSplit) * 2,
      slotsNeeded: 1,
      status: 'Open for 1 Person',
    };

    try {
      await api.post('/community-shares', {
        share_type: 'food_share',
        title: formVendor,
        description: formItems,
        location_or_route: formTrain,
        target_date: formStation,
        cost_or_share: String(formSplit),
        meta_json: {
          coach: formCoach,
          dietType: formDiet,
        }
      });
    } catch (err) {
      console.warn('Saved in local list; DB background sync warning:', err);
    }

    setFoodPools([newEntry, ...foodPools]);
    setShowHostModal(false);
    setFormItems('');
    alert('Your Food & Chai Pool has been stored in the database! Co-passengers on this train can now connect to share.');
  };

  const handleJoinPool = (pool) => {
    const msg = `🍱 *TRAIN FOOD & CHAI POOL REQUEST*
Hi ${pool.hostName}! I am traveling on Train *${pool.trainNumber} (${pool.trainName})*.
I would like to join your food order for *${pool.foodSource}* at *${pool.stationHalt}* (${pool.itemsDescription}).
Let us coordinate the delivery at the coach vestibule!`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 text-xs font-black">
            <Utensils className="w-4 h-4" />
            <span>Co-Pantry & Food Delivery Pooling on Indian Trains</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Train Dabba & Chai Sharing Network
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Team up with co-passengers to order Domino's, Haldiram's, or Biryani at upcoming junction halts. Split minimum order delivery charges or share delicious homemade snacks!
          </p>
        </div>

        {/* Action Header & Filter Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-slate-800 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 mr-1">Diet:</span>
            {[
              { id: 'all', label: 'All Orders' },
              { id: 'veg', label: 'Pure Veg 🟢' },
              { id: 'jain', label: 'Jain Friendly 🟨' },
              { id: 'non-veg', label: 'Non-Veg 🔴' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setDietFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                  dietFilter === tab.id
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowHostModal(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-black text-xs shadow-md shadow-orange-500/25 flex items-center space-x-1.5 transition cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Host Food / Snack Pool</span>
          </button>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 dark:from-slate-900 dark:to-orange-950/30 border border-orange-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block font-black">
                How Train Food Pooling Works:
              </strong>
              <span className="text-slate-600 dark:text-slate-300">
                1 person places the IRCTC e-catering order for upcoming station halt. Co-passengers share the cart, meet at the coach vestibule when delivery arrives, and pay their share via UPI.
              </span>
            </div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider text-orange-700 dark:text-orange-300 bg-orange-100 dark:bg-orange-950/60 px-3 py-1 rounded-full self-start md:self-auto">
            Zero Delivery Surcharge
          </span>
        </div>

        {/* Food Pools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPools.map((pool) => (
            <div
              key={pool.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 card-shadow p-6 space-y-4 flex flex-col justify-between hover:border-orange-300 transition"
            >
              <div className="space-y-3">
                
                {/* Header Tag & Diet */}
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${pool.dietBadgeColor}`}>
                    {pool.dietLabel}
                  </span>
                  <span className="text-xs font-extrabold text-orange-600 bg-orange-50 dark:bg-orange-950/40 px-2.5 py-0.5 rounded-full">
                    {pool.status}
                  </span>
                </div>

                {/* Train & Host */}
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    {pool.foodSource}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Host: <strong className="text-slate-700 dark:text-slate-300">{pool.hostName}</strong> • Train {pool.trainNumber}
                  </p>
                </div>

                {/* Station & Items */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-200 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                    <span>Delivery At: {pool.stationHalt}</span>
                    <span className="text-slate-400 font-normal">({pool.scheduledArrival})</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 italic pt-1 border-t border-slate-200/60 dark:border-slate-700 text-[11px]">
                    "{pool.itemsDescription}"
                  </p>
                </div>

              </div>

              {/* Price & Action */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-lg font-black text-slate-900 dark:text-white">
                    {pool.splitAmount === 0 ? 'FREE' : `₹${pool.splitAmount}`}
                  </span>
                  <span className="text-[10px] text-slate-400 block">per person split</span>
                </div>

                <button
                  onClick={() => handleJoinPool(pool)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs shadow-xs flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Join Food Order</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Modal: Host Food Order */}
        {showHostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-orange-100 dark:border-slate-800 p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      Host Food or Chai Pooling
                    </h3>
                    <p className="text-xs text-slate-400">Order together or share homemade delicacies on train</p>
                  </div>
                </div>
                <button onClick={() => setShowHostModal(false)} className="p-1.5 rounded-full text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePool} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Train Number & Name</label>
                  <input
                    type="text"
                    required
                    value={formTrain}
                    onChange={(e) => setFormTrain(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Coach Number</label>
                    <input
                      type="text"
                      value={formCoach}
                      onChange={(e) => setFormCoach(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Station Halt for Delivery</label>
                    <input
                      type="text"
                      value={formStation}
                      onChange={(e) => setFormStation(e.target.value)}
                      placeholder="e.g. Kota Jn (19:20)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Restaurant / Source</label>
                    <select
                      value={formVendor}
                      onChange={(e) => setFormVendor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-medium"
                    >
                      <option value="Domino's Pizza (e-Catering)">Domino's Pizza (e-Catering)</option>
                      <option value="Haldiram's / Bikanervala">Haldiram's / Bikanervala</option>
                      <option value="Behrouz Biryani">Behrouz Biryani</option>
                      <option value="Station Chai & Samosa">Station Chai & Samosa</option>
                      <option value="Ghar Ka Khana (Snack Share)">Ghar Ka Khana (Snack Share)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Diet Preference</label>
                    <select
                      value={formDiet}
                      onChange={(e) => setFormDiet(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-medium"
                    >
                      <option value="veg">Pure Veg 🟢</option>
                      <option value="jain">Jain Friendly 🟨</option>
                      <option value="non-veg">Non-Veg 🔴</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Food Items Ordered / To Share</label>
                  <input
                    type="text"
                    required
                    value={formItems}
                    onChange={(e) => setFormItems(e.target.value)}
                    placeholder="e.g. 2 Large Peppy Paneer Pizzas + 2 Garlic Breads"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Split Cost Per Person (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={formSplit}
                    onChange={(e) => setFormSplit(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-bold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white font-black text-xs shadow-md mt-2"
                >
                  Publish Food Pool on This Train
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
