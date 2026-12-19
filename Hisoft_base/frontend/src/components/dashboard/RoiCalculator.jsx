import React, { useState } from 'react';
import { 
  Calculator, TrendingUp, Clock, DollarSign, ShieldAlert, Send, Printer, 
  Sparkles, CheckCircle2, ArrowRight, Building, Users 
} from 'lucide-react';

export default function RoiCalculator() {
  const [industry, setIndustry] = useState('garment');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  
  // Sliders
  const [dailyVolume, setDailyVolume] = useState(60); // orders / bilties / bills
  const [staffCount, setStaffCount] = useState(3);
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [avgSalary, setAvgSalary] = useState(18000);
  const [softwareCost, setSoftwareCost] = useState(45000);

  // Industry presets
  const handleIndustryChange = (val) => {
    setIndustry(val);
    if (val === 'garment') {
      setDailyVolume(75);
      setSoftwareCost(48000);
    } else if (val === 'pharma') {
      setDailyVolume(120);
      setSoftwareCost(42000);
    } else if (val === 'transport') {
      setDailyVolume(40);
      setSoftwareCost(55000);
    } else {
      setDailyVolume(90);
      setSoftwareCost(35000);
    }
  };

  // Calculations
  // Manual hours spent per month across staff
  const totalManualHoursPerMonth = staffCount * hoursPerDay * 26;
  // Software automates ~70% of routine billing/stock data entry
  const hoursSavedPerMonth = Math.round(totalManualHoursPerMonth * 0.70);
  
  // Cost of labor per hour
  const hourlyRate = avgSalary / (26 * 8);
  const laborSavingsPerMonth = Math.round(hoursSavedPerMonth * hourlyRate);
  
  // Estimated error prevention savings (misplaced rolls, expired stock, wrong billing)
  const errorSavingsPerMonth = Math.round(dailyVolume * 26 * 15);
  
  const totalMonthlySavings = laborSavingsPerMonth + errorSavingsPerMonth;
  const annualSavings = totalMonthlySavings * 12;
  
  // Payback period in months
  const paybackMonths = (softwareCost / Math.max(totalMonthlySavings, 1)).toFixed(1);

  const handleWhatsAppShare = () => {
    const text = `*HYPERINFOSOFT - ERP ROI & COST BENEFIT ANALYSIS*%0A` +
      `---------------------------------------%0A` +
      (clientName ? `*Prepared for:* ${clientName}%0A` : '') +
      `*Industry Focus:* ${industry.toUpperCase()} ERP%0A` +
      `*Daily Operations:* ${dailyVolume} Transactions/Day%0A` +
      `*Staff Automated:* ${staffCount} Persons%0A` +
      `---------------------------------------%0A` +
      `⏱️ *Time Saved:* ~${hoursSavedPerMonth} Hours / Month%0A` +
      `💰 *Labor & Efficiency Savings:* ₹${laborSavingsPerMonth.toLocaleString('en-IN')} / Mo%0A` +
      `🛡️ *Billing & Leakage Prevention:* ₹${errorSavingsPerMonth.toLocaleString('en-IN')} / Mo%0A` +
      `🔥 *TOTAL ESTIMATED SAVINGS:* *₹${totalMonthlySavings.toLocaleString('en-IN')} / Month*%0A` +
      `📈 *Annual Business Benefit:* *₹${annualSavings.toLocaleString('en-IN')} / Year*%0A` +
      `⚡ *Investment Payback Time:* *Just ${paybackMonths} Months!*%0A` +
      `---------------------------------------%0A` +
      `Software Investment: ₹${softwareCost.toLocaleString('en-IN')} (One-time)%0A` +
      `Want to see a 15-min live demo? Call/WhatsApp: +91 94240-72730`;

    const phoneClean = clientPhone.replace(/\D/g, '');
    const url = phoneClean ? `https://wa.me/91${phoneClean}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank');
  };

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
            background: 'linear-gradient(135deg, #f59e0b, #d97706)', 
            color: '#fff', 
            padding: '10px', 
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(245, 158, 11, 0.35)'
          }}>
            <Calculator size={24} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#0f172a', fontWeight: 700 }}>
              Interactive ERP ROI & Business Savings Calculator
            </h2>
            <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
              Demonstrate tangible time & money savings to Garment, Pharma & Transport prospects.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => window.print()}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '6px', 
              padding: '9px 16px', background: '#fff', border: '1px solid #cbd5e1', 
              borderRadius: '8px', color: '#334155', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer' 
            }}
          >
            <Printer size={16} /> Print Sheet
          </button>

          <button 
            onClick={handleWhatsAppShare}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '6px', 
              padding: '9px 18px', background: '#22c55e', border: 'none', 
              borderRadius: '8px', color: '#fff', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(34, 197, 94, 0.3)'
            }}
          >
            <Send size={16} /> Send to Client on WhatsApp
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '460px 1fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Inputs Card */}
        <div style={{ background: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: '1.05rem', color: '#0f172a', fontWeight: 700 }}>
            1. Select Industry & Client Details
          </h3>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            {[
              { id: 'garment', label: '👗 Garment' },
              { id: 'pharma', label: '💊 Pharma' },
              { id: 'transport', label: '🚚 Transport' },
              { id: 'retail', label: '🛒 Retail' }
            ].map(ind => (
              <button
                key={ind.id}
                onClick={() => handleIndustryChange(ind.id)}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: industry === ind.id ? '2px solid #0284c7' : '1px solid #e2e8f0',
                  background: industry === ind.id ? '#eff6ff' : '#f8fafc',
                  color: industry === ind.id ? '#0284c7' : '#475569',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                {ind.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                Client Name (Optional)
              </label>
              <input 
                type="text" 
                placeholder="e.g. Ramesh Agrawal"
                value={clientName}
                onChange={e => setClientName(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                WhatsApp Phone
              </label>
              <input 
                type="text" 
                placeholder="98260XXXXX"
                value={clientPhone}
                onChange={e => setClientPhone(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
              />
            </div>
          </div>

          <h3 style={{ margin: '0 0 16px', fontSize: '1.05rem', color: '#0f172a', fontWeight: 700 }}>
            2. Business Workflow Parameters
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Slider 1 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.84rem', color: '#334155', fontWeight: 600 }}>Daily Transactions (Orders / Bilties)</span>
                <span style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: 700 }}>{dailyVolume} / day</span>
              </div>
              <input 
                type="range" min="10" max="300" step="5"
                value={dailyVolume} 
                onChange={e => setDailyVolume(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0284c7' }}
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.84rem', color: '#334155', fontWeight: 600 }}>Accounts & Billing Staff</span>
                <span style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: 700 }}>{staffCount} Persons</span>
              </div>
              <input 
                type="range" min="1" max="15" step="1"
                value={staffCount} 
                onChange={e => setStaffCount(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0284c7' }}
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.84rem', color: '#334155', fontWeight: 600 }}>Manual Work Hours per Staff/Day</span>
                <span style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: 700 }}>{hoursPerDay} Hours</span>
              </div>
              <input 
                type="range" min="1" max="8" step="1"
                value={hoursPerDay} 
                onChange={e => setHoursPerDay(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0284c7' }}
              />
            </div>

            {/* Slider 4 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.84rem', color: '#334155', fontWeight: 600 }}>Average Staff Monthly Salary</span>
                <span style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: 700 }}>₹{avgSalary.toLocaleString('en-IN')}</span>
              </div>
              <input 
                type="range" min="10000" max="40000" step="1000"
                value={avgSalary} 
                onChange={e => setAvgSalary(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0284c7' }}
              />
            </div>

            {/* Software Cost */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.84rem', color: '#334155', fontWeight: 600 }}>Proposed HiSoft ERP License Cost</span>
                <span style={{ fontSize: '0.9rem', color: '#059669', fontWeight: 700 }}>₹{softwareCost.toLocaleString('en-IN')}</span>
              </div>
              <input 
                type="range" min="25000" max="100000" step="5000"
                value={softwareCost} 
                onChange={e => setSoftwareCost(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#059669' }}
              />
            </div>
          </div>
        </div>

        {/* Right Output Dashboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Hero ROI Metric Card */}
          <div style={{ 
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
            borderRadius: '14px', 
            padding: '28px', 
            color: '#fff',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ 
                  background: 'rgba(255,255,255,0.1)', 
                  color: '#38bdf8', 
                  padding: '4px 12px', 
                  borderRadius: '20px', 
                  fontSize: '0.78rem', 
                  fontWeight: 700, 
                  letterSpacing: '0.04em' 
                }}>
                  NET BENEFIT TO BUSINESS
                </span>
                <h3 style={{ margin: '12px 0 4px', fontSize: '2.4rem', fontWeight: 800, color: '#38bdf8' }}>
                  ₹{totalMonthlySavings.toLocaleString('en-IN')}
                  <span style={{ fontSize: '1rem', color: '#94a3b8', fontWeight: 500 }}> / month</span>
                </h3>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.95rem' }}>
                  Estimated Annual Savings: <strong style={{ color: '#4ade80' }}>₹{annualSavings.toLocaleString('en-IN')} / year</strong>
                </p>
              </div>

              <div style={{ textAlign: 'right', background: 'rgba(255,255,255,0.06)', padding: '16px 20px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>Payback Period</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#facc15', marginTop: '2px' }}>
                  {paybackMonths} Mo
                </div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>100% Cost Recovered</div>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>TIME SAVED / MO</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginTop: '2px' }}>~{hoursSavedPerMonth} Hrs</div>
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>ERROR REDUCTION</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#4ade80', marginTop: '2px' }}>98.5%</div>
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>OPERATIONAL ROI</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#facc15', marginTop: '2px' }}>
                  {Math.round((annualSavings / softwareCost) * 100)}%
                </div>
              </div>
            </div>
          </div>

          {/* Breakdown Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Clock size={18} color="#0284c7" />
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>Man-Hours Saved</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0284c7' }}>
                ₹{laborSavingsPerMonth.toLocaleString('en-IN')} <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>/ mo</span>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: '#64748b', lineHeight: 1.4 }}>
                70% faster invoice creation, barcode printing and ledger generation.
              </p>
            </div>

            <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <ShieldAlert size={18} color="#16a34a" />
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>Leakage & Waste Prevented</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#16a34a' }}>
                ₹{errorSavingsPerMonth.toLocaleString('en-IN')} <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>/ mo</span>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: '#64748b', lineHeight: 1.4 }}>
                Zero duplicate orders, batch expiry protection & accurate GST reconciliation.
              </p>
            </div>
          </div>

          {/* CTA Banner */}
          <div style={{ background: '#eff6ff', borderRadius: '12px', padding: '20px', border: '1px solid #bfdbfe', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, color: '#1e3a8a', fontSize: '0.95rem' }}>
                Ready to show this analysis to your client?
              </div>
              <div style={{ fontSize: '0.82rem', color: '#3b82f6', marginTop: '2px' }}>
                Click below to send a customized WhatsApp summary directly to the client's phone.
              </div>
            </div>
            <button 
              onClick={handleWhatsAppShare}
              style={{ padding: '10px 18px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              Share via WhatsApp <ArrowRight size={15} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
