import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, ArrowRight } from 'lucide-react';
import api from '../api/axios';
import FlatmateCard from '../components/FlatmateCard';
import Modal from '../components/Modal';
import { useSelector } from 'react-redux';

export default function FlatmatesPage() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [city, setCity] = useState('');
  const [lookingType, setLookingType] = useState('');
  const [cleanliness, setCleanliness] = useState('');
  const [food, setFood] = useState('');

  // Connect / Message Modal
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [connectMessage, setConnectMessage] = useState('');
  const [sendingConnect, setSendingConnect] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.get('/flatmates')
      .then((res) => {
        if (isMounted) {
          setProfiles(res.data.data || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleFilterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const params = {};
      if (city) params.city = city;
      if (lookingType) params.looking_type = lookingType;
      if (cleanliness) params.cleanliness_level = cleanliness;
      if (food) params.food_preference = food;

      const res = await api.get('/flatmates', { params });
      setProfiles(res.data.data || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const handleConnectSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please log in to contact flatmates.');
      return;
    }
    setSendingConnect(true);
    try {
      await api.post('/conversations', {
        recipient_id: selectedProfile.user_id,
        initial_message: connectMessage || 'Hello! I noticed we have a strong roommate compatibility match.',
      });
      alert('Message sent! You can continue chatting in Messages.');
      setSelectedProfile(null);
      setConnectMessage('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send message.');
    } finally {
      setSendingConnect(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Lifestyle Compatibility Matcher</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
              Find Your Ideal Flatmate
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Match with individuals based on sleep routines, cleanliness standards, budget, and habit alignments.
            </p>
          </div>

          <div className="flex items-center space-x-2 self-start md:self-auto">
            <Link
              to="/chore-wheel"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-md shadow-amber-500/20 flex items-center space-x-1.5 transition"
            >
              <span>🎡 Chore Wheel</span>
            </Link>
            <Link
              to="/dashboard/profile"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-sky-300 font-bold text-xs shadow-sm"
            >
              Update My Lifestyle Profile
            </Link>
          </div>
        </div>

        {/* 60-Second AI Roommate Compatibility Quiz Banner */}
        <div className="mb-6 p-4 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-sky-600 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 text-xl">
              🧠
            </div>
            <div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-black uppercase tracking-wider mb-0.5">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>AI Lifestyle Matcher</span>
              </div>
              <h3 className="text-sm sm:text-base font-black">
                Not sure who matches your vibe? Take the 60-Second Roommate Quiz!
              </h3>
              <p className="text-[11px] text-purple-100">
                Answer 6 quick questions on sleep, diet, cleanliness &amp; guests to calculate your 94% compatibility match.
              </p>
            </div>
          </div>
          <Link
            to="/roommate-quiz"
            className="px-5 py-2.5 rounded-xl bg-white text-purple-700 hover:bg-purple-50 font-black text-xs shadow-md flex items-center space-x-1.5 transition shrink-0"
          >
            <span>Start Free Quiz</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Filters */}
        <form onSubmit={handleFilterSubmit} className="bg-white p-4 rounded-2xl border border-sky-100 card-shadow mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">

            <div className="sm:col-span-3 relative">
              <Search className="w-4 h-4 text-sky-500 absolute left-3 top-3.5 pointer-events-none" />
              <input
                type="text"
                placeholder="City (e.g. Bengaluru)..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500"
              />
            </div>

            <div className="sm:col-span-3">
              <select
                value={lookingType}
                onChange={(e) => setLookingType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none text-slate-700 focus:border-sky-500"
              >
                <option value="">Looking Type / All</option>
                <option value="have_room">Has Room (Needs Roommate)</option>
                <option value="need_room">Needs Room</option>
                <option value="shared_search">Looking to Team-Up</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <select
                value={cleanliness}
                onChange={(e) => setCleanliness(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none text-slate-700 focus:border-sky-500"
              >
                <option value="">Cleanliness / Any</option>
                <option value="high">High Cleanliness</option>
                <option value="moderate">Moderate</option>
                <option value="relaxed">Relaxed</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <select
                value={food}
                onChange={(e) => setFood(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none text-slate-700 focus:border-sky-500"
              >
                <option value="">Diet / All</option>
                <option value="veg">Vegetarian</option>
                <option value="jain">Jain Pure Veg</option>
                <option value="non_veg">Non-Vegetarian</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 text-white font-bold text-xs shadow-md shadow-sky-500/20"
              >
                Filter Profiles
              </button>
            </div>

          </div>
        </form>

        {/* Profiles */}
        {loading ? (
          <div className="py-20 text-center text-slate-400 text-sm">Calculating compatibility scores...</div>
        ) : profiles.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-400 text-sm">
            No flatmate profiles found matching these preferences.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profiles.map((p) => (
              <FlatmateCard
                key={p.id}
                profile={p}
                onConnect={(item) => setSelectedProfile(item)}
              />
            ))}
          </div>
        )}

      </div>

      {/* Connect Modal */}
      {selectedProfile && (
        <Modal
          isOpen={!!selectedProfile}
          onClose={() => setSelectedProfile(null)}
          title={`Connect with ${selectedProfile.user?.name}`}
        >
          <form onSubmit={handleConnectSubmit} className="space-y-4">
            <div className="p-3 rounded-xl bg-sky-50 text-xs text-sky-900 border border-sky-100">
              <span className="font-bold">Match Breakdown: </span>
              {Array.isArray(selectedProfile.compatibility?.reasons)
                ? selectedProfile.compatibility.reasons.join(' • ')
                : (selectedProfile.compatibility?.reasons || 'Compatible roommate profile.')}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Your Message
              </label>
              <textarea
                required
                rows={3}
                placeholder="Hi! I saw your roommate profile and our preferences match nicely. Are you available to chat?"
                value={connectMessage}
                onChange={(e) => setConnectMessage(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none"
              />
            </div>

            <div className="flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sendingConnect}
                className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-sm"
              >
                {sendingConnect ? 'Sending...' : 'Send Direct Message'}
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
