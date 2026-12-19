import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products, erpModules } from '../data/products.js';
import SidebarLinks from '../components/layout/SidebarLinks.jsx';
import SEO from '../components/common/SEO.jsx';

const industriesList = [
  'Garment',
  'Pharmaceutical',
  'Fast & Consumables (F&C)',
  'Transportation',
  'Logistics',
  'Restaurant',
  'Bus Services',
  'Cabs / Taxi Booking',
  'Tent Houses / Event',
  'Fabric / Cloth',
  'Tailoring Shop'
];

const erpCardItems = [
  {
    id: 'his-simple-erp-garment',
    name: 'Hisoft Garment Simple ERP',
    industry: 'Garment',
    iconBg: '#e0f2fe',
    badgeBg: '#e0f2fe',
    badgeColor: '#0284c7',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3c0 .7.3 1.4.8 1.9L2 14v2h20v-2l-7.8-7.1A3 3 0 0 0 15 5a3 3 0 0 0-3-3z"/>
      </svg>
    ),
    description: 'A versatile ERP for garment and fabric businesses. It brings accounting, inventory, billing and barcode management together in one simple system.',
    modules: ['Accounting', 'Inventory', 'Billing', 'Barcode'],
  },
  {
    id: 'his-simple-erp-pharma',
    name: 'Hisoft Pharmaceutical Simple ERP',
    industry: 'Pharmaceutical',
    iconBg: '#dcfce7',
    badgeBg: '#dcfce7',
    badgeColor: '#059669',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>
        <path d="m8.5 8.5 7 7"/>
      </svg>
    ),
    description: 'Cuts report generation time and improves accuracy. Get margin reports, sales invoices, party ledgers and batch-wise stock at the press of a key, with full security.',
    modules: ['Sales invoice', 'Party ledger', 'Batch-wise stock', 'Debit and credit notes'],
  },
  {
    id: 'his-transport',
    name: 'Hisoft Logistics & Transportation Simple ERP',
    industry: 'Transportation',
    iconBg: '#fef3c7',
    badgeBg: '#fef3c7',
    badgeColor: '#b45309',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    description: 'Optimize supply chain velocity, calculate actual shipment freight, and verify carrier invoices with automatic lorry receipt tracking.',
    modules: ['Vehicle Management', 'Driver Management', 'Freight Billing', 'Trip Tracking'],
  },
  {
    id: 'his-fnc',
    name: 'Hisoft Fast & Consumables (F&C) ERP',
    industry: 'Fast & Consumables (F&C)',
    iconBg: '#fee2e2',
    badgeBg: '#fee2e2',
    badgeColor: '#be123c',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
    description: 'Specialized for FMCG distribution, expiry date handling, lot tracking, multi-tier retailer discounts, and fast barcode billing.',
    modules: ['Expiry Tracking', 'Multi-tier Pricing', 'Retailer Billing', 'GST Filing'],
  },
  {
    id: 'his-logistics',
    name: 'Hisoft Warehouse & Logistics ERP',
    industry: 'Logistics',
    iconBg: '#ede9fe',
    badgeBg: '#ede9fe',
    badgeColor: '#6d28d9',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    description: 'Multi-location warehouse management with automated bin allocation, shipment dispatch verification, and cycle counting.',
    modules: ['Bin Allocation', 'Shipment Dispatch', 'Inventory Transfers', 'Audit Logs'],
  },
  {
    id: 'his-restaurant',
    name: 'Hisoft Restaurant & POS Simple ERP',
    industry: 'Restaurant',
    iconBg: '#ffedd5',
    badgeBg: '#ffedd5',
    badgeColor: '#c2410c',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    description: 'Integrated restaurant billing with kitchen order tickets (KOT), split checks, recipe raw material deductions, and daily cash summaries.',
    modules: ['Table Management', 'KOT Printing', 'Recipe Costing', 'Daily Cash Book'],
  },
  {
    id: 'his-bus-services',
    name: 'Hisoft Bus Services & Fleet ERP',
    industry: 'Bus Services',
    iconBg: '#e0e7ff',
    badgeBg: '#e0e7ff',
    badgeColor: '#4338ca',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="14" rx="2" />
        <path d="M7 17v4" />
        <path d="M17 17v4" />
        <circle cx="7.5" cy="12.5" r="1.5" />
        <circle cx="16.5" cy="12.5" r="1.5" />
      </svg>
    ),
    description: 'Comprehensive transport solution for bus operators featuring seat reservation charts, trip schedule sheets, and agent commissions.',
    modules: ['Seat Chart', 'Route Schedules', 'Agent Settlements', 'Fleet Fuel Log'],
  },
  {
    id: 'his-cabs',
    name: 'Hisoft Cabs & Taxi Booking ERP',
    industry: 'Cabs / Taxi Booking',
    iconBg: '#ccfbf1',
    badgeBg: '#ccfbf1',
    badgeColor: '#0f766e',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="7" cy="14" r="2" />
        <circle cx="17" cy="14" r="2" />
        <path d="M6 6l2-4h8l2 4" />
      </svg>
    ),
    description: 'Automate driver assignments, track trip distances, manage rental packages, and settle driver dues with one-click invoices.',
    modules: ['Driver Dispatch', 'Meter Packages', 'Driver Settlement', 'Customer Receipts'],
  },
  {
    id: 'his-tent-house',
    name: 'Hisoft Tent Houses & Event ERP',
    industry: 'Tent Houses / Event',
    iconBg: '#fef9c3',
    badgeBg: '#fef9c3',
    badgeColor: '#a16207',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20" />
        <path d="M12 4l9 16H3z" />
      </svg>
    ),
    description: 'Track tent rental inventory, event booking advances, damage penalties, and labor contractor payments effortlessly.',
    modules: ['Rental Inventory', 'Advance Booking', 'Damage Tracking', 'Contractor Wages'],
  },
  {
    id: 'his-fabric',
    name: 'Hisoft Fabric & Cloth Simple ERP',
    industry: 'Fabric / Cloth',
    iconBg: '#f3e8ff',
    badgeBg: '#f3e8ff',
    badgeColor: '#7e22ce',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    description: 'Bale and roll management with meter cut calculations, grey-to-finished stock tracking, and tax invoice generation.',
    modules: ['Roll & Bale Stock', 'Meter Calculations', 'Shade Sorting', 'Tax Invoice'],
  },
  {
    id: 'his-tailoring',
    name: 'Hisoft Tailoring Shop Simple ERP',
    industry: 'Tailoring Shop',
    iconBg: '#f0fdf4',
    badgeBg: '#f0fdf4',
    badgeColor: '#15803d',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
    description: 'Keep customer measurement cards digitally on file, schedule trial dates, track tailors job work, and send delivery SMS alerts.',
    modules: ['Customer Measurements', 'Trial Calendar', 'Worker Job Card', 'SMS Alerts'],
  }
];

