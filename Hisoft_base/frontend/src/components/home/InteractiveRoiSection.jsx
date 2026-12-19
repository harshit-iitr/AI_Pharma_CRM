import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, TrendingUp, Clock, DollarSign, ShieldCheck, 
  Send, Sparkles, ArrowRight, CheckCircle2, Phone 
} from 'lucide-react';

export default function InteractiveRoiSection({ navigate }) {
  const [industry, setIndustry] = useState('garment');
  const [dailyVolume, setDailyVolume] = useState(60);
  const [staffCount, setStaffCount] = useState(3);
  const [phone, setPhone] = useState('');

  // Industry configs
  const industryConfigs = {
    garment: {
      name: 'Garment & Textile ERP',
      shortName: 'Garment ERP',
      icon: '👗',
      baseCost: 48000,
      highlights: 'Cutting bundle tracking, barcode roll management, multi-godown fabric stock.'
    },
    pharma: {
      name: 'Pharmaceutical ERP',
      shortName: 'Pharmaceutical ERP',
      icon: '💊',
      baseCost: 42000,
      highlights: 'Batch expiry tracking, drug wholesale billing, near-expiry return notes.'
    },
    transport: {
      name: 'Logistics & Transport ERP',
      shortName: 'Logistics ERP',
      icon: '🚚',
      baseCost: 55000,
      highlights: 'LR / Bilty generation, freight costing, trip sheets & fleet maintenance.'
    },
    retail: {
      name: 'Retail & Multi-Branch POS',
      shortName: 'Retail ERP',
      icon: '🛒',
      baseCost: 35000,
      highlights: 'Fast thermal POS billing, barcode scanner, multi-counter cash drawer reconciliation.'
    }
  };

  const curr = industryConfigs[industry] || industryConfigs.garment;

  // Calculation Logic
  const hoursSavedPerMonth = Math.round(staffCount * 3.5 * 26 * 0.65); // 65% routine automation
  const laborSavings = Math.round(hoursSavedPerMonth * 85); // average billing labor cost rate
  const wastePrevention = Math.round(dailyVolume * 26 * 14); // leakage & error reduction
  const totalMonthlyBenefit = laborSavings + wastePrevention;
  const annualBenefit = totalMonthlyBenefit * 12;
  const paybackMonths = (curr.baseCost / Math.max(totalMonthlyBenefit, 1)).toFixed(1);

  const handleWhatsAppQuote = (e) => {
    e.preventDefault();
    const text = `*Hi HyperInfoSoft Team!*%0A%0A` +
      `I checked your *ERP ROI Calculator* on your website and would like a detailed proposal:%0A` +
      `---------------------------------------%0A` +
      `• *Industry:* ${curr.name}%0A` +
      `• *Daily Transactions:* ${dailyVolume} orders/day%0A` +
      `• *Team Size:* ${staffCount} users%0A` +
      `• *Estimated Monthly Savings:* ₹${totalMonthlyBenefit.toLocaleString('en-IN')}%0A` +
      `• *My WhatsApp:* ${phone || 'Please call me'}%0A` +
      `---------------------------------------%0A` +
      `Please send me your software demo link and quotation.`;

    const phoneClean = phone.replace(/\D/g, '');
    const url = phoneClean 
      ? `https://wa.me/919424072730?text=${text}`
      : `https://wa.me/919424072730?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <section style={{ 
      padding: '44px 0 52px', 
      background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ maxWidth: '1020px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 28px' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '6px', 
            background: '#e0f2fe', 
            color: '#0284c7', 
            padding: '4px 14px', 
            borderRadius: '9999px', 
            fontSize: '0.72rem', 
            fontWeight: 800,
            letterSpacing: '0.04em',
            marginBottom: '10px' 
          }}>
            <Sparkles size={13} /> INTERACTIVE ERP SAVINGS ESTIMATOR
          </div>

          <h2 style={{ 
            fontSize: 'clamp(1.65rem, 2.5vw, 2.05rem)', 
            fontWeight: 900, 
            color: '#0b2341', 
            margin: '0 0 8px', 
            letterSpacing: '-0.02em',
            lineHeight: 1.25
          }}>
            Calculate Your ROI &amp; Monthly Savings with <span style={{ color: '#0284c7' }}>HiSoft ERP</span>
          </h2>

          <p style={{ fontSize: '0.88rem', color: '#556980', margin: 0, lineHeight: 1.5 }}>
            Adjust your business volume below to see how our industry-specific software eliminates manual paperwork, prevents stock errors, and pays for itself in weeks.
          </p>
        </div>

        {/* Main Calculator Card (Compact & Sleek) */}
        <div style={{ 
          background: '#ffffff', 
          borderRadius: '22px', 
          boxShadow: '0 16px 40px -12px rgba(12, 40, 70, 0.08), 0 0 0 1px rgba(12, 40, 70, 0.05)',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'
        }}>
          
          {/* Left Controls (Compact White Panel) */}
          <div style={{ padding: '30px 30px', borderRight: '1px solid #eef5fb' }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', color: '#082542', fontWeight: 800 }}>
              1. Choose Your Industry
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: '0.8rem', color: '#556980' }}>
              We build specialized solutions tailored to your operational workflows.
            </p>

            {/* Industry Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '24px' }}>
              {Object.entries(industryConfigs).map(([key, val]) => {
                const isSelected = industry === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setIndustry(key)}
                    style={{
                      padding: '9px 12px',
                      borderRadius: '12px',
                      border: isSelected ? '2px solid #0070ba' : '1px solid #ddecfa',
                      background: isSelected ? '#f0f8ff' : '#f4faff',
                      color: isSelected ? '#082542' : '#1e3a5a',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: isSelected ? '0 3px 10px rgba(0, 112, 186, 0.12)' : 'none'
                    }}
                  >
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '7px',
                      backgroundColor: isSelected ? '#0070ba' : '#bce4f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.95rem',
                      flexShrink: 0,
                      transition: 'background-color 0.2s ease'
                    }}>
                      {val.icon}
                    </div>
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {val.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', color: '#082542', fontWeight: 800 }}>
              2. Your Operation Scale
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: '0.8rem', color: '#556980' }}>
              Slide to approximate your daily workflow.
            </p>

            {/* Slider 1 */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.82rem', color: '#082542', fontWeight: 700 }}>Daily Invoices / Bilties / Orders:</span>
                <span style={{ fontSize: '0.95rem', color: '#0070ba', fontWeight: 900 }}>{dailyVolume} / day</span>
              </div>
              <input 
                type="range" min="15" max="300" step="5"
                value={dailyVolume}
                onChange={e => setDailyVolume(Number(e.target.value))}
                style={{ 
                  width: '100%', 
                  accentColor: '#0070ba', 
                  cursor: 'pointer',
                  height: '5px',
                  borderRadius: '5px'
                }}
              />
            </div>

            {/* Slider 2 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.82rem', color: '#082542', fontWeight: 700 }}>Staff Handling Data &amp; Accounts:</span>
                <span style={{ fontSize: '0.95rem', color: '#0070ba', fontWeight: 900 }}>{staffCount} Persons</span>
              </div>
              <input 
                type="range" min="1" max="15" step="1"
                value={staffCount}
                onChange={e => setStaffCount(Number(e.target.value))}
                style={{ 
                  width: '100%', 
                  accentColor: '#0070ba', 
                  cursor: 'pointer',
                  height: '5px',
                  borderRadius: '5px'
                }}
              />
            </div>

            {/* Product Highlight Box */}
            <div style={{ 
              background: '#f4faff', 
              padding: '12px 16px', 
              borderRadius: '12px', 
              border: '1px solid #ddecfa' 
            }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#4a6b8c', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Selected Engine Feature
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#082542', margin: '2px 0 2px' }}>
                {curr.name}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#556980', lineHeight: 1.4 }}>
                {curr.highlights}
              </div>
            </div>
          </div>

          {/* Right Live Results & Lead Capture (Compact Light Sky-Blue Panel) */}
          <div style={{ 
            background: 'linear-gradient(145deg, #cdeafb 0%, #b8e1f7 100%)', 
            padding: '30px 30px', 
            color: '#082542',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              {/* Header Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <span style={{ 
                  background: '#082542', 
                  color: '#ffffff', 
                  padding: '4px 12px', 
                  borderRadius: '9999px', 
                  fontSize: '0.68rem', 
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}>
                  ESTIMATED SAVINGS OVERVIEW
                </span>
                <span style={{ fontSize: '0.75rem', color: '#1a4970', fontWeight: 600 }}>
                  Real-time Analysis
                </span>
              </div>

              {/* Big Monthly Savings */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '0.74rem', color: '#1a4970', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 800 }}>
                  Net Monthly Benefit to Your Business
                </div>
                <div style={{ fontSize: 'clamp(2.0rem, 2.6vw, 2.45rem)', fontWeight: 900, color: '#06406b', lineHeight: 1.1, margin: '6px 0' }}>
                  ₹{totalMonthlyBenefit.toLocaleString('en-IN')}
                  <span style={{ fontSize: '1.0rem', color: '#2b577e', fontWeight: 600 }}> / month</span>
                </div>
                <div style={{ fontSize: '0.86rem', color: '#1d466b', fontWeight: 600 }}>
                  Annual Impact: <strong style={{ color: '#086940', fontWeight: 900 }}>₹{annualBenefit.toLocaleString('en-IN')} / year</strong>
                </div>
              </div>

              {/* 3 Metric Cards (White Cards) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '20px' }}>
                <div style={{ 
                  background: '#ffffff', 
                  padding: '12px 10px', 
                  borderRadius: '12px',
                  boxShadow: '0 3px 12px -2px rgba(10, 60, 95, 0.05)'
                }}>
                  <div style={{ fontSize: '0.64rem', color: '#5a7894', fontWeight: 800, letterSpacing: '0.04em' }}>HOURS SAVED</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#082542', margin: '2px 0 1px' }}>~{hoursSavedPerMonth}h</div>
                  <div style={{ fontSize: '0.68rem', color: '#4a6c8a', fontWeight: 600 }}>per month</div>
                </div>

                <div style={{ 
                  background: '#ffffff', 
                  padding: '12px 10px', 
                  borderRadius: '12px',
                  boxShadow: '0 3px 12px -2px rgba(10, 60, 95, 0.05)'
                }}>
                  <div style={{ fontSize: '0.64rem', color: '#5a7894', fontWeight: 800, letterSpacing: '0.04em' }}>PAYBACK TIME</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#082542', margin: '2px 0 1px' }}>{paybackMonths} Mo</div>
                  <div style={{ fontSize: '0.68rem', color: '#4a6c8a', fontWeight: 600 }}>100% recovered</div>
                </div>

                <div style={{ 
                  background: '#ffffff', 
                  padding: '12px 10px', 
                  borderRadius: '12px',
                  boxShadow: '0 3px 12px -2px rgba(10, 60, 95, 0.05)'
                }}>
                  <div style={{ fontSize: '0.64rem', color: '#5a7894', fontWeight: 800, letterSpacing: '0.04em' }}>ACCURACY</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#082542', margin: '2px 0 1px' }}>99.2%</div>
                  <div style={{ fontSize: '0.68rem', color: '#4a6c8a', fontWeight: 600 }}>error reduction</div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Lead Capture Box (Compact White Container) */}
            <form onSubmit={handleWhatsAppQuote} style={{ 
              background: '#ffffff', 
              borderRadius: '14px', 
              padding: '16px 18px', 
              boxShadow: '0 6px 20px -4px rgba(10, 60, 95, 0.07)' 
            }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#082542', marginBottom: '4px' }}>
                Get Complete Proposal &amp; ROI Report on WhatsApp
              </div>
              <div style={{ fontSize: '0.74rem', color: '#506b85', marginBottom: '10px', lineHeight: 1.4 }}>
                Receive customized modules list, pricing break-up &amp; free demo link.
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input 
                  type="text" 
                  placeholder="Enter your WhatsApp number..."
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  style={{ 
                    flex: '1 1 180px', 
                    padding: '9px 13px', 
                    borderRadius: '8px', 
                    border: '1.5px solid #d2e8f7', 
                    background: '#f4faff', 
                    color: '#082542', 
                    outline: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600
                  }}
                />
                <button 
                  type="submit"
                  style={{ 
                    padding: '9px 16px', 
                    background: '#16a34a', 
                    border: 'none', 
                    borderRadius: '8px', 
                    color: '#ffffff', 
                    fontWeight: 800, 
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 3px 10px rgba(22, 163, 74, 0.25)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#15803d'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = '#16a34a'}
                >
                  <Send size={13} /> Get on WhatsApp
                </button>
              </div>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
