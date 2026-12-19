import React, { useState, useEffect } from 'react';
import { Heart, Trash2 } from 'lucide-react';
import api from '../../api/axios';
import ListingCard from '../../components/ListingCard';

export default function WishlistPage() {
  const [savedListings, setSavedListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await api.get('/wishlist');
      setSavedListings(res.data.data || []);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-1.5">
          <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
          <span>Saved Collection</span>
        </div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">
          My Saved Listings & Stays
        </h1>
        <p className="text-xs text-slate-500">
          Revisit and enquire about the rooms and accommodations you've bookmarked.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 text-xs">Loading wishlist...</div>
      ) : savedListings.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
          Your saved collection is empty. Click the heart icon on any listing card to save it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedListings.map((l) => (
            <ListingCard
              key={l.id}
              listing={l}
              onWishlistChange={() => fetchWishlist()}
            />
          ))}
        </div>
      )}
    </div>
  );
}
