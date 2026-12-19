import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Play,
  Pause
} from 'lucide-react';

// Industry-specific step-by-step screens & workflows
const PRODUCT_SLIDES_DATA = {
  'his-simple-erp-garment': [
    {
      step: '01',
      title: 'Fabric Consumption & Lay Planning',
      tag: 'Cutting Floor Engine',
      desc: 'Calculate precise marker length, fabric consumption per meter, and end-bit wastage elimination before cutting single roll.',
      points: [
        'Automated ratio calculation across sizes (S, M, L, XL, XXL)',
        'Fabric shrinkage and roll-width variance adjustment',
        'Direct cut-order generation with expected bundle quantities'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/garment/cutting-order-8921',
        kpis: [
          { label: 'Lay Length', value: '48.5 Mtr' },
          { label: 'Denim Rolls', value: '14 Rolls' },
          { label: 'Output Yield', value: '1,420 Pcs' }
        ],
        tableRows: [
          { col1: 'Order #GA-8921', col2: 'Men Slim Fit Denim (Size 32-38)', col3: '48 Rolls Denim 12oz', status: 'Lay Completed', color: '#059669' },
          { col1: 'Cut Lot #CL-401', col2: 'Back Pocket & Coin Pocket Plies', col3: '1,420 Pairs Plied', status: 'Bundling Active', color: '#0067b8' },
          { col1: 'Wastage Ratio', col2: 'End-bit fabric scrap under 1.2%', col3: 'Certified by QA', status: 'Optimal Yield', color: '#059669' }
        ]
      }
    },
    {
      step: '02',
      title: 'Bundle Barcode & RFID Floor Tracking',
      tag: 'Shop Floor Automation',
      desc: 'Each cut bundle receives a unique barcode ticket. Operators scan tickets as bundles move across cutting, stitching lines, and washing.',
      points: [
        'Eliminates piece mixing and size mix-up across floor lines',
        'Tracks bundle progress live on supervisor mobile dashboard',
        'Automatic operator piece-rate wage calculation upon scan'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/garment/barcode-floor-scanner',
        kpis: [
          { label: 'Scanned Today', value: '4,280 Pcs' },
          { label: 'Stitching Lines', value: '6 Active' },
          { label: 'Line Bottleneck', value: '0 Alerts' }
        ],
        tableRows: [
          { col1: 'Bundle QR #B-9041', col2: 'Front Panel Stitching • Line 2', col3: '120 Pcs (Size 34)', status: 'Scanned 11:42 AM', color: '#0067b8' },
          { col1: 'Bundle QR #B-9042', col2: 'Back Rise & Loop Attachment', col3: '120 Pcs (Size 34)', status: 'In Process', color: '#d97706' },
          { col1: 'Bundle QR #B-9038', col2: 'Buttonhole & Rivet Punching', col3: '120 Pcs (Size 32)', status: 'Passed to Wash', color: '#059669' }
        ]
      }
    },
    {
      step: '03',
      title: 'Karigar Piece-Rate Wage Register',
      tag: 'Operator Accounting',
      desc: 'Stop manual worker slip disputes. Transparent daily piece-rate earnings ledger generated automatically from floor barcode scans.',
      points: [
        'Worker-wise daily piece count and rate card calculations',
        'Advance payments, deductions, and weekly settlement slips',
        'Karigar efficiency rating and rejected rework tracking'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/garment/karigar-wage-ledger',
        kpis: [
          { label: 'Active Karigars', value: '142 Workers' },
          { label: 'Today Payout', value: '₹48,200' },
          { label: 'Avg Efficiency', value: '94.8%' }
        ],
        tableRows: [
          { col1: 'Ramesh Kumar (K-104)', col2: 'Denim Front Pocket Stitch (Rate: ₹4.50)', col3: '240 Pcs • ₹1,080', status: 'Approved', color: '#059669' },
          { col1: 'Sukhdev Singh (K-108)', col2: 'Waistband Loop Stitch (Rate: ₹3.80)', col3: '260 Pcs • ₹988', status: 'Approved', color: '#059669' },
          { col1: 'Anil Verma (K-112)', col2: 'Bottom Hemming 5-Thread (Rate: ₹2.20)', col3: '310 Pcs • ₹682', status: 'Pending QA', color: '#d97706' }
        ]
      }
    },
    {
      step: '04',
      title: 'Export Packing List & Box Barcoding',
      tag: 'Dispatch & Compliance',
      desc: 'Scan cartons into shipping containers with solid/assorted size carton barcodes, gross/net weight validation, and export invoicing.',
      points: [
        'Single-click Assorted / Solid size carton breakdown',
        'Customs packing list and GST export shipping bill generation',
        'Container stuffing summary with total gross weight verification'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/garment/export-packing-manifest',
        kpis: [
          { label: 'Cartons Packed', value: '340 Boxes' },
          { label: 'Total Garments', value: '16,320 Pcs' },
          { label: 'Container Seal', value: 'Verified' }
        ],
        tableRows: [
          { col1: 'Carton #CTN-089', col2: 'Assorted Size 30-36 (Ratio 1:2:2:1)', col3: '48 Pcs • 22.4 Kg', status: 'Carton Sealed', color: '#059669' },
          { col1: 'Carton #CTN-090', col2: 'Assorted Size 30-36 (Ratio 1:2:2:1)', col3: '48 Pcs • 22.4 Kg', status: 'Carton Sealed', color: '#059669' },
          { col1: 'Shipping Invoice #EXP-44', col2: 'Buyer: Primark UK / Dubai Hub', col3: 'FOB Nhava Sheva', status: 'Ready Dispatch', color: '#0067b8' }
        ]
      }
    }
  ],
  'his-simple-erp-pharma': [
    {
      step: '01',
      title: 'Batch Inventory & Expiry Freeze',
      tag: 'Pharma Inventory Core',
      desc: 'Multi-godown drug batch control with automated expiry countdowns, quarantine isolation, and near-expiry liquidations.',
      points: [
        'Auto-locks stock 60 days before expiry to prevent accidental sale',
        'FIFO / FEFO (First Expiry First Out) billing logic built-in',
        'Quarantine zone for damaged or broken medicine return vials'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/pharma/batch-stock-matrix',
        kpis: [
          { label: 'Total Batches', value: '840 Batches' },
          { label: 'Near Expiry', value: '3 (Auto-Alert)' },
          { label: 'FEFO Compliance', value: '100%' }
        ],
        tableRows: [
          { col1: 'Amoxicillin 500mg (10x10)', col2: 'Batch #AMX-902 (Exp: 11/2027)', col3: '4,200 Boxes Stock', status: 'Safe Stock', color: '#059669' },
          { col1: 'Paracetamol IV 100ml Infusion', col2: 'Batch #PCT-411 (Exp: 02/2027)', col3: '340 Vials Stock', status: '20% Auto-Discount', color: '#d97706' },
          { col1: 'Cough Syrup 100ml Bottle', col2: 'Batch #CS-109 (Exp: 07/2026)', col3: '45 Bottles Stock', status: 'System Frozen', color: '#dc2626' }
        ]
      }
    },
    {
      step: '02',
      title: 'Schedule H / H1 Govt Regulatory Registers',
      tag: 'FDA Compliance',
      desc: 'Automatic digital registers for habit-forming, psychotropic, and restricted drugs as mandated by the State Drugs Controller.',
      points: [
        'Doctor prescription details verification & storage with invoice',
        'Daily narcotic register with balance stock reconciliation',
        'One-click audit export for Drugs Inspector inspection'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/pharma/fda-schedule-h1-log',
        kpis: [
          { label: 'Registered Sales', value: '124 Bills' },
          { label: 'Doctor Lic Reg', value: '100% Verified' },
          { label: 'Govt Inspection', value: 'Audit-Ready' }
        ],
        tableRows: [
          { col1: 'Alprazolam 0.5mg Tab', col2: 'Dr. S. K. Verma (Reg: MP-4491)', col3: 'Wholesale Inv #WH-99', status: 'Logged to FDA', color: '#059669' },
          { col1: 'Codeine Linctus 100ml', col2: 'Dr. Mehta Hospital (Reg: MP-1290)', col3: 'Wholesale Inv #WH-104', status: 'Logged to FDA', color: '#059669' },
          { col1: 'Clonazepam 2mg Tab', col2: 'Apex Clinic (Reg: MP-8841)', col3: 'Wholesale Inv #WH-108', status: 'Logged to FDA', color: '#059669' }
        ]
      }
    },
    {
      step: '03',
      title: 'Wholesale Scheme & Distributor Billing',
      tag: 'B2B Sales Engine',
      desc: 'High-speed wholesale tax invoicing with multi-tier distributor schemes (e.g. 10+1 free, 5% cash discount, volume slab margins).',
      points: [
        'Supports instant barcode scanning for wholesale drug packing cartons',
        'Real-time party outstanding credit limit validation before invoice save',
        'Auto-calculates GST, Cess, and generates instant E-Way Bill JSON'
      ],
      mockup: {
        windowTitle: 'app.hyperinfosoft.com/pharma/wholesale-gst-invoice',
        kpis: [
          { label: 'Invoice Gen Time', value: '12 Seconds' },
          { label: 'Free Scheme Calc', value: 'Automated' },
          { label: 'E-Way Bill Status', value: 'Direct Linked' }
        ],
        tableRows: [
          { col1: 'Party: Sharma Chemist Bhopal', col2: 'Invoice #PH-8921 • GSTIN Verified', col3: 'Amount: ₹1,24,500', status: 'Invoice Printed', color: '#059669' },
          { col1: 'Scheme: 10 + 1 Free Deal', col2: 'Dolo 650mg (100 Boxes + 10 Free)', col3: 'Free Stock Deducted', status: 'Scheme Applied', color: '#0067b8' },
          { col1: 'Party Credit Overdue Notice', col2: 'Previous Balance ₹34,000 (18 Days)', col3: 'Within ₹1.5L Limit', status: 'Credit Approved', color: '#059669' }
        ]
      }
    }
  ]
};

