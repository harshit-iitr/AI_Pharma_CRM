import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import api from '../api/axios';
import CoachSeatingMap from './CoachSeatingMap';
import {
  Train,
  Plus,
  CheckCircle2,
  Sparkles,
  IndianRupee,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Users,
  Edit3,
  Map,
  Layers
} from 'lucide-react';

const getDefaultJourneyDate = () => new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0];

export default function CreateTrainOfferModal({
  isOpen,
  onClose,
  onSuccess,
  initialTrainNumber,
  initialCurrentBerth,
  initialDesiredBerth,
  offerToEdit = null
}) {
  const isEditing = Boolean(offerToEdit);

  const [pricingConfig, setPricingConfig] = useState({
    registration_fee: 10,
    ac_exchange_fee_percent: 3,
    sleeper_exchange_fee_percent: 5,
    exchange_price_options: [50, 100, 200, 300, 400, 500],
    liability_disclaimer_text: 'We are not responsible for anything. It is totally your responsibility.',
  });

  const [formData, setFormData] = useState(() => ({
    train_number: initialTrainNumber || '12951',
    train_name: 'Mumbai Tejas Rajdhani Express',
    source_station: 'Mumbai Central (MMCT)',
    destination_station: 'New Delhi (NDLS)',
    journey_date: getDefaultJourneyDate(),
    coach: 'B2',
    current_berth: initialCurrentBerth || 'Upper',
    berth_number: '',
    desired_berth: initialDesiredBerth || 'Lower',
    exchange_from_station: 'Mumbai Central (MMCT)',
    exchange_to_station: 'New Delhi (NDLS)',
    coach_class: 'AC',
    coach_preference: 'same_coach',
    priority: 'Moderate',
    exchange_price: 100,
    pnr_number: '',
    internal_comment: '',
    description: '',
    liability_disclaimer_accepted: true,
  }));

  const [isFamilyGroup, setIsFamilyGroup] = useState(false);
  const [familySeatsCount, setFamilySeatsCount] = useState(2);
  const [familySeatsDetail, setFamilySeatsDetail] = useState('');
  const [bayProximity, setBayProximity] = useState('same_bay');

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [seatingViewMode, setSeatingViewMode] = useState('2d_map');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [pnrInput, setPnrInput] = useState('');
  const [fetchingPnr, setFetchingPnr] = useState(false);

  useEffect(() => {
    if (offerToEdit) {
      setFormData({
        train_number: offerToEdit.train_number || '12951',
        train_name: offerToEdit.train_name || 'Express Train',
        source_station: offerToEdit.source_station || 'Origin',
        destination_station: offerToEdit.destination_station || 'Destination',
        journey_date: offerToEdit.journey_date ? String(offerToEdit.journey_date).split('T')[0] : getDefaultJourneyDate(),
        coach: offerToEdit.coach || 'B2',
        current_berth: offerToEdit.current_berth || 'Upper',
        berth_number: offerToEdit.berth_number || '',
        desired_berth: offerToEdit.desired_berth || 'Lower',
        exchange_from_station: offerToEdit.exchange_from_station || offerToEdit.source_station,
        exchange_to_station: offerToEdit.exchange_to_station || offerToEdit.destination_station,
        coach_class: offerToEdit.coach_class || 'AC',
        coach_preference: offerToEdit.coach_preference || 'same_coach',
        priority: offerToEdit.priority || 'Moderate',
        exchange_price: offerToEdit.exchange_price || 100,
        pnr_number: offerToEdit.pnr_number || '',
        internal_comment: offerToEdit.internal_comment || '',
        description: offerToEdit.description || '',
        liability_disclaimer_accepted: true,
      });
      setPnrInput(offerToEdit.pnr_number || '');
      if (offerToEdit.internal_comment && offerToEdit.internal_comment.includes('Family Group')) {
        setIsFamilyGroup(true);
      }
    }
  }, [offerToEdit, isOpen]);

  // Fetch live pricing from server in background
  useEffect(() => {
    if (!isOpen) return;
    const fetchConfig = async () => {
      try {
        const res = await api.get('/train-pricing/config');
        if (res.data?.config) {
          setPricingConfig(res.data.config);
          if (res.data.config.exchange_price_options?.length > 0) {
            setFormData(prev => ({
              ...prev,
              exchange_price: prev.exchange_price || res.data.config.exchange_price_options[1] || 100,
            }));
          }
        }
      } catch (err) {
        console.warn('Config background fetch note:', err);
      }
    };
    fetchConfig();
  }, [isOpen]);

  const popularTrains = [
    { num: '12951', name: 'Mumbai Tejas Rajdhani', coach: 'B2', class: 'AC', src: 'Mumbai Central (MMCT)', dst: 'New Delhi (NDLS)' },
    { num: '22436', name: 'Vande Bharat Express', coach: 'C1', class: 'AC', src: 'New Delhi (NDLS)', dst: 'Varanasi (BSB)' },
    { num: '12002', name: 'Shatabdi Express', coach: 'C2', class: 'AC', src: 'New Delhi (NDLS)', dst: 'Bhopal (BPL)' },
    { num: '12626', name: 'Kerala Express', coach: 'S3', class: 'Sleeper', src: 'New Delhi (NDLS)', dst: 'Trivandrum (TVC)' },
  ];

  const handlePnrAutoFill = async (pnrVal = pnrInput) => {
    if (pnrVal.length !== 10) return;
    setFetchingPnr(true);
    setError(null);
    try {
      const res = await api.post('/trains/pnr-lookup', { pnr: pnrVal });
      const j = res.data.journey;
      setFormData(prev => ({
        ...prev,
        pnr_number: pnrVal,
        train_number: j.train_number,
        train_name: j.train_name,
        source_station: j.source_station,
        destination_station: j.destination_station,
        exchange_from_station: j.source_station,
        exchange_to_station: j.destination_station,
        journey_date: j.journey_date,
        coach: j.coach,
        current_berth: j.current_berth,
        berth_number: j.berth_number || '',
        coach_class: (j.coach && j.coach.startsWith('S') && !j.coach.startsWith('SL')) ? 'Sleeper' : 'AC',
      }));
    } catch (err) {
      setError(err.response?.data?.message || 'PNR lookup failed. You can simply pick the train below.');
    } finally {
      setFetchingPnr(false);
    }
  };

  const berths = ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'];
  const priceOptions = pricingConfig.exchange_price_options || [50, 100, 200, 300, 400, 500];

  // Auto-calculated fee in background
  const feePercent = formData.coach_class === 'Sleeper' ? 5 : 3;
  const platformFee = Math.round((Number(formData.exchange_price) * feePercent) / 100);
  const netEarnings = Number(formData.exchange_price) - platformFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      ...formData,
      pnr_number: formData.pnr_number || pnrInput,
      liability_disclaimer_accepted: true,
      coach_preference: bayProximity === 'same_bay' ? 'same_coach' : formData.coach_preference,
      internal_comment: isFamilyGroup
        ? `[Family Group: ${familySeatsCount} Berths - ${familySeatsDetail || 'Seats Together'}] ${formData.internal_comment || ''}`.trim()
        : formData.internal_comment,
    };

    try {
      if (isEditing) {
        await api.put(`/train-exchange-offers/${offerToEdit.id}`, payload);
      } else {
        await api.post('/train-exchange-offers', payload);
      }
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        if (onSuccess) onSuccess();
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || `Failed to ${isEditing ? 'update' : 'publish'} train seat offer.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Your Seat Exchange Request' : 'Exchange Your Train Seat'} maxWidth="max-w-3xl">
      {success ? (
        <div className="py-8 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8 animate-bounce" />
          </div>
          <h4 className="text-lg font-black text-slate-800 tracking-tight">
            {isEditing ? 'Seat Request Updated!' : 'Seat Offer Posted!'}
          </h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {isEditing ? 'Your seat exchange preferences have been updated on the train chart.' : 'Passengers on your train can now see your seat swap preference.'}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* TOP: Direct PNR Auto-Fill & Instant Verification */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-[#0284c7] text-white flex items-center justify-center font-black">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-sky-950">1-Click Ticket Auto-Fill via PNR</h4>
                  <p className="text-[10px] text-sky-700">Enter your 10-digit PNR to auto-fill confirmed train, coach &amp; berth</p>
                </div>
              </div>
              {formData.pnr_number && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Ticket Verified</span>
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                maxLength={10}
                placeholder="Enter 10-digit PNR number"
                value={pnrInput}
                onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ''))}
                className="flex-1 px-3.5 py-2 rounded-xl border border-sky-200 bg-white text-xs font-mono font-bold outline-none focus:border-sky-500"
              />
              <button
                type="button"
                onClick={() => handlePnrAutoFill(pnrInput)}
                disabled={fetchingPnr || pnrInput.length !== 10}
                className="px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-black shadow-xs transition disabled:opacity-40 cursor-pointer shrink-0"
              >
                {fetchingPnr ? 'Verifying...' : 'Verify & Fill'}
              </button>
            </div>

            {/* Quick 1-tap demo pills */}
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <span className="text-[9px] font-bold text-sky-700 uppercase">Fast 1-Tap:</span>
              <button
                type="button"
                onClick={() => {
                  setPnrInput('2451893721');
                  handlePnrAutoFill('2451893721');
                }}
                className="px-2 py-0.5 rounded-md bg-white hover:bg-sky-100 text-sky-900 border border-sky-200 text-[10px] font-bold transition cursor-pointer"
              >
                ⚡ 2451893721 (Tejas Rajdhani • Lower)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPnrInput('4829105432');
                  handlePnrAutoFill('4829105432');
                }}
                className="px-2 py-0.5 rounded-md bg-white hover:bg-sky-100 text-sky-900 border border-sky-200 text-[10px] font-bold transition cursor-pointer"
              >
                ⚡ 4829105432 (Vande Bharat • Upper)
              </button>
            </div>

            {/* Verified Success Alert */}
            {formData.pnr_number && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold">
                  Verified Booking: Train {formData.train_number} ({formData.train_name}) • Coach {formData.coach} ({formData.current_berth} Berth)
                </span>
              </div>
            )}
          </div>

          {/* STEP 1: Quick 1-Tap Train Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-700">
                1. Select Train &amp; Coach
              </span>
            </div>

            {/* Quick Train Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-2">
              {popularTrains.map((t) => (
                <button
                  key={t.num}
                  type="button"
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    train_number: t.num,
                    train_name: t.name,
                    coach: t.coach,
                    coach_class: t.class,
                    source_station: t.src,
                    destination_station: t.dst,
                    exchange_from_station: t.src,
                    exchange_to_station: t.dst,
                  }))}
                  className={`p-2 rounded-xl text-left border transition cursor-pointer ${formData.train_number === t.num
                      ? 'bg-sky-50 border-sky-500 text-sky-900 shadow-xs'
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                >
                  <div className="font-black text-xs">{t.num}</div>
                  <div className="text-[10px] text-slate-500 truncate">{t.name}</div>
                </button>
              ))}
            </div>

            {/* Quick Coach, Seat No & Class inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Train No</label>
                <input
                  type="text"
                  required
                  value={formData.train_number}
                  onChange={(e) => setFormData({ ...formData, train_number: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 focus:bg-white outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Your Coach</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. B2, S4"
                  value={formData.coach}
                  onChange={(e) => setFormData({
                    ...formData,
                    coach: e.target.value,
                    coach_class: e.target.value.toUpperCase().startsWith('S') && !e.target.value.toUpperCase().startsWith('SL') ? 'Sleeper' : 'AC'
                  })}
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold uppercase bg-slate-50 focus:bg-white outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Seat No.</label>
                <input
                  type="text"
                  placeholder="e.g. 15"
                  value={formData.berth_number || ''}
                  onChange={(e) => setFormData({ ...formData, berth_number: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 focus:bg-white outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Coach Class</label>
                <div className="flex rounded-xl bg-slate-100 p-0.5 border border-slate-200">
                  {['AC', 'Sleeper'].map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setFormData({ ...formData, coach_class: cls })}
                      className={`flex-1 py-1 rounded-lg text-center text-xs font-bold transition cursor-pointer ${formData.coach_class === cls
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* STEP 2: Clear Visual Berth Swapping Cards with 2D Coach Map */}
          <div className="p-3.5 sm:p-4 rounded-3xl bg-sky-50/60 border border-sky-100 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-sky-900 block">
                  2. Seat Selection
                </span>
                <span className="text-[10px] text-slate-500">
                  Select your current berth and what you want in return
                </span>
              </div>

              {/* Toggle: 2D Coach Map vs Quick Buttons */}
              <div className="inline-flex items-center bg-white rounded-xl p-0.5 border border-sky-200 self-start sm:self-auto shadow-2xs">
                <button
                  type="button"
                  onClick={() => setSeatingViewMode('2d_map')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${seatingViewMode === '2d_map'
                      ? 'bg-sky-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-sky-700'
                    }`}
                >
                  <Map className="w-3.5 h-3.5" />
                  <span>2D Coach Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSeatingViewMode('buttons')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${seatingViewMode === 'buttons'
                      ? 'bg-sky-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-sky-700'
                    }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Quick Buttons</span>
                </button>
              </div>
            </div>

            {seatingViewMode === '2d_map' ? (
              <CoachSeatingMap
                currentBerth={formData.current_berth}
                desiredBerth={formData.desired_berth}
                coachName={formData.coach || 'B2'}
                onSelectCurrent={(b) => {
                  const newDesired = formData.desired_berth === b ? (b === 'Lower' ? 'Upper' : 'Lower') : formData.desired_berth;
                  setFormData(prev => ({ ...prev, current_berth: b, desired_berth: newDesired }));
                }}
                onSelectDesired={(b) => {
                  const newCurrent = formData.current_berth === b ? (b === 'Lower' ? 'Upper' : 'Lower') : formData.current_berth;
                  setFormData(prev => ({ ...prev, desired_berth: b, current_berth: newCurrent }));
                }}
              />
            ) : (
              <div className="space-y-2.5">
                {/* Current Berth Held */}
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                    You Currently Hold:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {berths.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => {
                          const newDesired = formData.desired_berth === b ? (b === 'Lower' ? 'Upper' : 'Lower') : formData.desired_berth;
                          setFormData({ ...formData, current_berth: b, desired_berth: newDesired });
                        }}
                        className={`py-2 px-1 rounded-xl text-center text-xs font-bold border transition cursor-pointer ${formData.current_berth === b
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desired Berth Wanted */}
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                    You Want to Swap for:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {berths.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => {
                          const newCurrent = formData.current_berth === b ? (b === 'Lower' ? 'Upper' : 'Lower') : formData.current_berth;
                          setFormData({ ...formData, desired_berth: b, current_berth: newCurrent });
                        }}
                        className={`py-2 px-1 rounded-xl text-center text-xs font-bold border transition cursor-pointer ${formData.desired_berth === b
                            ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
                          }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cabin / Bay Proximity Preference (Point 21: Nearby Seat Matching) */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase text-slate-700 tracking-wider">
                Berth Proximity Preference
              </span>
              <span className="text-[10px] text-sky-700 font-bold bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
                Adjacent Berth Match
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'same_bay', label: '🎯 Same Bay (within 6 berths)' },
                { id: 'same_coach', label: '🚇 Same Coach' },
                { id: 'any_coach', label: '🚆 Any Coach on Train' },
              ].map((prox) => (
                <button
                  key={prox.id}
                  type="button"
                  onClick={() => setBayProximity(prox.id)}
                  className={`py-2 px-1.5 rounded-xl text-center text-[10px] font-bold border transition cursor-pointer ${bayProximity === prox.id
                      ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
                    }`}
                >
                  {prox.label}
                </button>
              ))}
            </div>
          </div>

          {/* Family & Group Multi-Berth Exchange (Points 38, 39, 78) */}
          <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-black text-indigo-950 block">Family &amp; Group Multi-Berth Exchange</span>
                  <span className="text-[10px] text-indigo-700">Exchange 2 to 4 berths together so family sits in same cabin</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFamilyGroup(!isFamilyGroup)}
                className={`px-3 py-1 rounded-full text-xs font-black transition cursor-pointer ${isFamilyGroup
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-indigo-700 border border-indigo-200'
                  }`}
              >
                {isFamilyGroup ? 'Active (ON)' : '+ Enable'}
              </button>
            </div>

            {isFamilyGroup && (
              <div className="pt-2 border-t border-indigo-200 space-y-2 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-indigo-900 uppercase mb-1">
                    How Many Family / Group Berths to Exchange?
                  </label>
                  <div className="flex gap-2">
                    {[2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFamilySeatsCount(num)}
                        className={`flex-1 py-1.5 rounded-xl font-black text-xs border transition cursor-pointer ${familySeatsCount === num
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                            : 'bg-white text-indigo-800 border-indigo-200'
                          }`}
                      >
                        {num} Berths Together
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-indigo-900 uppercase mb-0.5">
                    Enter Your Held Berths Detail
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Berths 14 (LB), 15 (MB), 16 (UB)"
                    value={familySeatsDetail}
                    onChange={(e) => setFamilySeatsDetail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-indigo-200 text-xs font-bold bg-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* STEP 3: Simple Fixed Exchange Price */}
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-900 flex items-center space-x-1">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-700" />
                <span>3. Select Exchange Amount (You Earn / Offer)</span>
              </span>
              <span className="self-start sm:self-auto text-[11px] font-black text-emerald-800 bg-white px-2 py-0.5 rounded-lg border border-emerald-200">
                Net You Receive: ₹{netEarnings}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {priceOptions.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setFormData({ ...formData, exchange_price: amt })}
                  className={`py-2 rounded-xl text-center text-xs font-black border transition cursor-pointer ${Number(formData.exchange_price) === Number(amt)
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-100'
                    }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>

            <p className="text-[10px] text-emerald-800 font-medium">
              * ₹10 registration &amp; {feePercent}% platform fee are automatically calculated in the background.
            </p>
          </div>

          {/* OPTIONAL TOGGLE: Custom Stations & Notes (Hidden by default) */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center justify-between transition cursor-pointer"
            >
              <span>⚙️ Specific Sub-Journey Stations &amp; Note (Optional)</span>
              {showAdvanced ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>

            {showAdvanced && (
              <div className="p-3 bg-white space-y-2.5 border-t border-slate-200 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Swap From Station</label>
                    <input
                      type="text"
                      placeholder="e.g. Surat"
                      value={formData.exchange_from_station}
                      onChange={(e) => setFormData({ ...formData, exchange_from_station: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Swap To Station</label>
                    <input
                      type="text"
                      placeholder="e.g. Kota"
                      value={formData.exchange_to_station}
                      onChange={(e) => setFormData({ ...formData, exchange_to_station: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Priority</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {[
                      { key: 'Moderate', label: 'Moderate' },
                      { key: 'High', label: 'High' },
                      { key: 'Urgent', label: '⚡ Urgent' },
                      { key: 'Senior_Medical', label: '🏥 Senior / Medical' },
                    ].map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setFormData({ ...formData, priority: p.key })}
                        className={`py-1.5 px-1 rounded-lg text-center text-xs font-bold border transition cursor-pointer ${formData.priority === p.key ? 'bg-sky-600 text-white border-sky-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Optional Note</label>
                  <input
                    type="text"
                    placeholder="e.g. Traveling with family, need ground access"
                    value={formData.internal_comment}
                    onChange={(e) => setFormData({ ...formData, internal_comment: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-sky-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Simple Clean Disclaimer Notice */}
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Voluntary seat exchange under TTE authorization. <strong>* We are not responsible for anything. It is totally your responsibility.</strong>
            </span>
          </div>

          {/* Single Clean Big Action Button */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition text-center cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs shadow-md transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              {isEditing ? <Edit3 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{loading ? (isEditing ? 'Updating...' : 'Posting...') : (isEditing ? 'Update Seat Exchange Request' : 'Post Seat Exchange Offer')}</span>
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
