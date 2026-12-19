import React from 'react';
import { Link } from 'react-router-dom';
import { X, MapPin, Check, Minus, ExternalLink } from 'lucide-react';
import Modal from './Modal';

export default function PropertyCompareModal({ isOpen, onClose, items = [], onRemove }) {
  const formatPrice = (val) =>
    val != null && Number(val) > 0
      ? new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0,
        }).format(val)
      : 'Zero / N/A';

  const rows = [
    {
      label: 'Category',
      render: (item) => item.category?.name || 'Property',
    },
    {
      label: 'Monthly Rent',
      render: (item) => (
        <span className="font-black text-sky-700">{formatPrice(item.price)} / mo</span>
      ),
    },
    {
      label: 'Security Deposit',
      render: (item) =>
        item.deposit && Number(item.deposit) > 0 ? (
          formatPrice(item.deposit)
        ) : (
          <span className="text-emerald-700 font-bold">Zero Deposit</span>
        ),
    },
    {
      label: 'Configuration / Type',
      render: (item) =>
        item.bhk_type || item.property?.property_type?.replace('_', ' ') || item.occupancy_type || '—',
    },
    {
      label: 'Carpet Area',
      render: (item) => {
        if (!item.carpet_area_sqft) return '—';
        const perSqft = Math.round(Number(item.price) / Number(item.carpet_area_sqft));
        return `${item.carpet_area_sqft} sq.ft (₹${perSqft}/sq.ft)`;
      },
    },
    {
      label: 'Furnishing',
      render: (item) => (
        <span className="capitalize">
          {(item.furnishing_status || 'furnished').replace('_', ' ')}
        </span>
      ),
    },
    {
      label: 'Floor',
      render: (item) => item.floor_number || '—',
    },
    {
      label: 'Parking',
      render: (item) =>
        item.parking_available ? (
          <span className="inline-flex items-center space-x-1 text-emerald-700 font-bold">
            <Check className="w-3.5 h-3.5" />
            <span>Available</span>
          </span>
        ) : (
          <span className="inline-flex items-center space-x-1 text-slate-400">
            <Minus className="w-3.5 h-3.5" />
            <span>Not Listed</span>
          </span>
        ),
    },
    {
      label: 'Listed By',
      render: (item) => (
        <span className="capitalize font-bold">
          {item.listed_by || 'Owner'}
        </span>
      ),
    },
    {
      label: 'Location',
      render: (item) => (
        <span className="inline-flex items-center space-x-1">
          <MapPin className="w-3 h-3 text-sky-500 shrink-0" />
          <span>{item.locality}, {item.city}</span>
        </span>
      ),
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Compare Properties (${items.length}/3)`} maxWidth="max-w-4xl">
      {items.length === 0 ? (
        <p className="text-xs text-slate-500 py-8 text-center">Select up to 3 properties to compare side-by-side.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-3 text-[10px] uppercase tracking-wider text-slate-400 font-black w-36">
                  Feature
                </th>
                {items.map((item) => {
                  const thumb =
                    item.primary_image?.image_url ||
                    item.images?.[0]?.image_url ||
                    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80';
                  return (
                    <th key={item.id} className="p-3 align-top min-w-[200px]">
                      <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 mb-2">
                        <img src={thumb} alt={item.title} className="w-full h-full object-cover" />
                        {onRemove && (
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-slate-900/80 text-white flex items-center justify-center cursor-pointer hover:bg-rose-600"
                            title="Remove from compare"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="font-black text-slate-900 text-sm line-clamp-2 mb-1">
                        {item.title}
                      </div>
                      <Link
                        to={`/listings/${item.id}`}
                        onClick={onClose}
                        className="inline-flex items-center space-x-1 text-[11px] font-bold text-sky-600 hover:text-sky-800"
                      >
                        <span>Open Ad</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-sky-50/40">
                  <td className="p-3 font-bold text-slate-500">{row.label}</td>
                  {items.map((item) => (
                    <td key={`${row.label}-${item.id}`} className="p-3 text-slate-800 font-medium">
                      {row.render(item)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  );
}

