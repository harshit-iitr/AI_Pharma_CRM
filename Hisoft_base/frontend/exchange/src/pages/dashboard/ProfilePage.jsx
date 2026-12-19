import React, { useState, useEffect } from 'react';
import { User, Shield, MapPin, Briefcase, Heart, CheckCircle2, Save, Sparkles, Sliders } from 'lucide-react';
import api from '../../api/axios';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from '../../store/slices/authSlice';
import { notify } from '../../utils/notify';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Profile form
  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    bio: '',
    gender: 'prefer_not_to_say',
    gender_self_described: '',
    city: '',
    state: '',
    occupation: '',
    organization_name: '',
    show_phone_to_matches: false,
    show_email_publicly: false,
    show_gender_publicly: false,
    allow_direct_messages: true,
  });

  // Flatmate Lifestyle Form
  const [flatmateForm, setFlatmateForm] = useState({
    budget_min: 10000,
    budget_max: 20000,
    preferred_city: 'Indore',
    preferred_localities: '',
    move_in_date: '',
    occupation_status: 'working_professional',
    cleanliness_level: 'high',
    sleep_schedule: 'flexible',
    noise_level: 'moderate',
    smoking_habit: 'no',
    pet_friendly: 'yes',
    food_preference: 'non_veg_flexible',
    work_from_home: 'hybrid',
    looking_type: 'need_room',
    bio: '',
  });

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        phone: user.phone || '',
        bio: user.profile?.bio || '',
        gender: user.profile?.gender || 'prefer_not_to_say',
        gender_self_described: user.profile?.gender_self_described || '',
        city: user.profile?.city || 'Indore',
        state: user.profile?.state || '',
        occupation: user.profile?.occupation || '',
        organization_name: user.profile?.organization_name || '',
        show_phone_to_matches: user.privacy?.show_phone_to_matches || false,
        show_email_publicly: user.privacy?.show_email_publicly || false,
        show_gender_publicly: user.privacy?.show_gender_publicly || false,
        allow_direct_messages: user.privacy?.allow_direct_messages ?? true,
      });

      if (user.roommate_profile) {
        setFlatmateForm((prev) => ({
          ...prev,
          ...user.roommate_profile,
        }));
      }
    }
  }, [user]);

  const handleSaveAll = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    try {
      await Promise.all([
        api.put('/profile', profileForm),
        api.post('/flatmate-profile', flatmateForm),
      ]);
      await dispatch(fetchProfile());
      setSuccess(true);
      notify.success('Profile updated successfully!');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to update details.');
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            My Profile & Sharing Preferences
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your personal details, voluntary privacy permissions, and flatmate lifestyle preferences.
          </p>
        </div>

        {/* Quick Jump Pills for Single-Page Navigation */}
        <div className="bg-slate-100/80 p-1 rounded-2xl inline-flex items-center space-x-1 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => scrollToSection('personal-details-section')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-white text-slate-800 shadow-2xs border border-slate-200/50 flex items-center space-x-1.5 hover:text-[#0284c7] transition"
          >
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>Personal Details</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('lifestyle-habits-section')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-xl text-slate-600 hover:text-[#0284c7] flex items-center space-x-1.5 transition"
          >
            <Heart className="w-3.5 h-3.5 text-slate-400" />
            <span>Lifestyle Habits</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('privacy-controls-section')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-xl text-slate-600 hover:text-[#0284c7] flex items-center space-x-1.5 transition"
          >
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <span>Privacy</span>
          </button>
        </div>
      </div>

      {success && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center space-x-2 shadow-xs animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>All profile details and lifestyle preferences updated successfully!</span>
        </div>
      )}

      {/* Top Profile Summary Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-[#0284c7] text-white font-extrabold text-xl flex items-center justify-center shrink-0 shadow-xs">
            {profileForm.name?.charAt(0) || user?.name?.charAt(0) || 'A'}
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900">
              {profileForm.name || user?.name || 'Aaradhana Mewade'}
            </h3>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              {profileForm.city || 'Indore'} • Active member
            </p>
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-sky-50 text-[#0284c7] border border-sky-100 font-semibold text-xs shrink-0">
          Profile 100% complete
        </div>
      </div>

      {/* Unified Single-Page Form */}
      <form onSubmit={handleSaveAll} className="space-y-6">

        {/* 1. PERSONAL DETAILS CARD */}
        <div id="personal-details-section" className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6 scroll-mt-6">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <User className="w-4 h-4 text-[#0284c7]" />
            <h3 className="font-bold text-sm text-slate-900">Personal details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Full display name *
              </label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500 bg-white text-slate-800 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Phone number
              </label>
              <input
                type="text"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500 bg-white text-slate-800 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Current city
              </label>
              <input
                type="text"
                value={profileForm.city}
                onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500 bg-white text-slate-800 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Occupation / profession
              </label>
              <input
                type="text"
                placeholder="e.g. Software engineer, student"
                value={profileForm.occupation}
                onChange={(e) => setProfileForm({ ...profileForm, occupation: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500 bg-white text-slate-800 transition placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Voluntary Gender Identity Box */}
          <div className="p-4 rounded-2xl bg-[#f0f9ff]/70 border border-sky-100 space-y-2">
            <span className="text-xs font-semibold text-[#0369a1] block">
              Gender identity - voluntary, privacy controlled
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <select
                  value={profileForm.gender}
                  onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 outline-none focus:border-sky-500 cursor-pointer"
                >
                  <option value="prefer_not_to_say">Prefer not to say</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="non_binary">Non-binary</option>
                  <option value="self_described">Self-described</option>
                </select>
              </div>

              {profileForm.gender === 'self_described' && (
                <div>
                  <input
                    type="text"
                    placeholder="Enter self-described identity"
                    value={profileForm.gender_self_described}
                    onChange={(e) => setProfileForm({ ...profileForm, gender_self_described: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-sky-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Personal Bio */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Personal bio
            </label>
            <textarea
              rows={3}
              maxLength={300}
              placeholder="Tell fellow members and hosts about your profession, hobbies, and sharing goals..."
              value={profileForm.bio}
              onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 text-sm outline-none bg-white text-slate-800 transition placeholder:text-slate-400 resize-none"
            />
            <div className="text-[11px] text-slate-400 text-right mt-1 font-mono">
              {(profileForm.bio || '').length}/300
            </div>
          </div>
        </div>

        {/* 2. ROOMMATE LIFESTYLE & COMPATIBILITY SECTION (Visible on the same page!) */}
        <div id="lifestyle-habits-section" className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6 scroll-mt-6">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <Heart className="w-4 h-4 text-[#0284c7]" />
            <h3 className="font-bold text-sm text-slate-900">Roommate Lifestyle Habits & Compatibility</h3>
          </div>

          <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 text-xs text-sky-900 leading-relaxed flex items-center space-x-2.5">
            <Sparkles className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span>These lifestyle habits dynamically calculate your Compatibility Score (0–100%) against other roommate profiles and property listings.</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Looking Intent *
              </label>
              <select
                value={flatmateForm.looking_type}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, looking_type: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500 bg-white text-slate-800"
              >
                <option value="need_room">Looking for a Room</option>
                <option value="have_room">Have a Room (Looking for Flatmate)</option>
                <option value="shared_search">Looking to Team-Up for an Apartment</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Target City *
              </label>
              <input
                type="text"
                required
                value={flatmateForm.preferred_city}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, preferred_city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500 bg-white text-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Minimum Budget (₹/mo)
              </label>
              <input
                type="number"
                value={flatmateForm.budget_min}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, budget_min: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500 bg-white text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Maximum Budget (₹/mo)
              </label>
              <input
                type="number"
                value={flatmateForm.budget_max}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, budget_max: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500 bg-white text-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Cleanliness Standard
              </label>
              <select
                value={flatmateForm.cleanliness_level}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, cleanliness_level: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none bg-white text-slate-800"
              >
                <option value="high">High (Spick & span)</option>
                <option value="moderate">Moderate</option>
                <option value="relaxed">Relaxed</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Sleep Routine
              </label>
              <select
                value={flatmateForm.sleep_schedule}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, sleep_schedule: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none bg-white text-slate-800"
              >
                <option value="early_bird">Early Bird (Sleep by 10 PM)</option>
                <option value="night_owl">Night Owl (Active late night)</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Noise Tolerance
              </label>
              <select
                value={flatmateForm.noise_level}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, noise_level: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none bg-white text-slate-800"
              >
                <option value="quiet">Quiet & Peaceful</option>
                <option value="moderate">Moderate</option>
                <option value="social">Social & Music Friendly</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Smoking Habit
              </label>
              <select
                value={flatmateForm.smoking_habit}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, smoking_habit: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none bg-white text-slate-800"
              >
                <option value="no">Strictly Non-Smoking</option>
                <option value="balcony_only">Balcony / Outside Only</option>
                <option value="yes">Smoking Friendly</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Pet Friendly
              </label>
              <select
                value={flatmateForm.pet_friendly}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, pet_friendly: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none bg-white text-slate-800"
              >
                <option value="yes">Love Pets (Pet Friendly)</option>
                <option value="no">Prefer No Pets</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Food Preference
              </label>
              <select
                value={flatmateForm.food_preference}
                onChange={(e) => setFlatmateForm({ ...flatmateForm, food_preference: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none bg-white text-slate-800"
              >
                <option value="pure_veg">Strict Vegetarian</option>
                <option value="non_veg_flexible">Non-Veg Flexible</option>
                <option value="jain">Jain Food Only</option>
                <option value="vegan">Vegan</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3. PRIVACY & EXPOSURE CONTROLS */}
        <div id="privacy-controls-section" className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-4 scroll-mt-6">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <Shield className="w-4 h-4 text-[#0284c7]" />
            <h3 className="font-bold text-sm text-slate-900">Privacy & exposure controls</h3>
          </div>

          <label className="flex items-center space-x-3 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={profileForm.show_phone_to_matches}
              onChange={(e) => setProfileForm({ ...profileForm, show_phone_to_matches: e.target.checked })}
              className="w-4 h-4 rounded text-[#0284c7] focus:ring-sky-500 border-slate-300"
            />
            <span>Share phone number with mutually accepted matches & enquiries</span>
          </label>

          <label className="flex items-center space-x-3 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={profileForm.show_gender_publicly}
              onChange={(e) => setProfileForm({ ...profileForm, show_gender_publicly: e.target.checked })}
              className="w-4 h-4 rounded text-[#0284c7] focus:ring-sky-500 border-slate-300"
            />
            <span>Display gender badge on my public flatmate card</span>
          </label>
        </div>

        {/* Sticky / Unified Action Footer */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex items-center justify-between">
          <p className="text-xs text-slate-500">
            All details and lifestyle habits are updated together in one click.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xs transition flex items-center space-x-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? 'Saving All...' : 'Save Profile & Lifestyle Details'}</span>
          </button>
        </div>

      </form>

    </div>
  );
}
