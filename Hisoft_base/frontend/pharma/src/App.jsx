import { appUrl, getBasePath } from "./utils/nav";
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PublicLandingPage from "./pages/PublicLandingPage";
import AgentCommandCenter from "./pages/AgentCommandCenter";
import HomePage from "./pages/HomePage";
import Companies from "./pages/Companies";
import Users from "./pages/Users";
import Customers from "./pages/Customers";
import People from "./pages/People";
import Orders from "./pages/Orders";
import MyOrders from "./pages/MyOrders";
import GstForm from "./pages/GstForm";
import Payments from "./pages/Payments";
import SettingsPage from "./pages/SettingsPage";
import SupportMessages from "./pages/SupportMessages";
import Blogs from "./pages/Blogs";
import Banners from "./pages/Banners";
import Testimonials from "./pages/Testimonials";
import Faqs from "./pages/Faqs";
import Gallery from "./pages/Gallery";
import Leads from "./pages/Leads";
import Followups from "./pages/Followups";
import Tasks from "./pages/Tasks";
import CalendarPage from "./pages/CalendarPage";
import WarrantyAmc from "./pages/WarrantyAmc";
// New modules
import Projects from "./pages/Projects";
import Quotations from "./pages/Quotations";
import SupportTickets from "./pages/SupportTickets";
import Reports from "./pages/Reports";
import Departments from "./pages/Departments";
import Notifications from "./pages/Notifications";
import ActivityLogs from "./pages/ActivityLogs";
import RequestAccess from "./pages/RequestAccess";
// Pharma modules
import PharmaDashboard from "./pages/PharmaDashboard";
import DcrPage from "./pages/DcrPage";
import TourPlanPage from "./pages/TourPlanPage";
import TargetsPage from "./pages/TargetsPage";
import PharmaMasters from "./pages/PharmaMasters";
import PharmaAgentPage from "./pages/PharmaAgentPage";

import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import api from "./api/axios";

