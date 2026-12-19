import React, { useState } from 'react';
import {
  ShieldCheck,
  Printer,
  FileText,
  User,
  Home,
  MapPin,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function PoliceVerificationPage() {
  const { lang } = useLanguage();
  const toast = useToast();

  const [stateName, setStateName] = useState('Delhi / NCR (Delhi Police)');
  const [tenantName, setTenantName] = useState('Amit Kumar Sharma');
  const [fatherName, setFatherName] = useState('Ramesh Sharma');
  const [tenantPhone, setTenantPhone] = useState('+91 98765 43210');
  const [tenantAadhaar, setTenantAadhaar] = useState('XXXX-XXXX-8921');
  const [occupation, setOccupation] = useState('Software Engineer @ Infosys Ltd');
  const [officeAddress, setOfficeAddress] = useState('Plot 44, Electronic City, Bengaluru - 560100');

  const [permAddress, setPermAddress] = useState('House 12, Ward 4, Shastri Nagar, Jaipur, Rajasthan - 302016');
  const [permPoliceStation, setPermPoliceStation] = useState('Bani Park Police Station');

  const [rentAddress, setRentAddress] = useState('Flat 302, Green Glen Layout, Bellandur, Bengaluru - 560103');
  const [landlordName, setLandlordName] = useState('Suresh Reddy');
  const [landlordPhone, setLandlordPhone] = useState('+91 98450 12345');

  const [ref1, setRef1] = useState('Vikram Singh (+91 98111 22334) - Colleague');
  const [ref2, setRef2] = useState('Deepak Joshi (+91 99222 33445) - Neighbor');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Hero Header (Hidden in Print) */}
        <div className="print:hidden bg-gradient-to-r from-blue-800 via-indigo-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-blue-200 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
              <span>Statutory Police Verification Form</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
              <FileText className="w-7 h-7 text-sky-400" />
              <span>Tenant Police Verification Form</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Generate official State Police Tenant Verification Form (Annexure A) with landlord undertaking & local references.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-black text-xs flex items-center space-x-2 shadow-lg shadow-sky-500/25 cursor-pointer transition active:scale-95 shrink-0 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official Form (A4)</span>
          </button>
        </div>

        {/* Input Details Editor (Hidden in Print) */}
        <div className="print:hidden bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
            Edit Verification Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-slate-500 font-bold mb-1">State / Police Dept</label>
              <select
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-semibold"
              >
                <option value="Delhi / NCR (Delhi Police)">Delhi Police (Annexure A)</option>
                <option value="Bengaluru / Karnataka Police">Karnataka State Police</option>
                <option value="Mumbai / Maharashtra Police">Maharashtra Police</option>
                <option value="Noida / UP Police">UP Police (Tenancy Cell)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Tenant Full Name</label>
              <input
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Father's Name</label>
              <input
                type="text"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Tenant Phone</label>
              <input
                type="text"
                value={tenantPhone}
                onChange={(e) => setTenantPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Aadhaar (Masked)</label>
              <input
                type="text"
                value={tenantAadhaar}
                onChange={(e) => setTenantAadhaar(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Employer / Occupation</label>
              <input
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
              />
            </div>
          </div>
        </div>

        {/* OFFICIAL A4 PRINTABLE DOCUMENT */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-300 shadow-lg text-slate-900 max-w-[850px] mx-auto print:p-0 print:border-none print:shadow-none print:m-0">
          
          {/* Header */}
          <div className="text-center pb-6 border-b-2 border-slate-900">
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              INFORMATION SHEET OF TENANT
            </h2>
            <p className="text-xs font-bold text-slate-600 mt-0.5">
              {stateName} • Form Annexure 'A'
            </p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-semibold">
              Mandatory under Section 188 Indian Penal Code &amp; State Police Act
            </p>
          </div>

          {/* Form Body Table */}
          <div className="mt-6 space-y-4 text-xs">

            {/* Passport Photo Box */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="font-bold text-slate-600">Verification Ref: <span className="font-mono text-slate-900">POL/TEN/2026/0941</span></div>
                <div className="font-bold text-slate-600">Police Station Jurisdiction: <span className="text-slate-900 underline font-semibold">Local Area Police Station</span></div>
              </div>
              <div className="w-28 h-32 border-2 border-dashed border-slate-400 flex flex-col items-center justify-center text-center p-2 text-[10px] text-slate-400 shrink-0">
                <span>Affix Passport Size Photo of Tenant</span>
              </div>
            </div>

            {/* Section 1: Tenant Details */}
            <div className="border border-slate-300 rounded-xl overflow-hidden mt-4">
              <div className="bg-slate-100 font-bold px-3 py-1.5 uppercase text-[11px] border-b border-slate-300">
                1. Tenant Personal Information
              </div>
              <div className="p-3 grid grid-cols-2 gap-2">
                <div><span className="font-bold">Full Name:</span> {tenantName}</div>
                <div><span className="font-bold">Father's / Husband's Name:</span> {fatherName}</div>
                <div><span className="font-bold">Mobile Number:</span> {tenantPhone}</div>
                <div><span className="font-bold">Aadhaar Card No:</span> {tenantAadhaar}</div>
                <div className="col-span-2"><span className="font-bold">Occupation &amp; Employer:</span> {occupation}</div>
                <div className="col-span-2"><span className="font-bold">Office Address:</span> {officeAddress}</div>
              </div>
            </div>

            {/* Section 2: Permanent Address */}
            <div className="border border-slate-300 rounded-xl overflow-hidden">
              <div className="bg-slate-100 font-bold px-3 py-1.5 uppercase text-[11px] border-b border-slate-300">
                2. Permanent Hometown Address
              </div>
              <div className="p-3 space-y-1.5">
                <div><span className="font-bold">Address:</span> {permAddress}</div>
                <div><span className="font-bold">Home Police Station:</span> {permPoliceStation}</div>
              </div>
            </div>

            {/* Section 3: Rented Property & Landlord */}
            <div className="border border-slate-300 rounded-xl overflow-hidden">
              <div className="bg-slate-100 font-bold px-3 py-1.5 uppercase text-[11px] border-b border-slate-300">
                3. Particulars of Rented Premises &amp; Landlord
              </div>
              <div className="p-3 grid grid-cols-2 gap-2">
                <div className="col-span-2"><span className="font-bold">Rented Premises Address:</span> {rentAddress}</div>
                <div><span className="font-bold">Landlord / Owner Name:</span> {landlordName}</div>
                <div><span className="font-bold">Landlord Contact No:</span> {landlordPhone}</div>
              </div>
            </div>

            {/* Section 4: References */}
            <div className="border border-slate-300 rounded-xl overflow-hidden">
              <div className="bg-slate-100 font-bold px-3 py-1.5 uppercase text-[11px] border-b border-slate-300">
                4. Two Local References (Not Related to Tenant)
              </div>
              <div className="p-3 space-y-1">
                <div><span className="font-bold">Reference 1:</span> {ref1}</div>
                <div><span className="font-bold">Reference 2:</span> {ref2}</div>
              </div>
            </div>

            {/* Declaration & Signatures */}
            <div className="pt-6 space-y-6">
              <p className="text-[10px] text-slate-600 leading-relaxed text-justify">
                <strong>Declaration:</strong> I hereby declare that the particulars provided above are true to the best of my knowledge and belief. No criminal case is pending against me in any court of law or police station. I understand that submitting false particulars is a punishable offense under law.
              </p>

              <div className="grid grid-cols-2 pt-12 gap-8 text-center text-xs font-bold">
                <div>
                  <div className="border-t border-slate-900 pt-1.5">
                    Signature of Tenant
                  </div>
                  <div className="text-[10px] text-slate-400 font-normal">Date: {new Date().toLocaleDateString('en-IN')}</div>
                </div>

                <div>
                  <div className="border-t border-slate-900 pt-1.5">
                    Signature / Thumb Impression of Landlord
                  </div>
                  <div className="text-[10px] text-slate-400 font-normal">Verified &amp; Consented</div>
                </div>
              </div>

              <div className="border-t-2 border-dashed border-slate-300 pt-4 text-center text-[10px] text-slate-400">
                Official Police Station Seal &amp; Receipt Acknowledgment
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
