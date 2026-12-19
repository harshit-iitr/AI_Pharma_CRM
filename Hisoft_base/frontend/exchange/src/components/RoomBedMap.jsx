import React, { useState } from 'react';
import {
  BedDouble,
  Wind,
  Bath,
  Sun,
  CheckCircle2,
  Lock,
  Sparkles,
  DoorOpen,
} from 'lucide-react';
import api from '../api/axios';

export default function RoomBedMap({
  rooms = [],
  isOwner = false,
  onSelectBedForEnquiry = null,
  onBedStatusUpdated = null,
}) {
  const [selectedBedKey, setSelectedBedKey] = useState(null);
  const [updatingBedId, setUpdatingBedId] = useState(null);

  if (!rooms || rooms.length === 0) {
    return null;
  }

  const handleToggleBedStatus = async (bed) => {
    if (!bed.id || !isOwner) return;
    const nextStatus =
      bed.status === 'available'
        ? 'occupied'
        : bed.status === 'occupied'
          ? 'reserved'
          : 'available';

    setUpdatingBedId(bed.id);
    try {
      await api.patch(`/beds/${bed.id}/status`, { status: nextStatus });
      if (onBedStatusUpdated) onBedStatusUpdated();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update bed status.');
    } finally {
      setUpdatingBedId(null);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-sky-100 card-shadow p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-slate-800 flex items-center space-x-2">
            <BedDouble className="w-4 h-4 text-sky-600" />
            <span>Interactive 2D Room &amp; Bed Availability Map</span>
          </h2>
          <p className="text-xs text-slate-500">
            {isOwner
              ? 'Click any bed below to cycle its live status (Available → Occupied → Reserved).'
              : 'Click an available (green) bed to reserve or send an instant enquiry for that exact spot.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[10px] font-black">
          <span className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Available</span>
          </span>
          <span className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Reserved</span>
          </span>
          <span className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <span>Occupied</span>
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {rooms.map((room, rIdx) => {
          const fallbackBeds = Array.from({ length: Math.max(1, room.total_beds || 1) }, (_, idx) => ({
            id: null,
            bed_label: `Bed ${String.fromCharCode(65 + idx)}`,
            status: idx < (room.available_beds ?? 1) ? 'available' : 'occupied',
          }));
          const beds = room.beds && room.beds.length > 0 ? room.beds : fallbackBeds;
          const availCount = beds.filter((b) => b.status === 'available').length;

          return (
            <div
              key={room.id || rIdx}
              className="p-4 rounded-2xl bg-gradient-to-br from-sky-50/60 to-slate-50 border-2 border-dashed border-sky-200 space-y-3"
            >
              {/* Room Blueprint Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-sky-100">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-black">
                    {room.room_number || `Room ${rIdx + 1}`}
                  </span>
                  <span className="text-xs font-bold text-slate-700 capitalize">
                    {(room.room_type || 'shared').replace('_', ' ')}
                  </span>
                  <span className="text-xs font-black text-emerald-700">
                    ({availCount}/{beds.length} beds free)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                  {room.has_ac && (
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 inline-flex items-center space-x-1">
                      <Wind className="w-3 h-3" />
                      <span>AC</span>
                    </span>
                  )}
                  {room.has_attached_bathroom && (
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 inline-flex items-center space-x-1">
                      <Bath className="w-3 h-3" />
                      <span>Attached Bath</span>
                    </span>
                  )}
                  {room.has_balcony && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 inline-flex items-center space-x-1">
                      <Sun className="w-3 h-3" />
                      <span>Balcony</span>
                    </span>
                  )}
                </div>
              </div>

              {/* 2D Room Floor Layout */}
              <div className="grid grid-cols-12 gap-3 items-stretch">
                {/* Doorway indicator */}
                <div className="col-span-2 hidden sm:flex flex-col items-center justify-center rounded-xl bg-white/80 border border-slate-200 text-slate-400 text-[10px] font-bold p-2">
                  <DoorOpen className="w-4 h-4 mb-1 text-sky-500" />
                  <span>Entry</span>
                </div>

                {/* Beds Grid */}
                <div className="col-span-12 sm:col-span-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {beds.map((bed, bIdx) => {
                    const key = `${room.id || rIdx}-${bed.id || bIdx}`;
                    const isAvailable = bed.status === 'available';
                    const isReserved = bed.status === 'reserved';
                    const isSelected = selectedBedKey === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={updatingBedId === bed.id || (!isOwner && !isAvailable)}
                        onClick={() => {
                          if (isOwner && bed.id) {
                            handleToggleBedStatus(bed);
                          } else if (isAvailable) {
                            setSelectedBedKey(key);
                            if (onSelectBedForEnquiry) {
                              onSelectBedForEnquiry(room.room_number || `Room ${rIdx + 1}`, bed.bed_label);
                            }
                          }
                        }}
                        className={`p-3 rounded-2xl border-2 text-left transition relative ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-700 shadow-md'
                            : isAvailable
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100 cursor-pointer'
                              : isReserved
                                ? 'bg-amber-50 text-amber-900 border-amber-300'
                                : 'bg-slate-100 text-slate-500 border-slate-200 opacity-75'
                        } ${isOwner && bed.id ? 'cursor-pointer hover:ring-2 hover:ring-sky-300' : ''}`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <BedDouble className="w-4 h-4" />
                          {isAvailable ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Lock className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div className="text-xs font-black">{bed.bed_label}</div>
                        <div className="text-[10px] font-bold uppercase opacity-80">
                          {updatingBedId === bed.id ? 'Saving...' : bed.status}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
