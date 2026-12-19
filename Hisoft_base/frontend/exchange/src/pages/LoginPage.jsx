import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Compass,
  Mail,
  Lock,
  LogIn,
  Eye,
  EyeOff,
  ShieldCheck,
  Train,
  ShoppingBag,
  Building2,
  User,
  Sparkles,
} from 'lucide-react';
import { loginUser } from '../store/slices/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/dashboard';
  const { loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState(() => searchParams.get('email') || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const fromHis = searchParams.get('from') === 'his';
  const hisName = searchParams.get('name') || '';

  // If already signed in, show quick info or navigate smoothly
  const performLogin = async (loginEmail, loginPassword) => {
    const result = await dispatch(loginUser({ email: loginEmail, password: loginPassword }));
    if (loginUser.fulfilled.match(result)) {
      navigate(redirectTo);
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    await performLogin(email, password);
  };

  // True 1-Click Instant Sign-In for Normal User / Seller / Admin demo
  const handleInstantLogin = async (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    await performLogin(demoEmail, 'password123');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-[#f0f7ff] via-[#f8fafc] to-[#fdf4f8] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl shadow-2xl shadow-sky-900/10 border border-sky-100 overflow-hidden">

        {/* Left Showcase Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0f172a] via-[#0c4a6e] to-[#0369a1] p-7 sm:p-9 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-14 -bottom-14 w-56 h-56 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <Link to="/" className="inline-flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                <Compass className="w-5 h-5 text-sky-200" />
              </div>
              <span className="text-lg font-black tracking-tight">Unified Sharing</span>
            </Link>

            <div>
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-wider text-amber-300 mb-3">
                <Sparkles className="w-3 h-3" />
                <span>Simple 1-Step Login</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                Welcome! Login cleanly in seconds.
              </h1>
              <p className="text-xs text-sky-100/90 mt-2 leading-relaxed">
                Swap train berths, sell or buy pre-loved items, and find zero-brokerage flats — all from one simple account.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 border border-white/10">
                <Train className="w-5 h-5 text-sky-300 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold">Train Seat Exchange</div>
                  <div className="text-[11px] text-sky-100/80">Swap seats &amp; verify passes easily</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 border border-white/10">
                <ShoppingBag className="w-5 h-5 text-amber-300 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold">OLX-Style Buy &amp; Sell</div>
                  <div className="text-[11px] text-sky-100/80">Post free ads, bargain offers &amp; direct chat</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 border border-white/10">
                <Building2 className="w-5 h-5 text-emerald-300 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold">Flats, Rooms &amp; Smart Apps</div>
                  <div className="text-[11px] text-sky-100/80">Zero brokerage stays &amp; 30+ daily tools</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-white/15 flex items-center space-x-2 text-[11px] text-sky-100/80">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>100% Free &amp; Encrypted Normal User Access</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-5">

            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Sign In
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Use your email &amp; password, or tap <strong>1-Click Normal User</strong> below to start immediately.
              </p>
            </div>

            {fromHis && (
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sky-900 text-xs font-semibold flex items-center justify-between gap-2">
                <span>
                  Welcome from <strong>Hyper InfoSoft</strong>{hisName ? `, ${hisName}` : ''}! Sign in below or register in seconds.
                </span>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {error}
              </div>
            )}

            {/* Instant 1-Click Normal User Button First for Zero Friction */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
                  Fastest Access (No Form Needed)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                  1-Click
                </span>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={() => handleInstantLogin('user@sharingmarketplace.com')}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center space-x-2 shadow-sm transition cursor-pointer disabled:opacity-60"
              >
                <User className="w-4 h-4" />
                <span>{loading ? 'Logging in...' : 'Continue as Normal User (Aarav Sharma) →'}</span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleInstantLogin('owner@sharingmarketplace.com')}
                  className="py-1.5 px-3 rounded-lg bg-white border border-emerald-200 hover:border-sky-400 text-[11px] font-bold text-slate-700 transition cursor-pointer"
                >
                  Login as Seller / Owner
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleInstantLogin('admin@sharingmarketplace.com')}
                  className="py-1.5 px-3 rounded-lg bg-white border border-emerald-200 hover:border-amber-400 text-[11px] font-bold text-slate-700 transition cursor-pointer"
                >
                  Login as Admin
                </button>
              </div>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-3 text-[10px] font-bold uppercase text-slate-400">
                Or Sign In With Email
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm outline-none bg-slate-50/50 focus:bg-white transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-xs text-sky-600 hover:text-sky-700 font-bold">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm outline-none bg-slate-50/50 focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#1d4ed8] hover:opacity-95 text-white font-extrabold text-sm shadow-md shadow-sky-500/20 flex items-center justify-center space-x-2 disabled:opacity-50 transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{loading ? 'Signing in...' : 'Sign In'}</span>
              </button>
            </form>

            <div className="text-center pt-1">
              <p className="text-xs text-slate-500">
                New here?{' '}
                <Link to="/register" className="font-black text-[#0284c7] hover:underline">
                  Create Free Normal User Account →
                </Link>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
