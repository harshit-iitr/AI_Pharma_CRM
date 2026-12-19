import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  Home, 
  Train, 
  Inbox, 
  Sparkles, 
  MessageSquare, 
  Heart, 
  Clock, 
  Compass, 
  ArrowRight,
  CheckCircle2,
  Circle,
  Plus,
  LayoutGrid,
  FileEdit,
  ShoppingBag,
} from 'lucide-react';
import api from '../../api/axios';

export default function DashboardOverview() {
  const { user } = useSelector((state) => state.auth);

  const [stats, setStats] = useState({
    active_listings: 3,
    total_enquiries: 0,
    pending_requests: 0,
    shortlisted_requests: 0,
    matches_count: 3,
    unread_messages: 1,
    saved_listings: 0,
  });

  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [enqRes, wishlistRes, matchesRes] = await Promise.all([
          api.get('/enquiries/received').catch(() => ({ data: { data: [] } })),
          api.get('/wishlist').catch(() => ({ data: { total: 0 } })),
          api.get('/matches').catch(() => ({ data: { matches: {} } })),
        ]);

        const enquiries = enqRes.data?.data || [];
        setRecentEnquiries(enquiries.slice(0, 5));

        const pending = enquiries.filter(e => e.status === 'Pending').length;
        const shortlisted = enquiries.filter(e => e.status === 'Shortlisted').length;

        setStats({
          active_listings: 3,
          total_enquiries: enquiries.length,
          pending_requests: pending,
          shortlisted_requests: shortlisted,
          matches_count: 3,
          unread_messages: 1,
          saved_listings: wishlistRes.data?.total || 0,
        });
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const firstName = user?.name ? user.name.split(' ')[0] : 'Aaradhana';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Ticket / Boarding-Pass Style Hero Banner */}
      <div className="bg-[#e0f2fe]/80 rounded-3xl border border-sky-200/70 p-6 sm:p-7 relative overflow-hidden shadow-xs flex flex-col lg:flex-row items-stretch justify-between gap-6">
        
        {/* Soft Decorative Ambient Background Circles */}
        <div className="absolute -right-12 -bottom-12 w-96 h-96 rounded-full bg-white/40 pointer-events-none" />
        <div className="absolute left-1/3 top-0 w-72 h-72 rounded-full bg-sky-200/30 pointer-events-none" />

        {/* Left Side: Greeting, Personal Status & Floating Cards */}
        <div className="flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          
          <div className="max-w-md">
            {/* Greeting Pill */}
            <div className="bg-white/95 text-slate-700 text-[11px] font-bold px-3 py-1 rounded-full shadow-2xs mb-3 inline-block">
              {getGreeting()}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Welcome back, {firstName}
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              You have new roommate matches and a message waiting.<br className="hidden sm:inline" />
              Reply to requests and sort out your seat swaps in one place.
            </p>

            {/* Badges Row */}
            <div className="flex items-center space-x-3">
              <Link
                to="/dashboard/matches"
                className="bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold shadow-2xs flex items-center space-x-1.5 transition"
              >
                <span className="w-4 h-4 rounded-full bg-[#0284c7] text-white text-[10px] font-bold flex items-center justify-center">
                  3
                </span>
                <span>new matches</span>
              </Link>

              <Link
                to="/dashboard/messages"
                className="bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold shadow-2xs flex items-center space-x-1.5 transition"
              >
                <span className="w-4 h-4 rounded-full bg-[#0284c7] text-white text-[10px] font-bold flex items-center justify-center">
                  1
                </span>
                <span>unread message</span>
              </Link>
            </div>
          </div>

          {/* Floating Preview Ticket Cards */}
          <div className="flex flex-col space-y-2.5 items-end shrink-0 hidden sm:flex">
            {/* Top Sunny Room Card */}
            <div className="bg-white rounded-2xl p-3 shadow-md border border-sky-100/80 flex items-center space-x-3 w-48 -rotate-2 hover:rotate-0 transition-transform">
              <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Home className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-slate-800 truncate">Sunny room</div>
                <div className="text-[10px] text-slate-400 truncate">Vijay Nagar • ₹7,500</div>
              </div>
            </div>

            {/* Bottom Train Berth Card */}
            <div className="bg-white rounded-2xl p-3 shadow-md border border-amber-100/80 w-52 rotate-2 hover:rotate-0 transition-transform">
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                Berth swap offer
              </div>
              <div className="flex items-center space-x-2 my-0.5">
                <span className="font-extrabold text-xs text-slate-800 font-mono">IDR</span>
                <span className="text-[10px] text-slate-300 font-bold tracking-widest">-------</span>
                <span className="font-extrabold text-xs text-slate-800 font-mono">BPL</span>
              </div>
              <div className="text-[10px] font-bold text-emerald-600">
                Lower berth available
              </div>
            </div>
          </div>

        </div>

        {/* Boarding Pass Dashed Perforation Line */}
        <div className="hidden lg:flex flex-col items-center justify-between py-1 relative shrink-0 px-2">
          <div className="w-5 h-5 rounded-full bg-[#f4f7fb] -mt-10 -mb-2 border border-sky-200/50" />
          <div className="w-0.5 h-full border-r-2 border-dashed border-sky-300/80 my-2" />
          <div className="w-5 h-5 rounded-full bg-[#f4f7fb] -mb-10 -mt-2 border border-sky-200/50" />
        </div>

        {/* Right Side: What do you want to do? Actions */}
        <div className="w-full lg:w-52 flex flex-col justify-center relative z-10 shrink-0">
          <span className="text-xs text-slate-600 font-medium mb-3 text-center lg:text-left block">
            What do you want to do?
          </span>

          <div className="space-y-2.5">
            <Link
              to="/dashboard/my-listings"
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs shadow-xs border border-slate-200/80 text-center transition flex items-center justify-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-slate-600" />
              <span>Publish a stay</span>
            </Link>

            <Link
              to="/trains"
              className="w-full py-2.5 px-4 rounded-xl bg-[#bae6fd]/50 hover:bg-[#bae6fd] text-[#0369a1] font-bold text-xs border border-sky-300 text-center transition block"
            >
              Swap a train seat
            </Link>
          </div>
        </div>

      </div>

      {/* App Ecosystem Quick-Launch Bar (CMS, Train, Buy & Sell, All Apps) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          to="/dashboard/cms"
          className="bg-white rounded-2xl border border-indigo-100 card-shadow p-4 flex items-center space-x-3 hover:border-indigo-300 transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            <FileEdit className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-black text-slate-900 group-hover:text-indigo-700">CMS Studio</div>
            <div className="text-[11px] text-slate-500 truncate">Manage ads &amp; content</div>
          </div>
        </Link>

        <Link
          to="/trains"
          className="bg-white rounded-2xl border border-blue-100 card-shadow p-4 flex items-center space-x-3 hover:border-blue-300 transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <Train className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-black text-slate-900 group-hover:text-blue-700">Train Exchange</div>
            <div className="text-[11px] text-slate-500 truncate">Berths, PNR &amp; TTE</div>
          </div>
        </Link>

        <Link
          to="/buy-sell"
          className="bg-white rounded-2xl border border-amber-100 card-shadow p-4 flex items-center space-x-3 hover:border-amber-300 transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-black text-slate-900 group-hover:text-amber-700">Buy &amp; Sell (OLX)</div>
            <div className="text-[11px] text-slate-500 truncate">Used items &amp; offers</div>
          </div>
        </Link>

        <Link
          to="/dashboard/all-apps"
          className="bg-slate-900 rounded-2xl border border-slate-800 card-shadow p-4 flex items-center space-x-3 hover:bg-slate-800 transition group text-white"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-black">All Apps (30+)</div>
            <div className="text-[11px] text-slate-300 truncate">ERP, CMS, Utilities</div>
          </div>
        </Link>
      </div>

      {/* 2. Stat Cards: Clean Single Contiguous Divided Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        
        {/* Active listings */}
        <div className="p-3 sm:px-4 sm:py-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-medium text-slate-500">Active listings</span>
            <div className="w-6 h-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
              <Home className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{stats.active_listings}</div>
        </div>

        {/* Enquiries */}
        <div className="p-3 sm:px-4 sm:py-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-medium text-slate-500">Enquiries</span>
            <div className="w-6 h-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
              <Inbox className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{stats.total_enquiries}</div>
        </div>

        {/* Pending */}
        <div className="p-3 sm:px-4 sm:py-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-medium text-slate-500">Pending</span>
            <div className="w-6 h-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{stats.pending_requests}</div>
        </div>

        {/* Smart matches */}
        <div className="p-3 sm:px-4 sm:py-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-medium text-slate-500">Smart matches</span>
            <div className="w-6 h-6 rounded-full bg-[#0284c7] text-white flex items-center justify-center shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#0284c7]">{stats.matches_count}</div>
        </div>

        {/* Unread */}
        <div className="p-3 sm:px-4 sm:py-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-medium text-slate-500">Unread</span>
            <div className="w-6 h-6 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{stats.unread_messages}</div>
        </div>

        {/* Saved stays */}
        <div className="p-3 sm:px-4 sm:py-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-medium text-slate-500">Saved stays</span>
            <div className="w-6 h-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
              <Heart className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{stats.saved_listings}</div>
        </div>

      </div>

      {/* 3. Middle Grid: Enquiries on your listings & Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Enquiries on your listings (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-bold text-slate-900">
              Enquiries on your listings
            </h2>
            <Link
              to="/dashboard/requests"
              className="text-xs font-semibold text-sky-600 hover:text-sky-700"
            >
              View all requests
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <div className="py-10 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-3 shadow-2xs">
                <Inbox className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-slate-800 mb-1">No enquiries yet</h4>
              <p className="text-xs text-slate-400 max-w-sm mb-4 leading-relaxed">
                When someone asks about one of your rooms, you will see it here. Listings with 5 or more photos get replies faster.
              </p>
              <Link
                to="/dashboard/my-listings"
                className="px-5 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xs transition"
              >
                Improve my listings
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="p-4 rounded-2xl bg-slate-50/70 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-sky-50/40 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-[#0284c7] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {enq.sender?.name?.charAt(0) || 'A'}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-xs text-slate-800">{enq.sender?.name}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          enq.status === 'Shortlisted' ? 'bg-sky-100 text-sky-800' :
                          enq.status === 'Accepted for Discussion' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        "{enq.message}"
                      </p>
                      <span className="text-[10px] text-slate-400">
                        Listing: {enq.listing?.title}
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/dashboard/requests"
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-sky-300 font-bold text-xs shadow-xs self-start sm:self-auto shrink-0"
                  >
                    Review Applicant
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Shortcuts (1 col) */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <h3 className="font-bold text-base text-slate-900 mb-1">
            Shortcuts
          </h3>
          
          <Link
            to="/trains"
            className="p-3.5 rounded-2xl bg-slate-50/60 hover:bg-sky-50/50 border border-slate-100 flex items-center justify-between transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284c7] border border-sky-100 flex items-center justify-center">
                <Train className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                  Train seat exchange
                </h4>
                <p className="text-[11px] text-slate-400">Find berth swap offers</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 transition-colors" />
          </Link>

          <Link
            to="/flatmates"
            className="p-3.5 rounded-2xl bg-slate-50/60 hover:bg-amber-50/50 border border-slate-100 flex items-center justify-between transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 border border-amber-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 group-hover:text-amber-600 transition-colors">
                  Flatmate matcher
                </h4>
                <p className="text-[11px] text-slate-400">Find compatible roommates</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
          </Link>

          <Link
            to="/explore"
            className="p-3.5 rounded-2xl bg-slate-50/60 hover:bg-teal-50/50 border border-slate-100 flex items-center justify-between transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
                  Explore stays
                </h4>
                <p className="text-[11px] text-slate-400">Rooms, hostels, PGs</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors" />
          </Link>
        </div>

      </div>

      {/* 4. Bottom Grid: Top Roommate Matches & Get Verified Trust Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Top roommate matches (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Top roommate matches
            </h2>
            <Link
              to="/flatmates"
              className="text-xs font-semibold text-sky-600 hover:text-sky-700"
            >
              See all 3
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {/* Match 1: Riya S. */}
            <div className="py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 rounded-full border-2 border-sky-500 text-[#0284c7] font-extrabold text-xs flex items-center justify-center shrink-0">
                  92%
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Riya S.</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Early riser, non-smoker, near Vijay Nagar</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#0284c7] text-white font-bold text-[10px] shrink-0">
                Great fit
              </span>
            </div>

            {/* Match 2: Karan P. */}
            <div className="py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 rounded-full border-2 border-sky-400 text-sky-600 font-extrabold text-xs flex items-center justify-center shrink-0">
                  84%
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Karan P.</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Works nights, vegetarian, budget ₹6–8k</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-[#0284c7] font-bold text-[10px] shrink-0">
                Good fit
              </span>
            </div>

            {/* Match 3: Neha J. */}
            <div className="py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 rounded-full border-2 border-amber-300 text-amber-600 font-extrabold text-xs flex items-center justify-center shrink-0">
                  71%
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Neha J.</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Student, quiet, flexible move-in</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-bold text-[10px] shrink-0">
                Fair fit
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Get verified to build trust (1 col) */}
        <div className="bg-[#fffbeb] border border-[#fef08a] rounded-3xl p-6 flex flex-col justify-between shadow-xs">
          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-0.5">
              Get verified to build trust
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Verified members get more replies.
            </p>

            <div className="space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0284c7] fill-sky-100" />
                <span>Email verified</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-medium text-slate-500">
                <Circle className="w-4 h-4 text-slate-300" />
                <span>Phone number</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-medium text-slate-500">
                <Circle className="w-4 h-4 text-slate-300" />
                <span>Government ID</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-slate-200 rounded-full my-4 overflow-hidden">
              <div className="w-1/3 h-full bg-[#0284c7] rounded-full" />
            </div>
          </div>

          <Link
            to="/dashboard/verification"
            className="w-max px-5 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xs transition"
          >
            Verify my ID
          </Link>
        </div>

      </div>

    </div>
  );
}
