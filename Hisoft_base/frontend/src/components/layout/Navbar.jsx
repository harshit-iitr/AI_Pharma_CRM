import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { BACKEND_URL, PHARMA_URL, EXCHANGE_URL } from '../../lib/config';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutGrid, Sparkles, ExternalLink, X, ArrowRight, 
  CheckCircle2, Shield, Zap, Globe, Layers, Server, Play, Send, Repeat 
} from 'lucide-react';
import toast from 'react-hot-toast';

// ─── STREAMLINED ENTERPRISE NAV ITEMS (Balanced & Light Sky Blue) ───
const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  {
    label: 'Products',
    path: '/products',
    megaMenu: {
      columns: [
        {
          title: 'Industry ERP Suites',
          path: '/products',
          items: [
            { label: 'Garment & Fabric ERP', desc: 'Apparel & textile manufacturing', path: '/products/his-simple-erp-garment' },
            { label: 'Pharmaceutical ERP', desc: 'Batch, expiry & distributor billing', path: '/products/his-simple-erp-pharma' },
            { label: 'Logistics & Transport ERP', desc: 'Fleet, lorry receipts & freight costing', path: '/products/his-transport' },
            { label: 'Restaurant & POS ERP', desc: 'KOT, table billing & food costing', path: '/products/his-restaurant' },
            { label: 'Retail & Multi-Branch POS', desc: 'POS billing, stock & multi-store sync', path: '/products/his-retail' },
            { label: 'Cab & Fleet ERP', desc: 'GPS tracking, meter & driver trips', path: '/products/his-cab' },
            { label: 'Travel & Tourism ERP', desc: 'Hotel, tour packages & quotation billing', path: '/products/his-travel' },
            { label: 'Courier Management ERP', desc: 'Parcel POD, manifest & dispatch tracking', path: '/products/his-courier' },
          ],
        },
        {
          title: 'Enterprise & Cloud Apps',
          path: '/enterprise',
          items: [
            { label: '⚡ Agentic CMS & Content Engine', desc: 'Multi-tenant CMS, blogs & lead pipeline', path: 'http://localhost:5175', isExternal: true, badge: 'Live Demo' },
            { label: 'Enterprise ERP Suite', desc: 'Complete end-to-end business operations', path: '/enterprise' },
            { label: 'Modular Utilities Platform', desc: 'Plug-and-play business utility apps', path: '/utilities' },
            { label: 'CRM & Sales Pipeline', desc: 'Leads, deals & WhatsApp quotations', path: '/products/his-crm-tools' },
            { label: 'GST & Financial Accounting', desc: 'Multi-company ledger, e-way & GSTR', path: '/products/his-gst-accounting' },
            { label: 'FMCG & Supply Chain ERP', desc: 'Van sales, secondary distribution & depots', path: '/products/his-fmcg-logistics' },
          ],
        },
        {
          title: 'Utility Tools',
          path: '/utilities',
          items: [
            { label: 'Barcode & Inventory System', desc: 'Label printing & warehouse inventory', path: '/products/his-barcode' },
            { label: 'Projects & Contacts Manager', desc: 'Centralized directory & task workflows', path: '/products/his-projects' },
            { label: 'Envelope & Dispatch Print', desc: 'High-speed batch address & label printer', path: '/products/his-envelope-print' },
            { label: 'Browse All ERP Products →', desc: 'View complete catalog & feature comparison', path: '/products' },
          ],
        },
      ],
    },
  },
  {
    label: 'Internship',
    path: '/internship',
    badge: 'Open',
    megaMenu: {
      columns: [
        {
          title: 'Specialized Tracks',
          path: '/internship#tracks',
          items: [
            { label: 'Full-Stack Web & ERP Engineering', desc: 'React 19, Laravel 11, SQL & RESTful APIs', path: '/internship#tracks' },
            { label: 'AI, Machine Learning & Python', desc: 'FastAPI, Computer Vision & LLM Pipelines', path: '/internship#tracks' },
            { label: 'Cloud Architecture & DevOps', desc: 'Docker, CI/CD, AWS & High Availability', path: '/internship#tracks' },
            { label: 'Cross-Platform Mobile App Dev', desc: 'React Native, Flutter & Offline Cloud Sync', path: '/internship#tracks' },
          ],
        },
        {
          title: 'Certification & Benefits',
          path: '/internship#certification',
          items: [
            { label: '100% Verifiable Certificate & QR', desc: 'ISO 9001:2015 & MSME aligned credential', path: '/internship#certification' },
            { label: 'Letter of Recommendation (LOR)', desc: 'Official endorsement by Technical Director', path: '/internship#certification' },
            { label: 'Live Enterprise ERP Capstones', desc: 'Production-grade commercial software codebases', path: '/internship#tracks' },
            { label: 'Pre-Placement Offer (PPO) Pathway', desc: 'Fast-track to full-time engineering roles', path: '/internship#enroll' },
          ],
        },
        {
          title: 'Quick Actions',
          path: '/internship#enroll',
          items: [
            { label: 'Apply for Internship (Enroll Now) →', desc: 'Submit application with instant enrollment ID', path: '/internship#enroll' },
            { label: 'Explore All Tech Tracks →', desc: 'Web, AI/ML, Cloud, DevOps & Mobile Apps', path: '/internship#tracks' },
            { label: 'Verify a Student Certificate →', desc: 'Instant 24/7 credential authenticity lookup', path: '/internship#verify' },
          ],
        },
      ],
    },
  },
  {
    label: 'Training',
    path: '/training',
    badge: 'New',
    megaMenu: {
      columns: [
        {
          title: 'Industrial Training Courses',
          path: '/training',
          items: [
            { label: 'Full-Stack ERP Engineering', desc: 'React 19, Laravel 11, SQL & REST API', path: '/training' },
            { label: 'AI, ML & Python Engineering', desc: 'PyTorch, FastAPI & LLM Copilots', path: '/training' },
            { label: 'Cloud Architecture & DevOps', desc: 'Docker, CI/CD, Kubernetes & AWS', path: '/training' },
            { label: 'Mobile App Engineering', desc: 'React Native, Flutter & SQLite sync', path: '/training' },
          ],
        },
        {
          title: 'Study Materials & Syllabus',
          path: '/training',
          items: [
            { label: 'Free Study Material Samples', desc: 'Handpicked chapter PDFs & starter videos', path: '/training' },
            { label: 'Full Complete Syllabus & Modules', desc: 'Industry-mapped curriculums with live capstones', path: '/training' },
            { label: 'Live Course Fee Calculator', desc: 'Dynamic transparent database-backed pricing', path: '/training' },
            { label: 'Corporate Certification & Codebases', desc: 'Unlock full GitHub repos & projects upon enrollment', path: '/training' },
          ],
        },
        {
          title: 'Enrollment & Access',
          path: '/training',
          items: [
            { label: 'Browse Training & Free Materials →', desc: 'View live dynamic courses with instant previews', path: '/training' },
            { label: 'Enroll for Industrial Training →', desc: 'Get direct student enrollment ID and unlock full portal', path: '/training' },
          ],
        },
      ],
    },
  },
  {
    label: 'Enterprise',
    path: '/enterprise',
    megaMenu: {
      columns: [
        {
          title: 'Enterprise Solutions',
          path: '/enterprise',
          items: [
            { label: 'Custom ERP Development', desc: 'Bespoke operational architecture for enterprises', path: '/enterprise' },
            { label: 'Multi-Branch Cloud Sync', desc: 'Real-time database synchronization across depots', path: '/enterprise' },
            { label: 'GST 2.0 & Automated Compliance', desc: 'Seamless e-way billing and automated GSTR return', path: '/enterprise' },
          ],
        },
        {
          title: 'Engineering Services',
          path: '/technology',
          items: [
            { label: 'Cloud Migration & Modernization', desc: 'Migrate legacy Excel/FoxPro/SQL to cloud SaaS', path: '/technology' },
            { label: 'AI & Document OCR Automation', desc: 'Extract invoice data with intelligent LLM pipelines', path: '/technology' },
            { label: '24/7 Enterprise SLAs & DevOps', desc: 'High-availability infrastructure monitoring', path: '/contact' },
          ],
        },
      ],
    },
  },
  {
    label: 'Resources',
    path: '/portfolio',
    megaMenu: {
      columns: [
        {
          title: 'Explore & Insights',
          items: [
            { label: 'Case Studies & Portfolio', desc: 'Proven ROI across manufacturing and retail', path: '/portfolio' },
            { label: 'Technology Stack', desc: 'Modern architecture: React 19, Laravel 11, SQL', path: '/technology' },
            { label: 'About HiSoft', desc: '12+ years of enterprise engineering excellence', path: '/about' },
          ],
        },
        {
          title: 'Support & Help Desk',
          items: [
            { label: '24x7 Support Desk', desc: 'Fast technical assistance for active ERP deployments', path: '/contact' },
            { label: 'Submit a Support Ticket', desc: 'Direct escalation to engineering team', path: '/contact' },
            { label: 'Request Product Demo', desc: 'Live personalized walkthrough with an architect', path: '/contact' },
          ],
        },
        {
          title: 'Partner Ecosystem',
          items: [
            { label: 'Implementation Partners', desc: 'Authorized regional delivery consultants', path: '/contact' },
            { label: 'Become a HiSoft Partner', desc: 'Grow your software and integration business', path: '/contact' },
          ],
        },
      ],
    },
  },
  { label: 'About Us', path: '/about' }
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [clickedItem, setClickedItem] = useState(null);
  const closeRef = useRef(null);

  // ── HiSoft-Style Multi-App Switcher & Live Demo State ──
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showAppSwitcher, setShowAppSwitcher] = useState(false);
  const [demoActiveTab, setDemoActiveTab] = useState('sandbox'); // 'sandbox' | 'request'
  const [demoForm, setDemoForm] = useState({ name: '', email: '', phone: '', company: '', product: 'CMS & Content Engine' });
  const [isSubmittingDemo, setIsSubmittingDemo] = useState(false);
  const appSwitcherRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (appSwitcherRef.current && !appSwitcherRef.current.contains(e.target)) {
        setShowAppSwitcher(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
    setClickedItem(null);
    setShowAppSwitcher(false);
  }, [location.pathname]);

  const openMenu = (label) => {
    if (closeRef.current) clearTimeout(closeRef.current);
    setActiveMenu(label);
  };

  const scheduleClose = () => {
    closeRef.current = setTimeout(() => setActiveMenu(null), 140);
  };

  const cancelClose = () => {
    if (closeRef.current) clearTimeout(closeRef.current);
  };

  const go = (path, itemLabel = null, isExternal = false) => {
    if (isExternal || (path && (path.startsWith('http://') || path.startsWith('https://')))) {
      window.open(path, '_blank');
      setActiveMenu(null);
      setMobileOpen(false);
      return;
    }
    if (itemLabel) setClickedItem(itemLabel);
    if (path) navigate(path);
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    if (!demoForm.name || !demoForm.email) {
      toast.error('Please enter your name and email');
      return;
    }
    setIsSubmittingDemo(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
      await fetch(`${baseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: demoForm.name,
          email: demoForm.email,
          phone: demoForm.phone || 'N/A',
          subject: `⚡ Live Demo Request: ${demoForm.product}`,
          message: `Company: ${demoForm.company || 'Enterprise'}. Requested product walkthrough for ${demoForm.product}.`
        })
      });
      toast.success('Demo request submitted! Launching Live CMS Sandbox...');
      setShowDemoModal(false);
      window.open(PHARMA_URL, '_blank');
    } catch {
      toast.success('Launching Live CMS Sandbox...');
      setShowDemoModal(false);
      window.open(PHARMA_URL, '_blank');
    } finally {
      setIsSubmittingDemo(false);
    }
  };

  // ── Dynamic Active Check for Whichever Item is Active/Clicked ──
  const isItemActive = (item) => {
    if (clickedItem === item.label) return true;
    const path = location.pathname;
    if (item.path === '/' && path === '/') return true;
    if (item.path !== '/' && path.startsWith(item.path)) return true;
    if (item.label === 'Resources') {
      return path.startsWith('/portfolio') || path.startsWith('/technology') || path.startsWith('/utilities');
    }
    return false;
  };

  return (
    <>
      <style>{`
        /* ── Modern Light Sky Blue Sticky Header (Zero Content Leak) ── */
        .his-navbar-wrapper {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          width: 100%;
          box-sizing: border-box;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(186, 230, 253, 0.75);
          box-shadow: 0 4px 20px -2px rgba(2, 132, 199, 0.05);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .his-navbar-wrapper.is-scrolled {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1.5px solid #bae6fd;
          box-shadow: 0 8px 30px -4px rgba(2, 132, 199, 0.12), 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .his-navbar-inner {
          max-width: 1460px;
          margin: 0 auto;
          padding: 7px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
          width: 100%;
          transition: all 0.25s ease;
        }
        .his-navbar-wrapper.is-scrolled .his-navbar-inner {
          padding: 6px 16px;
        }

        /* ── Brand Logo ── */
        .his-brand-block {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          user-select: none;
          flex-shrink: 0;
          text-decoration: none;
        }
        .his-brand-text {
          font-size: 1.12rem;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.025em;
          display: flex;
          align-items: center;
          gap: 2px;
          font-family: 'Inter', -apple-system, sans-serif;
        }
        .his-brand-soft {
          color: #0284c7;
        }

        /* ── Center Nav Capsule (Light Sky Blue aesthetic) ── */
        .his-nav-capsule {
          display: flex;
          align-items: center;
          background: #f0f9ff;
          border: 1px solid #bae6fd;
          border-radius: 9999px;
          padding: 2px 3px;
          gap: 2px;
          box-shadow: inset 0 1px 3px rgba(2, 132, 199, 0.04);
        }
        .his-nav-item {
          position: relative;
          display: flex;
          align-items: center;
        }
        .his-nav-pill-btn {
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 5px 9px;
          border-radius: 9999px;
          font-size: 0.79rem;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
          border: 1px solid transparent;
        }
        .his-nav-pill-btn:hover {
          color: #0284c7;
          background: #ffffff;
          border-color: #bae6fd;
          box-shadow: 0 2px 6px rgba(2, 132, 199, 0.08);
        }

        /* Whichever item is active/clicked gets radiant Sky Blue pill styling */
        .his-nav-pill-btn.is-active {
          background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
          color: #ffffff;
          font-weight: 750;
          border-color: #0284c7;
          box-shadow: 0 3px 10px rgba(2, 132, 199, 0.28);
        }
        .his-nav-pill-btn.is-active .his-nav-chevron {
          color: #ffffff;
          opacity: 0.9;
        }

        .his-nav-chevron {
          transition: transform 0.2s ease;
          opacity: 0.7;
        }
        .his-nav-item.is-open .his-nav-chevron {
          transform: rotate(180deg);
          opacity: 1;
        }

        /* ── Badges inside Nav Pills ── */
        .his-badge-pill {
          font-size: 0.6rem;
          font-weight: 800;
          padding: 1px 6px;
          border-radius: 12px;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-left: 2px;
          line-height: 1.2;
          transition: all 0.2s ease;
        }
        .his-badge-open {
          background: #dcfce7;
          color: #15803d;
          border: 1px solid #bbf7d0;
        }
        .his-badge-new {
          background: #e0f2fe;
          color: #0284c7;
          border: 1px solid #bae6fd;
        }
        .his-badge-active {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.35);
        }

        /* ── Dropdown Menus ── */
        .his-dropdown-menu {
          position: absolute;
          top: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%);
          z-index: 10000;
        }
        .his-dropdown-inner {
          display: grid;
          background: #ffffff;
          border: 1.5px solid #bae6fd;
          border-radius: 16px;
          box-shadow: 0 20px 45px -10px rgba(2, 132, 199, 0.2), 0 6px 16px rgba(0, 0, 0, 0.04);
          padding: 14px 10px;
          min-width: 640px;
        }
        .his-dropdown-col {
          padding: 4px 10px;
        }
        .his-dropdown-col-title {
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #0284c7;
          margin-bottom: 8px;
          padding-bottom: 4px;
          border-bottom: 1px solid #f1f5f9;
        }
        .his-dropdown-link {
          padding: 7px 9px;
          border-radius: 7px;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .his-dropdown-link:hover {
          background: #f0f9ff;
        }
        .his-dropdown-link-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #0f172a;
        }
        .his-dropdown-link:hover .his-dropdown-link-label {
          color: #0284c7;
        }
        .his-dropdown-link-desc {
          font-size: 0.72rem;
          color: #64748b;
          margin-top: 1px;
        }

        /* ── Right Actions ── */
        .his-navbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .his-contact-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #334155;
          font-size: 0.82rem;
          font-weight: 650;
          text-decoration: none;
          padding: 6px 11px;
          border-radius: 8px;
          border: 1px solid transparent;
          transition: all 0.15s ease;
          white-space: nowrap;
        }
        .his-contact-link:hover {
          color: #0284c7;
          background: #f0f9ff;
        }
        .his-contact-link.is-active {
          color: #0284c7;
          background: #e0f2fe;
          border-color: #7dd3fc;
          font-weight: 750;
        }

        .his-signin-btn {
          background: #ffffff;
          border: 1.5px solid #bae6fd;
          color: #0284c7;
          border-radius: 9999px;
          padding: 6px 14px;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .his-signin-btn:hover {
          background: #f0f9ff;
          border-color: #0284c7;
          transform: translateY(-1px);
        }
        .his-signin-btn.is-active {
          background: #0284c7;
          color: #ffffff;
          border-color: #0284c7;
        }

        .his-cta-btn {
          background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
          color: #ffffff;
          border-radius: 9999px;
          padding: 7px 16px;
          font-size: 0.82rem;
          font-weight: 750;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 12px rgba(2, 132, 199, 0.3);
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .his-cta-btn:hover {
          box-shadow: 0 6px 16px rgba(2, 132, 199, 0.4);
          transform: translateY(-1px);
        }

        /* ── HiSoft-Style Multi-App Switcher & Live Demo ── */
        .his-waffle-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          color: #334155;
          border-radius: 9999px;
          padding: 6px 11px;
          font-size: 0.81rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
        }
        .his-waffle-btn:hover, .his-waffle-btn.is-active {
          background: #f0f9ff;
          border-color: #0284c7;
          color: #0284c7;
          box-shadow: 0 2px 8px rgba(2, 132, 199, 0.12);
        }
        .his-waffle-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 320px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          box-shadow: 0 20px 40px -8px rgba(15, 23, 42, 0.16), 0 4px 12px rgba(0, 0, 0, 0.05);
          padding: 14px;
          z-index: 10002;
        }
        .his-waffle-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 9px;
          margin-bottom: 9px;
          border-bottom: 1px solid #f1f5f9;
        }
        .his-waffle-badge {
          font-size: 0.68rem;
          font-weight: 750;
          padding: 2px 7px;
          border-radius: 9999px;
          background: #fef3c7;
          color: #b45309;
          border: 1px solid #fde68a;
          text-transform: uppercase;
        }
        .his-waffle-grid {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .his-waffle-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 10px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.15s ease;
          border: 1px solid transparent;
        }
        .his-waffle-item:hover {
          background: #f0f9ff;
          border-color: #bae6fd;
          transform: translateX(2px);
        }
        .his-waffle-item.is-featured {
          background: #fffbeb;
          border-color: #fef3c7;
        }
        .his-waffle-item.is-featured:hover {
          background: #fef3c7;
          border-color: #fde68a;
        }
        .his-waffle-icon-box {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .his-waffle-title {
          font-size: 0.83rem;
          font-weight: 750;
          color: #0f172a;
        }
        .his-waffle-live-tag {
          font-size: 0.6rem;
          font-weight: 800;
          background: #16a34a;
          color: #fff;
          padding: 1px 5px;
          border-radius: 4px;
        }
        .his-waffle-subtitle {
          font-size: 0.71rem;
          color: #64748b;
          margin-top: 1px;
        }
        .his-waffle-footer {
          margin-top: 9px;
          padding-top: 8px;
          border-top: 1px solid #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          font-size: 0.76rem;
          font-weight: 700;
          color: #0284c7;
          cursor: pointer;
        }
        .his-waffle-footer:hover {
          text-decoration: underline;
        }

        .his-live-demo-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
          color: #ffffff;
          border-radius: 9999px;
          padding: 6px 13px;
          font-size: 0.81rem;
          font-weight: 750;
          border: 1px solid rgba(255, 255, 255, 0.25);
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(2, 132, 199, 0.3);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
        }
        .his-live-demo-btn:hover {
          box-shadow: 0 6px 18px rgba(2, 132, 199, 0.45);
          transform: translateY(-1px);
        }
        .his-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7);
          animation: pulseDot 1.8s infinite;
        }
        @keyframes pulseDot {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7);
          }
          70% {
            transform: scale(1.15);
            box-shadow: 0 0 0 6px rgba(74, 222, 128, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(74, 222, 128, 0);
          }
        }

        /* ── Responsive Rules ── */
        @media (max-width: 1360px) {
          .his-nav-pill-btn {
            padding: 4px 7px;
            font-size: 0.76rem;
          }
          .his-navbar-right {
            gap: 6px;
          }
          .his-waffle-btn {
            padding: 5px 9px;
            font-size: 0.77rem;
          }
          .his-live-demo-btn {
            padding: 5px 10px;
            font-size: 0.77rem;
          }
          .his-signin-btn {
            padding: 5px 10px;
            font-size: 0.77rem;
          }
          .his-cta-btn {
            padding: 6px 12px;
            font-size: 0.77rem;
          }
        }
        @media (max-width: 1180px) {
          .his-nav-capsule {
            display: none;
          }
          .his-mobile-toggle {
            display: flex !important;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 4px;
            width: 36px;
            height: 36px;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            background: #f8fafc;
            cursor: pointer;
            flex-shrink: 0;
          }
          .his-mobile-toggle span {
            display: block;
            width: 18px;
            height: 2px;
            background: #0f172a;
            border-radius: 2px;
          }
        }
        @media (max-width: 768px) {
          .his-navbar-inner {
            padding: 0 12px;
            height: 58px;
          }
          .his-brand-text {
            font-size: 1rem;
          }
          .his-navbar-right {
            gap: 8px;
          }
          .his-live-demo-btn,
          .his-signin-btn,
          .his-cta-btn {
            display: none;
          }
          .his-waffle-btn {
            padding: 5px 10px;
            font-size: 0.78rem;
          }
          .his-waffle-dropdown {
            position: fixed;
            top: 64px;
            left: 12px;
            right: 12px;
            width: auto;
            max-width: none;
          }
        }
      `}</style>

      <header className={`his-navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="his-navbar-inner">
          
          {/* 1. LEFT: Brand & Logo */}
          <div className="his-brand-block" onClick={() => go('/', 'Home')}>
            <img 
              src="/logo.png" 
              alt="Hyper InfoSoft" 
              style={{ 
                height: '32px', 
                width: '32px', 
                objectFit: 'contain', 
                display: 'block', 
                borderRadius: '6px',
                mixBlendMode: 'multiply' 
              }} 
            />
            <div className="his-brand-text">
              <span>Hyper</span>
              <span className="his-brand-soft">InfoSoft</span>
            </div>
          </div>

          {/* 2. CENTER: Streamlined Nav Capsule with Dynamic Active Color for ANY Clicked Item */}
          <nav className="his-nav-capsule">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              const isOpen = activeMenu === item.label;

              return (
                <div
                  key={item.label}
                  className={`his-nav-item ${isOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => item.megaMenu ? openMenu(item.label) : null}
                  onMouseLeave={item.megaMenu ? scheduleClose : undefined}
                  onClick={() => go(item.path, item.label)}
                >
                  <div className={`his-nav-pill-btn ${active ? 'is-active' : ''}`}>
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={`his-badge-pill ${active ? 'his-badge-active' : item.badge.toLowerCase() === 'open' ? 'his-badge-open' : 'his-badge-new'}`}>
                        {item.badge}
                      </span>
                    )}
                    {item.megaMenu && (
                      <svg className="his-nav-chevron" width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>

                  {/* Mega Menu Dropdown */}
                  {item.megaMenu && (
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          className="his-dropdown-menu"
                          initial={{ opacity: 0, y: -4, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          onMouseEnter={cancelClose}
                          onMouseLeave={scheduleClose}
                        >
                          <div 
                            className="his-dropdown-inner" 
                            style={{ gridTemplateColumns: `repeat(${item.megaMenu.columns.length}, 1fr)` }}
                          >
                            {item.megaMenu.columns.map((col) => (
                              <div key={col.title} className="his-dropdown-col">
                                <div 
                                  className="his-dropdown-col-title" 
                                  onClick={(e) => { e.stopPropagation(); col.path && go(col.path, item.label); }}
                                  style={{ cursor: col.path ? 'pointer' : 'default' }}
                                >
                                  {col.title}
                                </div>
                                {col.items.map((it) => (
                                  <div 
                                    key={it.label} 
                                    className="his-dropdown-link" 
                                    onClick={(e) => { e.stopPropagation(); go(it.path, item.label, it.isExternal); }}
                                  >
                                    <div className="his-dropdown-link-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                      <span>{it.label}</span>
                                      {it.badge && (
                                        <span style={{ 
                                          fontSize: '0.62rem', 
                                          fontWeight: 800, 
                                          padding: '1px 6px', 
                                          borderRadius: '4px', 
                                          background: it.badge === 'Live Demo' ? '#16a34a' : '#0284c7', 
                                          color: '#ffffff',
                                          letterSpacing: '0.02em',
                                          marginLeft: '6px'
                                        }}>
                                          {it.badge}
                                        </span>
                                      )}
                                    </div>
                                    {it.desc && <div className="his-dropdown-link-desc">{it.desc}</div>}
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          {/* 3. RIGHT: Actions (HiSoft Apps Waffle | Try CMS Demo | Contact | Sign in | Free Consultation) */}
          <div className="his-navbar-right">

            {/* ⚡ HiSoft-Style Apps Waffle Launcher */}
            <div ref={appSwitcherRef} style={{ position: 'relative' }}>
              <button
                className={`his-waffle-btn ${showAppSwitcher ? 'is-active' : ''}`}
                onClick={() => setShowAppSwitcher(!showAppSwitcher)}
                title="HiSoft Multi-App Cloud Suite (HiSoft Style)"
                aria-label="Apps Launcher"
              >
                <LayoutGrid size={15} />
                <span>Apps</span>
              </button>

              {/* Waffle Dropdown */}
              <AnimatePresence>
                {showAppSwitcher && (
                  <motion.div
                    className="his-waffle-dropdown"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="his-waffle-header">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <LayoutGrid size={14} color="#0284c7" />
                        <span style={{ fontWeight: 750, fontSize: '0.78rem', color: '#0f172a', letterSpacing: '0.02em' }}>
                          HISOFT CLOUD ECOSYSTEM
                        </span>
                      </div>
                      <span className="his-waffle-badge">HiSoft Suite</span>
                    </div>

                    <div className="his-waffle-grid">
                      {/* App 1: HIS Portal */}
                      <div className="his-waffle-item" onClick={() => { setShowAppSwitcher(false); go('/', 'Home'); }}>
                        <div className="his-waffle-icon-box" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                          <Globe size={18} />
                        </div>
                        <div>
                          <div className="his-waffle-title">HIS Master Portal</div>
                          <div className="his-waffle-subtitle">Healthcare & Corporate Web</div>
                        </div>
                      </div>

                      {/* App 2: Pharma & Agentic CMS */}
                      <div className="his-waffle-item is-featured" onClick={() => { setShowAppSwitcher(false); window.open(PHARMA_URL, '_blank'); }}>
                        <div className="his-waffle-icon-box" style={{ background: '#fef3c7', color: '#d97706' }}>
                          <Sparkles size={18} />
                        </div>
                        <div>
                          <div className="his-waffle-title" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            Pharma & CRM <span className="his-waffle-live-tag">LIVE DEMO</span>
                          </div>
                          <div className="his-waffle-subtitle">Pharma ERP, CMS & Leads</div>
                        </div>
                      </div>

                      {/* App 3: Enterprise ERP */}
                      <div className="his-waffle-item" onClick={() => { setShowAppSwitcher(false); window.open(`${BACKEND_URL}/erp`, '_blank'); }}>
                        <div className="his-waffle-icon-box" style={{ background: '#dcfce7', color: '#16a34a' }}>
                          <Layers size={18} />
                        </div>
                        <div>
                          <div className="his-waffle-title">Enterprise ERP</div>
                          <div className="his-waffle-subtitle">Garment, Stock & Accounts (/erp)</div>
                        </div>
                      </div>

                      {/* App 4: Exchange Offer Tool */}
                      <div className="his-waffle-item" onClick={() => { setShowAppSwitcher(false); window.open(EXCHANGE_URL, '_blank'); }}>
                        <div className="his-waffle-icon-box" style={{ background: '#ffe4e6', color: '#e11d48' }}>
                          <Repeat size={18} />
                        </div>
                        <div>
                          <div className="his-waffle-title">Exchange & Trade</div>
                          <div className="his-waffle-subtitle">Buy, Sell & Exchange Offers</div>
                        </div>
                      </div>

                      {/* App 5: Academy & LMS */}
                      <div className="his-waffle-item" onClick={() => { setShowAppSwitcher(false); go('/training', 'Training'); }}>
                        <div className="his-waffle-icon-box" style={{ background: '#f3e8ff', color: '#9333ea' }}>
                          <Server size={18} />
                        </div>
                        <div>
                          <div className="his-waffle-title">HiSoft Academy</div>
                          <div className="his-waffle-subtitle">LMS, Courses & Internships</div>
                        </div>
                      </div>
                    </div>

                    <div className="his-waffle-footer" onClick={() => { setShowAppSwitcher(false); setShowDemoModal(true); }}>
                      <Zap size={13} color="#0284c7" />
                      <span>Open Interactive Demo Center →</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ⚡ HiSoft-Style Live Demo CTA */}
            <button 
              className="his-live-demo-btn"
              onClick={() => setShowDemoModal(true)}
              title="Experience HiSoft-Style Live CMS Demo"
            >
              <span className="his-pulse-dot" />
              <span>⚡ Try CMS Demo</span>
            </button>

            {/* Sign In Button */}
            <button 
              className={`his-signin-btn ${location.pathname === '/login' ? 'is-active' : ''}`} 
              onClick={() => go('/login', 'Login')}
            >
              Sign in
            </button>

            {/* Primary Consultation & Contact CTA */}
            <button className="his-cta-btn" onClick={() => go('/contact', 'Contact')}>
              <span>Free Consultation</span>
              <span style={{ fontSize: '11px' }}>→</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              className="his-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open Navigation Menu"
            >
              <span /><span /><span />
            </button>
          </div>

        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(15, 23, 42, 0.45)',
                backdropFilter: 'blur(4px)',
                zIndex: 10001
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: '85%',
                maxWidth: '360px',
                backgroundColor: '#ffffff',
                boxShadow: '-8px 0 30px rgba(2, 132, 199, 0.15)',
                zIndex: 10002,
                display: 'flex',
                flexDirection: 'column',
                borderLeft: '1px solid #bae6fd',
                overflowY: 'auto'
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
            >
              {/* Drawer Top */}
              <div style={{
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #e0f2fe',
                background: '#f0f9ff'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => go('/', 'Home')}>
                  <img src="/logo.png" alt="Hyper Info Soft" style={{ height: '26px', width: 'auto' }} />
                  <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a' }}>
                    Hyper<span style={{ color: '#0284c7' }}>InfoSoft</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '18px',
                    fontWeight: 700,
                    color: '#64748b',
                    cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Drawer Body */}
              <div style={{ padding: '16px 12px', flex: 1 }}>
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <div key={item.label} style={{ marginBottom: '4px' }}>
                      {item.megaMenu ? (
                        <>
                          <div
                            onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                            style={{
                              padding: '10px 14px',
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              cursor: 'pointer',
                              backgroundColor: active ? '#0284c7' : mobileExpanded === item.label ? '#e0f2fe' : 'transparent',
                              color: active ? '#ffffff' : '#0f172a',
                              fontWeight: 700,
                              fontSize: '0.9rem'
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span>{item.label}</span>
                              {item.badge && (
                                <span style={{
                                  fontSize: '0.6rem',
                                  fontWeight: 800,
                                  background: active ? 'rgba(255,255,255,0.25)' : '#0284c7',
                                  color: '#ffffff',
                                  padding: '1px 6px',
                                  borderRadius: '10px'
                                }}>
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            <span style={{
                              transform: mobileExpanded === item.label ? 'rotate(180deg)' : 'rotate(0)',
                              transition: 'transform 0.2s',
                              color: active ? '#ffffff' : '#0284c7'
                            }}>
                              ▾
                            </span>
                          </div>

                          <AnimatePresence>
                            {mobileExpanded === item.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.18 }}
                                style={{ overflow: 'hidden', paddingLeft: '8px', marginTop: '4px' }}
                              >
                                {item.megaMenu.columns.map((col) => (
                                  <div key={col.title} style={{ marginBottom: '10px' }}>
                                    <div style={{
                                      fontSize: '0.68rem',
                                      fontWeight: 800,
                                      textTransform: 'uppercase',
                                      letterSpacing: '0.06em',
                                      color: '#0284c7',
                                      padding: '4px 12px'
                                    }}>
                                      {col.title}
                                    </div>
                                    {col.items.map((it) => (
                                      <div
                                        key={it.label}
                                        onClick={() => go(it.path, item.label)}
                                        style={{
                                          padding: '7px 12px',
                                          borderRadius: '6px',
                                          cursor: 'pointer',
                                          fontSize: '0.84rem',
                                          fontWeight: 600,
                                          color: '#334155'
                                        }}
                                      >
                                        <div>{it.label}</div>
                                        {it.desc && <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{it.desc}</div>}
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <div
                          onClick={() => go(item.path, item.label)}
                          style={{
                            padding: '10px 14px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            backgroundColor: active ? '#0284c7' : 'transparent',
                            color: active ? '#ffffff' : '#0f172a',
                            fontWeight: 700,
                            fontSize: '0.9rem'
                          }}
                        >
                          {item.label}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Drawer Footer */}
              <div style={{ padding: '16px 20px', borderTop: '1px solid #e0f2fe', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  style={{
                    width: '100%',
                    padding: '11px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    fontWeight: 750,
                    fontSize: '0.86rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)'
                  }}
                  onClick={() => { setMobileOpen(false); setShowDemoModal(true); }}
                >
                  <span className="his-pulse-dot" />
                  <span>⚡ Try CMS Live Demo</span>
                </button>
                <button
                  style={{
                    width: '100%',
                    padding: '11px',
                    borderRadius: '8px',
                    background: '#f0f9ff',
                    border: '1.5px solid #bae6fd',
                    color: '#0284c7',
                    fontWeight: 750,
                    fontSize: '0.86rem',
                    cursor: 'pointer'
                  }}
                  onClick={() => go('/contact', 'Contact')}
                >
                  Request Consultation →
                </button>
                <button
                  style={{
                    width: '100%',
                    padding: '9px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    color: '#475569',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer'
                  }}
                  onClick={() => go('/login', 'Login')}
                >
                  Sign in
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── HISOFT-STYLE INTERACTIVE LIVE DEMO CENTER MODAL ── */}
      <AnimatePresence>
        {showDemoModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10005,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}>
            {/* Backdrop */}
            <motion.div
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(15, 23, 42, 0.65)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDemoModal(false)}
            />

            {/* Modal Container */}
            <motion.div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '780px',
                maxHeight: '90vh',
                overflowY: 'auto',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(226, 232, 240, 0.8)',
                zIndex: 10006,
                padding: '28px',
                boxSizing: 'border-box'
              }}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDemoModal(false)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#f1f5f9',
                  border: 'none',
                  borderRadius: '50%',
                  width: '34px',
                  height: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#64748b',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#0f172a'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#64748b'; }}
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div style={{ marginBottom: '22px' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  backgroundColor: '#fef3c7',
                  border: '1px solid #fde68a',
                  color: '#b45309',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  marginBottom: '10px'
                }}>
                  <Sparkles size={12} />
                  <span>HiSoft-Grade Multi-App SaaS Ecosystem</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                  HiSoft Cloud Apps — Interactive Live Demo
                </h2>
                <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: '0.92rem', lineHeight: '1.5' }}>
                  Directly test-drive our production-grade enterprise software in real-time sandboxes. No sales waiting required.
                </p>
              </div>

              {/* Mode Toggle Tabs */}
              <div style={{
                display: 'flex',
                background: '#f1f5f9',
                padding: '4px',
                borderRadius: '12px',
                gap: '4px',
                marginBottom: '20px'
              }}>
                <button
                  type="button"
                  onClick={() => setDemoActiveTab('sandbox')}
                  style={{
                    flex: 1,
                    padding: '9px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    backgroundColor: demoActiveTab === 'sandbox' ? '#ffffff' : 'transparent',
                    color: demoActiveTab === 'sandbox' ? '#0284c7' : '#64748b',
                    boxShadow: demoActiveTab === 'sandbox' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Zap size={15} />
                  <span>⚡ 1-Click Live Sandboxes (Direct Access)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDemoActiveTab('request')}
                  style={{
                    flex: 1,
                    padding: '9px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    backgroundColor: demoActiveTab === 'request' ? '#ffffff' : 'transparent',
                    color: demoActiveTab === 'request' ? '#0284c7' : '#64748b',
                    boxShadow: demoActiveTab === 'request' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Send size={14} />
                  <span>📩 Book Guided Architect Walkthrough</span>
                </button>
              </div>

              {/* TAB 1: 1-Click Sandboxes */}
              {demoActiveTab === 'sandbox' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  {/* Card 1: CMS Software */}
                  <div style={{
                    border: '1.5px solid #fde68a',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #fffbeb 0%, #ffffff 100%)',
                    padding: '20px',
                    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.08)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Sparkles size={20} />
                        </div>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                            Agentic CMS & Content Engine
                          </h3>
                          <span style={{ fontSize: '0.74rem', color: '#b45309', fontWeight: 600 }}>Port 5175 • Multi-Tenant SaaS Platform</span>
                        </div>
                      </div>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 750,
                        padding: '3px 9px',
                        borderRadius: '9999px',
                        background: '#dcfce7',
                        color: '#15803d',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
                        Live Sandbox Ready
                      </span>
                    </div>

                    <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: '#475569', lineHeight: '1.5' }}>
                      Complete Customer Management, Dynamic Page Builder, Multi-tenant CRM Leads, Quotations, Invoices & Blog Engine.
                    </p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '8px',
                      background: '#ffffff',
                      border: '1px solid #fef3c7',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      marginBottom: '16px',
                      fontSize: '0.78rem',
                      color: '#475569'
                    }}>
                      <div>✨ <strong>Landing Page CMS:</strong> Real-time DB sync</div>
                      <div>👥 <strong>Lead Feeds:</strong> Auto-capture & WhatsApp</div>
                      <div>🏢 <strong>Multi-Tenant:</strong> Company data isolation</div>
                      <div>🔑 <strong>Guest Login:</strong> Demo user pre-configured</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        Demo Portal: <strong style={{ color: '#0284c7' }}>http://localhost:5175/</strong>
                      </div>
                      <button
                        onClick={() => { setShowDemoModal(false); window.open(PHARMA_URL, '_blank'); }}
                        style={{
                          background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '10px',
                          padding: '10px 20px',
                          fontWeight: 750,
                          fontSize: '0.86rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          boxShadow: '0 4px 12px rgba(217, 119, 6, 0.3)',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>Launch CMS Live Demo 🚀</span>
                        <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Card 2: ERP Software */}
                  <div style={{
                    border: '1.5px solid #cbd5e1',
                    borderRadius: '14px',
                    background: '#f8fafc',
                    padding: '20px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Layers size={20} />
                        </div>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                            Enterprise ERP Suite
                          </h3>
                          <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Manufacturing, Garment & Supply Chain (/erp)</span>
                        </div>
                      </div>
                      <button
                        onClick={() => { setShowDemoModal(false); window.open(`${BACKEND_URL}/erp`, '_blank'); }}
                        style={{
                          background: '#ffffff',
                          border: '1.5px solid #cbd5e1',
                          color: '#0f172a',
                          borderRadius: '10px',
                          padding: '8px 16px',
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <span>Open ERP Demo</span>
                        <ExternalLink size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Card 3: Exchange Offer Management Tool */}
                  <div style={{
                    border: '1.5px solid #cbd5e1',
                    borderRadius: '14px',
                    background: '#f8fafc',
                    padding: '20px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#ffe4e6', color: '#e11d48', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Repeat size={20} />
                        </div>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                            Exchange & Trade Marketplace
                          </h3>
                          <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Listings, Categories, Exchange Offers & Train Deals</span>
                        </div>
                      </div>
                      <button
                        onClick={() => { setShowDemoModal(false); window.open(EXCHANGE_URL, '_blank'); }}
                        style={{
                          background: '#ffffff',
                          border: '1.5px solid #cbd5e1',
                          color: '#0f172a',
                          borderRadius: '10px',
                          padding: '8px 16px',
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <span>Open Exchange Tool</span>
                        <ExternalLink size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Tip banner */}
                  <div style={{
                    fontSize: '0.76rem',
                    color: '#64748b',
                    background: '#f8fafc',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Shield size={14} color="#0284c7" />
                    <span>
                      <strong>System Tip:</strong> All services are running on local XAMPP ports. If a demo service doesn't respond, run <code>Start_All_Systems.bat</code> to initialize all engines.
                    </span>
                  </div>

                </div>
              )}

              {/* TAB 2: Request Demo Walkthrough */}
              {demoActiveTab === 'request' && (
                <form onSubmit={handleDemoSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>Your Name *</label>
                      <input
                        type="text"
                        required
                        value={demoForm.name}
                        onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                        placeholder="John Doe"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.88rem',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>Business Email *</label>
                      <input
                        type="email"
                        required
                        value={demoForm.email}
                        onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                        placeholder="john@company.com"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.88rem',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>Mobile / WhatsApp Number</label>
                      <input
                        type="tel"
                        value={demoForm.phone}
                        onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.88rem',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>Company / Organization Name</label>
                      <input
                        type="text"
                        value={demoForm.company}
                        onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                        placeholder="Acme Global Corp"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.88rem',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '5px' }}>Platform of Interest</label>
                    <select
                      value={demoForm.product}
                      onChange={(e) => setDemoForm({ ...demoForm, product: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        fontSize: '0.88rem',
                        boxSizing: 'border-box',
                        background: '#ffffff'
                      }}
                    >
                      <option value="Agentic CMS & Content Engine">Agentic CMS & Content Engine (Port 5175)</option>
                      <option value="Enterprise ERP Suite">Enterprise ERP Suite (Garment & Pharma)</option>
                      <option value="Modular Utilities Platform">Modular Utilities & Tools</option>
                      <option value="Complete Ecosystem (CMS + ERP + HIS)">Complete Ecosystem Suite</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setShowDemoModal(false)}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        background: '#ffffff',
                        color: '#64748b',
                        fontWeight: 600,
                        fontSize: '0.86rem',
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmittingDemo}
                      style={{
                        padding: '10px 22px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                        color: '#ffffff',
                        fontWeight: 750,
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)',
                        opacity: isSubmittingDemo ? 0.7 : 1
                      }}
                    >
                      <span>{isSubmittingDemo ? 'Scheduling...' : 'Confirm Walkthrough & Launch Demo →'}</span>
                    </button>
                  </div>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