// Generic Fallback Slides if product doesn't have dedicated slides
function getFallbackSlides(product) {
  return [
    {
      step: '01',
      title: `${product.name} Core Dashboard`,
      tag: 'Operational Intelligence',
      desc: `Gain 360-degree control over your day-to-day operations with unified visibility and real-time alerts.`,
      points: [
        'Centralized dashboard tracking daily KPIs and transaction throughput',
        'Configurable user role access control with complete audit trails',
        'Automated daily backup and multi-branch synchronization'
      ],
      mockup: {
        windowTitle: `app.hyperinfosoft.com/${product.id}/console`,
        kpis: [
          { label: 'Active Users', value: '18 Online' },
          { label: 'Today Records', value: '1,420 Entries' },
          { label: 'System Uptime', value: '99.9%' }
        ],
        tableRows: [
          { col1: 'Record #REC-801', col2: 'Primary Operational Workflow Dispatch', col3: 'Department Branch 01', status: 'Verified', color: '#059669' },
          { col1: 'Record #REC-802', col2: 'Inventory & Resource Consumption Log', col3: 'Automated Sync Job', status: 'Synchronized', color: '#0067b8' },
          { col1: 'Record #REC-803', col2: 'Management Reporting KPI Summary', col3: 'Consolidated Sheet', status: 'Generated', color: '#059669' }
        ]
      }
    },
    {
      step: '02',
      title: 'Automated Billing & GST Compliance',
      tag: 'Financial Automation',
      desc: 'Complete financial automation from order vouchers to GSTR-1, 3B, and instant E-Way bill generation.',
      points: [
        'One-click GST compliant tax invoice and debit/credit notes',
        'Direct JSON export for government portal filing without double entry',
        'Automated party aging and overdue receivables WhatsApp reminders'
      ],
      mockup: {
        windowTitle: `app.hyperinfosoft.com/${product.id}/financials`,
        kpis: [
          { label: 'GST Ready', value: '100%' },
          { label: 'Reconciliation', value: 'Auto Match' },
          { label: 'E-Invoice QR', value: 'Integrated' }
        ],
        tableRows: [
          { col1: 'Tax Invoice #INV-902', col2: 'Standard Operating Billing Cycle', col3: 'HSN / SAC Validated', status: 'GST Verified', color: '#059669' },
          { col1: 'E-Way Bill Generation', col2: 'Consignment Transit Slip JSON', col3: 'Portal Acknowledged', status: 'JSON Generated', color: '#0067b8' },
          { col1: 'Bank Voucher Entry', col2: 'Direct RTGS / NEFT Auto-reconcile', col3: 'Ledger Updated', status: 'Reconciled', color: '#059669' }
        ]
      }
    }
  ];
}

