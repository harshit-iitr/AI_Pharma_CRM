import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheck, Lock, User, ArrowRight, Mail, Eye, EyeOff } from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";

function RegisterPage({ onLogin }) {
  const [mode, setMode] = useState("register"); // 'register', 'verify'
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const response = await api.post("/register", { name, email, password });
      
      if (response.data.require_otp) {
        toast.success("Account created! Please verify your email.");
        setMode("verify");
      }
    } catch (err) {
      console.error("Registration error:", err);
      let errorMsg = "Registration failed. Try again.";
      if (err.response?.data?.errors) {
        errorMsg = Object.values(err.response.data.errors)[0][0];
      } else if (err.response?.data?.message) {
        errorMsg = err.response.data.message;
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/verify-register-otp", { email, otp });
      
      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        onLogin(true);
        toast.success("Email verified successfully! Welcome.");
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired OTP.");
    } finally {
      setLoading(false);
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
            <h1 className="text-3xl font-bold text-slate-800">Create Account</h1>
            <p className="text-slate-500 mt-1">Join the Hyper Info Soft network</p>
          </div>

          {error && (
            <div className="bg-rose-50 text-rose-500 p-4 rounded-xl text-sm font-medium border border-rose-100 animate-shake mb-6">
              {error}
            </div>
          )}

          {mode === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-slate-900 bg-slate-50/50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#4aa3a2]/20 focus:border-[#4aa3a2] focus:outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>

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

              <button
                type="submit"
                disabled={loading}
                className="bg-[#4aa3a2] text-white w-full py-4 rounded-xl font-bold shadow-lg shadow-[#4aa3a2]/25 hover:bg-[#3d8c8b] hover:shadow-[#4aa3a2]/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {loading ? "Creating..." : "Sign Up"}
                {!loading && <ArrowRight size={20} />}
              </button>
            </form>
          )}

          {mode === "verify" && (
            <form onSubmit={handleVerifySubmit} className="space-y-5">
              <p className="text-sm text-slate-500 text-center mb-4">We sent a verification code to <strong className="text-slate-700">{email}</strong>.</p>
              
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

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="bg-[#4aa3a2] text-white w-full py-3.5 rounded-xl font-bold shadow-lg shadow-[#4aa3a2]/25 hover:bg-[#3d8c8b] hover:shadow-[#4aa3a2]/40 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
              >
                {loading ? "Verifying..." : "Verify Email & Login"}
              </button>
            </form>
          )}

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-sm">
              Already have an account? <Link to="/" className="font-semibold text-[#4aa3a2] hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