const industrySolutionsList = [
  'Restaurant & Dining',
  'Travel & Tourism',
  'Cabs & Taxi Fleet',
  'Retail & POS',
  'Courier & Cargo',
  'Project Management',
  'Barcode Tracking',
  'GST & Tax Accounting',
  'CRM & Sales Pipeline',
  'FMCG & Supply Chain'
];

const industryCardItems = [
  {
    id: 'his-restaurant',
    name: 'Hisoft Restaurant & POS Solution',
    industry: 'Restaurant & Dining',
    iconBg: '#ffedd5',
    badgeBg: '#ffedd5',
    badgeColor: '#c2410c',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    description: 'Complete dining room management, kitchen order tickets (KOT), recipe cost tracking, table booking, and quick billing.',
    modules: ['Table Layout', 'KOT Printing', 'Recipe Costing', 'Daily Cash Book'],
  },
  {
    id: 'his-travel',
    name: 'Hisoft Travel & Tour Operator Suite',
    industry: 'Travel & Tourism',
    iconBg: '#e0f2fe',
    badgeBg: '#e0f2fe',
    badgeColor: '#0284c7',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z"/>
      </svg>
    ),
    description: 'End-to-end travel agency management for package bookings, hotel vouchers, flight ticketing, and direct client quotations.',
    modules: ['Package Booking', 'Hotel Vouchers', 'Quotation Engine', 'Partner Invoices'],
  },
  {
    id: 'his-cab',
    name: 'Hisoft Cab & Fleet Booking ERP',
    industry: 'Cabs & Taxi Fleet',
    iconBg: '#fef3c7',
    badgeBg: '#fef3c7',
    badgeColor: '#b45309',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="7" cy="14" r="2" />
        <circle cx="17" cy="14" r="2" />
        <path d="M6 6l2-4h8l2 4" />
      </svg>
    ),
    description: 'Real-time driver dispatch, automated trip fare calculation, package rentals, and driver dues settlement in one click.',
    modules: ['Driver Dispatch', 'GPS Trip Log', 'Meter Packages', 'Daily Settlement'],
  },
  {
    id: 'his-retail',
    name: 'HiSoft Retail & Multi-Branch POS',
    industry: 'Retail & POS',
    iconBg: '#ccfbf1',
    badgeBg: '#ccfbf1',
    badgeColor: '#0f766e',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    description: 'Fast touchscreen point-of-sale, multi-store barcode scanning, inventory synchronization, and customer loyalty points.',
    modules: ['POS Touchscreen', 'Multi-Store Stock', 'Barcode Scanning', 'Customer Loyalty'],
  },
  {
    id: 'his-courier',
    name: 'Hisoft Courier & Cargo Logistics',
    industry: 'Courier & Cargo',
    iconBg: '#ede9fe',
    badgeBg: '#ede9fe',
    badgeColor: '#6d28d9',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    description: 'Bulk consignment tracking, delivery run-sheets, POD image upload, contract client billing, and agent settlements.',
    modules: ['Consignment Run', 'POD Capture', 'Contract Billing', 'Branch Inward/Outward'],
  },
  {
    id: 'his-projects',
    name: 'Hisoft Projects & Workflow Suite',
    industry: 'Project Management',
    iconBg: '#e0e7ff',
    badgeBg: '#e0e7ff',
    badgeColor: '#4338ca',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    description: 'Plan milestones, track billable developer hours, assign team tasks with Gantt timelines, and manage client feedback.',
    modules: ['Gantt Timelines', 'Task Milestones', 'Hour Timesheets', 'Resource Workload'],
  },
  {
    id: 'his-barcode',
    name: 'Hisoft Barcode & Label Automation',
    industry: 'Barcode Tracking',
    iconBg: '#f3e8ff',
    badgeBg: '#f3e8ff',
    badgeColor: '#7e22ce',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5v14" />
        <path d="M8 5v14" />
        <path d="M12 5v14" />
        <path d="M17 5v14" />
        <path d="M21 5v14" />
      </svg>
    ),
    description: 'High-speed 1D/2D barcode generation, thermal label printing, mobile barcode scanners integration, and asset serialization.',
    modules: ['Thermal Printing', '1D/2D Barcodes', 'Serial Tracking', 'Stock Verification'],
  },
  {
    id: 'his-gst-accounting',
    name: 'Hisoft GST & Financial Accounting',
    industry: 'GST & Tax Accounting',
    iconBg: '#dcfce7',
    badgeBg: '#dcfce7',
    badgeColor: '#059669',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    description: 'Automated GSTR-1 & GSTR-3B filing, multi-company ledger, e-way bill generation, bank reconciliation, and live balance sheets.',
    modules: ['GSTR-1 & 3B Export', 'E-Way Bill API', 'Bank Reconciliation', 'Live Balance Sheet'],
  },
  {
    id: 'his-crm-tools',
    name: 'Hisoft CRM & Sales Pipeline Suite',
    industry: 'CRM & Sales Pipeline',
    iconBg: '#fee2e2',
    badgeBg: '#fee2e2',
    badgeColor: '#be123c',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <polyline points="17 11 19 13 23 9" />
      </svg>
    ),
    description: 'Capture leads from web and ads, track deal stages with drag-and-drop pipelines, send WhatsApp quotes, and log sales calls.',
    modules: ['Lead Capture', 'Deal Pipeline', 'WhatsApp Quotes', 'Call Reminders'],
  },
  {
    id: 'his-fmcg-logistics',
    name: 'Hisoft FMCG & Supply Chain ERP',
    industry: 'FMCG & Supply Chain',
    iconBg: '#ffedd5',
    badgeBg: '#ffedd5',
    badgeColor: '#c2410c',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96 12 12.01l8.73-5.05" />
        <path d="M12 22.08V12" />
      </svg>
    ),
    description: 'Multi-tier distributor pricing, batch expiry dates tracking, primary and secondary sales orders, and retailer credit limits.',
    modules: ['Batch Expiry Date', 'Distributor Pricing', 'Secondary Orders', 'Credit Control'],
  }
];

