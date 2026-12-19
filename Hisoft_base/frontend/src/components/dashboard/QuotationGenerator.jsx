import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Plus, Trash2, Printer, Send, Download, CheckCircle, 
  Building, User, Phone, Mail, DollarSign, Calendar, Sparkles, RefreshCw 
} from 'lucide-react';
import { products, erpModules } from '../../data/products.js';

export default function QuotationGenerator() {
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.id || 'his-simple-erp-garment');
  const [licenseType, setLicenseType] = useState('Standard Multi-User');
  const [userCount, setUserCount] = useState(5);
  const [basePrice, setBasePrice] = useState(45000);
  const [discountPercent, setDiscountPercent] = useState(10);
  const [includeGst, setIncludeGst] = useState(true);
  const [includeAmc, setIncludeAmc] = useState(true);
  const [amcPercent, setAmcPercent] = useState(15);
  const [customItems, setCustomItems] = useState([
    { id: 1, name: 'On-site Implementation & Staff Training', amount: 8000 }
  ]);
  const [validDays, setValidDays] = useState(15);
  const [notes, setNotes] = useState('1. 50% Advance with Purchase Order, 50% upon deployment.\n2. 1 Year free remote support & software updates included.\n3. Hardware & third-party integrations (SMS/WhatsApp gateway) billed at actuals.');

  // Pre-fill base price based on product
  useEffect(() => {
    const prod = products.find(p => p.id === selectedProduct);
    if (prod) {
      if (prod.id.includes('garment')) setBasePrice(48000);
      else if (prod.id.includes('pharma')) setBasePrice(42000);
      else if (prod.id.includes('transport')) setBasePrice(55000);
      else if (prod.id.includes('restaurant')) setBasePrice(35000);
      else setBasePrice(40000);
    }
  }, [selectedProduct]);

  // Calculations
  const customItemsTotal = customItems.reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
  const subtotalBeforeDiscount = Number(basePrice) + customItemsTotal;
  const discountAmount = Math.round((subtotalBeforeDiscount * Number(discountPercent)) / 100);
  const subtotalAfterDiscount = subtotalBeforeDiscount - discountAmount;
  const amcAmount = includeAmc ? Math.round((Number(basePrice) * Number(amcPercent)) / 100) : 0;
  const taxableAmount = subtotalAfterDiscount;
  const gstAmount = includeGst ? Math.round(taxableAmount * 0.18) : 0;
  const grandTotal = taxableAmount + gstAmount;

  const currentProd = products.find(p => p.id === selectedProduct) || products[0];

  const handleAddItem = () => {
    setCustomItems([...customItems, { id: Date.now(), name: '', amount: 0 }]);
  };

  const handleRemoveItem = (id) => {
    setCustomItems(customItems.filter(item => item.id !== id));
  };

  const handleUpdateItem = (id, field, value) => {
    setCustomItems(customItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const quoteNum = `HIS-Q-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const text = `*HYPERINFOSOFT - COMMERCIAL PROPOSAL*%0A` +
      `-------------------------------------%0A` +
      `*Quotation Ref:* ${quoteNum}%0A` +
      `*Client:* ${clientName || 'Valued Client'} (${companyName || 'Business'})%0A` +
      `*Product:* ${currentProd?.name || 'HiSoft ERP'}%0A` +
      `*License:* ${licenseType} (${userCount} Users)%0A` +
      `-------------------------------------%0A` +
      `*Base Software Cost:* ₹${Number(basePrice).toLocaleString('en-IN')}%0A` +
      (discountAmount > 0 ? `*Special Discount (${discountPercent}%):* -₹${discountAmount.toLocaleString('en-IN')}%0A` : '') +
      (includeGst ? `*GST (18%):* ₹${gstAmount.toLocaleString('en-IN')}%0A` : '') +
      `*Total Investment:* *₹${grandTotal.toLocaleString('en-IN')}*%0A` +
      (includeAmc ? `*Yearly AMC (after 1st yr):* ₹${amcAmount.toLocaleString('en-IN')}/yr%0A` : '') +
      `-------------------------------------%0A` +
      `_Proposal valid for ${validDays} days._%0A` +
      `For queries, reply to this message or visit https://hyperinfosoft.com`;

    const phoneClean = clientPhone.replace(/\D/g, '');
    const url = phoneClean 
      ? `https://wa.me/91${phoneClean}?text=${text}`
      : `https://wa.me/?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: 'calc(100vh - 120px)' }}>
      {/* Top Banner */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px',
        background: '#ffffff',
        padding: '20px 24px',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        border: '1px solid #e2e8f0'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', 
              color: '#fff', 
              padding: '8px', 
              borderRadius: '8px' 
            }}>
              <FileText size={22} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#0f172a', fontWeight: 700 }}>
                Enterprise Quotation & Proposal Generator
              </h2>
              <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
                Generate official GST-ready proposals for Garment, Pharma, Transport & Custom ERP clients.
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={handlePrint}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '10px 18px', 
              background: '#ffffff', 
              border: '1px solid #cbd5e1', 
              borderRadius: '8px',
              color: '#334155',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            <Printer size={16} /> Print / Save PDF
          </button>

          <button 
            onClick={handleWhatsAppShare}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '10px 18px', 
              background: '#22c55e', 
              border: 'none', 
              borderRadius: '8px',
              color: '#ffffff',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.9rem',
              boxShadow: '0 2px 6px rgba(34, 197, 94, 0.3)'
            }}
          >
            <Send size={16} /> Share on WhatsApp
          </button>
        </div>
      </div>

      {/* Main Grid: Left Configurator / Right Live Document */}
      <div style={{ display: 'grid', gridTemplateColumns: '420px 1fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Side: Proposal Parameters Form */}
        <div style={{ 
          background: '#ffffff', 
          borderRadius: '12px', 
          padding: '24px', 
          border: '1px solid #e2e8f0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ margin: '0 0 16px', fontSize: '1.05rem', color: '#1e293b', fontWeight: 600 }}>
            1. Client & Business Details
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                Client / Contact Person
              </label>
              <input 
                type="text" 
                placeholder="e.g. Ramesh Agrawal"
                value={clientName}
                onChange={e => setClientName(e.target.value)}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                Company / Organization Name
              </label>
              <input 
                type="text" 
                placeholder="e.g. Agrawal Garments Pvt Ltd"
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                  WhatsApp / Phone
                </label>
                <input 
                  type="text" 
                  placeholder="98260XXXXX"
                  value={clientPhone}
                  onChange={e => setClientPhone(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input 
                  type="email" 
                  placeholder="ramesh@agrawal.com"
                  value={clientEmail}
                  onChange={e => setClientEmail(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>
            </div>
          </div>

          <h3 style={{ margin: '0 0 16px', fontSize: '1.05rem', color: '#1e293b', fontWeight: 600 }}>
            2. Product & Solution Selection
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                ERP Product / System
              </label>
              <select 
                value={selectedProduct}
                onChange={e => setSelectedProduct(e.target.value)}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#fff' }}
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                  License Model
                </label>
                <select 
                  value={licenseType}
                  onChange={e => setLicenseType(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#fff' }}
                >
                  <option value="Standard Multi-User">Standard Multi-User</option>
                  <option value="Single User Offline">Single User Offline</option>
                  <option value="Enterprise Unlimited">Enterprise Unlimited</option>
                  <option value="Annual Cloud SaaS">Annual Cloud SaaS</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                  User Seats
                </label>
                <input 
                  type="number" 
                  min="1"
                  value={userCount}
                  onChange={e => setUserCount(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                Base Software License Fee (₹)
              </label>
              <input 
                type="number" 
                value={basePrice}
                onChange={e => setBasePrice(e.target.value)}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          <h3 style={{ margin: '0 0 16px', fontSize: '1.05rem', color: '#1e293b', fontWeight: 600 }}>
            3. Add-on Services & Costing
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
            {customItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="text" 
                  placeholder="Service description"
                  value={item.name}
                  onChange={e => handleUpdateItem(item.id, 'name', e.target.value)}
                  style={{ flex: 1, padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                />
                <input 
                  type="number" 
                  placeholder="Amount"
                  value={item.amount}
                  onChange={e => handleUpdateItem(item.id, 'amount', e.target.value)}
                  style={{ width: '90px', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                />
                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  style={{ background: '#fee2e2', border: 'none', color: '#ef4444', padding: '7px 10px', borderRadius: '6px', cursor: 'pointer' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}

            <button 
              onClick={handleAddItem}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '6px', 
                padding: '8px', 
                background: '#f1f5f9', 
                border: '1px dashed #cbd5e1', 
                borderRadius: '6px',
                color: '#475569',
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontWeight: 500
              }}
            >
              <Plus size={14} /> Add Service / Module
            </button>
          </div>

          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: '#475569' }}>Discount (%)</span>
              <input 
                type="number" 
                min="0" 
                max="100"
                value={discountPercent} 
                onChange={e => setDiscountPercent(e.target.value)}
                style={{ width: '80px', padding: '6px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem', textAlign: 'right' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={includeGst} 
                  onChange={e => setIncludeGst(e.target.checked)} 
                />
                Include GST (18%)
              </label>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={includeAmc} 
                  onChange={e => setIncludeAmc(e.target.checked)} 
                />
                Annual Maintenance ({amcPercent}%)
              </label>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>₹{amcAmount.toLocaleString('en-IN')}/yr</span>
            </div>
          </div>
        </div>

        {/* Right Side: A4 Printable Document View */}
        <div 
          className="print-proposal-area"
          style={{ 
            background: '#ffffff', 
            borderRadius: '12px', 
            padding: '40px', 
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            position: 'relative'
          }}
        >
          {/* Document Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0284c7', paddingBottom: '20px', marginBottom: '24px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#0284c7', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>
                  H
                </div>
                <div>
                  <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                    HYPERINFOSOFT
                  </h1>
                  <span style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 700, letterSpacing: '0.05em' }}>
                    ENTERPRISE SOFTWARE & ERP SYSTEMS
                  </span>
                </div>
              </div>
              <p style={{ margin: '8px 0 0', fontSize: '0.78rem', color: '#64748b', lineHeight: 1.4 }}>
                HQ: Software Technology Park, Indore (M.P.) India<br />
                Web: www.hyperinfosoft.com | GSTIN: 23AABCH8901D1ZZ
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ 
                display: 'inline-block', 
                background: '#eff6ff', 
                color: '#1d4ed8', 
                border: '1px solid #bfdbfe', 
                fontWeight: 700, 
                fontSize: '0.8rem', 
                padding: '4px 12px', 
                borderRadius: '6px',
                marginBottom: '8px'
              }}>
                COMMERCIAL PROPOSAL
              </div>
              <div style={{ fontSize: '0.85rem', color: '#334155', fontWeight: 600 }}>
                Ref No: HIS-PR-{new Date().getFullYear()}-{Math.floor(1000 + (basePrice % 8999))}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Date: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#dc2626', fontWeight: 500, marginTop: '2px' }}>
                Validity: {validDays} Days
              </div>
            </div>
          </div>

          {/* Client Info Grid */}
          <div style={{ 
            background: '#f8fafc', 
            borderRadius: '8px', 
            padding: '16px', 
            border: '1px solid #e2e8f0', 
            marginBottom: '28px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
                Proposal Prepared For:
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                {clientName || 'Valued Client'}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 500 }}>
                {companyName || 'Business Organization'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
                {clientPhone && `Phone: +91 ${clientPhone} | `}{clientEmail && `Email: ${clientEmail}`}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
                Proposed Deployment:
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0284c7' }}>
                {currentProd?.name}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                Architecture: {licenseType} ({userCount} User Concurrent Seats)
              </div>
              <div style={{ fontSize: '0.82rem', color: '#16a34a', fontWeight: 600, marginTop: '2px' }}>
                Standard Warranty: 12 Months Support & Cloud Backups
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1' }}>
                <th style={{ textAlign: 'left', padding: '10px 12px', fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>#</th>
                <th style={{ textAlign: 'left', padding: '10px 12px', fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>MODULE / SERVICE DESCRIPTION</th>
                <th style={{ textAlign: 'center', padding: '10px 12px', fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>TYPE</th>
                <th style={{ textAlign: 'right', padding: '10px 12px', fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>AMOUNT (₹)</th>
              </tr>
            </thead>
            <tbody>
              {/* Main Product */}
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '12px', fontSize: '0.85rem', color: '#64748b' }}>1</td>
                <td style={{ padding: '12px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.92rem' }}>{currentProd?.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
                    Includes Core Accounting, Inventory, Invoicing, Reports & Multi-device Access
                  </div>
                </td>
                <td style={{ padding: '12px', textAlign: 'center', fontSize: '0.8rem', color: '#475569' }}>
                  License
                </td>
                <td style={{ padding: '12px', textAlign: 'right', fontWeight: 600, color: '#0f172a', fontSize: '0.92rem' }}>
                  ₹{Number(basePrice).toLocaleString('en-IN')}
                </td>
              </tr>

              {/* Custom Addons */}
              {customItems.map((item, idx) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '12px', fontSize: '0.85rem', color: '#64748b' }}>{idx + 2}</td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ fontWeight: 500, color: '#1e293b', fontSize: '0.88rem' }}>{item.name || 'Custom Professional Service'}</div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', fontSize: '0.8rem', color: '#475569' }}>
                    Services
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right', fontWeight: 500, color: '#1e293b', fontSize: '0.88rem' }}>
                    ₹{Number(item.amount || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals Summary */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '28px' }}>
            <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#475569' }}>
                <span>Subtotal:</span>
                <span>₹{subtotalBeforeDiscount.toLocaleString('en-IN')}</span>
              </div>

              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#16a34a' }}>
                  <span>Special Discount ({discountPercent}%):</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              {includeGst && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#475569' }}>
                  <span>GST @ 18%:</span>
                  <span>₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                fontSize: '1.15rem', 
                fontWeight: 800, 
                color: '#0f172a',
                borderTop: '2px solid #0284c7',
                paddingTop: '8px',
                marginTop: '4px'
              }}>
                <span>Total Investment:</span>
                <span style={{ color: '#0284c7' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              {includeAmc && (
                <div style={{ fontSize: '0.78rem', color: '#64748b', textAlign: 'right', marginTop: '4px' }}>
                  *Annual Maintenance (AMC from 2nd year): ₹{amcAmount.toLocaleString('en-IN')}/year
                </div>
              )}
            </div>
          </div>

          {/* Terms & Payment Conditions */}
          <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                Terms & Conditions:
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                {notes}
              </div>
            </div>

            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
              <div style={{ width: '140px', borderBottom: '1px solid #94a3b8', marginBottom: '6px' }}></div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                Authorized Signatory
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                HyperInfoSoft Solutions
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Print Specific CSS */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-proposal-area, .print-proposal-area * {
            visibility: visible;
          }
          .print-proposal-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            box-shadow: none !important;
            padding: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
