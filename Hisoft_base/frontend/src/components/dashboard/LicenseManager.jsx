import React, { useState, useEffect } from 'react';
import { 
  Key, ShieldCheck, Plus, Copy, Download, Send, CheckCircle, 
  AlertCircle, Clock, Search, RefreshCw, XCircle, User, Laptop, Sparkles, Filter 
} from 'lucide-react';
import { products } from '../../data/products.js';

export default function LicenseManager() {
  const defaultLicenses = [
    {
      id: 'LIC-1001',
      key: 'HS-GRM-2026-8F2A-94B1-CE07',
      clientName: 'Ramesh Agrawal',
      companyName: 'Agrawal Garments Pvt Ltd',
      phone: '9826012345',
      productName: 'Hisoft Garment Simple ERP',
      licenseType: 'Standard Multi-User (1 Year)',
      usersAllowed: 5,
      hardwareId: 'HW-IND-9942-881B',
      issuedDate: '2026-01-15',
      expiryDate: '2027-01-15',
      status: 'active'
    },
    {
      id: 'LIC-1002',
      key: 'HS-PHR-2026-3C7D-55E2-A9F0',
      clientName: 'Dr. Suresh Sharma',
      companyName: 'City Pharma Distributors',
      phone: '9425098765',
      productName: 'Hisoft Pharma ERP',
      licenseType: 'Standard Multi-User (1 Year)',
      usersAllowed: 8,
      hardwareId: 'HW-BPL-7731-002C',
      issuedDate: '2026-02-10',
      expiryDate: '2026-10-15',
      status: 'expiring'
    },
    {
      id: 'LIC-1003',
      key: 'HS-TRP-2025-11B8-44A9-D3E1',
      clientName: 'Vikram Patel',
      companyName: 'Patel Logistics & Fleet Hub',
      phone: '9893044556',
      productName: 'Hisoft Transport ERP',
      licenseType: 'Lifetime Enterprise',
      usersAllowed: 15,
      hardwareId: 'HW-SRT-5519-338A',
      issuedDate: '2025-08-01',
      expiryDate: '2099-12-31',
      status: 'active'
    },
    {
      id: 'LIC-1004',
      key: 'HS-RET-2026-7A1C-99E3-F552',
      clientName: 'Anil Gupta',
      companyName: 'Gupta Super Retail',
      phone: '9755011223',
      productName: 'Retail & Multi-Branch POS',
      licenseType: '30-Day Evaluation Trial',
      usersAllowed: 2,
      hardwareId: 'HW-IND-1102-449X',
      issuedDate: '2026-08-01',
      expiryDate: '2026-08-31',
      status: 'expired'
    }
  ];

  const [licenses, setLicenses] = useState(() => {
    const saved = localStorage.getItem('hisoft_licenses');
    return saved ? JSON.parse(saved) : defaultLicenses;
  });

  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [copiedKey, setCopiedKey] = useState(null);

  // New License Form State
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.name || 'Hisoft Garment Simple ERP');
  const [licenseType, setLicenseType] = useState('Standard Multi-User (1 Year)');
  const [usersAllowed, setUsersAllowed] = useState(5);
  const [hardwareId, setHardwareId] = useState('');

  useEffect(() => {
    localStorage.setItem('hisoft_licenses', JSON.stringify(licenses));
  }, [licenses]);

  const generateLicenseKey = (prodName) => {
    const code = prodName.includes('Garment') ? 'GRM' : prodName.includes('Pharma') ? 'PHR' : prodName.includes('Transport') ? 'TRP' : 'ERP';
    const year = new Date().getFullYear();
    const hex = () => Math.random().toString(16).substring(2, 6).toUpperCase();
    return `HS-${code}-${year}-${hex()}-${hex()}-${hex()}`;
  };

  const handleCreateLicense = (e) => {
    e.preventDefault();
    if (!companyName.trim()) return;

    const newKey = generateLicenseKey(selectedProduct);
    const today = new Date();
    let expiry = new Date();
    
    if (licenseType.includes('30-Day')) {
      expiry.setDate(today.getDate() + 30);
    } else if (licenseType.includes('Lifetime')) {
      expiry.setFullYear(today.getFullYear() + 75);
    } else {
      expiry.setFullYear(today.getFullYear() + 1);
    }

    const newLicense = {
      id: `LIC-${1000 + licenses.length + 1}`,
      key: newKey,
      clientName: clientName || companyName,
      companyName,
      phone: phone || '',
      productName: selectedProduct,
      licenseType,
      usersAllowed: Number(usersAllowed),
      hardwareId: hardwareId || `HW-AUTO-${Math.floor(1000 + Math.random() * 9000)}`,
      issuedDate: today.toISOString().slice(0, 10),
      expiryDate: expiry.toISOString().slice(0, 10),
      status: 'active'
    };

    setLicenses([newLicense, ...licenses]);
    setShowModal(false);
    
    // Reset
    setClientName('');
    setCompanyName('');
    setPhone('');
    setHardwareId('');
  };

  const handleCopyKey = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadLicenseFile = (lic) => {
    const content = JSON.stringify({
      product: lic.productName,
      license_key: lic.key,
      licensee: lic.companyName,
      contact: lic.clientName,
      user_seats: lic.usersAllowed,
      hardware_bound_id: lic.hardwareId,
      issued: lic.issuedDate,
      valid_until: lic.expiryDate,
      signature: 'HYPERINFOSOFT-RSA-VERIFIED-AUTH-TOKEN'
    }, null, 2);

    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lic.companyName.replace(/\s+/g, '_')}_License.key`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleWhatsAppSend = (lic) => {
    const text = `*HYPERINFOSOFT - OFFICIAL SOFTWARE ACTIVATION*%0A` +
      `------------------------------------%0A` +
      `*Client:* ${lic.companyName}%0A` +
      `*Product:* ${lic.productName}%0A` +
      `*Users Allowed:* ${lic.usersAllowed} Concurrent Seats%0A` +
      `*License Key:* \`${lic.key}\`%0A` +
      `*Valid Until:* ${lic.expiryDate}%0A` +
      `*Hardware Lock:* ${lic.hardwareId}%0A` +
      `------------------------------------%0A` +
      `Please paste this key into your Software Activation Window.%0A` +
      `For installation support, call: +91 94240-72730`;

    const phoneClean = lic.phone.replace(/\D/g, '');
    const url = phoneClean ? `https://wa.me/91${phoneClean}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank');
  };

  const handleExtendValidity = (id) => {
    setLicenses(licenses.map(lic => {
      if (lic.id === id) {
        const curr = new Date(lic.expiryDate);
        curr.setFullYear(curr.getFullYear() + 1);
        return { ...lic, expiryDate: curr.toISOString().slice(0, 10), status: 'active' };
      }
      return lic;
    }));
  };

  const handleToggleStatus = (id) => {
    setLicenses(licenses.map(lic => {
      if (lic.id === id) {
        return { ...lic, status: lic.status === 'revoked' ? 'active' : 'revoked' };
      }
      return lic;
    }));
  };

  const filteredLicenses = licenses.filter(lic => {
    const matchesSearch = 
      lic.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lic.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lic.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lic.productName.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterStatus === 'all') return matchesSearch;
    return matchesSearch && lic.status === filterStatus;
  });

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: 'calc(100vh - 120px)' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px',
        background: '#ffffff',
        padding: '20px 24px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', 
            color: '#fff', 
            padding: '10px', 
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(124, 58, 237, 0.3)'
          }}>
            <Key size={24} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#0f172a', fontWeight: 700 }}>
              Client License & Activation Vault
            </h2>
            <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
              Issue offline desktop license keys, machine hardware binding & track AMC expirations.
            </p>
          </div>
        </div>

        <button 
          onClick={() => setShowModal(true)}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '10px 20px', 
            background: '#7c3aed', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.9rem',
            boxShadow: '0 2px 6px rgba(124, 58, 237, 0.35)'
          }}
        >
          <Plus size={18} /> Issue New License Key
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '18px', marginBottom: '24px' }}>
        <div style={{ background: '#fff', padding: '18px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>TOTAL ISSUED KEYS</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>{licenses.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#7c3aed', marginTop: '2px' }}>Garment, Pharma & Transport</div>
        </div>

        <div style={{ background: '#fff', padding: '18px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>ACTIVE LICENSES</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#16a34a', marginTop: '4px' }}>
            {licenses.filter(l => l.status === 'active').length}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '2px' }}>● Running without errors</div>
        </div>

        <div style={{ background: '#fff', padding: '18px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>EXPIRING SOON (AMC DUE)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#d97706', marginTop: '4px' }}>
            {licenses.filter(l => l.status === 'expiring').length}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#d97706', marginTop: '2px' }}>Requires renewal call</div>
        </div>

        <div style={{ background: '#fff', padding: '18px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>EXPIRED / REVOKED</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ef4444', marginTop: '4px' }}>
            {licenses.filter(l => l.status === 'expired' || l.status === 'revoked').length}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '2px' }}>Renewal pending</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        background: '#fff', 
        padding: '14px 20px', 
        borderRadius: '10px', 
        border: '1px solid #e2e8f0', 
        marginBottom: '20px' 
      }}>
        <div style={{ position: 'relative', width: '340px' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '11px', color: '#94a3b8' }} />
          <input 
            type="text" 
            placeholder="Search by client, company or license key..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '8px 12px 8px 36px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>Filter:</span>
          {['all', 'active', 'expiring', 'expired', 'revoked'].map(st => (
            <button 
              key={st}
              onClick={() => setFilterStatus(st)}
              style={{ 
                padding: '6px 12px', 
                borderRadius: '6px', 
                border: filterStatus === st ? '1px solid #7c3aed' : '1px solid #e2e8f0',
                background: filterStatus === st ? '#f5f3ff' : '#fff',
                color: filterStatus === st ? '#7c3aed' : '#64748b',
                fontWeight: 600,
                fontSize: '0.78rem',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Licenses Table */}
      <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ padding: '14px 18px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>CLIENT & FIRM</th>
              <th style={{ padding: '14px 18px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>PRODUCT & EDITION</th>
              <th style={{ padding: '14px 18px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>ACTIVATION KEY</th>
              <th style={{ padding: '14px 18px', textAlign: 'center', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>USERS</th>
              <th style={{ padding: '14px 18px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>EXPIRATION</th>
              <th style={{ padding: '14px 18px', textAlign: 'center', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>STATUS</th>
              <th style={{ padding: '14px 18px', textAlign: 'right', fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredLicenses.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                  No matching licenses found.
                </td>
              </tr>
            ) : (
              filteredLicenses.map(lic => (
                <tr key={lic.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>{lic.companyName}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', gap: '8px', marginTop: '2px' }}>
                      <span>{lic.clientName}</span>
                      {lic.phone && <span>• +91 {lic.phone}</span>}
                    </div>
                  </td>

                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '0.88rem' }}>{lic.productName}</div>
                    <div style={{ fontSize: '0.76rem', color: '#7c3aed', fontWeight: 500 }}>{lic.licenseType}</div>
                  </td>

                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <code style={{ 
                        background: '#f1f5f9', 
                        padding: '4px 8px', 
                        borderRadius: '6px', 
                        fontSize: '0.82rem', 
                        color: '#0f172a',
                        fontWeight: 600,
                        letterSpacing: '0.04em'
                      }}>
                        {lic.key}
                      </code>
                      <button 
                        onClick={() => handleCopyKey(lic.key)}
                        title="Copy Key"
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: copiedKey === lic.key ? '#16a34a' : '#64748b' }}
                      >
                        {copiedKey === lic.key ? <CheckCircle size={15} /> : <Copy size={15} />}
                      </button>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '3px' }}>
                      Lock: {lic.hardwareId}
                    </div>
                  </td>

                  <td style={{ padding: '14px 18px', textAlign: 'center', fontWeight: 700, color: '#0f172a' }}>
                    {lic.usersAllowed}
                  </td>

                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>{lic.expiryDate}</div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Issued: {lic.issuedDate}</div>
                  </td>

                  <td style={{ padding: '14px 18px', textAlign: 'center' }}>
                    <span style={{ 
                      display: 'inline-block',
                      padding: '3px 10px', 
                      borderRadius: '20px', 
                      fontSize: '0.72rem', 
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      background: lic.status === 'active' ? '#dcfce7' : lic.status === 'expiring' ? '#fef3c7' : '#fee2e2',
                      color: lic.status === 'active' ? '#16a34a' : lic.status === 'expiring' ? '#d97706' : '#ef4444'
                    }}>
                      {lic.status}
                    </span>
                  </td>

                  <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button 
                        onClick={() => handleWhatsAppSend(lic)}
                        title="Send Key to WhatsApp"
                        style={{ background: '#dcfce7', border: 'none', color: '#16a34a', padding: '6px 8px', borderRadius: '6px', cursor: 'pointer' }}
                      >
                        <Send size={14} />
                      </button>

                      <button 
                        onClick={() => handleDownloadLicenseFile(lic)}
                        title="Download .key File"
                        style={{ background: '#f1f5f9', border: 'none', color: '#475569', padding: '6px 8px', borderRadius: '6px', cursor: 'pointer' }}
                      >
                        <Download size={14} />
                      </button>

                      <button 
                        onClick={() => handleExtendValidity(lic.id)}
                        title="Extend AMC (+1 Year)"
                        style={{ background: '#eff6ff', border: 'none', color: '#2563eb', padding: '6px 8px', borderRadius: '6px', cursor: 'pointer' }}
                      >
                        <RefreshCw size={14} />
                      </button>

                      <button 
                        onClick={() => handleToggleStatus(lic.id)}
                        title={lic.status === 'revoked' ? 'Restore License' : 'Revoke License'}
                        style={{ background: '#fee2e2', border: 'none', color: '#ef4444', padding: '6px 8px', borderRadius: '6px', cursor: 'pointer' }}
                      >
                        <XCircle size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Issue License Modal */}
      {showModal && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'rgba(0,0,0,0.5)', zIndex: 1000, 
          display: 'flex', alignItems: 'center', justifyContent: 'center' 
        }}>
          <div style={{ 
            background: '#fff', width: '100%', maxWidth: '560px', borderRadius: '16px', 
            padding: '28px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' 
          }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem', color: '#0f172a', fontWeight: 700 }}>
              Issue Software License Key
            </h3>
            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.85rem' }}>
              Create an official activation key bound to client hardware and user limits.
            </p>

            <form onSubmit={handleCreateLicense} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                  Company / Firm Name *
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Agrawal Garments Ltd"
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                    Contact Person
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Ramesh Agrawal"
                    value={clientName}
                    onChange={e => setClientName(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                    WhatsApp Phone
                  </label>
                  <input 
                    type="text" 
                    placeholder="98260XXXXX"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                  Software Product
                </label>
                <select 
                  value={selectedProduct}
                  onChange={e => setSelectedProduct(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#fff' }}
                >
                  {products.map(p => (
                    <option key={p.id} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                    License Term
                  </label>
                  <select 
                    value={licenseType}
                    onChange={e => setLicenseType(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#fff' }}
                  >
                    <option value="Standard Multi-User (1 Year)">Standard Multi-User (1 Year)</option>
                    <option value="30-Day Evaluation Trial">30-Day Evaluation Trial</option>
                    <option value="Lifetime Enterprise">Lifetime Enterprise</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                    User Seats
                  </label>
                  <input 
                    type="number" 
                    min="1"
                    value={usersAllowed}
                    onChange={e => setUsersAllowed(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                  Hardware / Machine ID (Optional)
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. HW-IND-9942-881B (leave blank to auto-generate)"
                  value={hardwareId}
                  onChange={e => setHardwareId(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: '9px 18px', border: '1px solid #cbd5e1', background: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{ padding: '9px 20px', background: '#7c3aed', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                >
                  Generate & Activate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
