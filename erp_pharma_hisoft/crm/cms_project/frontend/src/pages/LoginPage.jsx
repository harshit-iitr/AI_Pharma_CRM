import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheck, Lock, User, ArrowRight, Eye, EyeOff, Mail } from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";

function LoginPage({ onLogin }) {
  // Modes: password, otp_request, otp_verify, forgot_request, forgot_verify
  const [loginMode, setLoginMode] = useState("password"); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    
    try {
      const response = await api.post("/login", { email, password });
      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        onLogin(true);
        toast.success(`Welcome back, ${response.data.user.name}!`);
        navigate("/");
      } else {
        setError("Invalid credentials. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await api.post("/send-otp", { email });
      toast.success("Login OTP sent to your email!");
      setLoginMode("otp_verify");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP. Check if email exists.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await api.post("/verify-otp", { email, otp });
      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        onLogin(true);
        toast.success(`Welcome back, ${response.data.user.name}!`);
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotRequest = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await api.post("/forgot-password-otp", { email });
      toast.success("Password Reset OTP sent to your email!");
      setLoginMode("forgot_verify");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reset OTP. Email may not exist.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotVerify = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await api.post("/reset-password", { email, otp, password: newPassword });
      toast.success("Password reset successfully! You can now login.");
      setLoginMode("password");
      setPassword("");
      setNewPassword("");
      setOtp("");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-50 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>

      <div className="w-full max-w-md relative">
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 p-10 rounded-3xl shadow-2xl shadow-slate-200/50">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-slate-800 p-4 rounded-2xl shadow-xl shadow-slate-900/20 mb-4 scale-110">
              <ShieldCheck className="text-teal-400 w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800">Hyper Info Soft</h1>
            <p className="text-slate-500 mt-1">Enterprise Management Portal</p>
          </div>

          {error && (
            <div className="bg-rose-50 text-rose-500 p-4 rounded-xl text-sm font-medium border border-rose-100 animate-shake mb-6">
              {error}
            </div>
          )}

          {/* PASSWORD LOGIN */}
          {loginMode === "password" && (
            <form onSubmit={handlePasswordLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Email</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all"
                    placeholder="admin@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-12 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setLoginMode("otp_request"); setError(""); }} className="text-[#3d8c8b] font-semibold hover:underline">
                  Login with OTP instead
                </button>
                <button type="button" onClick={() => { setLoginMode("forgot_request"); setError(""); }} className="text-rose-500 font-semibold hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#4aa3a2] text-white w-full py-3.5 rounded-xl font-bold shadow-lg shadow-[#4aa3a2]/25 hover:bg-[#3d8c8b] hover:shadow-[#4aa3a2]/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {isLoading ? "Signing In..." : "Sign In"}
                {!isLoading && <ArrowRight size={20} />}
              </button>
            </form>
          )}

          {/* LOGIN OTP REQUEST */}
          {loginMode === "otp_request" && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <p className="text-sm text-slate-500 text-center mb-4">Enter your email address and we'll send you a 6-digit code to log in.</p>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setLoginMode("password"); setError(""); }} className="text-slate-500 font-semibold hover:underline">
                  &larr; Back to Password Login
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#4aa3a2] text-white w-full py-3.5 rounded-xl font-bold shadow-lg shadow-[#4aa3a2]/25 hover:bg-[#3d8c8b] hover:shadow-[#4aa3a2]/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {isLoading ? "Sending..." : "Send Login OTP"}
              </button>
            </form>
          )}

          {/* LOGIN OTP VERIFY */}
          {loginMode === "otp_verify" && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <p className="text-sm text-slate-500 text-center mb-4">We sent a login code to <strong className="text-slate-700">{email}</strong>.</p>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Enter 6-Digit Code</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all font-mono tracking-widest text-xl text-center"
                    placeholder="------"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setLoginMode("otp_request"); setError(""); setOtp(""); }} className="text-slate-500 font-semibold hover:underline">
                  Change Email
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="bg-[#4aa3a2] text-white w-full py-3.5 rounded-xl font-bold shadow-lg shadow-[#4aa3a2]/25 hover:bg-[#3d8c8b] hover:shadow-[#4aa3a2]/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {isLoading ? "Verifying..." : "Verify & Login"}
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD REQUEST */}
          {loginMode === "forgot_request" && (
            <form onSubmit={handleForgotRequest} className="space-y-5">
              <p className="text-sm text-slate-500 text-center mb-4">Enter your email to receive a password reset code.</p>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setLoginMode("password"); setError(""); }} className="text-slate-500 font-semibold hover:underline">
                  &larr; Back to Login
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="bg-rose-500 text-white w-full py-3.5 rounded-xl font-bold shadow-lg shadow-rose-500/25 hover:bg-rose-600 hover:shadow-rose-500/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {isLoading ? "Sending..." : "Send Reset Code"}
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD VERIFY & RESET */}
          {loginMode === "forgot_verify" && (
            <form onSubmit={handleForgotVerify} className="space-y-5">
              <p className="text-sm text-slate-500 text-center mb-4">Reset code sent to <strong className="text-slate-700">{email}</strong>.</p>
              
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Reset Code (OTP)</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all font-mono tracking-widest text-xl text-center"
                    placeholder="------"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-12 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setLoginMode("forgot_request"); setError(""); setOtp(""); setNewPassword(""); }} className="text-slate-500 font-semibold hover:underline">
                  Change Email
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading || otp.length !== 6 || newPassword.length < 4}
                className="bg-emerald-500 text-white w-full py-3.5 rounded-xl font-bold shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 hover:shadow-emerald-500/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {isLoading ? "Saving..." : "Save New Password"}
              </button>
            </form>
          )}

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-sm">
              Don't have an account? <Link to="/register" className="font-semibold text-[#4aa3a2] hover:underline">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