export default function PaginatedModuleShowcase({ product }) {
  const normalizedId = product?.id?.replace(/_/g, '-');
  const slides = (product && PRODUCT_SLIDES_DATA[product.id]) 
    || (normalizedId && PRODUCT_SLIDES_DATA[normalizedId]) 
    || getFallbackSlides(product || {});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const STEP_DURATION = 5500; // 5.5s per step
  const activeSlide = slides[currentIdx] || slides[0];

  // Auto-play progress loop
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 40;
    const increment = (intervalTime / STEP_DURATION) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIdx((c) => (c + 1) % slides.length);
          return 0;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handleStepClick = (idx) => {
    setCurrentIdx(idx);
    setProgress(0);
  };

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  return (
    <section 
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        background: '#ffffff',
        padding: '80px 24px 100px',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '50px',
            background: '#e0f2fe',
            border: '1.5px solid #bae6fd',
            color: '#0284c7',
            fontSize: '0.78rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '16px'
          }}>
            <Sparkles style={{ width: '14px', height: '14px', color: '#0284c7' }} />
            <span>MODULE WORKFLOW SHOWCASE</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.8vw, 2.75rem)',
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-0.03em',
            lineHeight: 1.2,
            margin: '0 0 14px'
          }}>
            How <span style={{ color: product.color || '#0284c7' }}>{product.name}</span> works in practice
          </h2>

          <p style={{ fontSize: '1.02rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
            Navigate through each step of the operational workflow below. Experience real software screens, barcode automation, and reporting consoles.
          </p>
        </div>

        {/* 1. TIMELINE STEP NAVIGATION (Connected Nodes + Pill Buttons with Animated Progress) */}
        <div style={{
          position: 'relative',
          maxWidth: '1020px',
          margin: '0 auto 44px auto',
          padding: '0 10px'
        }}>
          {/* Background Track Line */}
          <div style={{
            position: 'absolute',
            top: '5px',
            left: '8%',
            right: '8%',
            height: '2px',
            background: '#e0f2fe',
            zIndex: 0
          }} />

          {/* Active Filled Progress Line */}
          <div style={{
            position: 'absolute',
            top: '5px',
            left: '8%',
            width: `${(currentIdx / (slides.length - 1)) * 84}%`,
            height: '2px',
            background: '#0284c7',
            zIndex: 0,
            transition: 'width 0.3s ease'
          }} />

          {/* Stepper Buttons Row */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '14px',
            position: 'relative',
            zIndex: 1,
            flexWrap: 'wrap'
          }}>
            {slides.map((s, idx) => {
              const isActive = currentIdx === idx;
              const isPast = idx < currentIdx;
              const label = idx === 0 ? 'Fabric Consumption'
                : idx === 1 ? 'Bundle Barcode'
                : idx === 2 ? 'Karigar Wage Register'
                : idx === 3 ? 'Export Packing List'
                : s.title.split('&')[0].trim();

              return (
                <div 
                  key={idx}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    cursor: 'pointer',
                    flex: '1 1 200px',
                    minWidth: '170px'
                  }}
                  onClick={() => handleStepClick(idx)}
                >
                  {/* Pin Node: Circular dot + vertical connector line */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    {/* Circular Dot */}
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: isActive || isPast ? '#0284c7' : '#ffffff',
                      border: isActive || isPast ? 'none' : '2px solid #bae6fd',
                      boxShadow: isActive ? '0 0 0 3px #e0f2fe' : 'none',
                      transition: 'all 0.25s ease'
                    }} />
                    {/* Vertical Stem */}
                    <div style={{
                      width: '2px',
                      height: '12px',
                      backgroundColor: isActive || isPast ? '#0284c7' : '#bae6fd',
                      marginTop: '2px',
                      transition: 'all 0.25s ease'
                    }} />
                  </div>

                  {/* Pill Button with Progress Bar */}
                  <button
                    style={{
                      width: '100%',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '11px 16px',
                      borderRadius: '18px',
                      border: isActive ? 'none' : '1.5px solid #e0f2fe',
                      backgroundColor: isActive ? '#0284c7' : '#ffffff',
                      color: isActive ? '#ffffff' : '#1e293b',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 8px 22px -4px rgba(2, 132, 199, 0.4)' : '0 2px 6px rgba(0,0,0,0.02)',
                      transition: 'background 0.25s ease, transform 0.15s ease',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {/* Active Step Horizontal Progress Bar */}
                    {isActive && (
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        height: '3.5px',
                        width: `${progress}%`,
                        backgroundColor: '#ffffff',
                        borderRadius: '999px',
                        transition: 'width 40ms linear',
                        opacity: 0.95
                      }} />
                    )}

                    <span style={{
                      fontSize: '0.86rem',
                      fontWeight: 800,
                      color: isActive ? '#ffffff' : '#0284c7',
                      flexShrink: 0
                    }}>
                      {s.step || `0${idx + 1}`}
                    </span>
                    <span style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. SPLIT-SCREEN SHOWCASE CONTAINER */}
        <div style={{
          background: '#ffffff',
          border: '1.5px solid #e0f2fe',
          borderRadius: '32px',
          boxShadow: '0 20px 45px -10px rgba(2, 132, 199, 0.08), 0 4px 16px -2px rgba(15, 23, 42, 0.03)',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
          gap: '0'
        }}>
          {/* LEFT: Light Blue Background with Interactive Software Window */}
          <div style={{
            background: 'linear-gradient(135deg, #f0f7fe 0%, #eaf4fd 100%)',
            padding: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* White Window Card */}
            <div style={{
              width: '100%',
              maxWidth: '480px',
              background: '#ffffff',
              border: '1.5px solid #e0f2fe',
              borderRadius: '20px',
              padding: '22px 24px',
              boxShadow: '0 10px 30px -5px rgba(2, 132, 199, 0.08)'
            }}>
              {/* Window Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '16px',
                marginBottom: '16px',
                borderBottom: '1px solid #f1f5f9'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#93c5fd' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#60a5fa' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#38bdf8' }} />
                  <span style={{ marginLeft: '10px', fontSize: '0.74rem', color: '#64748b', fontFamily: 'monospace' }}>
                    {activeSlide.mockup.windowTitle}
                  </span>
                </div>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#059669', background: '#ecfdf5', padding: '3px 10px', borderRadius: '50px' }}>
                  ● Active
                </span>
              </div>

              {/* 3 KPI Metric Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px',
                marginBottom: '20px'
              }}>
                {activeSlide.mockup.kpis.map((kpi, kIdx) => (
                  <div key={kIdx} style={{
                    background: '#ffffff',
                    border: '1.5px solid #e0f2fe',
                    borderRadius: '12px',
                    padding: '10px 8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {kpi.label}
                    </div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0f172a', marginTop: '3px' }}>
                      {kpi.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* STEP-SPECIFIC DYNAMIC SIMULATION VIEW */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Step 1: Lay Planning Visual Progress Bars */}
                  {currentIdx === 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '4px 0' }}>
                      <div style={{ display: 'flex', gap: '8px', height: '14px' }}>
                        <div style={{ width: '58%', height: '100%', borderRadius: '6px', background: '#0284c7' }} />
                        <div style={{ width: '32%', height: '100%', borderRadius: '6px', background: '#7dd3fc' }} />
                        <div style={{ width: '10%', height: '100%', borderRadius: '6px', background: '#e0f2fe' }} />
                      </div>
                      <div style={{ display: 'flex', gap: '8px', height: '14px' }}>
                        <div style={{ width: '42%', height: '100%', borderRadius: '6px', background: '#0284c7' }} />
                        <div style={{ width: '40%', height: '100%', borderRadius: '6px', background: '#7dd3fc' }} />
                        <div style={{ width: '18%', height: '100%', borderRadius: '6px', background: '#e0f2fe' }} />
                      </div>
                      <div style={{ display: 'flex', gap: '8px', height: '14px' }}>
                        <div style={{ width: '68%', height: '100%', borderRadius: '6px', background: '#0284c7' }} />
                        <div style={{ width: '22%', height: '100%', borderRadius: '6px', background: '#7dd3fc' }} />
                        <div style={{ width: '10%', height: '100%', borderRadius: '6px', background: '#e0f2fe' }} />
                      </div>
                      <div style={{ display: 'flex', gap: '8px', height: '14px' }}>
                        <div style={{ width: '30%', height: '100%', borderRadius: '6px', background: '#0284c7' }} />
                        <div style={{ width: '50%', height: '100%', borderRadius: '6px', background: '#7dd3fc' }} />
                        <div style={{ width: '20%', height: '100%', borderRadius: '6px', background: '#e0f2fe' }} />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Live Barcode Floor Scanning Stream */}
                  {currentIdx === 1 && (
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                      {activeSlide.mockup.tableRows.map((row, rIdx) => (
                        <div key={rIdx} style={{
                          padding: '10px 14px',
                          borderBottom: rIdx < activeSlide.mockup.tableRows.length - 1 ? '1px solid #edf2f7' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '10px',
                          fontSize: '0.82rem'
                        }}>
                          <div>
                            <div style={{ fontWeight: 800, color: '#0f172a' }}>{row.col1}</div>
                            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{row.col2}</div>
                          </div>
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: '#e0f2fe',
                            color: '#0284c7',
                            whiteSpace: 'nowrap'
                          }}>
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Step 3: Karigar Piece-Rate Wage Register */}
                  {currentIdx === 2 && (
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                      {activeSlide.mockup.tableRows.map((row, rIdx) => (
                        <div key={rIdx} style={{
                          padding: '10px 14px',
                          borderBottom: rIdx < activeSlide.mockup.tableRows.length - 1 ? '1px solid #edf2f7' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '10px',
                          fontSize: '0.82rem'
                        }}>
                          <div>
                            <div style={{ fontWeight: 800, color: '#0f172a' }}>{row.col1}</div>
                            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{row.col2}</div>
                          </div>
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: '#ecfdf5',
                            color: '#059669',
                            whiteSpace: 'nowrap'
                          }}>
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Step 4: Export Packing List & Box Manifest */}
                  {currentIdx === 3 && (
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                      {activeSlide.mockup.tableRows.map((row, rIdx) => (
                        <div key={rIdx} style={{
                          padding: '10px 14px',
                          borderBottom: rIdx < activeSlide.mockup.tableRows.length - 1 ? '1px solid #edf2f7' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '10px',
                          fontSize: '0.82rem'
                        }}>
                          <div>
                            <div style={{ fontWeight: 800, color: '#0f172a' }}>{row.col1}</div>
                            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{row.col2}</div>
                          </div>
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: '#eff6ff',
                            color: '#0284c7',
                            whiteSpace: 'nowrap'
                          }}>
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Feature Description & Operational Value */}
          <div style={{
            background: '#ffffff',
            padding: '48px 44px 36px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              {/* Category Pill Badge with Step Number */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '18px'
              }}>
                <span style={{
                  padding: '4px 10px',
                  borderRadius: '8px',
                  background: '#0284c7',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.85rem'
                }}>
                  {activeSlide.step}
                </span>
                <span style={{
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#0284c7',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em'
                }}>
                  {activeSlide.tag}
                </span>
              </div>

              {/* Main Headline */}
              <h3 style={{
                fontSize: 'clamp(1.7rem, 2.5vw, 2.2rem)',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 16px 0',
                lineHeight: 1.25,
                letterSpacing: '-0.02em'
              }}>
                {activeSlide.title}
              </h3>

              {/* Description Paragraph */}
              <p style={{
                fontSize: '0.98rem',
                color: '#64748b',
                lineHeight: 1.68,
                margin: '0 0 24px 0',
                maxWidth: '460px'
              }}>
                {activeSlide.desc}
              </p>
            </div>

            {/* Bottom Footer: Navigation Controls, Step Counter & Barcode */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '20px',
              borderTop: '1px solid #f1f5f9',
              marginTop: 'auto',
              flexWrap: 'wrap',
              gap: '14px'
            }}>
              {/* Left Controls: Step Counter + Previous / Next Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em'
                }}>
                  STEP {currentIdx + 1} OF {slides.length}
                </span>

                {/* Prev & Next Arrow Buttons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button
                    onClick={prevSlide}
                    title="Previous Step"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      border: '1.5px solid #e2e8f0',
                      background: '#ffffff',
                      color: '#334155',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = '#0284c7'; e.currentTarget.style.color = '#0284c7'; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#334155'; }}
                  >
                    <ChevronLeft style={{ width: '16px', height: '16px' }} />
                  </button>

                  <button
                    onClick={nextSlide}
                    title="Next Step"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      border: '1.5px solid #e2e8f0',
                      background: '#ffffff',
                      color: '#334155',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = '#0284c7'; e.currentTarget.style.color = '#0284c7'; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#334155'; }}
                  >
                    <ChevronRight style={{ width: '16px', height: '16px' }} />
                  </button>

                  {/* Play/Pause Toggle */}
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    title={isPaused ? "Resume Auto-play" : "Pause Auto-play"}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      border: '1.5px solid #e2e8f0',
                      background: isPaused ? '#fef3c7' : '#f0f9ff',
                      color: isPaused ? '#b45309' : '#0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      marginLeft: '4px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {isPaused ? <Play style={{ width: '13px', height: '13px' }} /> : <Pause style={{ width: '13px', height: '13px' }} />}
                  </button>
                </div>
              </div>

              {/* Realistic Navy Barcode */}
              <div>
                <svg width="98" height="34" viewBox="0 0 98 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0" y="0" width="3" height="34" fill="#1e293b" />
                  <rect x="5.5" y="0" width="1.5" height="34" fill="#1e293b" />
                  <rect x="9" y="0" width="4.5" height="34" fill="#1e293b" />
                  <rect x="16" y="0" width="2" height="34" fill="#1e293b" />
                  <rect x="20" y="0" width="4" height="34" fill="#1e293b" />
                  <rect x="26.5" y="0" width="2" height="34" fill="#1e293b" />
                  <rect x="31" y="0" width="3.5" height="34" fill="#1e293b" />
                  <rect x="37" y="0" width="1.5" height="34" fill="#1e293b" />
                  <rect x="41" y="0" width="6" height="34" fill="#1e293b" />
                  <rect x="49.5" y="0" width="2" height="34" fill="#1e293b" />
                  <rect x="54" y="0" width="4" height="34" fill="#1e293b" />
                  <rect x="60.5" y="0" width="1.5" height="34" fill="#1e293b" />
                  <rect x="64" y="0" width="3" height="34" fill="#1e293b" />
                  <rect x="69" y="0" width="5" height="34" fill="#1e293b" />
                  <rect x="76.5" y="0" width="2" height="34" fill="#1e293b" />
                  <rect x="81" y="0" width="4" height="34" fill="#1e293b" />
                  <rect x="87.5" y="0" width="1.5" height="34" fill="#1e293b" />
                  <rect x="91" y="0" width="4.5" height="34" fill="#1e293b" />
                  <rect x="98" y="0" width="2.5" height="34" fill="#1e293b" />
                </svg>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
