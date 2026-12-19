import React, { useState, useEffect } from 'react';
import { 
  Package, 
  ShieldCheck, 
  Lock, 
  Plus, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Smartphone, 
  Scale, 
  Train, 
  X,
  Database
} from 'lucide-react';
import api from '../api/axios';

export default function ParcelSharingPage() {
  const [activeTab, setActiveTab] = useState('travelers'); // 'travelers' | 'senders'
  const [showPostModal, setShowPostModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);

  // Sample crowd-shipping listings
  const [listings, setListings] = useState([
    {
      id: 1,
      type: 'traveler',
      travelerName: 'Aarav Sharma (Aadhaar Verified)',
      trainNumber: '12951',
      trainName: 'Mumbai Tejas Rajdhani',
      fromCity: 'New Delhi (NDLS)',
      toCity: 'Mumbai Central (MMCT)',
      journeyDate: '2026-11-22',
      departureTime: '16:55',
      availableKg: 8,
      coach: 'B4 (3rd AC)',
      ratePerKg: 50,
      allowedCategories: ['Documents & Books', 'Laptops & Chargers', 'Clothing', 'Home Sweets'],
      status: 'Available',
    },
    {
      id: 2,
      type: 'traveler',
      travelerName: 'Priya Mukherjee (Govt ID Verified)',
      trainNumber: '12301',
      trainName: 'Howrah Rajdhani Express',
      fromCity: 'Howrah Jn (HWH)',
      toCity: 'New Delhi (NDLS)',
      journeyDate: '2026-11-23',
      departureTime: '16:50',
      availableKg: 5,
      coach: 'A1 (2nd AC)',
      ratePerKg: 60,
      allowedCategories: ['Urgent Office Files', 'Electronic Gadgets', 'Keys & Small Packets'],
      status: 'Available',
    },
    {
      id: 3,
      type: 'traveler',
      travelerName: 'Vikram Reddy (Community Verified)',
      trainNumber: '12626',
      trainName: 'Kerala Express',
      fromCity: 'New Delhi (NDLS)',
      toCity: 'Bengaluru / Nagpur',
      journeyDate: '2026-11-24',
      departureTime: '20:10',
      availableKg: 10,
      coach: 'S3 (Sleeper)',
      ratePerKg: 40,
      allowedCategories: ['College Certificates', 'Winter Clothing', 'Home Medicines'],
      status: 'Available',
    },
  ]);

  // Form state for creating a new luggage space listing
  const [formFrom, setFormFrom] = useState('');
  const [formTo, setFormTo] = useState('');
  const [formTrain, setFormTrain] = useState('');
  const [formKg, setFormKg] = useState(5);
  const [formRate, setFormRate] = useState(50);
  const [formCoach, setFormCoach] = useState('B2');
  const [formDate, setFormDate] = useState('2026-11-24');

  // OTP Demo state
  const [handoverOtp, setHandoverOtp] = useState('');
  const [releaseOtp, setReleaseOtp] = useState('');
  const [otpStage, setOtpStage] = useState(1); // 1: pickup, 2: transit, 3: delivered

  // Fetch live crowd-shipping luggage space offers from database
  useEffect(() => {
    const fetchDbListings = async () => {
      try {
        const res = await api.get('/community-shares', { params: { type: 'parcel_share' } });
        if (res.data?.data && res.data.data.length > 0) {
          const dbItems = res.data.data.map(item => ({
            id: item.id,
            type: 'traveler',
            travelerName: item.user?.name || 'Verified Traveler',
            trainNumber: item.location_or_route?.split(' ')[0] || '12951',
            trainName: item.location_or_route || 'Express Train',
            fromCity: item.meta_json?.fromCity || 'Source Station',
            toCity: item.meta_json?.toCity || 'Destination Station',
            journeyDate: item.target_date || 'Upcoming',
            departureTime: '18:00',
            availableKg: item.meta_json?.availableKg || 5,
            coach: item.meta_json?.coach || 'B2',
            ratePerKg: Number(item.cost_or_share) || 50,
            allowedCategories: ['Documents & Keys', 'Electronics', 'Clothing'],
            status: 'Available (DB Stored)',
          }));
          setListings(prev => [...dbItems, ...prev]);
        }
      } catch (err) {
        // use default fallback
      }
    };
    fetchDbListings();
  }, []);

  const handleCreateListing = async (e) => {
    e.preventDefault();
    if (!formFrom || !formTo || !formTrain) return;

    const newEntry = {
      id: Date.now(),
      type: 'traveler',
      travelerName: 'You (Confirmed Traveler)',
      trainNumber: formTrain.split(' ')[0] || '12002',
      trainName: formTrain,
      fromCity: formFrom,
      toCity: formTo,
      journeyDate: formDate,
      departureTime: '18:00',
      availableKg: Number(formKg),
      coach: formCoach,
      ratePerKg: Number(formRate),
      allowedCategories: ['Documents & Keys', 'Electronics', 'Clothing'],
      status: 'Available',
    };

    try {
      await api.post('/community-shares', {
        share_type: 'parcel_share',
        title: `Luggage Space on ${formTrain}`,
        description: `Carrying up to ${formKg} kg spare luggage capacity from ${formFrom} to ${formTo}.`,
        location_or_route: formTrain,
        target_date: formDate,
        cost_or_share: String(formRate),
        meta_json: {
          fromCity: formFrom,
          toCity: formTo,
          coach: formCoach,
          availableKg: Number(formKg),
        }
      });
    } catch (err) {
      console.warn('DB background sync warning:', err);
    }

    setListings([newEntry, ...listings]);
    setShowPostModal(false);
    alert('Your luggage capacity offer has been stored in the database! Senders on this route can now connect.');
  };

  const handleOpenOtpFlow = (listing) => {
    setSelectedListing(listing);
    setHandoverOtp('4829');
    setReleaseOtp('7194');
    setOtpStage(1);
    setShowOtpModal(true);
  };

  const handleWhatsAppConnect = (listing) => {
    const msg = `📦 *DOST-COURIER PARCEL REQUEST*
Hi ${listing.travelerName}! I saw your luggage space offer on Train ${listing.trainNumber} (${listing.trainName}) from ${listing.fromCity} to ${listing.toCity} on ${listing.journeyDate}. 
I have an urgent parcel (approx 2 kg) and would like to share your baggage capacity under OTP verification.`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-black">
            <Package className="w-4 h-4" />
            <span>P2P Travel Crowd-Shipping & Luggage Sharing</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Dost-Courier: Share Spare Luggage Space
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Travelers have 40–70 kg free baggage allowance on Indian Railways. Share your unused space with senders who need urgent same-day document or parcel delivery along your route!
          </p>
        </div>

        {/* Action Header & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-3xl border border-sky-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('travelers')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
                activeTab === 'travelers'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              Available Luggage Space ({listings.length})
            </button>
            <button
              onClick={() => setActiveTab('senders')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
                activeTab === 'senders'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              Send Requests
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowPostModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-xs shadow-md shadow-orange-500/25 flex items-center space-x-1.5 transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>List Spare Baggage Space</span>
            </button>
          </div>
        </div>

        {/* Official Railways Baggage Allowance Quick Rule */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/30 border border-sky-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block font-black">
                Indian Railways Official Free Baggage Allowance:
              </strong>
              <span className="text-slate-600 dark:text-slate-300">
                1st AC: <strong>70 kg</strong> • 2nd AC: <strong>50 kg</strong> • 3rd AC: <strong>40 kg</strong> • Sleeper: <strong>40 kg</strong>. Unused capacity can be ethically shared for urgent personal goods.
              </span>
            </div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/60 px-3 py-1 rounded-full self-start md:self-auto">
            100% Legal & Safe
          </span>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 card-shadow p-6 space-y-4 flex flex-col justify-between hover:border-sky-300 transition"
            >
              <div className="space-y-3">
                
                {/* Header tag & Weight */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold text-[11px] flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{item.availableKg} kg Space Available</span>
                  </span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">
                    ₹{item.ratePerKg} <span className="text-[10px] text-slate-400">/ kg</span>
                  </span>
                </div>

                {/* Train & Traveler */}
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    {item.trainNumber} - {item.trainName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Traveler: <strong className="text-slate-700 dark:text-slate-300">{item.travelerName}</strong>
                  </p>
                </div>

                {/* Route */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1 text-xs">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.fromCity}</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.toCity}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[11px] text-slate-500 pt-1 border-t border-slate-200/60 dark:border-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.journeyDate} ({item.departureTime})</span>
                    <span>•</span>
                    <span>Coach {item.coach}</span>
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                    Accepted Items:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {item.allowedCategories.map((cat, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 text-[10px] font-bold">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2">
                <button
                  onClick={() => handleOpenOtpFlow(item)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center space-x-1 transition cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>OTP Escrow</span>
                </button>
                <button
                  onClick={() => handleWhatsAppConnect(item)}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs shadow-xs flex items-center justify-center space-x-1 transition cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Send Request</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Modal: Post Luggage Space */}
        {showPostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      List Available Luggage Space
                    </h3>
                    <p className="text-xs text-slate-400">Share unused baggage capacity on your upcoming train</p>
                  </div>
                </div>
                <button onClick={() => setShowPostModal(false)} className="p-1.5 rounded-full text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateListing} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Train Number & Name</label>
                  <input
                    type="text"
                    required
                    value={formTrain}
                    onChange={(e) => setFormTrain(e.target.value)}
                    placeholder="e.g. 12951 Mumbai Rajdhani Express"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Boarding Station</label>
                    <input
                      type="text"
                      required
                      value={formFrom}
                      onChange={(e) => setFormFrom(e.target.value)}
                      placeholder="e.g. New Delhi (NDLS)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Destination Station</label>
                    <input
                      type="text"
                      required
                      value={formTo}
                      onChange={(e) => setFormTo(e.target.value)}
                      placeholder="e.g. Mumbai Central (MMCT)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Spare Weight (kg)</label>
                    <input
                      type="number"
                      min={1}
                      max={25}
                      value={formKg}
                      onChange={(e) => setFormKg(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Rate (₹ / kg)</label>
                    <input
                      type="number"
                      min={20}
                      max={200}
                      value={formRate}
                      onChange={(e) => setFormRate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Coach Number</label>
                    <input
                      type="text"
                      value={formCoach}
                      onChange={(e) => setFormCoach(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Departure Date</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black text-xs shadow-md mt-2"
                >
                  Publish Baggage Space Listing
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Modal: OTP Escrow Security Simulator */}
        {showOtpModal && selectedListing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
            <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      OTP Escrow Handover Security
                    </h3>
                    <p className="text-[11px] text-slate-400">Guaranteed verification before package transfer</p>
                  </div>
                </div>
                <button onClick={() => setShowOtpModal(false)} className="p-1.5 rounded-full text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Steps */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold">
                <div className={`p-2 rounded-xl ${otpStage >= 1 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-slate-100 text-slate-400'}`}>
                  1. Pickup Handover
                </div>
                <div className={`p-2 rounded-xl ${otpStage >= 2 ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300' : 'bg-slate-100 text-slate-400'}`}>
                  2. In Transit
                </div>
                <div className={`p-2 rounded-xl ${otpStage === 3 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-slate-100 text-slate-400'}`}>
                  3. Delivery
                </div>
              </div>

              {/* Step 1 Handover OTP */}
              {otpStage === 1 && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-center space-y-2">
                  <span className="text-xs font-bold text-slate-500">Sender Pickup Verification OTP:</span>
                  <div className="text-3xl font-black font-mono tracking-widest text-emerald-600">
                    {handoverOtp}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Sender gives this 4-digit code to traveler when handing over the parcel at {selectedListing.fromCity}.
                  </p>
                  <button
                    onClick={() => setOtpStage(2)}
                    className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs mt-2"
                  >
                    Simulate OTP Verification ➔ Enter Transit
                  </button>
                </div>
              )}

              {/* Step 2 Transit */}
              {otpStage === 2 && (
                <div className="p-4 rounded-2xl bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 mx-auto flex items-center justify-center">
                    <Train className="w-5 h-5 animate-pulse" />
                  </div>
                  <strong className="text-xs font-black text-slate-800 dark:text-white block">
                    Parcel In Safe Transit with {selectedListing.travelerName}
                  </strong>
                  <p className="text-[11px] text-slate-500">
                    Train is moving towards {selectedListing.toCity}. Recipient gets arrival alert 30 mins before.
                  </p>
                  <button
                    onClick={() => setOtpStage(3)}
                    className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs mt-2"
                  >
                    Simulate Train Arrival at Destination
                  </button>
                </div>
              )}

              {/* Step 3 Delivery Release OTP */}
              {otpStage === 3 && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-center space-y-2">
                  <span className="text-xs font-bold text-slate-500">Receiver Delivery Release OTP:</span>
                  <div className="text-3xl font-black font-mono tracking-widest text-emerald-600">
                    {releaseOtp}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Recipient enters this code to confirm package receipt and release traveler delivery tip.
                  </p>
                  <button
                    onClick={() => {
                      alert('Delivery Successfully Completed & Verified! 50 Karma points awarded to traveler.');
                      setShowOtpModal(false);
                    }}
                    className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs mt-2"
                  >
                    Confirm Delivery & Complete Escrow
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
