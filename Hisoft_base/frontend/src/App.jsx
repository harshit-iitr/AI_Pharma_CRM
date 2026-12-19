import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PricingPage from './pages/PricingPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ResetPasswordPage from './pages/ResetPasswordPage.jsx';
import EmailVerificationPage from './pages/EmailVerificationPage.jsx';
import OnboardingPage from './pages/OnboardingPage.jsx';
import IndustriesPage from './pages/IndustriesPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import TechnologyPage from './pages/TechnologyPage.jsx';
import EnterpriseSuitePage from './pages/EnterpriseSuitePage.jsx';
import ModularUtilitiesPage from './pages/ModularUtilitiesPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogPostPage from './pages/BlogPostPage.jsx';
import InternshipPage from './pages/InternshipPage.jsx';
import TrainingPage from './pages/TrainingPage.jsx';
import InternshipApplications from './components/dashboard/InternshipApplications.jsx';
import StudentLoginPage from './pages/StudentLoginPage.jsx';
import StudentDashboardPage from './pages/StudentDashboardPage.jsx';
import AdminPortalPage from './pages/AdminPortalPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { FloatingWhatsAppButton } from './components/layout/FloatingWidgets.jsx';
import CopilotWidget from './components/common/CopilotWidget.jsx';
import CommandMenu from './components/common/CommandMenu.jsx';

import './App.css';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('access_token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const isApp = location.pathname.startsWith('/app') || location.pathname.startsWith('/admin') || location.pathname.startsWith('/student');
  const isInternship = location.pathname.startsWith('/internship') && !location.pathname.startsWith('/internship-admin');
  const isFullScreenPage = location.pathname === '/signup' || location.pathname === '/login' || location.pathname === '/verify-email' || location.pathname === '/onboarding' || location.pathname === '/student/login' || location.pathname === '/admin/login';

  // Dashboard Workspace Sub-views (App view only)
  const [appSubView, setAppSubView] = useState('overview');
  const [userRole, setUserRole] = useState(() => localStorage.getItem('user_role') || 'admin');

  // Pricing Toggle (Monthly vs. Annually)
  const [isAnnually, setIsAnnually] = useState(false);

  // FAQ Accordion Active Index
  const [openFaq, setOpenFaq] = useState(null);

  // Mobile navigation menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Database-backed state variables
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState('Garment ERP Production');
  const [tasks, setTasks] = useState([]);
  const [timeLogs, setTimeLogs] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);

  // Live Homepage Gantt Mockup States
  const [mockupActiveProject, setMockupActiveProject] = useState('Garment ERP Production');
  const [mockupTasks, setMockupTasks] = useState([]);

  // Local/UI-only state variables
  const [activeTab, setActiveTab] = useState('board');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [settingsOrgName, setSettingsOrgName] = useState('Hyper InfoSoft');
  const [settingsProjectTitle, setSettingsProjectTitle] = useState('Garment ERP Production');
  const [ganttProgress, setGanttProgress] = useState(65);

  // Task Details Editor State
  const [selectedTask, setSelectedTask] = useState(null);

  // Auto-scroll to top when location changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Load Projects from Laravel Backend
  const loadProjects = () => {
    const token = localStorage.getItem('access_token');
    const headers = {
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
    const timestamp = new Date().getTime();

    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects?t=${timestamp}`, { headers })
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        if (data.length > 0) {
          if (!activeProject) setActiveProject(data[0].name);
          if (!mockupActiveProject) setMockupActiveProject(data[0].name);
        }
      })
      .catch(err => console.error('Error fetching projects:', err));
  };

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      loadProjects();
      fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/user`, {
        headers: { 
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}` 
        }
      })
      .then(res => {
        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem('access_token');
          }
          throw new Error('Unauthenticated');
        }
        return res.json();
      })
      .then(data => {
        if (data.roles && data.roles.length > 0) {
          const r = data.roles[0].name.toLowerCase();
          setUserRole(r);
          localStorage.setItem('user_role', r);
        } else {
          const fallback = localStorage.getItem('user_role') || 'client';
          setUserRole(fallback);
        }
      })
      .catch(err => console.error('Error fetching user:', err));
    }
  }, []);

  return (
    <div className="app-container">
      <CommandMenu />
      <Toaster position="top-right" />
      {!isApp && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:id" element={<IndustriesPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/verify-email" element={<EmailVerificationPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/enterprise" element={<EnterpriseSuitePage />} />
          <Route path="/utilities" element={<ModularUtilitiesPage />} />
          <Route path="/modular-utilities" element={<ModularUtilitiesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPostPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/internship" element={<InternshipPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/student" element={<Navigate to="/student/login" replace />} />
          <Route path="/student/login" element={<StudentLoginPage />} />
          <Route path="/student/dashboard" element={<StudentDashboardPage />} />
          <Route path="/admin" element={<AdminPortalPage />} />
          <Route path="/admin/login" element={<AdminPortalPage />} />
          <Route path="/internship-admin" element={<AdminPortalPage />} />
          <Route path="/internship-applications" element={<Navigate to="/admin" replace />} />
          <Route path="/dashboard" element={<Navigate to="/app" replace />} />
          <Route path="/app" element={
            <ProtectedRoute>
              <Dashboard 
                projects={projects} 
                activeProject={mockupActiveProject} 
                setActiveProject={setMockupActiveProject} 
                appSubView={appSubView} 
                setAppSubView={setAppSubView}
                userRole={userRole}
                setUserRole={setUserRole}
                loadProjects={loadProjects}
              />
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>

      {!isApp && !isFullScreenPage && (
        <>
          <Footer />
          <FloatingWhatsAppButton />
          <CopilotWidget />
        </>
      )}
    </div>
  );
}

export default App;
