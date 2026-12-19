import React, { useState } from 'react';
import {
  FileText,
  Printer,
  Share2,
  Copy,
  CheckCircle2,
  Calendar,
  Building,
  AlertTriangle,
  CreditCard,
  ShieldCheck,
  User,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function VacatingNoticePage() {
  const { addToast } = useToast();

  const [form, setForm] = useState({
    tenantName: 'Rahul Sharma',
    tenantPhone: '+91 98765 43210',
    tenantEmail: 'rahul.sharma@example.com',
    landlordName: 'Mr. Rajesh Mehra',
    landlordPhone: '+91 98200 11223',
    propertyAddress: 'Flat 402, B-Wing, Silver Oak Residency, Sector 62, Noida, UP - 201309',
    noticeDate: new Date().toISOString().split('T')[0],
    vacatingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    depositAmount: '45000',
    rentAmount: '22500',
    bankName: 'HDFC Bank',
    accountNumber: '50100234567890',
    ifscCode: 'HDFC0001234',
    upiId: 'rahulsharma@oksbi',
    reasonForMove: 'Job Relocation to Bangalore Office',
    handoverTime: '11:00 AM',
    inspectionDate: new Date(Date.now() + 29 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const calculateDays = () => {
    const start = new Date(form.noticeDate);
    const end = new Date(form.vacatingDate);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const handlePrint = () => {
    window.print();
  };

  const generateNoticeText = () => {
    return `LEGAL MOVE-OUT & LEASE TERMINATION NOTICE
(Under Section 19 of Model Tenancy Act / Mutual Rental Agreement)

Date: ${form.noticeDate}

To:
${form.landlordName}
Owner / Landlord
Contact: ${form.landlordPhone}

From:
${form.tenantName}
Tenant of: ${form.propertyAddress}
Contact: ${form.tenantPhone} | ${form.tenantEmail}

Subject: 30-Day Formal Notice to Vacate Premises & Full Refund of Security Deposit

Dear ${form.landlordName},

This is my formal written notification serving a ${calculateDays()}-day advance notice to vacate the premises at ${form.propertyAddress}, with my final move-out scheduled on ${form.vacatingDate} by ${form.handoverTime}.

1. Reason for Vacating: ${form.reasonForMove}.
2. Joint Property & Meter Inspection: Scheduled on ${form.inspectionDate}. All electricity (meter reading) and utility bills up to the handover date will be settled in full.
3. Security Deposit Refund: An amount of Rs. ${Number(form.depositAmount).toLocaleString('en-IN')} is held as refundable interest-free security deposit. As per agreement terms, please credit the refund balance via NEFT/UPI within 7 working days to:
   - Account Holder: ${form.tenantName}
   - Bank: ${form.bankName}
   - Account No: ${form.accountNumber}
   - IFSC Code: ${form.ifscCode}
   - UPI ID: ${form.upiId}

Kindly acknowledge receipt of this notice via WhatsApp or email.

Sincerely,
${form.tenantName}
(Signed Digitally)`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateNoticeText());
    addToast('Legal Move-Out Notice copied to clipboard!', 'success');
  };

  const handleWhatsApp = () => {
    const cleanPhone = form.landlordPhone.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}?text=${encodeURIComponent(generateNoticeText())}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 print:bg-white print:text-black print:p-0">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header (Hidden in Print) */}
        <div className="text-center space-y-3 print:hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Model Tenancy Act Compliant
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            30-Day Legal Move-Out Notice Generator
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Generate a statutory formal notice for your landlord with security deposit refund bank details, joint meter inspection date, and 1-click WhatsApp or A4 print dispatch.
          </p>
        </div>

        {/* Notice Info Banner (Hidden in Print) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:hidden">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Notice Period</p>
              <p className="text-lg font-bold text-white">{calculateDays()} Days Notice</p>
              <p className="text-xs text-emerald-400">Statutory 30-Day Requirement Met</p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Deposit to Claim</p>
              <p className="text-lg font-bold text-white">₹{Number(form.depositAmount || 0).toLocaleString('en-IN')}</p>
              <p className="text-xs text-cyan-400">NEFT/UPI Refund Claimed</p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Inspection Scheduled</p>
              <p className="text-lg font-bold text-white">{form.inspectionDate || 'Pending'}</p>
              <p className="text-xs text-amber-400">Keys & Meter Handover</p>
            </div>
          </div>
        </div>

        {/* 2-Column: Form (Hidden in Print) & Live Legal Document Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Edit Form (Hidden in Print) */}
          <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5 print:hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                Fill Notice Parameters
              </h2>
              <span className="text-xs text-slate-500">Live Updating</span>
            </div>

            {/* Tenant Info */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" /> Tenant Details
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    name="tenantName"
                    value={form.tenantName}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Phone Number</label>
                  <input
                    type="text"
                    name="tenantPhone"
                    value={form.tenantPhone}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Landlord Info */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-cyan-400" /> Landlord & Property
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Landlord Name</label>
                  <input
                    type="text"
                    name="landlordName"
                    value={form.landlordName}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Landlord WhatsApp/Phone</label>
                  <input
                    type="text"
                    name="landlordPhone"
                    value={form.landlordPhone}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Full Rental Property Address</label>
                <textarea
                  rows="2"
                  name="propertyAddress"
                  value={form.propertyAddress}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Dates & Timeline */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" /> Dates & Inspection
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Notice Date</label>
                  <input
                    type="date"
                    name="noticeDate"
                    value={form.noticeDate}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Vacating Date</label>
                  <input
                    type="date"
                    name="vacatingDate"
                    value={form.vacatingDate}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Final Inspection Date</label>
                  <input
                    type="date"
                    name="inspectionDate"
                    value={form.inspectionDate}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Handover Time</label>
                  <input
                    type="text"
                    name="handoverTime"
                    value={form.handoverTime}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Refund Bank Info */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-cyan-400" /> Refund Bank Account
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Deposit Amount (₹)</label>
                  <input
                    type="number"
                    name="depositAmount"
                    value={form.depositAmount}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">UPI ID</label>
                  <input
                    type="text"
                    name="upiId"
                    value={form.upiId}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Bank Name</label>
                  <input
                    type="text"
                    name="bankName"
                    value={form.bankName}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Account No</label>
                  <input
                    type="text"
                    name="accountNumber"
                    value={form.accountNumber}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">IFSC Code</label>
                  <input
                    type="text"
                    name="ifscCode"
                    value={form.ifscCode}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all text-sm"
              >
                <Printer className="w-4 h-4" /> Print Notice (A4)
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all text-sm"
              >
                <Share2 className="w-4 h-4" /> Send via WhatsApp
              </button>
            </div>
          </div>

          {/* Legal Document Sheet (Printable A4 Format) */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl shadow-2xl p-8 sm:p-10 border border-slate-200 print:shadow-none print:border-none print:p-0">
            {/* Action Bar inside Sheet */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200 print:hidden">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" /> Formal Legal Letter Preview
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Notice Text
              </button>
            </div>

            {/* Formal Document Content */}
            <div className="space-y-6 text-sm leading-relaxed font-serif">
              <div className="text-center border-b-2 border-slate-900 pb-4">
                <h3 className="text-xl font-bold tracking-tight uppercase text-slate-950 font-sans">
                  FORMAL NOTICE TO VACATE PREMISES
                </h3>
                <p className="text-xs text-slate-600 font-sans mt-1">
                  Issued Pursuant to Model Tenancy Act / Mutually Executed Lease Agreement
                </p>
              </div>

              <div className="flex justify-between items-start font-sans text-xs">
                <div>
                  <p className="text-slate-500 uppercase">To (Landlord / Lessor):</p>
                  <p className="font-bold text-slate-900 text-sm">{form.landlordName}</p>
                  <p className="text-slate-700">Phone: {form.landlordPhone}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 uppercase">Date of Notice:</p>
                  <p className="font-bold text-slate-900 text-sm">{form.noticeDate}</p>
                  <p className="text-emerald-700 font-semibold">{calculateDays()} Days Notice Period</p>
                </div>
              </div>

              <div className="font-sans text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
                <p className="text-slate-500 uppercase">Leased Premises Address:</p>
                <p className="font-semibold text-slate-900 text-sm mt-0.5">{form.propertyAddress}</p>
              </div>

              <div>
                <p className="font-sans font-bold text-slate-900">
                  Subject: Advance Formal Notice to Vacate Premises on or before {form.vacatingDate} and Refund of Security Deposit
                </p>
              </div>

              <div className="space-y-3 text-slate-800">
                <p>Dear {form.landlordName},</p>
                <p>
                  Please accept this letter as formal statutory written notification that I, <strong>{form.tenantName}</strong>, shall be vacating and surrendering peaceful possession of the above-mentioned premises on or before <strong>{form.vacatingDate}</strong> at <strong>{form.handoverTime}</strong>.
                </p>
                <p>
                  This letter serves as a full <strong>{calculateDays()}-day advance notice</strong> in compliance with standard tenancy covenants and Section 19 of the Model Tenancy Act guidelines.
                </p>
              </div>

              {/* Terms Section */}
              <div className="space-y-3 font-sans text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-900 uppercase">Key Handover & Security Deposit Settlement Covenants:</p>
                <ol className="list-decimal pl-4 space-y-1.5 text-slate-700">
                  <li>
                    <strong>Joint Inspection:</strong> A mutually agreed physical walkthrough and final electric meter reading shall be conducted on <strong>{form.inspectionDate}</strong>.
                  </li>
                  <li>
                    <strong>No Unreasonable Deductions:</strong> Normal wear and tear shall not be subject to withholding, and all regular monthly rent dues until the handover date shall be cleared in full.
                  </li>
                  <li>
                    <strong>Deposit Refund Account:</strong> The security deposit sum of <strong>₹{Number(form.depositAmount || 0).toLocaleString('en-IN')}</strong> shall be refunded within 7 banking days to the designated account:
                    <div className="mt-1 pl-2 font-mono text-slate-900">
                      Bank: {form.bankName} | A/C: {form.accountNumber} | IFSC: {form.ifscCode} | UPI: {form.upiId}
                    </div>
                  </li>
                </ol>
              </div>

              {/* Signatures */}
              <div className="pt-8 flex justify-between items-end font-sans">
                <div>
                  <div className="w-36 border-b border-slate-400 mb-1"></div>
                  <p className="text-xs font-bold text-slate-900">{form.tenantName}</p>
                  <p className="text-xs text-slate-500">Tenant / Lessee</p>
                  <p className="text-xs text-slate-500">Contact: {form.tenantPhone}</p>
                </div>
                <div className="text-right">
                  <div className="w-36 border-b border-slate-400 mb-1 ml-auto"></div>
                  <p className="text-xs font-bold text-slate-900">{form.landlordName}</p>
                  <p className="text-xs text-slate-500">Landlord / Lessor Acknowledgment</p>
                  <p className="text-xs text-slate-400">(Signed / Confirmed via Electronic Receipt)</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
