import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { 
  Settings as SettingsIcon, 
  Save, 
  Palette, 
  Building2, 
  Loader2,
  User,
  Upload,
  Lock,
  Mail
} from "lucide-react";
import api from "../api/axios";
import { toast } from "../utils/toast";

function SettingsPage() {
  const [activeTab, setActiveTab] = useState("branding");
  const [companyName, setCompanyName] = useState("");
  const [accentColor, setAccentColor] = useState("#0d9488");
  const [loading, setLoading] = useState(true);

  // Profile Form States
  const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [profileName, setProfileName] = useState(loggedInUser.name || "");
  const [profileEmail, setProfileEmail] = useState(loggedInUser.email || "");
  const [profilePassword, setProfilePassword] = useState("");
  const [profileAvatar, setProfileAvatar] = useState(loggedInUser.avatar || "");
  const [avatarPreview, setAvatarPreview] = useState(loggedInUser.avatar || "");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await api.get("/settings");
      setCompanyName(response.data.company_name || "Hyper Info Soft");
      setAccentColor(response.data.accent_color || "#0d9488");
    } catch (error) {
      console.error("Error fetching settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBranding = async (e) => {
    e.preventDefault();
    try {
      await api.post("/settings", {
        company_name: companyName,
        accent_color: accentColor
      });
      
      // Update local storage for immediate sidebar update
      localStorage.setItem("companyName", companyName);
      localStorage.setItem("accentColor", accentColor);
      
      // Apply theme color immediately
      document.documentElement.style.setProperty('--accent-primary', accentColor);
      
      toast.success("Branding settings updated globally!");
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error("Error saving settings:", error);
      toast.error("Failed to save settings.");
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!loggedInUser.id) {
      toast.error("User session not found.");
      return;
    }
    try {
      const payload = {
        name: profileName,
        email: profileEmail,
      };
      if (profilePassword) {
        payload.password = profilePassword;
      }
      if (profileAvatar) {
        payload.avatar = profileAvatar;
      }

      const response = await api.put(`/users/${loggedInUser.id}`, payload);
      
      // Update local storage so sidebar/header updates instantly
      const updatedUser = {
        ...loggedInUser,
        name: response.data.name,
        email: response.data.email,
        avatar: response.data.avatar
      };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      toast.success("Profile updated successfully!");
      setProfilePassword(""); // Clear password field
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error(error.response?.data?.message || "Failed to update profile.");
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileAvatar(reader.result);
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
      return (
          <div className="flex bg-[#f8fafc] dark:bg-slate-900 min-h-screen">
              <Sidebar />
              <div className="flex-1 flex items-center justify-center">
                  <Loader2 className="animate-spin text-teal-600" size={40} />
              </div>
          </div>
      );
  }

  return (
    <div className="flex bg-[#f8fafc] dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 p-4 md:p-10 pt-20 md:pt-10 w-full overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-4">
            <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl">
                <SettingsIcon size={28} className="text-teal-600" />
            </div>
            System Settings
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage your branding preferences and account profile.</p>
        </header>

        {/* Tab Headers */}
        <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 mb-8 pb-px">
          <button
            type="button"
            onClick={() => setActiveTab("branding")}
            className={`pb-4 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "branding"
                ? "border-b-2 border-teal-500 text-teal-600 dark:text-teal-400 font-extrabold"
                : "text-slate-400 dark:text-slate-500 hover:text-slate-650"
            }`}
          >
            Company Branding
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`pb-4 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "profile"
                ? "border-b-2 border-teal-500 text-teal-600 dark:text-teal-400 font-extrabold"
                : "text-slate-400 dark:text-slate-500 hover:text-slate-650"
            }`}
          >
            My Profile Settings
          </button>
        </div>

        <div className="max-w-3xl">
          {activeTab === "branding" ? (
            <form onSubmit={handleSaveBranding} className="space-y-8 animate-fadeIn">
              <div className="bg-white/80 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-8 rounded-[32px] space-y-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                  <Building2 size={20} className="text-teal-600" />
                  Company Details
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 mb-2 ml-1 uppercase">Application / Company Name</label>
                    <input 
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all dark:text-white"
                      placeholder="Enter company name..."
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white/80 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-8 rounded-[32px] space-y-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                  <Palette size={20} className="text-teal-600" />
                  UI Customization
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 mb-2 ml-1 uppercase">Accent Color</label>
                    <div className="flex gap-4">
                      <input 
                        type="color"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="w-16 h-16 rounded-2xl cursor-pointer border-4 border-white dark:border-slate-800 shadow-lg shrink-0"
                      />
                      <div className="flex-1">
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Color HEX</div>
                        <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl font-mono font-bold text-slate-600 dark:text-slate-300">
                          {accentColor}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end pt-4">
                <button 
                  type="submit"
                  className="bg-slate-800 dark:bg-teal-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/10 cursor-pointer"
                >
                  <Save size={20} />
                  Save Branding Changes
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-8 animate-fadeIn">
              {/* Profile details */}
              <div className="bg-white/80 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-8 rounded-[32px] space-y-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                  <User size={20} className="text-teal-600" />
                  Avatar & Basic Info
                </h3>

                <div className="flex flex-col md:flex-row items-center gap-6 pb-4">
                  {/* Image Preview & Upload Button */}
                  <div className="relative">
                    {avatarPreview ? (
                      <img 
                        src={avatarPreview.startsWith("http") || avatarPreview.startsWith("data:") ? avatarPreview : `${import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000"}${avatarPreview}`}
                        alt="Avatar Preview"
                        className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-md"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-teal-500/10 text-teal-600 flex items-center justify-center font-black text-3xl border-4 border-white dark:border-slate-800 shadow-md">
                        {profileName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <label className="absolute bottom-0 right-0 p-2 bg-teal-500 text-white rounded-full cursor-pointer shadow-lg hover:bg-teal-600 transition-colors">
                      <Upload size={14} />
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Upload profile image</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">PNG, JPG, or GIF up to 2MB. Square dimensions recommended.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 mb-2 ml-1 uppercase">Full Name</label>
                    <input 
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all dark:text-white"
                      placeholder="e.g. Adarsh"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 mb-2 ml-1 uppercase">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="email"
                        required
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl pl-12 pr-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all dark:text-white"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Password update */}
              <div className="bg-white/80 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-8 rounded-[32px] space-y-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                  <Lock size={20} className="text-teal-600" />
                  Security Details
                </h3>
                
                <div>
                  <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 mb-2 ml-1 uppercase">New Password (Leave blank to keep current)</label>
                  <input 
                    type="password"
                    value={profilePassword}
                    onChange={(e) => setProfilePassword(e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all dark:text-white"
                    placeholder="Min. 4 characters..."
                  />
                </div>
              </div>

              <div className="flex items-center justify-end pt-4">
                <button 
                  type="submit"
                  className="bg-slate-800 dark:bg-teal-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/10 cursor-pointer"
                >
                  <Save size={20} />
                  Update Profile Details
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default SettingsPage;
