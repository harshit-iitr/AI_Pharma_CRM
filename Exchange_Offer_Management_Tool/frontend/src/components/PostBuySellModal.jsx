import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  ShoppingBag,
  Upload,
  X,
  Plus,
  Phone,
  CheckCircle2,
  Tag,
  Receipt,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';
import Modal from './Modal';
import api from '../api/axios';
import { BUY_SELL_CATEGORIES, ITEM_CONDITION_LABELS } from '../utils/marketplaceHelpers';

export default function PostBuySellModal({
  isOpen,
  onClose,
  onSuccess,
  listingToEdit = null,
}) {
  const isEditing = Boolean(listingToEdit);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [buySellCategoryId, setBuySellCategoryId] = useState(null);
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
    item_category: BUY_SELL_CATEGORIES[0],
    item_condition: 'like_new',
    brand_model: '',
    purchase_year: String(new Date().getFullYear()),
    is_negotiable: true,
    bill_available: false,
    listed_by: 'owner',
    contact_phone: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    setError(null);

    if (listingToEdit) {
      setUploadedUrls((listingToEdit.images || []).map((img) => img.image_url).filter(Boolean));
      setForm({
        title: listingToEdit.title || '',
        description: listingToEdit.description || '',
        city: listingToEdit.city || '',
        locality: listingToEdit.locality || '',
        price: listingToEdit.price ?? '',
        item_category: listingToEdit.item_category || BUY_SELL_CATEGORIES[0],
        item_condition: listingToEdit.item_condition || 'like_new',
        brand_model: listingToEdit.brand_model || '',
        purchase_year: listingToEdit.purchase_year || String(new Date().getFullYear()),
        is_negotiable: listingToEdit.is_negotiable !== undefined ? Boolean(listingToEdit.is_negotiable) : true,
        bill_available: Boolean(listingToEdit.bill_available),
        listed_by: listingToEdit.listed_by || 'owner',
        contact_phone: listingToEdit.contact_phone || '',
      });
    } else {
      setUploadedUrls([]);
      setForm({
        title: '',
        description: '',
        city: '',
        locality: '',
        price: '',
        item_category: BUY_SELL_CATEGORIES[0],
        item_condition: 'like_new',
        brand_model: '',
        purchase_year: String(new Date().getFullYear()),
        is_negotiable: true,
        bill_available: false,
        listed_by: 'owner',
        contact_phone: '',
      });
    }

    api
      .get('/categories')
      .then((res) => {
        const cat = (res.data.categories || []).find((c) => c.slug === 'buy-sell');
        if (cat) setBuySellCategoryId(cat.id);
      })
      .catch(() => { });
  }, [isOpen, listingToEdit]);

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (!isAuthenticated) {
      setError('Please sign in first to upload photos.');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!buySellCategoryId && !listingToEdit?.category_id) {
      setError('Buy & Sell category is not initialized yet. Please retry.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        category_id: buySellCategoryId || listingToEdit.category_id,
        title: form.title,
        description: form.description,
        city: form.city,
        locality: form.locality,
        price: Number(form.price),
        deposit: 0,
        item_category: form.item_category,
        item_condition: form.item_condition,
        brand_model: form.brand_model || null,
        purchase_year: form.purchase_year || null,
        is_negotiable: Boolean(form.is_negotiable),
        bill_available: Boolean(form.bill_available),
        listed_by: form.listed_by,
        contact_phone: form.contact_phone || null,
        images: uploadedUrls,
      };

      if (isEditing) {
        await api.put(`/listings/${listingToEdit.id}`, payload);
      } else {
        await api.post('/listings', payload);
      }

      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save Buy & Sell ad. Check required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Classified Ad (OLX Style)' : 'Post Free Ad — Sell Used Item (OLX Style)'}
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 max-h-[80vh] overflow-y-auto pr-1">
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
            {error}
          </div>
        )}

        {/* Item Category */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
            1. Select Item Category *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BUY_SELL_CATEGORIES.map((cat) => {
              const active = form.item_category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm({ ...form, item_category: cat })}
                  className={`px-3 py-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 ${active
                      ? 'bg-sky-50 border-sky-500 text-sky-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300'
                    }`}
                >
                  <ShoppingBag className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-sky-600' : 'text-slate-400'}`} />
                  <span className="truncate">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title, Brand/Model, Year */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ad Title * (Include brand, key specs & condition)
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Apple MacBook Air M2 16GB/512GB Like New With Bill"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-sm outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Brand / Model</label>
            <input
              type="text"
              value={form.brand_model}
              onChange={(e) => setForm({ ...form, brand_model: e.target.value })}
              placeholder="e.g. Samsung S24 / Royal Enfield / Urban Ladder"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Purchase Year</label>
            <input
              type="text"
              maxLength={10}
              value={form.purchase_year}
              onChange={(e) => setForm({ ...form, purchase_year: e.target.value })}
              placeholder="e.g. 2024"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Condition selector */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">Item Condition *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {Object.entries(ITEM_CONDITION_LABELS).map(([key, label]) => {
              const active = form.item_condition === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setForm({ ...form, item_condition: key })}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${active
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-white'
                    }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asking Price + City + Locality + Seller Type + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Asking Price (₹) *</label>
            <input
              type="number"
              min="0"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="e.g. 18500"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900 outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="e.g. Indore, Pune, Bengaluru"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Locality / Area *</label>
            <input
              type="text"
              required
              value={form.locality}
              onChange={(e) => setForm({ ...form, locality: e.target.value })}
              placeholder="e.g. Vijay Nagar"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Seller Type</label>
            <select
              value={form.listed_by}
              onChange={(e) => setForm({ ...form, listed_by: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500 bg-white"
            >
              <option value="owner">Direct Owner (Individual)</option>
              <option value="broker">Reseller / Shop</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone / WhatsApp</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={form.contact_phone}
                onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Negotiable & Original Bill Switches */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex items-center space-x-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-sky-50/50 transition">
            <input
              type="checkbox"
              checked={form.is_negotiable}
              onChange={(e) => setForm({ ...form, is_negotiable: e.target.checked })}
              className="w-4 h-4 accent-sky-600 rounded"
            />
            <Tag className="w-4 h-4 text-sky-600 shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-slate-800">Price Negotiable</div>
              <div className="text-[11px] text-slate-500">Allow buyers to make price offers</div>
            </div>
          </label>

          <label className="flex items-center space-x-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-emerald-50/50 transition">
            <input
              type="checkbox"
              checked={form.bill_available}
              onChange={(e) => setForm({ ...form, bill_available: e.target.checked })}
              className="w-4 h-4 accent-emerald-600 rounded"
            />
            <Receipt className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-slate-800">Original Bill / Invoice Available</div>
              <div className="text-[11px] text-slate-500">Boosts buyer trust and faster sale</div>
            </div>
          </label>
        </div>

        {/* Photos Upload & URL */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-700 flex items-center space-x-1.5">
              <ImageIcon className="w-4 h-4 text-sky-600" />
              <span>Upload Real Item Photos (Up to 8)</span>
            </span>
            <label className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer transition">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploadingImages ? 'Uploading...' : 'Select Photos'}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                disabled={uploadingImages || uploadedUrls.length >= 8}
              />
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="Or paste an image URL..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-sky-400 text-xs font-bold text-slate-700 inline-flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add URL</span>
            </button>
          </div>

          {uploadedUrls.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {uploadedUrls.map((url, idx) => (
                <div key={idx} className="relative w-20 h-16 rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <img src={url} alt={`Item preview ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-slate-900/75 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Detailed Description * (Accessories included, warranty left, reason for selling, pickup details)
          </label>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe condition, usage history, included charger/box/accessories, and handover preference..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
          />
        </div>

        {/* Submit */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold text-emerald-700 flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zero commission • Direct buyer chat & offers</span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || uploadingImages}
              className="px-5 py-2.5 rounded-xl hisoft-btn-primary text-xs font-black inline-flex items-center space-x-1.5 shadow-md disabled:opacity-50 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{submitting ? 'Publishing...' : isEditing ? 'Save Changes' : 'Post Free Ad'}</span>
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
