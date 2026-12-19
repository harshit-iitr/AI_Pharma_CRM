import React, { useState } from 'react';
import { 
  FileText, 
  Receipt, 
  Zap, 
  Paintbrush, 
  Sparkles, 
  ShieldCheck, 
  Printer, 
  Share2, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  QrCode, 
  DollarSign,
  Building,
  Calendar,
  User,
  Phone
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUtilityRecord } from '../hooks/useUtilityRecord';

export default function DepositSettlementPage() {
  const [formData, setFormData] = useState({
    tenantName: 'Rahul Verma',
    tenantPhone: '+91 98765 43210',
    landlordName: 'Suresh Kumar Sharma',
    landlordPhone: '+91 98111 22334',
    propertyAddress: 'Flat 402, Green Glen Layout, Bellandur, Bengaluru - 560103',
    moveInDate: '2025-06-01',
    moveOutDate: '2026-05-31',
    initialDeposit: 60000,
    
    // Electricity Submeter
    prevMeterUnits: 1420,
    currMeterUnits: 1680,
    electricityRatePerUnit: 8.5,
    
    // Deductions
    paintingDeduction: 3500,
    paintingNotes: 'Mutual 1-year wear & tear agreed touchup',
    cleaningDeduction: 1200,
    repairsDeduction: 800,
    repairsNotes: 'Bathroom plumbing washer & kitchen switch replacement',
    unpaidMaintenance: 1500,
    
    // Payment details
    tenantUpi: 'rahul.verma@oksbi',
    settlementDeadlineDays: 7
  });

  const [copied, setCopied] = useState(false);

  const { saveUtility } = useUtilityRecord('deposit_settlement', 'Move-Out Security Deposit Settlement', (d) => {
    if (d.formData && typeof d.formData === 'object') {
      setFormData((prev) => ({ ...prev, ...d.formData }));
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: e.target.type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  // Calculations
  const unitsConsumed = Math.max(0, formData.currMeterUnits - formData.prevMeterUnits);
  const electricityBill = Math.round(unitsConsumed * formData.electricityRatePerUnit);
  
  const totalDeductions = (
    electricityBill + 
    formData.paintingDeduction + 
    formData.cleaningDeduction + 
    formData.repairsDeduction + 
    formData.unpaidMaintenance
  );

  const netRefundAmount = Math.max(0, formData.initialDeposit - totalDeductions);

  const handlePrint = () => {
    saveUtility({ formData }, netRefundAmount, `Deposit Settlement (${formData.tenantName})`);
    window.print();
  };

  const handleWhatsAppShare = () => {
    saveUtility({ formData }, netRefundAmount, `Deposit Settlement (${formData.tenantName})`);
    const message = `*OFFICIAL MOVE-OUT SECURITY DEPOSIT SETTLEMENT STATEMENT*
----------------------------------------
*Tenant:* ${formData.tenantName} (${formData.tenantPhone})
*Landlord:* ${formData.landlordName}
*Premises:* ${formData.propertyAddress}
*Tenancy Period:* ${formData.moveInDate} to ${formData.moveOutDate}

*FINANCIAL BREAKDOWN:*
• Initial Deposit Paid: ₹${formData.initialDeposit.toLocaleString('en-IN')}

*Itemized Deductions:*
1. Final Electricity (${unitsConsumed} units @ ₹${formData.electricityRatePerUnit}/unit): ₹${electricityBill.toLocaleString('en-IN')}
2. Painting Touch-up: ₹${formData.paintingDeduction.toLocaleString('en-IN')} (${formData.paintingNotes})
3. Deep Cleaning: ₹${formData.cleaningDeduction.toLocaleString('en-IN')}
4. Minor Repairs/Replacements: ₹${formData.repairsDeduction.toLocaleString('en-IN')}
5. Society Maintenance/Water: ₹${formData.unpaidMaintenance.toLocaleString('en-IN')}
*Total Permitted Deductions:* ₹${totalDeductions.toLocaleString('en-IN')}

----------------------------------------
*NET REFUND PAYABLE TO TENANT: ₹${netRefundAmount.toLocaleString('en-IN')}*
----------------------------------------
*Settlement UPI ID:* ${formData.tenantUpi}
*Requested Payment Deadline:* Within ${formData.settlementDeadlineDays} days (as per Model Tenancy Act).

Generated via Unified Sharing Legal Tools: https://unifiedsharing.in/deposit-settlement`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCopyBreakdown = () => {
    const text = `Deposit: ₹${formData.initialDeposit} | Deductions: ₹${totalDeductions} | Net Refund: ₹${netRefundAmount} | UPI: ${formData.tenantUpi}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 p-8 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-bold mb-4">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Model Tenancy Act 2021 Compliant Format</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Move-Out Security Deposit Settlement Slip
            </h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
              Eliminate unfair deposit deductions! Calculate final sub-meter electricity readings, wear &amp; tear touchups, and generate an official printable settlement certificate with instant WhatsApp dispatch.
            </p>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 opacity-10 pointer-events-none">
            <Receipt className="w-96 h-96" />
          </div>
        </div>

        {/* Main Grid: Form Inputs (Left) & Live Legal Preview (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Settlement Inputs */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h2 className="text-lg font-black text-slate-800 dark:text-white flex items-center space-x-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <span>1. Tenancy &amp; Deposit Details</span>
              </h2>
              <span className="text-xs font-bold text-slate-400">Step 1 of 3</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Tenant Full Name
                </label>
                <input
                  type="text"
                  name="tenantName"
                  value={formData.tenantName}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Tenant Phone / WhatsApp
                </label>
                <input
                  type="text"
                  name="tenantPhone"
                  value={formData.tenantPhone}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Landlord / Owner Name
                </label>
                <input
                  type="text"
                  name="landlordName"
                  value={formData.landlordName}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Initial Deposit Paid (₹)
                </label>
                <input
                  type="number"
                  name="initialDeposit"
                  value={formData.initialDeposit}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30 text-sm font-black text-emerald-800 dark:text-emerald-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Rented Flat / PG Address
                </label>
                <input
                  type="text"
                  name="propertyAddress"
                  value={formData.propertyAddress}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Move-In Date
                </label>
                <input
                  type="date"
                  name="moveInDate"
                  value={formData.moveInDate}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Move-Out / Key Handover Date
                </label>
                <input
                  type="date"
                  name="moveOutDate"
                  value={formData.moveOutDate}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white outline-none"
                />
              </div>
            </div>

            {/* Step 2: Electricity Sub-Meter */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-800 dark:text-white flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <span>2. Sub-Meter Electricity Calculation</span>
                </h3>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 rounded-full">
                  {unitsConsumed} Units @ ₹{formData.electricityRatePerUnit} = ₹{electricityBill}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Move-In Reading (kWh)
                  </label>
                  <input
                    type="number"
                    name="prevMeterUnits"
                    value={formData.prevMeterUnits}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Move-Out Reading (kWh)
                  </label>
                  <input
                    type="number"
                    name="currMeterUnits"
                    value={formData.currMeterUnits}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Tariff Rate (₹/unit)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    name="electricityRatePerUnit"
                    value={formData.electricityRatePerUnit}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Agreed Deductions */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-4">
              <h3 className="text-base font-black text-slate-800 dark:text-white flex items-center space-x-2">
                <Paintbrush className="w-5 h-5 text-indigo-600" />
                <span>3. Agreed Itemized Deductions</span>
              </h3>

              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Painting Touch-up (₹)
                    </label>
                    <input
                      type="number"
                      name="paintingDeduction"
                      value={formData.paintingDeduction}
                      onChange={handleChange}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Deep Cleaning (₹)
                    </label>
                    <input
                      type="number"
                      name="cleaningDeduction"
                      value={formData.cleaningDeduction}
                      onChange={handleChange}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Minor Repairs / Damages (₹)
                    </label>
                    <input
                      type="number"
                      name="repairsDeduction"
                      value={formData.repairsDeduction}
                      onChange={handleChange}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Society Maintenance / Dues (₹)
                    </label>
                    <input
                      type="number"
                      name="unpaidMaintenance"
                      value={formData.unpaidMaintenance}
                      onChange={handleChange}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Deduction Justification Notes (To prevent dispute)
                  </label>
                  <input
                    type="text"
                    name="repairsNotes"
                    value={formData.repairsNotes}
                    onChange={handleChange}
                    placeholder="e.g. bathroom lock repaired, 2 bulb holders replaced"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Settlement Payout Destination */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Tenant UPI ID for Refund Deposit
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  name="tenantUpi"
                  value={formData.tenantUpi}
                  onChange={handleChange}
                  placeholder="e.g. name@upi"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sky-300 dark:border-sky-700 bg-sky-50/40 dark:bg-sky-950/30 text-sm font-bold text-sky-800 dark:text-sky-300 outline-none"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Live Printable Legal Statement Slip */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Quick Summary Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold block mb-1">
                Final Net Settlement
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight">
                  ₹{netRefundAmount.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-300 font-medium">Refund to Tenant</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700/60">
                <div>
                  <div className="text-[11px] text-slate-400">Original Deposit</div>
                  <div className="text-lg font-extrabold text-white">
                    ₹{formData.initialDeposit.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Total Deductions</div>
                  <div className="text-lg font-extrabold text-rose-400">
                    - ₹{totalDeductions.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 transition cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs border border-slate-600 transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print A4 Slip (PDF)</span>
                </button>
              </div>
            </div>

            {/* Document Preview Card (Formatted exactly like an Official Certificate) */}
            <div id="settlement-certificate" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-slate-800 dark:text-slate-100">
              
              {/* Slip Header */}
              <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-5">
                <div>
                  <div className="text-xs uppercase font-black tracking-widest text-emerald-600 dark:text-emerald-400">
                    Unified Sharing Legal Services
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                    Security Deposit Settlement Voucher
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Document Ref: US-DEP-{new Date().getFullYear()}-{Math.floor(1000 + Math.random() * 9000)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-black uppercase">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>MUTUAL ACCORD</span>
                  </span>
                  <div className="text-[10px] text-slate-400 mt-1">
                    Date: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                </div>
              </div>

              {/* Tenancy Particulars */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase">Vacating Tenant</div>
                  <div className="font-bold text-slate-900 dark:text-white">{formData.tenantName}</div>
                  <div className="text-slate-500 text-[11px]">{formData.tenantPhone}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase">Landlord / Owner</div>
                  <div className="font-bold text-slate-900 dark:text-white">{formData.landlordName}</div>
                  <div className="text-slate-500 text-[11px]">{formData.landlordPhone}</div>
                </div>
                <div className="col-span-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  <div className="text-slate-400 text-[10px] font-bold uppercase">Premises Handed Over</div>
                  <div className="font-medium text-slate-700 dark:text-slate-300 text-[11px]">{formData.propertyAddress}</div>
                  <div className="text-slate-400 text-[10px] mt-0.5">
                    Stay Duration: {formData.moveInDate} to {formData.moveOutDate}
                  </div>
                </div>
              </div>

              {/* Itemized Deductions Table */}
              <div className="space-y-3">
                <div className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  Itemized Final Settlement Summary
                </div>

                <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold">
                      <tr>
                        <th className="p-3">Particulars &amp; Computation</th>
                        <th className="p-3 text-right">Debit (₹)</th>
                        <th className="p-3 text-right">Credit (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                      <tr>
                        <td className="p-3 font-semibold text-slate-900 dark:text-white">
                          Initial Refundable Security Deposit
                        </td>
                        <td className="p-3 text-right text-slate-400">-</td>
                        <td className="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400">
                          ₹{formData.initialDeposit.toLocaleString('en-IN')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3">
                          Electricity Meter: ({formData.currMeterUnits} - {formData.prevMeterUnits} = {unitsConsumed} kWh @ ₹{formData.electricityRatePerUnit})
                        </td>
                        <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-semibold">
                          ₹{electricityBill.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-right text-slate-400">-</td>
                      </tr>
                      {formData.paintingDeduction > 0 && (
                        <tr>
                          <td className="p-3">
                            Agreed Painting Touchup ({formData.paintingNotes})
                          </td>
                          <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-semibold">
                            ₹{formData.paintingDeduction.toLocaleString('en-IN')}
                          </td>
                          <td className="p-3 text-right text-slate-400">-</td>
                        </tr>
                      )}
                      {formData.cleaningDeduction > 0 && (
                        <tr>
                          <td className="p-3">Professional Deep Cleaning &amp; Sanitization</td>
                          <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-semibold">
                            ₹{formData.cleaningDeduction.toLocaleString('en-IN')}
                          </td>
                          <td className="p-3 text-right text-slate-400">-</td>
                        </tr>
                      )}
                      {formData.repairsDeduction > 0 && (
                        <tr>
                          <td className="p-3">
                            Repairs &amp; Replacements ({formData.repairsNotes})
                          </td>
                          <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-semibold">
                            ₹{formData.repairsDeduction.toLocaleString('en-IN')}
                          </td>
                          <td className="p-3 text-right text-slate-400">-</td>
                        </tr>
                      )}
                      {formData.unpaidMaintenance > 0 && (
                        <tr>
                          <td className="p-3">Pending Society Maintenance / Water Cess</td>
                          <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-semibold">
                            ₹{formData.unpaidMaintenance.toLocaleString('en-IN')}
                          </td>
                          <td className="p-3 text-right text-slate-400">-</td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot className="bg-emerald-50/70 dark:bg-emerald-950/40 border-t-2 border-emerald-500 font-black text-sm">
                      <tr>
                        <td className="p-3 text-emerald-900 dark:text-emerald-200">
                          NET REFUND PAYABLE TO TENANT
                        </td>
                        <td className="p-3 text-right text-rose-600 dark:text-rose-400">
                          - ₹{totalDeductions.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-right text-emerald-700 dark:text-emerald-300 text-base">
                          ₹{netRefundAmount.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Settlement Instructions & UPI */}
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-sky-900 dark:text-sky-200">
                    Direct UPI Transfer Destination:
                  </div>
                  <div className="font-mono text-xs font-black text-sky-700 dark:text-sky-300 mt-0.5">
                    {formData.tenantUpi}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">
                    Statutory request: Remit balance within {formData.settlementDeadlineDays} bank working days.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBreakdown}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-sky-200 text-sky-700 dark:text-sky-300 font-bold text-[11px] hover:bg-sky-50 transition cursor-pointer"
                >
                  {copied ? 'Copied!' : 'Copy Summary'}
                </button>
              </div>

              {/* Legal Undertaking Sign-off */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-8 text-[11px] text-slate-500">
                <div>
                  <div className="h-10 border-b border-dashed border-slate-300 dark:border-slate-700 flex items-end">
                    <span className="font-serif italic text-slate-700 dark:text-slate-300">{formData.tenantName}</span>
                  </div>
                  <div className="mt-1 font-bold">Tenant Signature (Keys Returned)</div>
                </div>
                <div>
                  <div className="h-10 border-b border-dashed border-slate-300 dark:border-slate-700 flex items-end">
                    <span className="font-serif italic text-slate-700 dark:text-slate-300">{formData.landlordName}</span>
                  </div>
                  <div className="mt-1 font-bold">Landlord Signature (Premises Inspected)</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
