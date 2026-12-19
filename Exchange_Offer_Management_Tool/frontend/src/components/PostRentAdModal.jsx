import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Building2,
  Briefcase,
  Home,
  Upload,
  X,
  Plus,
  Car,
  Phone,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';
import Modal from './Modal';
import api from '../api/axios';

const FLAT_TYPES = ['1RK', '1BHK', '2BHK', '3BHK', '4BHK+', 'Independent House'];
const OFFICE_TYPES = ['Private Office', 'Co-working', 'Shop / Showroom', 'Warehouse'];
const ROOM_TYPES = ['Single Room', 'Double Sharing', 'Triple Sharing', 'Master Bedroom'];
const PG_HOSTEL_TYPES = ['Single Bed', '2-Sharing Bed', '3-Sharing Bed', '4-Sharing Dorm'];

export default function PostRentAdModal({
  isOpen,
  onClose,
  onSuccess,
  defaultCategorySlug = 'flat-rent',
  listingToEdit = null,
}) {
  const isEditing = Boolean(listingToEdit);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [selectedAmenityIds, setSelectedAmenityIds] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(defaultCategorySlug);
  const [uploadedUrls, setUploadedUrls] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadingImages, setUploadingImages] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    city: '',
    locality: '',
    price: '',
    deposit: '',
    bhk_type: defaultCategorySlug === 'office-rent' ? 'Private Office' : '2BHK',
    carpet_area_sqft: '',
    floor_number: '',
    parking_available: false,
    listed_by: 'owner',
    contact_phone: '',
    furnishing_status: 'furnished',
    occupancy_policy: 'no_preference',
    occupancy_type: 'private',
    available_from: new Date().toISOString().split('T')[0],
    minimum_stay_months: 1,
    property_type: defaultCategorySlug === 'office-rent' ? 'office' : 'flat',
  });

  useEffect(() => {
    if (!isOpen) return;
    setError(null);

    if (listingToEdit) {
      const editSlug = listingToEdit.category?.slug || defaultCategorySlug;
      setSelectedSlug(editSlug);
      setUploadedUrls((listingToEdit.images || []).map((img) => img.image_url).filter(Boolean));
      setSelectedAmenityIds((listingToEdit.amenities || []).map((a) => a.id));
      setForm({
        title: listingToEdit.title || '',
        description: listingToEdit.description || '',
        city: listingToEdit.city || '',
        locality: listingToEdit.locality || '',
        price: listingToEdit.price ?? '',
        deposit: listingToEdit.deposit ?? '',
        bhk_type:
          listingToEdit.bhk_type ||
          (editSlug === 'office-rent' ? 'Private Office' : editSlug === 'flat-rent' ? '2BHK' : 'Single Room'),
        carpet_area_sqft: listingToEdit.carpet_area_sqft ?? '',
        floor_number: listingToEdit.floor_number || '',
        parking_available: Boolean(listingToEdit.parking_available),
        listed_by: listingToEdit.listed_by || 'owner',
        contact_phone: listingToEdit.contact_phone || '',
        furnishing_status: listingToEdit.furnishing_status || 'furnished',
        occupancy_policy: listingToEdit.occupancy_policy || 'no_preference',
        occupancy_type: listingToEdit.occupancy_type || 'private',
        available_from: listingToEdit.available_from
          ? String(listingToEdit.available_from).split('T')[0]
          : new Date().toISOString().split('T')[0],
        minimum_stay_months: listingToEdit.minimum_stay_months || 1,
        property_type:
          listingToEdit.property?.property_type ||
          (editSlug === 'office-rent' ? 'office' : editSlug === 'flat-rent' ? 'flat' : 'apartment'),
      });
    } else {
      setSelectedSlug(defaultCategorySlug);
      setUploadedUrls([]);
      setSelectedAmenityIds([]);
      setForm({
        title: '',
        description: '',
        city: '',
        locality: '',
        price: '',
        deposit: '',
        bhk_type:
          defaultCategorySlug === 'office-rent'
            ? 'Private Office'
            : defaultCategorySlug === 'flat-rent'
              ? '2BHK'
              : ['pg', 'hostel'].includes(defaultCategorySlug)
                ? '2-Sharing Bed'
                : 'Single Room',
        carpet_area_sqft: '',
        floor_number: '',
        parking_available: false,
        listed_by: 'owner',
        contact_phone: '',
        furnishing_status: 'furnished',
        occupancy_policy: 'no_preference',
        occupancy_type: 'private',
        available_from: new Date().toISOString().split('T')[0],
        minimum_stay_months: 1,
        property_type:
          defaultCategorySlug === 'office-rent'
            ? 'office'
            : defaultCategorySlug === 'flat-rent'
              ? 'flat'
              : defaultCategorySlug === 'pg'
                ? 'pg_facility'
                : defaultCategorySlug === 'hostel'
                  ? 'hostel_building'
                  : 'apartment',
      });
    }

    Promise.all([api.get('/categories'), api.get('/amenities')])
      .then(([catRes, amenRes]) => {
        setCategories(catRes.data.categories || []);
        setAmenities(amenRes.data.amenities || []);
      })
      .catch(() => { });
  }, [isOpen, defaultCategorySlug, listingToEdit]);

  const handleSegmentSelect = (slug) => {
    setSelectedSlug(slug);
    const defaultBhk =
      slug === 'office-rent'
        ? 'Private Office'
        : slug === 'flat-rent'
          ? '2BHK'
          : ['pg', 'hostel'].includes(slug)
            ? '2-Sharing Bed'
            : 'Single Room';
    const defaultProp =
      slug === 'office-rent'
        ? 'office'
        : slug === 'flat-rent'
          ? 'flat'
          : slug === 'pg'
            ? 'pg_facility'
            : slug === 'hostel'
              ? 'hostel_building'
              : 'apartment';
    setForm((prev) => ({
      ...prev,
      bhk_type: defaultBhk,
      property_type: defaultProp,
    }));
  };

  const toggleAmenity = (id) => {
    setSelectedAmenityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (!isAuthenticated) {
      setError('Please sign in first to upload photos and post an ad.');
      return;
    }

    setUploadingImages(true);
    setError(null);
    try {
      const formData = new FormData();
      files.slice(0, 8 - uploadedUrls.length).forEach((f) => {
        formData.append('images[]', f);
      });
      const res = await api.post('/listings/upload-images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setUploadedUrls((prev) => [...prev, ...(res.data.urls || [])]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload image(s). Max 5MB per photo.');
    } finally {
      setUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setUploadedUrls((prev) => [...prev, trimmed]);
    setImageUrlInput('');
  };

  const handleRemoveImage = (index) => {
    setUploadedUrls((prev) => prev.filter((_, idx) => idx !== index));
  };

  const resolvePropertyType = () => {
    if (selectedSlug === 'office-rent') {
      if (form.bhk_type === 'Co-working') return 'coworking';
      if (form.bhk_type === 'Shop / Showroom') return 'shop';
      if (form.bhk_type === 'Warehouse') return 'warehouse';
      return 'office';
    }
    if (selectedSlug === 'flat-rent') {
      return form.bhk_type === 'Independent House' ? 'independent_house' : 'flat';
    }
    return form.property_type || 'apartment';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const matchedCat =
      categories.find((c) => c.slug === selectedSlug) ||
      categories.find((c) => c.slug === 'room-sharing') ||
      categories[0];

    if (!matchedCat) {
      setError('Categories are still loading. Please try again.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        category_id: matchedCat.id,
        title: form.title,
        description: form.description,
        city: form.city,
        locality: form.locality,
        price: Number(form.price),
        deposit: form.deposit ? Number(form.deposit) : null,
        bhk_type: form.bhk_type,
        carpet_area_sqft: form.carpet_area_sqft ? Number(form.carpet_area_sqft) : null,
        floor_number: form.floor_number || null,
        parking_available: Boolean(form.parking_available),
        listed_by: form.listed_by,
        contact_phone: form.contact_phone || null,
        furnishing_status: form.furnishing_status,
        occupancy_policy: form.occupancy_policy,
        occupancy_type: selectedSlug === 'flat-rent' ? 'family' : 'private',
        available_from: form.available_from || null,
        minimum_stay_months: Number(form.minimum_stay_months) || 1,
        amenity_ids: selectedAmenityIds,
        property_type: resolvePropertyType(),
        images: uploadedUrls,
      };

      const res = isEditing
        ? await api.put(`/listings/${listingToEdit.id}`, payload)
        : await api.post('/listings', payload);
      if (onSuccess) onSuccess(res.data.listing);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save rent ad. Check all required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  const bhkOptions =
    selectedSlug === 'office-rent'
      ? OFFICE_TYPES
      : selectedSlug === 'flat-rent'
        ? FLAT_TYPES
        : ['pg', 'hostel'].includes(selectedSlug)
          ? PG_HOSTEL_TYPES
          : ROOM_TYPES;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Rent Ad (OLX Style)' : 'Post Free Rent Ad (OLX Style)'}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isAuthenticated && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
            <span className="text-xs font-bold text-amber-800">
              Sign in to upload photos and publish your Flat, Office, or Room rent ad.
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/login');
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-black shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        {/* 1. Category Tabs */}
        <div>
          <span className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">
            1. What do you want to rent out?
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { slug: 'flat-rent', label: 'Flat / House', icon: Building2, sub: '1BHK–4BHK' },
              { slug: 'office-rent', label: 'Office / Shop', icon: Briefcase, sub: 'Commercial' },
              { slug: 'room-sharing', label: 'Room Share', icon: Home, sub: 'Private / Shared' },
              { slug: 'pg', label: 'PG', icon: Building2, sub: 'Meals + Stay' },
              { slug: 'hostel', label: 'Hostel', icon: Building2, sub: 'Boys / Girls' },
            ].map((item) => {
              const active = selectedSlug === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleSegmentSelect(item.slug)}
                  className={`p-3 rounded-2xl border text-left transition cursor-pointer ${active
                    ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-100'
                    : 'bg-white border-slate-200 hover:border-sky-300'
                    }`}
                >
                  <item.icon className={`w-5 h-5 mb-1 ${active ? 'text-sky-600' : 'text-slate-500'}`} />
                  <div className="text-xs font-black text-slate-900">{item.label}</div>
                  <div className="text-[10px] text-slate-500">{item.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Photos Upload (OLX style) */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-sky-600" />
              <span>2. Upload Photos ({uploadedUrls.length}/8)</span>
            </span>
            <label className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer transition">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploadingImages ? 'Uploading...' : 'Choose Photos'}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                disabled={uploadingImages || uploadedUrls.length >= 8}
                className="hidden"
              />
            </label>
          </div>

          {uploadedUrls.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {uploadedUrls.map((url, idx) => (
                <div key={`${url}-${idx}`} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-slate-900/80 text-white text-[9px] font-bold">
                      Cover
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="Or paste an image URL (optional)..."
              className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Add URL
            </button>
          </div>
        </div>

        {/* 3. BHK / Space Type & Listed By */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              {selectedSlug === 'office-rent' ? 'Commercial Space Type *' : 'Configuration / Type *'}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {bhkOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setForm({ ...form, bhk_type: opt })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${form.bhk_type === opt
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Listed By *
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'owner', label: 'Owner' },
                { id: 'broker', label: 'Broker' },
                { id: 'builder', label: 'Builder' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForm({ ...form, listed_by: item.id })}
                  className={`py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${form.listed_by === item.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Title & Location */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
            Ad Title *
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder={
              selectedSlug === 'office-rent'
                ? 'e.g. 10-Seater Furnished IT Office with Cabin & AC near Metro'
                : 'e.g. Spacious 2BHK Flat with Balcony & Car Parking (Zero Brokerage)'
            }
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">City *</label>
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="e.g. Mumbai, Pune, Bengaluru"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Locality / Area *</label>
            <input
              type="text"
              required
              value={form.locality}
              onChange={(e) => setForm({ ...form, locality: e.target.value })}
              placeholder="e.g. Andheri East, Indiranagar"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* 5. Price, Deposit, Area, Floor */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Monthly Rent (₹) *</label>
            <input
              type="number"
              required
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="25000"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Deposit (₹)</label>
            <input
              type="number"
              min="0"
              value={form.deposit}
              onChange={(e) => setForm({ ...form, deposit: e.target.value })}
              placeholder="50000"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Area (Sq.ft)</label>
            <input
              type="number"
              min="10"
              value={form.carpet_area_sqft}
              onChange={(e) => setForm({ ...form, carpet_area_sqft: e.target.value })}
              placeholder="950"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Floor</label>
            <input
              type="text"
              value={form.floor_number}
              onChange={(e) => setForm({ ...form, floor_number: e.target.value })}
              placeholder="e.g. 3rd of 6"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* 6. Furnishing, Tenant Policy, Phone & Parking */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Furnishing</label>
            <select
              value={form.furnishing_status}
              onChange={(e) => setForm({ ...form, furnishing_status: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-white"
            >
              <option value="furnished">Furnished</option>
              <option value="semi_furnished">Semi-Furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              {selectedSlug === 'office-rent' ? 'Ideal For' : 'Tenant Preference'}
            </label>
            <select
              value={form.occupancy_policy}
              onChange={(e) => setForm({ ...form, occupancy_policy: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none bg-white"
            >
              <option value="no_preference">All Welcome</option>
              {selectedSlug !== 'office-rent' && <option value="family_only">Family Only</option>}
              {selectedSlug !== 'office-rent' && <option value="men_only">Bachelors (Men)</option>}
              {selectedSlug !== 'office-rent' && <option value="women_only">Working Women / Girls</option>}
              <option value="mixed">Company / Co-Living</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Contact Phone
            </label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={form.contact_phone}
                onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.parking_available}
              onChange={(e) => setForm({ ...form, parking_available: e.target.checked })}
              className="rounded border-slate-300 text-sky-600"
            />
            <Car className="w-4 h-4 text-sky-600" />
            <span>Dedicated Car / Bike Parking Available</span>
          </label>

          <button
            type="button"
            onClick={() => setForm({ ...form, deposit: '0' })}
            className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold hover:bg-emerald-100 cursor-pointer"
          >
            Set Zero Deposit (₹0)
          </button>
        </div>

        {/* Availability & Min Stay */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Available From
            </label>
            <input
              type="date"
              value={form.available_from}
              onChange={(e) => setForm({ ...form, available_from: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Minimum Stay (Months)
            </label>
            <input
              type="number"
              min="1"
              max="60"
              value={form.minimum_stay_months}
              onChange={(e) => setForm({ ...form, minimum_stay_months: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Amenities Selection */}
        {amenities.length > 0 && (
          <div>
            <span className="block text-[11px] font-bold uppercase text-slate-600 mb-1.5">
              Facilities &amp; Amenities
            </span>
            <div className="flex flex-wrap gap-1.5">
              {amenities.slice(0, 12).map((a) => {
                const active = selectedAmenityIds.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggleAmenity(a.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${active
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
                      }`}
                  >
                    {a.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Description *</label>
          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Share details like nearby metro, water/electricity, cabins, maintenance charges, and visit timings..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || uploadingImages}
            className="px-6 py-2 rounded-xl hisoft-btn-primary text-xs sm:text-sm font-black inline-flex items-center space-x-1.5 shadow-md disabled:opacity-60 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {submitting
                ? isEditing
                  ? 'Saving...'
                  : 'Publishing...'
                : isEditing
                  ? 'Save Changes'
                  : 'Publish Rent Ad'}
            </span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
