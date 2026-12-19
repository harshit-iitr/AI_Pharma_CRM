import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  ShieldCheck, 
  Calculator, 
  Share2, 
  CheckCircle2, 
  Sparkles, 
  Building, 
  Calendar, 
  CreditCard,
  TrendingDown
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const MONTH_NAMES = [
  'April', 'May', 'June', 'July', 'August', 'September', 
  'October', 'November', 'December', 'January', 'February', 'March'
];

export default function RentReceiptsPage() {
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState(() => ({
    tenantName: 'Rahul Verma',
    tenantPan: 'ABCDE1234F',
    landlordName: searchParams.get('landlord') || 'Suresh Kumar Sharma',
    landlordPan: 'XYZPK9876Q',
    propertyAddress:
      searchParams.get('address') || 'Flat 402, Green Glen Layout, Bellandur, Bengaluru - 560103',
    monthlyRent: Number(searchParams.get('rent')) || 18000,
    financialYear: '2025-2026',
    paymentMode: 'Net Banking / UPI',
    includeRevenueStamp: true
  }));

  const [activeQuarter, setActiveQuarter] = useState('All 12 Months');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: e.target.type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const annualRent = formData.monthlyRent * 12;

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const text = `📄 *OFFICIAL HRA RENT RECEIPTS (FY ${formData.financialYear})*
━━━━━━━━━━━━━━━━━━━━
Tenant: ${formData.tenantName} (PAN: ${formData.tenantPan})
Landlord: ${formData.landlordName} (PAN: ${formData.landlordPan})
Rented Property: ${formData.propertyAddress}
Monthly Rent: ₹${formData.monthlyRent.toLocaleString('en-IN')} (Annual: ₹${annualRent.toLocaleString('en-IN')})
Section 10(13A) IT Act Compliant.
Generated via HiSoft Tax Tools: https://unifiedsharing.in/rent-receipts`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 print:p-0 print:bg-white text-slate-800 dark:text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Header (Hidden in print) */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 p-8 sm:p-10 text-white shadow-xl print:hidden">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-bold mb-4">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Income Tax Section 10(13A) &amp; Rule 2A Compliant</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              HRA Rent Receipts Generator
            </h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
              Claim maximum income tax deduction under HRA! Generate official monthly rent receipts with landlord PAN card and simulated revenue stamp for instant submission to your company HR.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="px-5 py-3 rounded-2xl bg-white text-emerald-800 hover:bg-emerald-50 font-black text-xs shadow-lg flex items-center space-x-2 transition cursor-pointer"
              >
                <Printer className="w-4 h-4 text-emerald-600" />
                <span>Print All 12 Receipts (PDF)</span>
              </button>
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition flex items-center space-x-2 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Summary</span>
              </button>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <FileText className="w-96 h-96" />
          </div>
        </div>

        {/* 2-Column Grid: Form Inputs (Left) & Live Printable Receipts (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls (Hidden in print) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5 print:hidden">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="text-base font-black text-slate-800 dark:text-white flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-emerald-600" />
                <span>Receipt Parameters</span>
              </h2>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Tenant Full Name</label>
                  <input
                    type="text"
                    name="tenantName"
                    value={formData.tenantName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Tenant PAN</label>
                  <input
                    type="text"
                    name="tenantPan"
                    value={formData.tenantPan}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold uppercase outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Landlord Name</label>
                  <input
                    type="text"
                    name="landlordName"
                    value={formData.landlordName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Landlord PAN <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="landlordPan"
                    value={formData.landlordPan}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/30 font-semibold uppercase outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Rented House Address</label>
                <input
                  type="text"
                  name="propertyAddress"
                  value={formData.propertyAddress}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Monthly Rent (₹)</label>
                  <input
                    type="number"
                    name="monthlyRent"
                    value={formData.monthlyRent}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/30 font-black text-sm text-emerald-800 dark:text-emerald-300 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Financial Year</label>
                  <select
                    name="financialYear"
                    value={formData.financialYear}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                  >
                    <option value="2025-2026">FY 2025-2026 (AY 2026-27)</option>
                    <option value="2026-2027">FY 2026-2027 (AY 2027-28)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">Payment Mode</label>
                <input
                  type="text"
                  name="paymentMode"
                  value={formData.paymentMode}
                  onChange={handleChange}
                  placeholder="e.g. Net Banking / NEFT / UPI"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold outline-none"
                />
              </div>
            </div>

            {/* Quick HRA Statutory Note */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-300 space-y-1">
              <div className="font-bold">Tax Law Mandate:</div>
              <p className="leading-relaxed">
                If annual rent exceeds ₹1,00,000 (i.e. ₹8,333/month), quoting Landlord's PAN is legally mandatory under CBDT circular for HRA tax exemption claims.
              </p>
            </div>
          </div>

          {/* Right Column: 12 Live Official Monthly Rent Receipts (Printable Grid) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center justify-between print:hidden">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Generated 12 Monthly Vouchers • Annual Rent: ₹{annualRent.toLocaleString('en-IN')}
              </span>
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md hover:bg-emerald-700 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print All 12 Receipts</span>
              </button>
            </div>

            {/* Receipts Stack */}
            <div className="space-y-4">
              {MONTH_NAMES.map((month, idx) => {
                const year = idx >= 9 ? '2026' : '2025';
                const receiptNo = `HR-REC-${year}-${String(idx + 1).padStart(2, '0')}`;
                
                return (
                  <div
                    key={month}
                    className="bg-white text-slate-900 border-2 border-slate-300 rounded-2xl p-6 shadow-sm space-y-3 relative overflow-hidden print:border-slate-400 print:shadow-none print:break-inside-avoid"
                  >
                    {/* Receipt Header */}
                    <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 font-bold">
                          Official House Rent Receipt
                        </div>
                        <h3 className="text-base font-black text-slate-950 font-serif">
                          Rent Receipt for {month} {year}
                        </h3>
                        <div className="text-[10px] font-mono text-slate-400">Ref: {receiptNo}</div>
                      </div>

                      {/* ₹1 Revenue Stamp Simulation */}
                      {formData.includeRevenueStamp && (
                        <div className="w-16 h-20 border-2 border-dashed border-rose-400 bg-rose-50/60 rounded flex flex-col items-center justify-center text-center p-1 font-serif rotate-3 shrink-0 shadow-2xs">
                          <span className="text-[8px] font-black uppercase text-rose-800">REVENUE</span>
                          <span className="text-xs font-bold text-rose-700">₹1.00</span>
                          <span className="text-[7px] text-rose-600">INDIA</span>
                          <div className="w-12 border-b border-rose-900/40 my-0.5" />
                          <span className="text-[6px] italic text-slate-700">Signed Across</span>
                        </div>
                      )}
                    </div>

                    {/* Receipt Body */}
                    <p className="text-xs text-justify leading-relaxed font-serif">
                      Received with thanks from <strong>{formData.tenantName}</strong> (PAN: <span className="font-mono">{formData.tenantPan}</span>) a sum of <strong>₹{formData.monthlyRent.toLocaleString('en-IN')}</strong> (Rupees {formData.monthlyRent} only) towards residential house rent for the month of <strong>{month} {year}</strong> for premises located at <strong>{formData.propertyAddress}</strong> via {formData.paymentMode}.
                    </p>

                    {/* Sign-off & Landlord PAN */}
                    <div className="pt-3 border-t border-slate-100 flex items-end justify-between text-xs font-sans">
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase font-bold">Landlord PAN (Section 10(13A))</div>
                        <div className="font-mono font-bold text-slate-900">{formData.landlordPan}</div>
                        <div className="text-[10px] text-slate-500">Owner: {formData.landlordName}</div>
                      </div>

                      <div className="text-right">
                        <div className="font-serif italic text-slate-700 text-sm">{formData.landlordName}</div>
                        <div className="text-[10px] font-bold text-slate-500 border-t border-slate-300 pt-0.5">
                          Landlord / Property Owner Signature
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
