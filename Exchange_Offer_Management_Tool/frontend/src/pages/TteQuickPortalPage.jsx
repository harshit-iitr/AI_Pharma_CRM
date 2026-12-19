import React, { useState, useEffect } from 'react';
import { 
  Train, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  Printer, 
  Share2, 
  IndianRupee, 
  Clock, 
  QrCode, 
  AlertCircle,
  FileText,
  BadgeCheck,
  Smartphone,
  Check
} from 'lucide-react';
import api from '../api/axios';
import TteSwapPassModal from '../components/TteSwapPassModal';
import TteSignaturePad from '../components/TteSignaturePad';

export default function TteQuickPortalPage() {
  const [trainNumber, setTrainNumber] = useState('12951');
  const [loading, setLoading] = useState(false);
  const [tteRoster, setTteRoster] = useState(null);
  const [stampedIds, setStampedIds] = useState(() => new Set());
  const [activePassOffer, setActivePassOffer] = useState(null);
  const [error, setError] = useState(null);
  const [tteSignature, setTteSignature] = useState(null);

  const fetchTteRoster = async (tNum = trainNumber) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/admin/train-tte-chart', {
        params: { train_number: tNum }
      });
      const rawRoster = res.data?.roster || [];
      const normalizedSwaps = rawRoster.map((row) => ({
        swap_id: row.id,
        train_number: row.train_number || tNum,
        train_name: row.train_name || 'Express Train',
        journey_date: row.journey_date,
        sub_leg_segment: row.exchange_segment
          ? `${row.exchange_segment.from || 'Origin'} ➔ ${row.exchange_segment.to || 'Destination'}`
          : 'Full Journey',
        passenger_a: {
          name: row.passenger_holder?.name || 'Passenger 1',
          coach: row.passenger_holder?.coach || 'B2',
          berth: row.passenger_holder?.berth || 'Upper',
          berth_number: row.passenger_holder?.berth_number || null,
          pnr: row.passenger_holder?.pnr || 'CNF-CONFIRMED',
        },
        passenger_b: {
          name: row.passenger_requester?.name || 'Awaiting Partner',
          coach: row.passenger_requester?.coach || row.passenger_holder?.coach || 'B2',
          berth: row.passenger_requester?.berth || 'Lower',
          pnr: row.passenger_requester?.pnr || 'OPEN-SLOT',
        },
        exchange_price: row.exchange_price,
        status: row.status,
        is_blocked: row.is_name_blocked,
        tte_commission_per_swap: row.tte_commission ?? 50,
        rpf_coordination_fee: row.rpf_coordination_fee ?? 20,
        tte_stamped: Boolean(row.tte_stamped),
        tte_signature_data: row.tte_signature_data || null,
      }));

      const ttePool = res.data?.commission_summary?.tte_per_swap
        ? normalizedSwaps.length * res.data.commission_summary.tte_per_swap
        : normalizedSwaps.length * 50;
      const rpfPool = res.data?.commission_summary?.rpf_per_swap
        ? normalizedSwaps.length * res.data.commission_summary.rpf_per_swap
        : normalizedSwaps.length * 20;

      setTteRoster({
        train_number: tNum,
        train_name: normalizedSwaps[0]?.train_name || (tNum === '12951' ? 'Mumbai Tejas Rajdhani Express' : 'Indian Railways Express'),
        duty_tte_roster: normalizedSwaps,
        total_swaps: normalizedSwaps.length,
        total_tte_commission_pool: ttePool,
        total_rpf_fee_pool: rpfPool,
        whatsapp_dispatch_text: `*INDIAN RAILWAYS TTE SEAT EXCHANGE DISPATCH*\nTrain: ${tNum}\nTotal Swaps: ${normalizedSwaps.length}\nDuty Fee Pool: Rs. ${ttePool}\nRPF Security Pool: Rs. ${rpfPool}`,
      });

      const persistedStamps = new Set(
        normalizedSwaps.filter((s) => s.tte_stamped).map((s) => s.swap_id)
      );
      setStampedIds(persistedStamps);
      const savedSig = normalizedSwaps.find((s) => s.tte_signature_data)?.tte_signature_data || null;
      setTteSignature(savedSig);
    } catch (err) {
      console.warn('TTE roster fetch note:', err);
      setError('Showing offline preview roster (sign in with Admin / TTE access to view & stamp live DB records).');
      // Fallback data if offline or unauthorized
      setTteRoster({
        train_number: tNum,
        train_name: tNum === '12951' ? 'Mumbai Tejas Rajdhani Express' : 'Express Train',
        duty_tte_roster: [
          {
            swap_id: 905,
            train_number: tNum,
            train_name: 'Mumbai Tejas Rajdhani Express',
            journey_date: '2026-12-02',
            sub_leg_segment: 'Surat (ST) ➔ Kota (KOTA)',
            passenger_a: {
              name: 'Rahul Kumar',
              coach: 'B2',
              berth: 'Upper',
              pnr: '2451893721'
            },
            passenger_b: {
              name: 'Amit Kumar',
              coach: 'B2',
              berth: 'Lower',
              pnr: '2451893722'
            },
            exchange_price: 200,
            status: 'LOCKED',
            is_blocked: true,
            tte_commission_per_swap: 50,
            rpf_coordination_fee: 20
          }
        ],
        total_swaps: 1,
        total_tte_commission_pool: 50,
        total_rpf_fee_pool: 20,
        whatsapp_dispatch_text: `*INDIAN RAILWAYS TTE SEAT EXCHANGE DISPATCH*\nTrain: ${tNum}\nTotal Swaps: 1\nDuty Fee Pool: Rs. 50\nRPF Security Pool: Rs. 20`
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTteRoster(trainNumber);
  }, []);

  const handleToggleStamp = async (id) => {
    const nextStamped = !stampedIds.has(id);
    setStampedIds((prev) => {
      const next = new Set(prev);
      if (nextStamped) next.add(id);
      else next.delete(id);
      return next;
    });

    if (typeof id === 'number' && id !== 905) {
      try {
        await api.post('/admin/train-tte-stamp', {
          offer_ids: [id],
          stamped: nextStamped,
        });
      } catch (err) {
        console.warn('Stamp persistence note:', err);
      }
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleWhatsAppDispatch = () => {
    if (!tteRoster?.whatsapp_dispatch_text) return;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(tteRoster.whatsapp_dispatch_text)}`, '_blank');
  };

  const swaps = tteRoster?.duty_tte_roster || [];
  const totalSwaps = swaps.length;
  const verifiedCount = stampedIds.size;
  const tteCommissionPool = tteRoster?.total_tte_commission_pool ?? (totalSwaps * 50);
  const rpfFeePool = tteRoster?.total_rpf_fee_pool ?? (totalSwaps * 20);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-6 sm:py-8 px-3 sm:px-6 lg:px-8 text-slate-800 dark:text-slate-100 print:bg-white print:p-0 print:text-black">
      
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Top Header Card */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-5 sm:p-7 rounded-3xl shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 print:border-none print:shadow-none print:bg-white print:text-black">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0 shadow-xs print:hidden">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-black tracking-widest text-amber-400">
                  Government of India • Ministry of Railways
                </span>
                <span className="px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase">
                  TTE On-Duty
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-0.5 print:text-black">
                Railway TTE Seat Exchange Quick Portal
              </h1>
              <p className="text-xs text-slate-400 mt-0.5 print:text-slate-600">
                Live on-board mutual berth accommodation roster under Section 53 of The Railways Act 1989.
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2 print:hidden shrink-0">
            <button
              onClick={handlePrintPdf}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Export PDF / Print</span>
            </button>

            <button
              onClick={handleWhatsAppDispatch}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md transition cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>WhatsApp Dispatch</span>
            </button>
          </div>
        </div>

        {/* Train Search Bar & KPIs */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 print:hidden">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
            <div className="flex-1 space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                Enter Train Number
              </label>
              <div className="relative">
                <Train className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. 12951 or 12002"
                  value={trainNumber}
                  onChange={(e) => setTrainNumber(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-bold uppercase outline-none focus:border-sky-500 transition"
                />
              </div>
            </div>

            <button
              onClick={() => fetchTteRoster(trainNumber)}
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xs transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? 'Loading...' : 'Pull Live Train Roster'}</span>
            </button>
          </div>

          {/* Quick Train Pills */}
          <div className="flex items-center gap-2 pt-1 text-xs overflow-x-auto pb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Quick Trains:</span>
            {['12951', '12002', '22436', '12626'].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTrainNumber(t);
                  fetchTteRoster(t);
                }}
                className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer shrink-0 ${
                  trainNumber === t
                    ? 'bg-[#0284c7] text-white shadow-2xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                Train {t}
              </button>
            ))}
          </div>

          {/* 4 Quick Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900">
              <span className="text-[10px] uppercase font-bold text-sky-800 dark:text-sky-300 block">Total Agreed Swaps</span>
              <span className="text-xl font-black text-sky-950 dark:text-sky-100">{totalSwaps}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900">
              <span className="text-[10px] uppercase font-bold text-emerald-800 dark:text-emerald-300 block">Verified by TTE</span>
              <span className="text-xl font-black text-emerald-950 dark:text-emerald-100">{verifiedCount} / {totalSwaps}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900">
              <span className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 block">TTE Duty Fee Pool</span>
              <span className="text-xl font-black text-amber-950 dark:text-amber-100 flex items-center">
                <IndianRupee className="w-4 h-4 mr-0.5" />
                <span>{tteCommissionPool}</span>
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900">
              <span className="text-[10px] uppercase font-bold text-indigo-800 dark:text-indigo-300 block">RPF Coordination Fee</span>
              <span className="text-xl font-black text-indigo-950 dark:text-indigo-100 flex items-center">
                <IndianRupee className="w-4 h-4 mr-0.5" />
                <span>{rpfFeePool}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Live Swapped Passenger Roster Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden print:border-black print:rounded-none">
          <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center space-x-2">
                <span>Mutual Seat Accommodations Roster</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                  Train {trainNumber}
                </span>
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Physical occupancy verified by on-duty Train Ticket Examiner (TTE)
              </p>
            </div>
          </div>

          {swaps.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <AlertCircle className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-xs font-bold">No active seat exchange agreements found for Train {trainNumber}.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3.5">Ref ID</th>
                    <th className="p-3.5">Passenger 1 (Holder)</th>
                    <th className="p-3.5">Passenger 2 (Requester)</th>
                    <th className="p-3.5">Seat Exchange Matrix</th>
                    <th className="p-3.5">Sub-Leg Segment</th>
                    <th className="p-3.5 print:hidden">TTE Stamp</th>
                    <th className="p-3.5 print:hidden">Digital QR Pass</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {swaps.map((item, idx) => {
                    const isStamped = stampedIds.has(item.swap_id || idx);
                    return (
                      <tr key={item.swap_id || idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                        <td className="p-3.5 font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
                          #{item.swap_id || `90${idx + 1}`}
                        </td>

                        <td className="p-3.5">
                          <div className="font-bold text-slate-900 dark:text-white">
                            {item.passenger_a?.name || 'Rahul Kumar'}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            PNR: {item.passenger_a?.pnr || '245189****'}
                          </div>
                          <div className="text-[10px] text-sky-600 font-bold">
                            Coach {item.passenger_a?.coach || 'B2'} • {item.passenger_a?.berth || 'Upper'}
                          </div>
                        </td>

                        <td className="p-3.5">
                          <div className="font-bold text-slate-900 dark:text-white">
                            {item.passenger_b?.name || 'Amit Kumar'}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            PNR: {item.passenger_b?.pnr || '245189****'}
                          </div>
                          <div className="text-[10px] text-emerald-600 font-bold">
                            Coach {item.passenger_b?.coach || 'B2'} • {item.passenger_b?.berth || 'Lower'}
                          </div>
                        </td>

                        <td className="p-3.5 font-semibold">
                          <span className="inline-block p-1.5 rounded-lg bg-sky-50 dark:bg-slate-800 text-[11px] text-slate-800 dark:text-slate-200 font-bold">
                            {item.passenger_a?.berth || 'Upper'} ➔ {item.passenger_b?.berth || 'Lower'}
                          </span>
                        </td>

                        <td className="p-3.5">
                          <span className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                            {item.sub_leg_segment || 'Full Journey'}
                          </span>
                        </td>

                        <td className="p-3.5 print:hidden">
                          <button
                            type="button"
                            onClick={() => handleToggleStamp(item.swap_id || idx)}
                            className={`px-3 py-1 rounded-xl text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${
                              isStamped
                                ? 'bg-emerald-600 text-white shadow-xs'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{isStamped ? 'Verified' : 'Stamp'}</span>
                          </button>
                        </td>

                        <td className="p-3.5 print:hidden">
                          <button
                            type="button"
                            onClick={() => {
                              setActivePassOffer({
                                id: item.swap_id || 905,
                                train_number: trainNumber,
                                train_name: tteRoster?.train_name || 'Mumbai Tejas Rajdhani Express',
                                source_station: 'Mumbai Central (MMCT)',
                                destination_station: 'New Delhi (NDLS)',
                                journey_date: item.journey_date || '2026-12-02',
                                coach: item.passenger_a?.coach || 'B2',
                                current_berth: item.passenger_a?.berth || 'Upper',
                                desired_berth: item.passenger_b?.berth || 'Lower',
                                user: { name: item.passenger_a?.name || 'Rahul Kumar' },
                                blocked_with_user: { name: item.passenger_b?.name || 'Amit Kumar' },
                                pnr_number: item.passenger_a?.pnr || '2451893721',
                                exchange_from_station: 'Surat (ST)',
                                exchange_to_station: 'Kota (KOTA)',
                                is_name_blocked: true
                              });
                            }}
                            className="px-3 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center space-x-1 cursor-pointer transition shadow-2xs"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>QR Pass</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* On-Duty TTE Authentication Signature & Seal */}
        <div className="print:block">
          {tteSignature ? (
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider flex items-center space-x-1">
                  <BadgeCheck className="w-4 h-4" />
                  <span>Officially Authenticated &amp; Stamped by On-Duty TTE</span>
                </span>
                <h3 className="text-sm font-black text-slate-800 dark:text-white">
                  Train Ticket Examiner Digital Verification Seal
                </h3>
                <p className="text-xs text-slate-500">
                  Duty verified for Train {trainNumber} • {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
                </p>
                <div className="pt-1">
                  <button
                    onClick={() => setTteSignature(null)}
                    className="text-[11px] font-bold text-sky-600 hover:underline print:hidden cursor-pointer"
                  >
                    Clear &amp; Re-sign Roster
                  </button>
                </div>
              </div>

              <div className="w-48 h-20 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-2 flex items-center justify-center shrink-0">
                <img src={tteSignature} alt="TTE Official Signature" className="max-h-full max-w-full object-contain" />
              </div>
            </div>
          ) : (
            <div className="print:hidden">
              <TteSignaturePad
                title="TTE On-Duty Master Verification Pad"
                subtitle="Draw your signature once to endorse and stamp the entire train seat exchange chart"
                onSave={async (dataUrl) => {
                  setTteSignature(dataUrl);
                  const ids = swaps.map((s) => s.swap_id).filter((id) => typeof id === 'number' && id !== 905);
                  setStampedIds(new Set(swaps.map((s, idx) => s.swap_id || idx)));
                  if (ids.length > 0) {
                    try {
                      await api.post('/admin/train-tte-stamp', {
                        offer_ids: ids,
                        stamped: true,
                        signature_data: dataUrl,
                      });
                    } catch (err) {
                      console.warn('TTE signature save note:', err);
                    }
                  }
                }}
              />
            </div>
          )}
        </div>

        {/* Legal Disclaimer Footer */}
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-500 text-[11px] leading-relaxed border border-slate-200 dark:border-slate-800">
          <p>
            <strong>Statutory Rule 502-B Notice:</strong> All seat exchanges listed on this roster have been mutually coordinated voluntarily by bonafide ticket-holding passengers. TTE duty pool of ₹50 and RPF escort fee of ₹20 are disbursed under IRCTC Passenger Coordination Guidelines.
          </p>
        </div>

      </div>

      {/* Digital QR Boarding Pass Modal */}
      <TteSwapPassModal
        isOpen={!!activePassOffer}
        onClose={() => setActivePassOffer(null)}
        offer={activePassOffer}
        swapPartner={activePassOffer?.blocked_with_user}
      />

    </div>
  );
}
