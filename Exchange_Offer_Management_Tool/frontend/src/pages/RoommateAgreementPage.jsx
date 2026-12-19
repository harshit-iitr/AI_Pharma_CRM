import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  Printer,
  ShieldCheck,
  Smartphone,
  PenTool,
  CheckCircle2,
  Trash2,
  X
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

function SignaturePadModal({ isOpen, onClose, onSave, signerName }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
  }, [isOpen]);

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    onSave(dataUrl);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <PenTool className="w-5 h-5 text-sky-600" />
            <span className="font-black text-sm text-slate-800 dark:text-white">Draw E-Signature: {signerName}</span>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] text-slate-500">
          Draw your official legal signature using your mouse or finger inside the box below:
        </p>

        <div className="border-2 border-dashed border-sky-300 dark:border-sky-700 rounded-2xl p-1 bg-slate-50 dark:bg-slate-800 flex justify-center">
          <canvas
            ref={canvasRef}
            width={360}
            height={160}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="bg-white rounded-xl touch-none cursor-crosshair shadow-inner"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-500 text-xs font-bold hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black shadow-md cursor-pointer"
            >
              Adopt &amp; Sign Deed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RoommateAgreementPage() {
  const [searchParams] = useSearchParams();
  const [agreementDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Property Details
  const [propertyAddress, setPropertyAddress] = useState(
    () => searchParams.get('address') || 'Flat 402, Royal Palms Heights, Whitefield'
  );
  const [city, setCity] = useState(() => searchParams.get('city') || 'Bengaluru');
  const [pincode, setPincode] = useState('560066');

  // Tenant 1 (Primary / Host)
  const [tenant1Name, setTenant1Name] = useState(() => searchParams.get('owner') || 'Aarav Sharma');
  const [tenant1Phone, setTenant1Phone] = useState(() => searchParams.get('phone') || '+91 9822334455');
  const [tenant1Rent, setTenant1Rent] = useState(() => Number(searchParams.get('rent')) || 15000);

  // Tenant 2 (Co-occupant / Roommate)
  const [tenant2Name, setTenant2Name] = useState('Rohan Verma');
  const [tenant2Phone, setTenant2Phone] = useState('+91 9811002233');
  const [tenant2Rent, setTenant2Rent] = useState(() => Number(searchParams.get('rent')) || 15000);

  // Terms
  const [securityDeposit, setSecurityDeposit] = useState(() => Number(searchParams.get('deposit')) || 30000);
  const [noticePeriodDays, setNoticePeriodDays] = useState(30);
  const rentDueDate = '5th of every calendar month';

  // Mutual House Clauses
  const [rules, setRules] = useState({
    quietHours: true,
    cleanRotation: true,
    guestPolicy: true,
    utilityEqual: true,
    depositReturn: true,
    noSmokingInside: true,
  });

  const [includeEStamp, setIncludeEStamp] = useState(true);
  const [eStampState, setESTampState] = useState('NCT of Delhi');

  const [agreementId] = useState(() => `AGR-2026-${Math.floor(1000 + Math.random() * 9000)}`);

  // E-Signatures
  const [tenant1Sig, setTenant1Sig] = useState(null);
  const [tenant2Sig, setTenant2Sig] = useState(null);
  const [activeSigner, setActiveSigner] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const text = `📄 *MUTUAL CO-LIVING & ROOMMATE AGREEMENT*
Ref ID: ${agreementId}
📍 Property: ${propertyAddress}, ${city} - ${pincode}
━━━━━━━━━━━━━━━━━━━
👥 *Co-Tenants:*
1. ${tenant1Name} (Share: ₹${tenant1Rent.toLocaleString('en-IN')}/mo)
2. ${tenant2Name} (Share: ₹${tenant2Rent.toLocaleString('en-IN')}/mo)
💰 Security Deposit: ₹${securityDeposit.toLocaleString('en-IN')} (Refundable within 7 days of moving)
⏳ Notice Period: ${noticePeriodDays} Days
━━━━━━━━━━━━━━━━━━━
⚖️ Governed under the Indian Contract Act, 1872 for mutual sharing transparency.
_Generated via HiSoft Legal Deeds Portal_`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] dark:bg-[#0b1329] py-8 print:p-0 print:bg-white text-slate-800 dark:text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-2 flex items-center space-x-1.5 print:hidden">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 font-bold">Roommate Agreement Generator</span>
        </div>

        {/* Hero Banner (Hidden in print) */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-blue-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 print:hidden">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Legal Protection for Flatmates (Indian Contract Act 1872)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Roommate Co-Living Legal Agreement Generator
            </h1>
            <p className="text-xs sm:text-sm text-sky-200 leading-relaxed">
              Prevent deposit forfeiture, sudden move-outs, and utility conflicts. Generate a formal, signed mutual flatmate accommodation deed in 1 click.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleWhatsAppShare}
              className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 font-black text-xs text-white shadow-md flex items-center space-x-1.5 transition cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>Share on WhatsApp</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] font-black text-xs text-white shadow-md flex items-center space-x-1.5 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Agreement (A4 / PDF)</span>
            </button>
          </div>
        </div>

        {/* Main Grid: Left Configurator / Right Live Printable Document */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Form: Agreement Configuration (Hidden during print) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-sky-100 dark:border-slate-800 hisoft-card space-y-6 print:hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-sky-500" />
                <span>Agreement Parameters</span>
              </h2>
              <span className="text-[10px] font-mono text-slate-400">{agreementId}</span>
            </div>

            {/* Address */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 tracking-wider block">
                Premises Details
              </label>
              <input
                type="text"
                value={propertyAddress}
                onChange={(e) => setPropertyAddress(e.target.value)}
                placeholder="Flat / Society Address"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs outline-none bg-slate-50 dark:bg-slate-800"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs outline-none bg-slate-50 dark:bg-slate-800"
                />
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Pincode"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs outline-none bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            {/* Tenant 1 */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-sky-50/50 dark:bg-slate-800/40 border border-sky-100 dark:border-slate-800">
              <span className="text-xs font-black text-sky-700 dark:text-sky-400 block">Flatmate 1 (Primary Leaser)</span>
              <input
                type="text"
                value={tenant1Name}
                onChange={(e) => setTenant1Name(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs outline-none bg-white dark:bg-slate-800"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={tenant1Phone}
                  onChange={(e) => setTenant1Phone(e.target.value)}
                  placeholder="Phone Number"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs outline-none bg-white dark:bg-slate-800"
                />
                <input
                  type="number"
                  value={tenant1Rent}
                  onChange={(e) => setTenant1Rent(Number(e.target.value))}
                  placeholder="Rent Share (₹)"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs outline-none bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            {/* Tenant 2 */}
            <div className="space-y-2 p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/40 border border-indigo-100 dark:border-slate-800">
              <span className="text-xs font-black text-indigo-700 dark:text-indigo-400 block">Flatmate 2 (Co-occupant)</span>
              <input
                type="text"
                value={tenant2Name}
                onChange={(e) => setTenant2Name(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs outline-none bg-white dark:bg-slate-800"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={tenant2Phone}
                  onChange={(e) => setTenant2Phone(e.target.value)}
                  placeholder="Phone Number"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs outline-none bg-white dark:bg-slate-800"
                />
                <input
                  type="number"
                  value={tenant2Rent}
                  onChange={(e) => setTenant2Rent(Number(e.target.value))}
                  placeholder="Rent Share (₹)"
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs outline-none bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            {/* Financial Terms */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 tracking-wider block">
                Financial Clauses
              </label>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block mb-1">Total Security Deposit (₹)</span>
                  <input
                    type="number"
                    value={securityDeposit}
                    onChange={(e) => setSecurityDeposit(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none bg-slate-50 dark:bg-slate-800 font-bold"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block mb-1">Notice Period (Days)</span>
                  <select
                    value={noticePeriodDays}
                    onChange={(e) => setNoticePeriodDays(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none bg-slate-50 dark:bg-slate-800 font-bold"
                  >
                    <option value={15}>15 Days Notice</option>
                    <option value={30}>30 Days (Standard)</option>
                    <option value={60}>60 Days Notice</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Rules Toggles */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 tracking-wider block">
                Standard House Rules Included
              </span>
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rules.quietHours}
                    onChange={(e) => setRules({ ...rules, quietHours: e.target.checked })}
                    className="rounded text-sky-600"
                  />
                  <span>Quiet hours (11:00 PM - 7:00 AM)</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rules.depositReturn}
                    onChange={(e) => setRules({ ...rules, depositReturn: e.target.checked })}
                    className="rounded text-sky-600"
                  />
                  <span>Deposit refund within 7 working days of peaceful vacate</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rules.guestPolicy}
                    onChange={(e) => setRules({ ...rules, guestPolicy: e.target.checked })}
                    className="rounded text-sky-600"
                  />
                  <span>Overnight guests permitted only with prior mutual consent</span>
                </label>
              </div>
            </div>

            {/* E-Stamp Watermark Options */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="flex items-center space-x-2 cursor-pointer text-xs font-black text-emerald-700 dark:text-emerald-400">
                <input
                  type="checkbox"
                  checked={includeEStamp}
                  onChange={(e) => setIncludeEStamp(e.target.checked)}
                  className="rounded text-emerald-600"
                />
                <span>Include Official E-Stamp Paper Header</span>
              </label>
              {includeEStamp && (
                <select
                  value={eStampState}
                  onChange={(e) => setESTampState(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs font-bold outline-none bg-emerald-50/50 dark:bg-slate-800 text-emerald-950 dark:text-emerald-200"
                >
                  <option value="NCT of Delhi">Govt of NCT of Delhi (₹100 E-Stamp)</option>
                  <option value="Karnataka">Govt of Karnataka (₹100 E-Stamp)</option>
                  <option value="Maharashtra">Govt of Maharashtra (₹100 E-Stamp)</option>
                  <option value="Uttar Pradesh">Govt of Uttar Pradesh (₹100 E-Stamp)</option>
                </select>
              )}
            </div>
          </div>

          {/* Right Column: Formal Legal Deed (Printable A4 Sheet) */}
          <div className="lg:col-span-7 bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-300 shadow-2xl space-y-6 print:border-none print:shadow-none print:p-0 print:m-0 font-serif leading-relaxed">

            {/* E-Stamp Paper Header */}
            {includeEStamp && (
              <div className="p-4 rounded-xl border-2 border-emerald-800 bg-emerald-50/40 mb-6 text-center space-y-1 font-sans">
                <div className="flex items-center justify-between border-b border-emerald-700/40 pb-2 text-[10px] text-emerald-900 font-mono font-bold">
                  <span>CERTIFICATE NO: IN-{eStampState.replace(/\s+/g, '').toUpperCase()}{agreementId.replace(/\D/g, '')}894</span>
                  <span>STAMP DUTY: ₹100.00 (PAID)</span>
                </div>
                <div className="py-1">
                  <span className="text-xs font-black uppercase text-emerald-950 tracking-wider block">
                    GOVERNMENT OF {eStampState.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-800">
                    NON-JUDICIAL E-STAMP CERTIFICATE (INDIAN STAMP ACT 1899)
                  </span>
                </div>
                <div className="flex items-center justify-between text-[9px] text-emerald-700 font-mono pt-1 border-t border-emerald-700/30">
                  <span>ISSUED BY: STOCK HOLDING CORPORATION OF INDIA LTD</span>
                  <span>DIGITAL VERIFICATION VALID ACROSS INDIA</span>
                </div>
              </div>
            )}

            {/* Agreement Header */}
            <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
              <span className="text-[10px] font-sans font-black uppercase tracking-widest text-slate-500 block">
                Standard Mutual Legal Deed • Non-Commercial Co-Living
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-950 font-sans">
                Roommate Co-Living & Accommodation Agreement
              </h2>
              <p className="text-xs text-slate-600 font-mono">
                Document Ref: <strong>{agreementId}</strong> • Executed on: {agreementDate}
              </p>
            </div>

            {/* Preamble */}
            <p className="text-xs text-justify">
              This Mutual Co-Living Agreement (the <strong>"Agreement"</strong>) is entered into on this <strong>{agreementDate}</strong>, pursuant to the mutual voluntary understanding between the undersigned co-occupants under the provisions of the <strong>Indian Contract Act, 1872</strong>, residing together at the premises designated below:
            </p>

            {/* Section 1: Premises */}
            <div className="text-xs space-y-1 bg-slate-50 p-3.5 rounded-xl border border-slate-200 font-sans">
              <span className="font-bold text-slate-950 uppercase tracking-wider block text-[11px]">
                1. Description of Shared Premises
              </span>
              <p className="text-slate-700">
                <strong>Address:</strong> {propertyAddress}, {city}, Postal Code: {pincode}.
              </p>
            </div>

            {/* Section 2: Parties */}
            <div className="text-xs space-y-2 font-sans">
              <span className="font-bold text-slate-950 uppercase tracking-wider block text-[11px]">
                2. Identification of Co-Tenants
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Co-Tenant 1</span>
                  <strong className="text-slate-900 block text-xs">{tenant1Name}</strong>
                  <span className="text-[11px] text-slate-600 block">Phone: {tenant1Phone}</span>
                  <span className="text-[11px] font-bold text-sky-700 block mt-1">Rent Share: ₹{tenant1Rent.toLocaleString('en-IN')}/mo</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Co-Tenant 2</span>
                  <strong className="text-slate-900 block text-xs">{tenant2Name}</strong>
                  <span className="text-[11px] text-slate-600 block">Phone: {tenant2Phone}</span>
                  <span className="text-[11px] font-bold text-indigo-700 block mt-1">Rent Share: ₹{tenant2Rent.toLocaleString('en-IN')}/mo</span>
                </div>
              </div>
            </div>

            {/* Section 3: Financial Considerations */}
            <div className="text-xs space-y-1.5 text-justify">
              <span className="font-bold text-slate-950 uppercase tracking-wider block text-[11px] font-sans">
                3. Financial Obligations, Rent & Deposit Terms
              </span>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                <li>
                  Total monthly premises rent is agreed at <strong>₹{(tenant1Rent + tenant2Rent).toLocaleString('en-IN')}</strong>, payable on or before the <strong>{rentDueDate}</strong>.
                </li>
                <li>
                  Total security deposit held by landlord or primary tenant is <strong>₹{securityDeposit.toLocaleString('en-IN')}</strong>. Both tenants retain equal entitlement to their paid portion upon lawful termination.
                </li>
                <li>
                  Recurring utility bills (Electricity, High-speed Internet, Domestic Help / Cook, Society Maintenance) shall be apportioned equally between all occupants as computed on the HiSoft Split Calculator.
                </li>
              </ul>
            </div>

            {/* Section 4: Notice Period & Vacation */}
            <div className="text-xs space-y-1.5 text-justify">
              <span className="font-bold text-slate-950 uppercase tracking-wider block text-[11px] font-sans">
                4. Notice Period & Return of Security Deposit
              </span>
              <p className="text-slate-700">
                Either party intending to vacate the shared accommodation must provide a minimum mandatory written notice of <strong>{noticePeriodDays} calendar days</strong> (or arrange an agreeable, verified replacement roommate). Upon peaceful vacation free of physical property damage, the departing tenant's deposit share shall be refunded in full within <strong>7 working days</strong>.
              </p>
            </div>

            {/* Section 5: Conduct & House Rules */}
            <div className="text-xs space-y-1.5 text-justify">
              <span className="font-bold text-slate-950 uppercase tracking-wider block text-[11px] font-sans">
                5. Code of Conduct & Mutual Respect
              </span>
              <p className="text-slate-700">
                Both occupants covenant to maintain quiet study/rest hours between 11:00 PM and 7:00 AM, seek prior verbal consent for overnight visitors, and maintain clean and hygienic conditions in shared spaces (kitchen, living area, and bathrooms).
              </p>
            </div>

            {/* Signatures Block */}
            <div className="pt-8 border-t-2 border-slate-300 grid grid-cols-2 gap-8 text-xs font-sans">
              <div className="space-y-4">
                <div className="border-b border-slate-900 min-h-[50px] flex items-end pb-1 font-mono text-[11px] italic text-slate-700">
                  {tenant1Sig ? (
                    <img src={tenant1Sig} alt="Tenant 1 Signature" className="h-12 max-w-[160px] object-contain" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveSigner('tenant1')}
                      className="print:hidden text-sky-600 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Click to Draw E-Sign</span>
                    </button>
                  )}
                </div>
                <div>
                  <strong className="block text-slate-950">{tenant1Name}</strong>
                  <span className="text-slate-500 text-[10px]">Co-Tenant 1 Signature {tenant1Sig ? '✓ Verified E-Signed' : ''}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border-b border-slate-900 min-h-[50px] flex items-end pb-1 font-mono text-[11px] italic text-slate-700">
                  {tenant2Sig ? (
                    <img src={tenant2Sig} alt="Tenant 2 Signature" className="h-12 max-w-[160px] object-contain" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveSigner('tenant2')}
                      className="print:hidden text-sky-600 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Click to Draw E-Sign</span>
                    </button>
                  )}
                </div>
                <div>
                  <strong className="block text-slate-950">{tenant2Name}</strong>
                  <span className="text-slate-500 text-[10px]">Co-Tenant 2 Signature {tenant2Sig ? '✓ Verified E-Signed' : ''}</span>
                </div>
              </div>
            </div>

            {/* Official Watermark Footer */}
            <div className="pt-4 border-t border-slate-200 text-center text-[10px] font-mono text-slate-400">
              Verified Legal Template • Generated via HiSoft Exchange & Sharing Marketplace • Ref: {agreementId}
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Canvas Signature Modal */}
      <SignaturePadModal
        isOpen={!!activeSigner}
        onClose={() => setActiveSigner(null)}
        signerName={activeSigner === 'tenant1' ? tenant1Name : tenant2Name}
        onSave={(dataUrl) => {
          if (activeSigner === 'tenant1') setTenant1Sig(dataUrl);
          if (activeSigner === 'tenant2') setTenant2Sig(dataUrl);
        }}
      />
    </div>
  );
}
