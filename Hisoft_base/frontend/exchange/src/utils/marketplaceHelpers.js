export const BUY_SELL_CATEGORIES = [
  'Mobiles & Tablets',
  'Laptops & Electronics',
  'Bikes & Scooters',
  'Cars & Vehicles',
  'Furniture & Decor',
  'Home Appliances',
  'Books & Sports',
  'Fashion & Misc',
];

export const ITEM_CONDITION_LABELS = {
  brand_new: 'Brand New (Sealed)',
  like_new: 'Like New',
  gently_used: 'Gently Used',
  well_used: 'Well Used',
};

export const ITEM_CONDITION_BADGE = {
  brand_new: 'bg-emerald-600 text-white',
  like_new: 'bg-sky-600 text-white',
  gently_used: 'bg-indigo-600 text-white',
  well_used: 'bg-amber-600 text-white',
};

export function isBuySellListing(listing) {
  if (!listing) return false;
  return listing.category?.slug === 'buy-sell' || Boolean(listing.item_category);
}

export function formatINR(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(price || 0));
}
