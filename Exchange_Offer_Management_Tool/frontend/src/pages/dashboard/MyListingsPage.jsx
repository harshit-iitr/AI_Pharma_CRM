import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Plus, Home, Train, Pause, Play, Trash2, Eye, Edit, CheckCircle2, Copy, Building2, Lock, Share2, BadgeCheck, ShoppingBag, Sparkles } from 'lucide-react';
import api from '../../api/axios';
import Modal from '../../components/Modal';
import CreateTrainOfferModal from '../../components/CreateTrainOfferModal';
import PostRentAdModal from '../../components/PostRentAdModal';
import PostBuySellModal from '../../components/PostBuySellModal';
import PropertyFlyerModal from '../../components/PropertyFlyerModal';
import { hasPermission } from '../../utils/permissions';
import { isBuySellListing } from '../../utils/marketplaceHelpers';
import { notify } from '../../utils/notify';

export default function MyListingsPage() {
  const { user, permissions } = useSelector((state) => state.auth);
  const canCreateAd = hasPermission(user, permissions, 'listings.create');
  const canCreateTrain = hasPermission(user, permissions, 'train.offer.create');
  const [activeTab, setActiveTab] = useState('stays');
  const [myListings, setMyListings] = useState([]);
  const [myTrainOffers, setMyTrainOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stays create / edit / flyer modals
  const [createStayModal, setCreateStayModal] = useState(false);
  const [createRentAdModal, setCreateRentAdModal] = useState(false);
  const [createBuySellModal, setCreateBuySellModal] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [flyerListing, setFlyerListing] = useState(null);
  const [createTrainModal, setCreateTrainModal] = useState(false);

  // Stays form
  const [categories, setCategories] = useState([]);
  const [stayForm, setStayForm] = useState({
    category_id: '',
    title: '',
    description: '',
    city: '',
    locality: '',
    price: '',
    deposit: '',
    occupancy_type: 'single',
    occupancy_policy: 'no_preference',
    furnishing_status: 'furnished',
    property_type: 'apartment',
    food_provided: 'none',
  });
  const [creatingStay, setCreatingStay] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [listingsRes, trainRes, catRes] = await Promise.all([
        api.get('/listings', { params: { my: true } }),
        api.get('/train-exchange-offers', { params: { my: true } }),
        api.get('/categories'),
      ]);

      setMyListings(listingsRes.data.data || []);
      setMyTrainOffers(trainRes.data.data || []);
      setCategories(catRes.data.categories || []);

      if (catRes.data.categories?.length > 0) {
        setStayForm(prev => ({ ...prev, category_id: catRes.data.categories[0].id }));
      }
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleStatus = async (listing) => {
    const nextStatus = listing.status === 'active' ? 'paused' : 'active';
    try {
      await api.put(`/listings/${listing.id}`, { status: nextStatus });
      notify.success(`Status updated to ${nextStatus}.`);
      fetchData();
    } catch (err) {
      notify.error('Failed to update status');
    }
  };

  const handleMarkRented = async (listing) => {
    const buySell = isBuySellListing(listing);
    const doneStatus = buySell ? 'sold' : 'rented';
    const nextStatus = listing.status === doneStatus ? 'active' : doneStatus;
    try {
      await api.put(`/listings/${listing.id}`, { status: nextStatus });
      notify.success(`Listing marked as ${nextStatus}.`);
      fetchData();
    } catch (err) {
      notify.error('Failed to update listing status');
    }
  };

  const handleDeleteListing = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await api.delete(`/listings/${id}`);
      notify.success('Listing deleted.');
      fetchData();
    } catch (err) {
      notify.error('Failed to delete listing');
    }
  };

  const handleToggleFeatured = async (listing) => {
    const nextFeatured = !listing.is_featured;
    try {
      await api.put(`/listings/${listing.id}`, { is_featured: nextFeatured });
      notify.success(nextFeatured ? 'Ad boosted to Featured top!' : 'Removed Featured boost.');
      fetchData();
    } catch (err) {
      notify.error('Failed to boost listing');
    }
  };

  const handleDuplicateListing = async (id) => {
    try {
      await api.post(`/listings/${id}/duplicate`);
      notify.success('Listing duplicated.');
      fetchData();
    } catch (err) {
      notify.error('Failed to duplicate listing');
    }
  };

  const handleDuplicateTrainOffer = async (id) => {
    try {
      await api.post(`/train-exchange-offers/${id}/duplicate`);
      notify.success('Train offer duplicated.');
      fetchData();
    } catch (err) {
      notify.error('Failed to duplicate train offer');
    }
  };

  const handleCreateStaySubmit = async (e) => {
    e.preventDefault();
    setCreatingStay(true);
    try {
      await api.post('/listings', stayForm);
      notify.success('Listing created and published successfully!');
      setCreateStayModal(false);
      fetchData();
    } catch (err) {
      notify.error(err.response?.data?.message || 'Failed to publish stay listing');
    } finally {
      setCreatingStay(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            My Listings & Exchange Offers
          </h1>
          <p className="text-xs text-slate-500">
            Manage your published accommodation listings and active train seat swap requests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canCreateAd ? (
            <>
              <button
                onClick={() => {
                  setEditingListing(null);
                  setCreateBuySellModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md shadow-amber-500/20 flex items-center space-x-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Sell Item (OLX Ad)</span>
              </button>

              <button
                onClick={() => {
                  setEditingListing(null);
                  setCreateRentAdModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center space-x-1.5 cursor-pointer"
              >
                <Building2 className="w-4 h-4" />
                <span>Post Flat / Office Ad</span>
              </button>

              <button
                onClick={() => setCreateStayModal(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 text-white font-bold text-xs shadow-md shadow-sky-500/20 flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Stay</span>
              </button>
            </>
          ) : (
            <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold inline-flex items-center space-x-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Posting Restricted</span>
            </span>
          )}

          {canCreateTrain && (
            <button
              onClick={() => setCreateTrainModal(true)}
              className="px-4 py-2 rounded-xl bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 font-bold text-xs shadow-sm flex items-center space-x-1.5 cursor-pointer"
            >
              <Train className="w-4 h-4" />
              <span>Publish Train Seat</span>
            </button>
          )}
        </div>
      </div>

      {/* Owner Performance Analytics Strip */}
      {activeTab === 'stays' && myListings.length > 0 && (() => {
        const totalViews = myListings.reduce((sum, l) => sum + Number(l.views_count || 0), 0);
        const totalEnquiries = myListings.reduce((sum, l) => sum + Number(l.enquiries_count || 0), 0);
        const activeCount = myListings.filter((l) => l.status === 'active').length;
        const rentedCount = myListings.filter((l) => l.status === 'rented').length;
        const conversionRate = totalViews > 0 ? ((totalEnquiries / totalViews) * 100).toFixed(1) : '0.0';

        return (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-sky-100 card-shadow">
              <div className="text-[10px] font-black uppercase text-slate-400">Active Ads</div>
              <div className="text-xl font-black text-emerald-600 mt-0.5">{activeCount}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-sky-100 card-shadow">
              <div className="text-[10px] font-black uppercase text-slate-400">Rented Out</div>
              <div className="text-xl font-black text-indigo-600 mt-0.5">{rentedCount}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-sky-100 card-shadow">
              <div className="text-[10px] font-black uppercase text-slate-400">Total Views</div>
              <div className="text-xl font-black text-slate-900 mt-0.5">{totalViews}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-sky-100 card-shadow">
              <div className="text-[10px] font-black uppercase text-slate-400">Total Enquiries</div>
              <div className="text-xl font-black text-sky-700 mt-0.5">{totalEnquiries}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-sky-100 card-shadow col-span-2 sm:col-span-1">
              <div className="text-[10px] font-black uppercase text-slate-400">Lead Rate</div>
              <div className="text-xl font-black text-amber-600 mt-0.5">{conversionRate}%</div>
            </div>
          </div>
        );
      })()}

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('stays')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-2 ${activeTab === 'stays'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
        >
          <Home className="w-4 h-4" />
          <span>Accommodation Listings ({myListings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('trains')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-2 ${activeTab === 'trains'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
        >
          <Train className="w-4 h-4" />
          <span>Train Seat Offers ({myTrainOffers.length})</span>
        </button>
      </div>

      {/* List content */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-xs">Loading listings...</div>
      ) : activeTab === 'stays' ? (
        myListings.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
            No accommodation listings published yet. Click "Publish Stay" to list your room, hostel, or PG.
          </div>
        ) : (
          <div className="space-y-4">
            {myListings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-2xl border border-sky-100 card-shadow p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                    <img
                      src={listing.primary_image?.image_url || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80'}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-extrabold text-sm text-slate-800">{listing.title}</span>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        listing.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : listing.status === 'sold'
                            ? 'bg-rose-100 text-rose-800'
                            : listing.status === 'rented'
                              ? 'bg-indigo-100 text-indigo-800'
                              : 'bg-amber-100 text-amber-800'
                      }`}>
                        {listing.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {listing.locality}, {listing.city} • ₹{listing.price}{isBuySellListing(listing) ? '' : '/mo'} • {listing.views_count || 0} views • {listing.enquiries_count || 0} enquiries
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleToggleFeatured(listing)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-black inline-flex items-center space-x-1 cursor-pointer ${
                      listing.is_featured
                        ? 'bg-amber-100 border-amber-300 text-amber-900'
                        : 'bg-amber-50/70 border-amber-200 text-amber-700 hover:bg-amber-100'
                    }`}
                    title={listing.is_featured ? 'Remove Featured Boost' : 'Boost ad to top Featured spots'}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{listing.is_featured ? 'Boosted' : 'Boost Top'}</span>
                  </button>

                  <button
                    onClick={() => handleMarkRented(listing)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-black inline-flex items-center space-x-1 cursor-pointer ${
                      listing.status === 'rented' || listing.status === 'sold'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
                    }`}
                    title={
                      isBuySellListing(listing)
                        ? (listing.status === 'sold' ? 'Re-list as Available' : 'Mark Item as Sold')
                        : (listing.status === 'rented' ? 'Re-list as Active' : 'Mark Property as Rented')
                    }
                  >
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>
                      {isBuySellListing(listing)
                        ? (listing.status === 'sold' ? 'Re-list' : 'Mark Sold')
                        : (listing.status === 'rented' ? 'Re-list' : 'Mark Rented')}
                    </span>
                  </button>

                  <button
                    onClick={() => setFlyerListing(listing)}
                    className="p-2 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold cursor-pointer"
                    title="WhatsApp Property Flyer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      setEditingListing(listing);
                      if (isBuySellListing(listing)) {
                        setCreateBuySellModal(true);
                      } else {
                        setCreateRentAdModal(true);
                      }
                    }}
                    className="p-2 rounded-lg border border-sky-200 text-sky-700 hover:bg-sky-50 text-xs font-semibold cursor-pointer"
                    title="Edit Listing"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDuplicateListing(listing.id)}
                    className="p-2 rounded-lg border border-sky-200 text-sky-600 hover:bg-sky-50 text-xs font-semibold cursor-pointer"
                    title="Duplicate Listing"
                  >
                    <Copy className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleToggleStatus(listing)}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold"
                    title={listing.status === 'active' ? 'Pause Listing' : 'Activate Listing'}
                  >
                    {listing.status === 'active' ? <Pause className="w-4 h-4 text-amber-600" /> : <Play className="w-4 h-4 text-emerald-600" />}
                  </button>

                  <button
                    onClick={() => handleDeleteListing(listing.id)}
                    className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        myTrainOffers.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
            No active train seat offers.
          </div>
        ) : (
          <div className="space-y-4">
            {myTrainOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white rounded-2xl border border-sky-100 card-shadow p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-extrabold text-sm text-slate-800">
                      Train {offer.train_number} - {offer.train_name}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                      Coach {offer.coach}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Route: {offer.source_station} &rarr; {offer.destination_station} • Date: {offer.journey_date}
                  </p>
                  <p className="text-xs text-slate-600 font-semibold mt-1">
                    Holds: <span className="text-blue-600">{offer.current_berth}</span> &rarr; Desires: <span className="text-sky-600">{offer.desired_berth}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => handleDuplicateTrainOffer(offer.id)}
                    className="px-3 py-1.5 rounded-lg border border-sky-200 text-sky-700 hover:bg-sky-50 font-bold text-xs flex items-center space-x-1"
                    title="Duplicate Train Offer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Duplicate</span>
                  </button>

                  <a
                    href={`/trains/${offer.id}`}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs"
                  >
                    View Details
                  </a>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Create Stay Modal Form */}
      <Modal
        isOpen={createStayModal}
        onClose={() => setCreateStayModal(false)}
        title="Publish Accommodation Stay"
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleCreateStaySubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Category *
              </label>
              <select
                value={stayForm.category_id}
                onChange={(e) => setStayForm({ ...stayForm, category_id: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Occupancy Policy *
              </label>
              <select
                value={stayForm.occupancy_policy}
                onChange={(e) => setStayForm({ ...stayForm, occupancy_policy: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
              >
                <option value="no_preference">All Welcome / No Preference</option>
                <option value="men_only">Men Only / Boys</option>
                <option value="women_only">Women Only / Girls</option>
                <option value="mixed">Co-Living / Unisex</option>
                <option value="family_only">Family Only</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Spacious AC Master Bedroom in Koramangala 4th Block"
              value={stayForm.title}
              onChange={(e) => setStayForm({ ...stayForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                City *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Bengaluru"
                value={stayForm.city}
                onChange={(e) => setStayForm({ ...stayForm, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Locality / Area *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Koramangala"
                value={stayForm.locality}
                onChange={(e) => setStayForm({ ...stayForm, locality: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Monthly Rent (₹) *
              </label>
              <input
                type="number"
                required
                placeholder="12000"
                value={stayForm.price}
                onChange={(e) => setStayForm({ ...stayForm, price: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Security Deposit (₹)
              </label>
              <input
                type="number"
                placeholder="20000"
                value={stayForm.deposit}
                onChange={(e) => setStayForm({ ...stayForm, deposit: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Detailed Description *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe the room, amenities, nearby metro/bus access, and house rules..."
              value={stayForm.description}
              onChange={(e) => setStayForm({ ...stayForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={() => setCreateStayModal(false)}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creatingStay}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-xs shadow-md shadow-sky-500/20"
            >
              {creatingStay ? 'Publishing...' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Create Train Offer Modal */}
      <CreateTrainOfferModal
        isOpen={createTrainModal}
        onClose={() => setCreateTrainModal(false)}
        onSuccess={() => fetchData()}
      />

      {/* OLX-Style Flat / Office Rent Ad Modal */}
      <PostRentAdModal
        isOpen={createRentAdModal}
        onClose={() => {
          setCreateRentAdModal(false);
          setEditingListing(null);
        }}
        listingToEdit={editingListing}
        onSuccess={() => fetchData()}
      />

      {/* OLX-Style Buy & Sell Item Ad Modal */}
      <PostBuySellModal
        isOpen={createBuySellModal}
        onClose={() => {
          setCreateBuySellModal(false);
          setEditingListing(null);
        }}
        listingToEdit={editingListing}
        onSuccess={() => fetchData()}
      />

      {/* WhatsApp & Printable Property Flyer Modal */}
      <PropertyFlyerModal
        isOpen={Boolean(flyerListing)}
        onClose={() => setFlyerListing(null)}
        listing={flyerListing}
      />

    </div>
  );
}
