import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Printer, 
  Share2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUtilityRecord } from '../hooks/useUtilityRecord';

export default function RoomInventoryPage() {
  const [flatAddress, setFlatAddress] = useState('Flat 402, Royal Palms Heights, Whitefield, Bengaluru');
  const [tenantName, setTenantName] = useState('Aarav Sharma');
  const [landlordName, setLandlordName] = useState('Vikram Singhania (Owner / Flatmate)');
  const [inspectionDate, setInspectionDate] = useState('2026-11-20');
  const [meterReading, setMeterReading] = useState('4820 kWh');

  // Inventory inspection items
  const [items, setItems] = useState([
    { id: 1, area: 'Bedroom', item: 'Ceiling Fan & Speed Regulator', condition: 'Mint (5★)', note: 'Clean and functional at high speed' },
    { id: 2, area: 'Bedroom', item: 'Wardrobe & Master Locker Keys', condition: 'Good (4★)', note: '2 sets of keys handed over' },
    { id: 3, area: 'Bedroom', item: 'Wall Paint & Plaster', condition: 'Minor Scratches (3★)', note: 'Small nail mark near right window' },
    { id: 4, area: 'Bedroom', item: 'Window Mosquito Mesh & Latches', condition: 'Good (4★)', note: 'Intact without tears' },
    { id: 5, area: 'Bathroom', item: 'Electric Geyser (25L)', condition: 'Working (5★)', note: 'Heats water in 10 minutes' },
    { id: 6, area: 'Bathroom', item: 'Mirror & Vanity Cabinet', condition: 'Good (4★)', note: 'No chips or cracks' },
    { id: 7, area: 'Bathroom', item: 'Shower & Tap Leakage', condition: 'No Leaks (5★)', note: 'Water pressure verified' },
    { id: 8, area: 'Common/Kitchen', item: 'Piped Gas Connection & Burners', condition: 'Working (5★)', note: 'Auto-ignition functional' },
  ]);

  const { saveUtility } = useUtilityRecord('room_inventory', 'Room Move-In Inventory Report', (d) => {
    if (d.flatAddress) setFlatAddress(d.flatAddress);
    if (d.tenantName) setTenantName(d.tenantName);
    if (d.landlordName) setLandlordName(d.landlordName);
    if (d.inspectionDate) setInspectionDate(d.inspectionDate);
    if (d.meterReading) setMeterReading(d.meterReading);
    if (Array.isArray(d.items)) setItems(d.items);
  });

  const handleConditionChange = (id, newCondition) => {
    const updated = items.map(it => it.id === id ? { ...it, condition: newCondition } : it);
    setItems(updated);
    saveUtility({ flatAddress, tenantName, landlordName, inspectionDate, meterReading, items: updated });
  };

  const handleNoteChange = (id, newNote) => {
    const updated = items.map(it => it.id === id ? { ...it, note: newNote } : it);
    setItems(updated);
    saveUtility({ flatAddress, tenantName, landlordName, inspectionDate, meterReading, items: updated });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const text = `📋 *CERTIFIED ROOM MOVE-IN INVENTORY REPORT*
Property: *${flatAddress}*
Tenant: *${tenantName}* | Co-signer: *${landlordName}*
Inspection Date: ${inspectionDate}
Electricity Meter Reading: ${meterReading}

*Inspected Items Status:*
${items.map(it => `• [${it.area}] ${it.item}: ${it.condition} (${it.note || 'OK'})`).join('\n')}

_Generated via HiSoft Co-Living Inventory Inspector. Valid proof of room handover condition._`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-3 print:hidden">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-black">
            <ClipboardCheck className="w-4 h-4" />
            <span>Security Deposit Protection • Move-in & Move-out Audit</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Digital Room Inventory & Handover Inspector
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            Document pre-existing room conditions, wall marks, and geyser/fan status before paying your deposit. Generates a signed, court-valid handover report.
          </p>
        </div>

        {/* Input Configuration Grid (Print Hidden) */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-4 print:hidden text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-black text-sm text-slate-900 dark:text-white">
              Premises & Parties Information
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Form Ref: INV-2026-8941</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Property Address</label>
              <input
                type="text"
                value={flatAddress}
                onChange={(e) => setFlatAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Incoming Tenant Name</label>
                <input
                  type="text"
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Owner / Primary Leaser</label>
                <input
                  type="text"
                  value={landlordName}
                  onChange={(e) => setLandlordName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Inspection Handover Date</label>
              <input
                type="date"
                value={inspectionDate}
                onChange={(e) => setInspectionDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-bold mb-1">Electricity Meter Reading at Move-In</label>
              <input
                type="text"
                value={meterReading}
                onChange={(e) => setMeterReading(e.target.value)}
                placeholder="e.g. 4820 kWh"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Printable Formal Inventory Sheet (A4 Sheet on Print) */}
        <div className="bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-300 shadow-2xl space-y-6 print:border-none print:shadow-none print:p-0 print:m-0 font-serif leading-relaxed">
          
          {/* Header */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <span className="text-[10px] font-sans font-black uppercase tracking-widest text-slate-500 block">
              Co-Living Tenancy Safeguard Document
            </span>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              Pre-Occupancy Room Inventory &amp; Condition Deed
            </h2>
            <p className="text-xs text-slate-600 font-sans italic">
              Conducted pursuant to Model Tenancy Act principles for peaceful deposit security
            </p>
          </div>

          {/* Premises Details Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-sans">
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Premises:</span>
              <strong className="text-slate-800">{flatAddress}</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Move-In Tenant:</span>
              <strong className="text-slate-800">{tenantName}</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Handover Date:</span>
              <strong className="text-slate-800">{inspectionDate}</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Meter Initial:</span>
              <strong className="text-slate-800 font-mono">{meterReading}</strong>
            </div>
          </div>

          {/* Inventory Table */}
          <div className="space-y-2 font-sans text-xs">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
              Itemized Fixtures &amp; Structural Condition
            </span>
            <div className="border border-slate-300 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-700 font-black text-[11px] uppercase border-b border-slate-300">
                  <tr>
                    <th className="py-2.5 px-3">Area</th>
                    <th className="py-2.5 px-3">Item / Fixture</th>
                    <th className="py-2.5 px-3">Recorded Condition</th>
                    <th className="py-2.5 px-3">Remarks / Pre-Existing Defects</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[11px]">
                  {items.map((it) => (
                    <tr key={it.id} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold text-slate-500">{it.area}</td>
                      <td className="py-2 px-3 font-black text-slate-900">{it.item}</td>
                      <td className="py-2 px-3">
                        <select
                          value={it.condition}
                          onChange={(e) => handleConditionChange(it.id, e.target.value)}
                          className="px-2 py-1 rounded border border-slate-300 font-bold text-slate-800 bg-white outline-none print:border-none print:bg-transparent"
                        >
                          <option value="Mint (5★)">Mint (5★)</option>
                          <option value="Good (4★)">Good (4★)</option>
                          <option value="Minor Scratches (3★)">Minor Scratches (3★)</option>
                          <option value="Damaged (1★)">Damaged (1★)</option>
                          <option value="Working (5★)">Working (5★)</option>
                          <option value="No Leaks (5★)">No Leaks (5★)</option>
                        </select>
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={it.note}
                          onChange={(e) => handleNoteChange(it.id, e.target.value)}
                          className="w-full px-2 py-1 rounded border border-slate-200 text-slate-700 bg-white outline-none print:border-none print:bg-transparent"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Legal Non-Liability Clause */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 font-sans space-y-1">
            <strong>Declaration of Non-Liability for Pre-Existing Wear &amp; Tear:</strong>
            <p>
              Both parties mutually confirm that all wear, tear, scratches, and fixture conditions listed above were documented prior to key handover. The tenant shall not be liable for deduction of security deposit concerning any item noted herein at the time of tenancy termination.
            </p>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-8 border-t-2 border-slate-900 font-sans text-xs">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Incoming Tenant Signature:</span>
                <div className="text-base font-bold italic text-sky-800 font-serif">
                  {tenantName}
                </div>
              </div>
              <div className="text-[10px] text-slate-400">Date: {inspectionDate} • Verified on Move-in</div>
            </div>

            <div className="space-y-6 text-right">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Owner / Primary Leaser Signature:</span>
                <div className="text-base font-bold italic text-sky-800 font-serif">
                  {landlordName}
                </div>
              </div>
              <div className="text-[10px] text-slate-400">Date: {inspectionDate} • Keys Handed Over</div>
            </div>
          </div>

        </div>

        {/* Action Bottom Bar (Print Hidden) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm print:hidden">
          <Link
            to="/agreement"
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center space-x-1"
          >
            <span>← Back to Roommate Rental Deed Generator</span>
          </Link>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleWhatsAppShare}
              className="px-4 py-2.5 rounded-xl border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 text-xs font-black flex items-center space-x-1.5 transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Copy on WhatsApp</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-black text-xs shadow-md flex items-center space-x-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print A4 / Save PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