export default function ProductsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('erp');
  const [heroTab, setHeroTab] = useState('projects');
  const [selectedIndustry, setSelectedIndustry] = useState('Garment');
  const [industrySearch, setIndustrySearch] = useState('');

  // Filter products by category
  const erpProducts = products.filter(p => p.id.includes('erp'));
  const industryProducts = products.filter(p => !p.id.includes('erp'));

  return (
    <main className="d365-products-page" style={{ paddingTop: '54px' /* Accounts for navbar */ }}>
      <SEO
        title="Industrial ERP Products & Business Software Suite | Hyper InfoSoft"
        description="Explore 10+ industry-specific ERP systems engineered by Hyper InfoSoft: Garment, Pharma, Logistics, FMCG, Restaurant, Transport, and Custom Retail Modules."
        keywords="Industrial ERP, Garment ERP, Pharmaceutical ERP, Logistics ERP, Indian Business Software, Hyper InfoSoft Products"
        canonical="/products"
      />
      {/* ======================================================== */}
      {/* 1. MASSIVE HERO SECTION (HiSoft Projects Plus Style)       */}
      {/* ======================================================== */}
      <section style={{ 
        background: 'linear-gradient(180deg, #f0f7ff 0%, #e6f3fc 40%, #ffffff 80%)', 
        padding: '12px 20px 36px 20px', 
        textAlign: 'center', 
        position: 'relative', 
        overflow: 'hidden' 
      }}>
        {/* Soft ambient background glow */}
        <div style={{ position: 'absolute', top: '5%', left: '20%', width: '450px', height: '450px', background: 'rgba(186, 230, 253, 0.4)', borderRadius: '50%', filter: 'blur(90px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '15%', right: '15%', width: '400px', height: '400px', background: 'rgba(224, 242, 254, 0.5)', borderRadius: '50%', filter: 'blur(90px)', pointerEvents: 'none' }} />
        
        <div style={{ maxWidth: '980px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px', 
              background: '#ffffff', 
              padding: '4px 14px', 
              borderRadius: '50px', 
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)', 
              color: '#475569', 
              fontWeight: '500', 
              fontSize: '0.8rem',
              marginBottom: '8px' 
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981' }} />
            <span>AI and data driven work management</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            style={{ 
              fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', 
              fontWeight: '800', 
              lineHeight: '1.15', 
              marginBottom: '6px', 
              color: '#0f172a',
              letterSpacing: '-0.8px'
            }}
          >
            Predict. Optimize. Transform.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            style={{ 
              fontSize: '0.96rem', 
              color: '#64748b', 
              maxWidth: '640px', 
              margin: '0 auto 14px auto', 
              lineHeight: '1.5' 
            }}
          >
            Connect your teams with business tools that work together. Use what you need, pay for what you use, and skip the bloat.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}
          >
            <button 
              onClick={() => navigate('/signup')} 
              style={{ 
                padding: '9px 24px', 
                fontSize: '0.88rem', 
                background: '#0284c7', 
                color: '#fff', 
                border: 'none', 
                borderRadius: '8px', 
                fontWeight: '700', 
                cursor: 'pointer', 
                transition: 'all 0.25s ease', 
                boxShadow: '0 4px 14px rgba(2,132,199,0.35)' 
              }} 
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(2,132,199,0.45)'; }} 
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(2,132,199,0.35)'; }}
            >
              Start free trial
            </button>
            <button 
              onClick={() => navigate('/contact')} 
              style={{ 
                padding: '9px 24px', 
                fontSize: '0.88rem', 
                background: '#ffffff', 
                color: '#0f172a', 
                border: '1.5px solid #cbd5e1', 
                borderRadius: '8px', 
                fontWeight: '700', 
                cursor: 'pointer', 
                transition: 'all 0.25s ease',
                boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
              }} 
              onMouseOver={(e) => { e.currentTarget.style.borderColor = '#0284c7'; e.currentTarget.style.color = '#0284c7'; }} 
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.color = '#0f172a'; }}
            >
              Request a demo
            </button>
          </motion.div>

          {/* INTERACTIVE WORKSPACE / KANBAN BOARD CARD (Matching Image 2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              maxWidth: '820px',
              margin: '0 auto',
              background: '#ffffff',
              borderRadius: '16px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 20px 45px -10px rgba(2, 132, 199, 0.1), 0 2px 8px rgba(0,0,0,0.02)',
              overflow: 'hidden',
              textAlign: 'left'
            }}
          >
            {/* Top Tab Bar inside Card */}
            <div style={{
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              padding: '10px 16px',
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}>
              {[
                { id: 'projects', label: 'Projects' },
                { id: 'time', label: 'Time' },
                { id: 'invoicing', label: 'Invoicing' },
                { id: 'helpdesk', label: 'Helpdesk' },
              ].map(tab => {
                const isActive = heroTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setHeroTab(tab.id)}
                    style={{
                      background: isActive ? '#ffffff' : 'transparent',
                      color: isActive ? '#0284c7' : '#64748b',
                      fontWeight: isActive ? '700' : '500',
                      border: isActive ? '1px solid #e2e8f0' : '1px solid transparent',
                      boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.04)' : 'none',
                      borderRadius: '8px',
                      padding: '7px 18px',
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Projects (3 Columns Task Board) */}
            {heroTab === 'projects' && (
              <div style={{
                padding: '16px 20px',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px',
                background: '#ffffff'
              }}>
                {/* Column 1: To do */}
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>
                    To do
                  </div>
                  <div style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    marginBottom: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
                      Draft landing copy
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '3px' }}>
                      Due Mon
                    </div>
                  </div>

                  <div style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
                      Review vendor quotes
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '3px' }}>
                      Due Wed
                    </div>
                  </div>
                </div>

                {/* Column 2: In progress */}
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>
                    In progress
                  </div>
                  <div style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    marginBottom: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
                      Build pricing page
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '3px' }}>
                      Asha, 60%
                    </div>
                  </div>

                  <div style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
                      Set up analytics
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '3px' }}>
                      Ravi, 30%
                    </div>
                  </div>
                </div>

                {/* Column 3: Done */}
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', marginBottom: '8px' }}>
                    Done
                  </div>
                  <div style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
                      Brand kit approved
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '3px' }}>
                      Closed Fri
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Time (Team hours & approvals) */}
            {heroTab === 'time' && (
              <div style={{
                padding: '16px 24px',
                background: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                {[
                  { name: 'Asha Verma', badge: '32 h · Approved', badgeBg: '#dcfce7', badgeColor: '#059669', progress: '80%' },
                  { name: 'Ravi Patel', badge: '26 h · Pending', badgeBg: '#fef3c7', badgeColor: '#b45309', progress: '60%' },
                  { name: 'Neha Joshi', badge: '36 h · Approved', badgeBg: '#dcfce7', badgeColor: '#059669', progress: '88%' },
                  { name: 'Imran Khan', badge: '15 h · In review', badgeBg: '#e0f2fe', badgeColor: '#0284c7', progress: '35%' },
                ].map((row, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#0f172a' }}>
                        {row.name}
                      </span>
                      <span style={{
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        color: row.badgeColor,
                        background: row.badgeBg,
                        padding: '2px 10px',
                        borderRadius: '50px'
                      }}>
                        {row.badge}
                      </span>
                    </div>
                    <div style={{ width: '100%', height: '5px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: row.progress, height: '100%', background: '#0284c7', borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Invoicing (Invoices status & milestones) */}
            {heroTab === 'invoicing' && (
              <div style={{
                padding: '16px 24px',
                background: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                {[
                  { name: 'Northwind Traders', statusText: 'Paid', badge: 'Paid', badgeBg: '#dcfce7', badgeColor: '#059669', progress: '96%' },
                  { name: 'Bluepeak Labs', statusText: 'Sent', badge: 'Sent', badgeBg: '#e0f2fe', badgeColor: '#0284c7', progress: '56%' },
                  { name: 'Kiran Textiles', statusText: 'Due Fri', badge: 'Due soon', badgeBg: '#fef3c7', badgeColor: '#b45309', progress: '28%' },
                  { name: 'Orbit Logistics', statusText: 'Overdue', badge: 'Overdue', badgeBg: '#fee2e2', badgeColor: '#dc2626', progress: '10%' },
                ].map((row, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#0f172a' }}>
                          {row.name}
                        </span>
                        <span style={{ fontSize: '0.8rem', fontWeight: '400', color: '#94a3b8' }}>
                          {row.statusText}
                        </span>
                      </div>
                      <span style={{
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        color: row.badgeColor,
                        background: row.badgeBg,
                        padding: '2px 12px',
                        borderRadius: '50px'
                      }}>
                        {row.badge}
                      </span>
                    </div>
                    <div style={{ width: '100%', height: '5px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: row.progress, height: '100%', background: '#0284c7', borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 4: Helpdesk (Tickets & resolution) */}
            {heroTab === 'helpdesk' && (
              <div style={{
                padding: '16px 24px',
                background: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                {[
                  { title: 'Login not working', ticketId: '#1042', badge: 'Urgent', badgeBg: '#fee2e2', badgeColor: '#dc2626', progress: '80%' },
                  { title: 'Export to Excel fails', ticketId: '#1041', badge: 'High', badgeBg: '#fef3c7', badgeColor: '#b45309', progress: '52%' },
                  { title: 'Add a team member', ticketId: '#1038', badge: 'Normal', badgeBg: '#e0f2fe', badgeColor: '#0284c7', progress: '24%' },
                  { title: 'Change billing email', ticketId: '#1035', badge: 'Resolved', badgeBg: '#dcfce7', badgeColor: '#059669', progress: '10%' },
                ].map((row, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#0f172a' }}>
                          {row.title}
                        </span>
                        <span style={{ fontSize: '0.8rem', fontWeight: '400', color: '#94a3b8' }}>
                          {row.ticketId}
                        </span>
                      </div>
                      <span style={{
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        color: row.badgeColor,
                        background: row.badgeBg,
                        padding: '2px 12px',
                        borderRadius: '50px'
                      }}>
                        {row.badge}
                      </span>
                    </div>
                    <div style={{ width: '100%', height: '5px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: row.progress, height: '100%', background: '#0284c7', borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer Row inside Card */}
            <div style={{
              padding: '8px 24px 10px',
              borderTop: '1px solid #f1f5f9',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.8rem',
              color: '#94a3b8'
            }}>
              <span>Sample data</span>
              <span>Turn modules on only when you need them</span>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ======================================================== */}
      {/* 3. PREDICT. OPTIMIZE. TRANSFORM. UNIFIED STEP CARD        */}
      {/* ======================================================== */}
      <section style={{ padding: '60px 24px 80px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 20px 45px -15px rgba(2, 132, 199, 0.08), 0 4px 16px rgba(0,0,0,0.02)',
              overflow: 'hidden',
              position: 'relative'
            }}
          >
            {/* Top Multi-color Gradient Border Line */}
            <div style={{
              height: '4px',
              width: '100%',
              background: 'linear-gradient(90deg, #0284c7 0%, #8b5cf6 50%, #10b981 100%)'
            }} />

            {/* 3-Column Content Container with Horizontal Connecting Line */}
            <div style={{
              padding: '44px 44px 36px 44px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '36px',
              position: 'relative'
            }}>
              {/* Horizontal Connecting Line passing behind the icons */}
              <div style={{
                position: 'absolute',
                top: '72px',
                left: '70px',
                right: '70px',
                height: '1.5px',
                background: 'linear-gradient(90deg, #bae6fd 0%, #e9d5ff 50%, #a7f3d0 100%)',
                zIndex: 0,
                pointerEvents: 'none'
              }} />

              {/* Column 1: Predict */}
              <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1.5px dashed #e2e8f0',
                paddingRight: '28px'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: '#ffffff',
                  border: '2.5px solid #0284c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '22px',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.15)'
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>
                  Predict.
                </h3>
                <p style={{ fontSize: '0.94rem', color: '#64748b', lineHeight: '1.6', marginBottom: '24px', flex: 1 }}>
                  Use powerful machine learning models to forecast project delays, budget overruns and resource constraints before they happen.
                </p>

                <div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#e0f2fe',
                    color: '#0369a1',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '0.82rem',
                    fontWeight: '600'
                  }}>
                    <span style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: '#0284c7',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: '800'
                    }}>
                      ✓
                    </span>
                    <span>Early project warnings</span>
                  </div>
                </div>
              </div>

              {/* Column 2: Optimize */}
              <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1.5px dashed #e2e8f0',
                paddingRight: '28px'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: '#ffffff',
                  border: '2.5px solid #8b5cf6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '22px',
                  boxShadow: '0 4px 14px rgba(139, 92, 246, 0.15)'
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="21" x2="4" y2="14" />
                    <line x1="4" y1="10" x2="4" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12" y2="3" />
                    <line x1="20" y1="21" x2="20" y2="16" />
                    <line x1="20" y1="12" x2="20" y2="3" />
                    <line x1="1" y1="14" x2="7" y2="14" />
                    <line x1="9" y1="8" x2="15" y2="8" />
                    <line x1="17" y1="16" x2="23" y2="16" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>
                  Optimize.
                </h3>
                <p style={{ fontSize: '0.94rem', color: '#64748b', lineHeight: '1.6', marginBottom: '24px', flex: 1 }}>
                  Allocate resources well. Track time precisely and balance workloads across global teams to improve operational efficiency.
                </p>

                <div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#f3e8ff',
                    color: '#6b21a8',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '0.82rem',
                    fontWeight: '600'
                  }}>
                    <span style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: '#8b5cf6',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: '800'
                    }}>
                      ✓
                    </span>
                    <span>Balanced team workloads</span>
                  </div>
                </div>
              </div>

              {/* Column 3: Transform */}
              <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: '#ffffff',
                  border: '2.5px solid #10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '22px',
                  boxShadow: '0 4px 14px rgba(16, 185, 129, 0.15)'
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>
                  Transform.
                </h3>
                <p style={{ fontSize: '0.94rem', color: '#64748b', lineHeight: '1.6', marginBottom: '24px', flex: 1 }}>
                  Automate repetitive tasks with custom blueprints and workflows. Turn your entire business process into a well-oiled machine.
                </p>

                <div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#d1fae5',
                    color: '#047857',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '0.82rem',
                    fontWeight: '600'
                  }}>
                    <span style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: '#10b981',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: '800'
                    }}>
                      ✓
                    </span>
                    <span>Automated workflows</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Strip */}
            <div style={{
              padding: '18px 44px',
              borderTop: '1px solid #f1f5f9',
              background: '#fcfdfe',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px'
            }}>
              <div style={{ fontSize: '0.92rem' }}>
                <strong style={{ color: '#0f172a', fontWeight: '700' }}>
                  Use what you need, pay for what you use.
                </strong>
                <span style={{ color: '#64748b', marginLeft: '6px' }}>
                  Every module works on its own or together.
                </span>
              </div>

              <button
                onClick={() => navigate('/signup')}
                style={{
                  background: '#0284c7',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 24px',
                  fontWeight: '700',
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)'
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 18px rgba(2, 132, 199, 0.35)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(2, 132, 199, 0.25)'; }}
              >
                Start free trial
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. FLOATING PILL TAB NAVIGATION (Matching Image 1)       */}
      {/* ======================================================== */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '48px 0 36px' }}>
        <div style={{
          background: '#ffffff',
          borderRadius: '50px',
          border: '1.5px solid #e2e8f0',
          padding: '6px 8px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
          display: 'inline-flex',
          gap: '6px'
        }}>
          {[
            { id: 'erp', label: 'Enterprise ERP' },
            { id: 'industry', label: 'Industry Solutions' },
            { id: 'modules', label: 'All Micro-Apps' },
            { id: 'copilot', label: 'AI & Copilot' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'industry') {
                    setSelectedIndustry('Restaurant & Dining');
                  } else if (tab.id === 'erp') {
                    setSelectedIndustry('Garment');
                  }
                }}
                style={{
                  background: isActive ? '#0284c7' : 'transparent',
                  color: isActive ? '#ffffff' : '#475569',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '0.9rem',
                  border: 'none',
                  borderRadius: '50px',
                  padding: '8px 24px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 2px 10px rgba(2, 132, 199, 0.35)' : 'none'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 5. MAIN CATALOG SECTION WITH MODERN SIDEBAR & CARDS      */}
      {/* ======================================================== */}
      <section style={{ padding: '0 24px 80px 24px', maxWidth: '1380px', margin: '0 auto', minHeight: '60vh' }}>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>

          {/* LEFT SIDEBAR: SIMPLE ERP FOR INDUSTRIES (Matching Image 1) */}
          <div style={{
            width: '270px',
            flexShrink: 0,
            background: '#ffffff',
            borderRadius: '20px',
            border: '1.5px solid #e2e8f0',
            padding: '22px 14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
            position: 'sticky',
            top: '80px'
          }}>
            <div style={{
              fontSize: '0.74rem',
              fontWeight: '800',
              color: '#64748b',
              letterSpacing: '0.8px',
              textTransform: 'uppercase',
              marginBottom: '14px',
              paddingLeft: '8px'
            }}>
              {activeTab === 'industry' ? 'INDUSTRY VERTICALS' : 'SIMPLE ERP FOR INDUSTRIES'}
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '14px' }}>
              <span style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                fontSize: '12px'
              }}>
                🔍
              </span>
              <input
                type="text"
                placeholder={activeTab === 'industry' ? "Search verticals" : "Search industries"}
                value={industrySearch}
                onChange={(e) => setIndustrySearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px 8px 32px',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  background: '#f8fafc',
                  fontSize: '0.85rem',
                  outline: 'none',
                  color: '#1e293b',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Industries list */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              maxHeight: '480px',
              overflowY: 'auto'
            }}>
              {(activeTab === 'industry' ? industrySolutionsList : industriesList)
                .filter(item => item.toLowerCase().includes(industrySearch.toLowerCase()))
                .map((ind) => {
                  const isSelected = selectedIndustry === ind;
                  return (
                    <div
                      key={ind}
                      onClick={() => {
                        setSelectedIndustry(ind);
                        const el = document.getElementById('product-' + ind);
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }
                      }}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '9px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.86rem',
                        fontWeight: isSelected ? '700' : '500',
                        background: isSelected ? '#e0f2fe' : 'transparent',
                        color: isSelected ? '#0284c7' : '#475569',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseOver={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.background = '#f8fafc';
                          e.currentTarget.style.color = '#0284c7';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = '#475569';
                        }
                      }}
                    >
                      <span>{ind}</span>
                      <span style={{ fontSize: '14px', color: isSelected ? '#0284c7' : '#94a3b8' }}>›</span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* TAB: ERP Products */}
            {activeTab === 'erp' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ marginBottom: '28px' }}>
                  <h2 style={{ fontSize: '2.1rem', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px', marginBottom: '8px' }}>
                    Enterprise ERP Applications
                  </h2>
                  <p style={{ color: '#64748b', fontSize: '1rem', marginTop: 0 }}>
                    Comprehensive suites to manage your entire back-office operations.
                  </p>
                </div>

                {/* 2-Column Product Cards Grid (Matching Image 1) */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  gap: '24px'
                }}>
                  {erpCardItems.map((prod) => {
                    const isSelected = selectedIndustry === prod.industry;
                    return (
                      <div
                        key={prod.id}
                        id={'product-' + prod.industry}
                        style={{
                          background: '#ffffff',
                          borderRadius: '20px',
                          border: isSelected ? '1.5px solid #0284c7' : '1.5px solid #e2e8f0',
                          padding: '24px',
                          boxShadow: isSelected
                            ? '0 10px 30px rgba(2, 132, 199, 0.12)'
                            : '0 4px 18px rgba(0,0,0,0.02)',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        {/* Top Header: Icon on left, Title & Pill on right */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
                          <div style={{
                            width: '52px',
                            height: '52px',
                            borderRadius: '14px',
                            background: prod.iconBg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            {prod.icon}
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h3 style={{ fontSize: '1.18rem', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                              {prod.name}
                            </h3>
                            <span style={{
                              fontSize: '0.74rem',
                              fontWeight: '700',
                              color: prod.badgeColor,
                              background: prod.badgeBg,
                              padding: '2px 10px',
                              borderRadius: '50px',
                              alignSelf: 'flex-start'
                            }}>
                              {prod.industry}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p style={{
                          color: '#64748b',
                          fontSize: '0.9rem',
                          lineHeight: '1.6',
                          margin: '0 0 18px 0',
                          flex: 1
                        }}>
                          {prod.description}
                        </p>

                        {/* Module Pills */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                          {prod.modules.map((m, idx) => (
                            <span
                              key={idx}
                              style={{
                                fontSize: '0.8rem',
                                fontWeight: '500',
                                background: '#f1f5f9',
                                color: '#475569',
                                padding: '5px 14px',
                                borderRadius: '50px'
                              }}
                            >
                              {m}
                            </span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                          <button
                            onClick={() => navigate('/contact')}
                            style={{
                              padding: '10px 22px',
                              fontSize: '0.88rem',
                              fontWeight: '700',
                              background: '#0284c7',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
                            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                          >
                            Request demo
                          </button>

                          <button
                            onClick={() => navigate(`/products/${prod.id}`)}
                            style={{
                              padding: '10px 22px',
                              fontSize: '0.88rem',
                              fontWeight: '600',
                              background: '#ffffff',
                              color: '#0f172a',
                              border: '1.5px solid #e2e8f0',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                              e.currentTarget.style.borderColor = '#0284c7';
                              e.currentTarget.style.color = '#0284c7';
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.borderColor = '#e2e8f0';
                              e.currentTarget.style.color = '#0f172a';
                            }}
                          >
                            View details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

        {/* TAB: Industry Solutions */}
        {activeTab === 'industry' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ fontSize: '2.1rem', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px', marginBottom: '8px' }}>
                Industry-Specific Solutions
              </h2>
              <p style={{ color: '#64748b', fontSize: '1rem', marginTop: 0 }}>
                Tailored business suites designed for the unique operational workflows of your vertical.
              </p>
            </div>

            {/* 2-Column Product Cards Grid (Matching Modern Light SaaS Layout) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '24px'
            }}>
              {industryCardItems.map((prod) => {
                const isSelected = selectedIndustry === prod.industry;
                return (
                  <div
                    key={prod.id}
                    id={'product-' + prod.industry}
                    style={{
                      background: '#ffffff',
                      borderRadius: '20px',
                      border: isSelected ? '1.5px solid #0284c7' : '1.5px solid #e2e8f0',
                      padding: '24px',
                      boxShadow: isSelected
                        ? '0 10px 30px rgba(2, 132, 199, 0.12)'
                        : '0 4px 18px rgba(0,0,0,0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {/* Top Header: Icon on left, Title & Pill on right */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
                      <div style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '14px',
                        background: prod.iconBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {prod.icon}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <h3 style={{ fontSize: '1.18rem', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                          {prod.name}
                        </h3>
                        <span style={{
                          fontSize: '0.74rem',
                          fontWeight: '700',
                          color: prod.badgeColor,
                          background: prod.badgeBg,
                          padding: '2px 10px',
                          borderRadius: '50px',
                          alignSelf: 'flex-start'
                        }}>
                          {prod.industry}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p style={{
                      color: '#64748b',
                      fontSize: '0.9rem',
                      lineHeight: '1.6',
                      margin: '0 0 18px 0',
                      flex: 1
                    }}>
                      {prod.description}
                    </p>

                    {/* Module Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                      {prod.modules.map((m, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: '500',
                            background: '#f1f5f9',
                            color: '#475569',
                            padding: '5px 14px',
                            borderRadius: '50px'
                          }}
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                      <button
                        onClick={() => navigate('/contact')}
                        style={{
                          padding: '10px 22px',
                          fontSize: '0.88rem',
                          fontWeight: '700',
                          background: '#0284c7',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
                        onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                      >
                        Request demo
                      </button>

                      <button
                        onClick={() => navigate(`/products/${prod.id}`)}
                        style={{
                          padding: '10px 22px',
                          fontSize: '0.88rem',
                          fontWeight: '600',
                          background: '#ffffff',
                          color: '#0f172a',
                          border: '1.5px solid #e2e8f0',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.borderColor = '#0284c7';
                          e.currentTarget.style.color = '#0284c7';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.borderColor = '#e2e8f0';
                          e.currentTarget.style.color = '#0f172a';
                        }}
                      >
                        View details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB: All Modules */}
        {activeTab === 'modules' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
             <div style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: '600', color: 'var(--text-dark)' }}>Business Modules Directory</h2>
              <p style={{ color: 'var(--text-medium)', fontSize: '1.1rem', marginTop: '8px' }}>Standalone capabilities that can be integrated into your existing stack.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
              {erpModules.map((mod) => (
                <div key={mod.id} className="glowing-card" style={{ display: 'flex', gap: '16px', padding: '20px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.75rem' }}>{mod.icon}</div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px', color: 'var(--text-dark)' }}>{mod.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-medium)', margin: 0 }}>{mod.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB: Copilot (Microsoft Style Showcase) */}
        {activeTab === 'copilot' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '40px 0' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '16px' }}>Introducing AI-powered agents</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-medium)', maxWidth: '700px', marginBottom: '40px' }}>
              Transform how your business operates with embedded intelligence. From predictive inventory algorithms to automated customer service routing, our software acts as an intelligent co-pilot for your teams.
            </p>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <div className="glowing-card" style={{ padding: '32px', borderRadius: '12px', width: '300px', textAlign: 'left' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: 'var(--text-dark)' }}>Sales Forecasting</h4>
                <p style={{ color: 'var(--text-medium)', fontSize: '0.95rem' }}>Predict future revenue and pipeline blockages with machine learning models trained on your CRM data.</p>
              </div>
              <div className="glowing-card" style={{ padding: '32px', borderRadius: '12px', width: '300px', textAlign: 'left' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: 'var(--text-dark)' }}>Automated Support</h4>
                <p style={{ color: 'var(--text-medium)', fontSize: '0.95rem' }}>Resolve tier-1 tickets instantly and route complex issues to the right agent automatically.</p>
              </div>
            </div>
          </motion.div>
        )}

        </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 1. FEATURE GRID (All-in-One Work Management)               */}
      {/* ========================================================= */}
      <section style={{ padding: '80px 24px', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '16px' }}>
              The all-in-one work management platform
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-medium)', maxWidth: '800px', margin: '0 auto' }}>
              Everything you need to plan, track, and collaborate on projects in one place.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {[
              { title: 'Task Management', desc: 'Break down complex projects into milestones, tasklists, tasks, and subtasks.', icon: '📋', color: '#3b82f6' },
              { title: 'Time Tracking', desc: 'Log billable and non-billable hours. Use timers and timesheets seamlessly.', icon: '⏱️', color: '#10b981' },
              { title: 'Charts & Reports', desc: 'Gain powerful insights with Gantt charts, Resource Utilization, and custom BI reports.', icon: '📈', color: '#8b5cf6' },
              { title: 'Team Collaboration', desc: 'Communicate effortlessly using in-built chat, forums, and document sharing.', icon: '🤝', color: '#f59e0b' },
              { title: 'Issue Tracking', desc: 'Submit bugs, track issues, and define custom workflows for resolution.', icon: '🐛', color: '#ef4444' },
              { title: 'Customization', desc: 'Tailor fields, statuses, templates, and workflows to fit your exact business process.', icon: '⚙️', color: '#0ea5e9' }
            ].map((feat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                style={{ 
                  background: '#ffffff', 
                  borderRadius: '12px', 
                  padding: '32px', 
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
                  border: '1px solid #f1f5f9',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'default'
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)'; }}
              >
                <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: `${feat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '24px' }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '12px' }}>{feat.title}</h3>
                <p style={{ color: 'var(--text-medium)', lineHeight: '1.6', margin: 0 }}>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* ========================================================= */}
      {/* 3. BUILT FOR ENTERPRISE (Security & Analytics)             */}
      {/* ========================================================= */}
      <section style={{ padding: '100px 24px', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '60px' }}>
          {/* Left Side: Text */}
          <div style={{ flex: '1 1 400px' }}>
            <h3 style={{ color: 'var(--primary)', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px', fontSize: '0.9rem' }}>
              Enterprise Grade
            </h3>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '24px', lineHeight: '1.2' }}>
              Built for security, scalability, and performance.
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-medium)', lineHeight: '1.7', marginBottom: '32px' }}>
              We understand that your data is your most valuable asset. That's why our platform is built on a robust architecture ensuring 99.9% uptime, end-to-end encryption, and compliance with global security standards like GDPR and SOC 2.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                'Role-based access control and custom profiles.',
                'Data encryption at rest and in transit.',
                'Comprehensive audit logs and activity tracking.',
                'Dedicated account management and 24/7 priority support.'
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ color: '#10b981', fontSize: '1.2rem', marginTop: '-2px' }}>✓</div>
                  <span style={{ color: 'var(--text-dark)', fontWeight: '500' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Right Side: Graphic/Image */}
          <div style={{ flex: '1 1 500px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              width: '100%', 
              maxWidth: '600px', 
              height: '400px', 
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
              borderRadius: '24px', 
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #334155'
            }}>
              {/* Fake dashboard UI representation */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '40px', background: '#334155', borderBottom: '1px solid #475569', display: 'flex', alignItems: 'center', padding: '0 16px', gap: '8px' }}>
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} />
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }} />
                 <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '4rem' }}>🔐</span>
                <p style={{ color: '#94a3b8', marginTop: '16px', fontWeight: '500' }}>Bank-grade Security</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. FINAL CTA BANNER                                        */}
      {/* ========================================================= */}
      <section style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)', textAlign: 'center', color: '#ffffff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '24px', lineHeight: '1.2' }}>
            Ready to transform the way you work?
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#bfdbfe', marginBottom: '48px' }}>
            Join thousands of teams that use our software to plan, track, and collaborate on projects effortlessly.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => navigate('/signup')} 
              style={{ padding: '16px 40px', fontSize: '1.1rem', background: '#ffffff', color: '#1e3a8a', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              START FREE TRIAL
            </button>
            <button 
              onClick={() => navigate('/contact')} 
              style={{ padding: '16px 40px', fontSize: '1.1rem', background: 'transparent', color: '#ffffff', border: '2px solid #ffffff', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', transition: 'background-color 0.2s' }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              REQUEST A DEMO
            </button>
          </div>
          <p style={{ marginTop: '24px', fontSize: '0.9rem', color: '#93c5fd' }}>
            No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

    </main>
  );
}