function App() {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  useEffect(() => {
    const handleToast = (e) => showToast(e.detail.message, e.detail.type);
    window.addEventListener("show-toast", handleToast);

    // SSO Interceptor
    const urlParams = new URLSearchParams(window.location.search);
    const hisToken = urlParams.get('his_token');
    if (hisToken) {
      api.post('/sso-login', { his_token: hisToken })
        .then(res => {
          localStorage.setItem('cms_token', res.data.access_token);
          localStorage.setItem('cms_user', JSON.stringify(res.data.user));
          window.location.href = appUrl('/dashboard');
        })
        .catch(err => console.error('SSO Failed:', err));
    }

    return () => window.removeEventListener("show-toast", handleToast);
  }, []);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") document.documentElement.classList.add("dark");
    const localAccent = localStorage.getItem("accentColor") || "#0d9488";
    document.documentElement.style.setProperty("--accent-primary", localAccent);
    api.get("/settings").then((res) => {
      if (res.data.company_name) localStorage.setItem("companyName", res.data.company_name);
      if (res.data.accent_color) {
        localStorage.setItem("accentColor", res.data.accent_color);
        document.documentElement.style.setProperty("--accent-primary", res.data.accent_color);
      }
      window.dispatchEvent(new Event("storage"));
    }).catch((err) => console.error("Sync error:", err));

    if (localStorage.getItem("token")) {
      api.get("/user").then((res) => {
        if (res.data) {
          localStorage.setItem("user", JSON.stringify(res.data));
          window.dispatchEvent(new Event("storage"));
        }
      }).catch(err => {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          window.location.href = getPharmaBasename() === '/' ? '/' : `${getPharmaBasename()}/`;
        }
      });
    }
  }, []);

  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("token"));

  const guard = (Component, allowedRoles = null) => {
    if (!isLoggedIn) return <Navigate to="/login" replace />;
    
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user?.role || 'user';
    const isGuest = role === 'guest';
    const isRequestAccessPage = window.location.pathname === '/request-access';
    
    if (isGuest && !isRequestAccessPage) {
        return <Navigate to="/request-access" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to="/" replace />;
    }

    return <Component />;
  };

  const getPharmaBasename = () => {
    const path = window.location.pathname;
    if (path.startsWith('/oldnew/hisoft_f/frontend/pharma/dist')) return '/oldnew/hisoft_f/frontend/pharma/dist';
    if (path.startsWith('/pharma')) return '/pharma';
    return '/';
  };

  return (
    <BrowserRouter basename={getPharmaBasename()}>
      <div className="mesh-bg">
        <div className="mesh-glow mesh-glow-1" />
        <div className="mesh-glow mesh-glow-2" />
        <div className="mesh-glow mesh-glow-3" />
      </div>

      <Routes>
        <Route path="/" element={isLoggedIn ? <AgentCommandCenter /> : <PublicLandingPage />} />
        <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <LoginPage onLogin={setIsLoggedIn} />} />
        <Route path="/dashboard" element={guard(AgentCommandCenter)} />
        <Route path="/register" element={isLoggedIn ? <AgentCommandCenter /> : <RegisterPage onLogin={setIsLoggedIn} />} />

        {/* CRM */}
        <Route path="/leads" element={guard(Leads, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/customers" element={guard(Customers, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/pharma/people" element={guard(People, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/followups" element={guard(Followups, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/tasks" element={guard(Tasks, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/calendar" element={guard(CalendarPage, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/warranty-amc" element={guard(WarrantyAmc, ['admin', 'user', 'manager', 'viewer', 'editor'])} />

        {/* Projects */}
        <Route path="/projects" element={guard(Projects, ['admin', 'user', 'manager', 'viewer', 'editor'])} />

        {/* Sales */}
        <Route path="/orders" element={guard(Orders, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/my-orders" element={guard(MyOrders, ['admin', 'user', 'manager', 'viewer', 'editor', 'customer'])} />
        <Route path="/quotations" element={guard(Quotations, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/payments" element={guard(Payments, ['admin', 'user', 'manager', 'viewer', 'editor'])} />

        {/* Support */}
        <Route path="/support-messages" element={guard(SupportMessages, ['admin', 'user', 'manager', 'viewer', 'editor', 'customer'])} />
        <Route path="/tickets" element={guard(SupportTickets, ['admin', 'user', 'manager', 'viewer', 'editor'])} />

        {/* Reports */}
        <Route path="/reports" element={guard(Reports, ['admin', 'user', 'manager', 'viewer', 'editor'])} />

        {/* Users & Org */}
        <Route path="/users" element={guard(Users, ['admin'])} />
        <Route path="/companies" element={guard(Companies, ['admin', 'manager', 'editor', 'viewer'])} />
        <Route path="/departments" element={guard(Departments, ['admin'])} />

        {/* Notifications & Logs */}
        <Route path="/notifications" element={guard(Notifications, ['admin', 'user', 'manager', 'viewer', 'editor'])} />
        <Route path="/activity-logs" element={guard(ActivityLogs, ['admin'])} />

        <Route path="/request-access" element={guard(RequestAccess)} />

        {/* Pharma Field-Force Platform & AI Agent */}
        <Route path="/pharma/agent" element={guard(PharmaAgentPage, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />
        <Route path="/pharma/prompts" element={guard(PharmaAgentPage, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />
        <Route path="/pharma-dashboard" element={guard(PharmaDashboard, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />
        <Route path="/pharma/dcr" element={guard(DcrPage, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />
        <Route path="/pharma/tour-plans" element={guard(TourPlanPage, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />
        <Route path="/pharma/targets" element={guard(TargetsPage, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />
        <Route path="/pharma/masters" element={guard(PharmaMasters, ['admin', 'mr', 'asm', 'rm', 'director', 'ceo', 'manager', 'user'])} />

        <Route path="*" element={<Navigate to="/" replace />} />

        {/* Settings */}
        <Route path="/settings" element={guard(SettingsPage, ['admin'])} />
        <Route path="/gst-form" element={guard(GstForm, ['admin'])} />

        {/* CMS */}
        <Route path="/blogs" element={guard(Blogs, ['admin', 'manager', 'editor', 'viewer'])} />
        <Route path="/banners" element={guard(Banners, ['admin', 'manager', 'editor', 'viewer'])} />
        <Route path="/testimonials" element={guard(Testimonials, ['admin', 'manager', 'editor', 'viewer'])} />
        <Route path="/faqs" element={guard(Faqs, ['admin', 'manager', 'editor', 'viewer'])} />
        <Route path="/gallery" element={guard(Gallery, ['admin', 'manager', 'editor', 'viewer'])} />
      </Routes>

      {/* Global Toast Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast-item toast-${toast.type}`}>
            {toast.type === "success" && <CheckCircle2 className="text-emerald-500" size={20} />}
            {toast.type === "error" && <AlertCircle className="text-rose-500" size={20} />}
            {toast.type === "info" && <Info className="text-blue-500" size={20} />}
            <span className="font-semibold text-sm">{toast.message}</span>
            <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="ml-auto text-slate-400 hover:text-white"><X size={16} /></button>
          </div>
        ))}
      </div>
    </BrowserRouter>
  );
}

export default App;
