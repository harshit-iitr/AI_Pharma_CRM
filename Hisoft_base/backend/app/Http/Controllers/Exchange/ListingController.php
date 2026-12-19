<?php

namespace App\Http\Controllers\Exchange;

use App\Http\Controllers\Controller;
use App\Models\Exchange\AccommodationPreference;
use App\Models\Exchange\AccommodationRule;
use App\Models\Exchange\Bed;
use App\Models\Exchange\Category;
use App\Models\Exchange\Listing;
use App\Models\Exchange\ListingImage;
use App\Models\Exchange\ListingStatusHistory;
use App\Models\Exchange\ListingView;
use App\Models\Exchange\Property;
use App\Models\Exchange\Room;
use App\Services\Exchange\AuditService;
use App\Services\Exchange\SavedSearchAlertService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ListingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Listing::query()
            ->with(['category', 'primaryImage', 'images', 'amenities', 'property.rooms', 'rules', 'accommodationPreference'])
            ->withCount('enquiries');

        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        if ($request->filled('city')) {
            $query->where('city', 'like', '%' . $request->city . '%');
        }

        if ($request->filled('locality')) {
            $query->where('locality', 'like', '%' . $request->locality . '%');
        }

        if ($request->filled('occupancy_type')) {
            $query->where('occupancy_type', $request->occupancy_type);
        }

        if ($request->filled('occupancy_policy')) {
            $query->where('occupancy_policy', $request->occupancy_policy);
        }

        if ($request->filled('furnishing_status')) {
            $query->where('furnishing_status', $request->furnishing_status);
        }

        if ($request->filled('bhk_type')) {
            $query->where('bhk_type', $request->bhk_type);
        }

        if ($request->filled('item_category')) {
            $query->where('item_category', $request->item_category);
        }

        if ($request->filled('item_condition')) {
            $query->where('item_condition', $request->item_condition);
        }

        if ($request->boolean('negotiable')) {
            $query->where('is_negotiable', true);
        }

        if ($request->boolean('bill_available')) {
            $query->where('bill_available', true);
        }

        if ($request->filled('listed_by')) {
            $query->where('listed_by', $request->listed_by);
        }

        if ($request->boolean('parking_available')) {
            $query->where('parking_available', true);
        }

        if ($request->filled('area_min')) {
            $query->where('carpet_area_sqft', '>=', (int) $request->area_min);
        }

        if ($request->filled('area_max')) {
            $query->where('carpet_area_sqft', '<=', (int) $request->area_max);
        }

        if ($request->filled('property_type')) {
            $query->whereHas('property', function ($q) use ($request) {
                $q->where('property_type', $request->property_type);
            });
        }

        if ($request->filled('price_min')) {
            $query->where('price', '>=', (float) $request->price_min);
        }

        if ($request->filled('price_max')) {
            $query->where('price', '<=', (float) $request->price_max);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('city', 'like', "%{$search}%")
                  ->orWhere('locality', 'like', "%{$search}%")
                  ->orWhere('brand_model', 'like', "%{$search}%")
                  ->orWhere('item_category', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        } else {
            $query->where('status', 'active');
        }

        if ($request->boolean('is_featured')) {
            $query->where('is_featured', true);
        }

        if ($request->boolean('zero_deposit')) {
            $query->where(function ($q) {
                $q->whereNull('deposit')->orWhere('deposit', '<=', 0);
            });
        }

        if ($request->boolean('available_immediately')) {
            $query->where(function ($q) {
                $q->whereNull('available_from')->orWhere('available_from', '<=', now()->toDateString());
            });
        }

        if ($request->boolean('my') && $request->user()) {
            $query->where('user_id', $request->user()->id);
        }

        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Sorting
        $sort = $request->get('sort', 'latest');
        match ($sort) {
            'price_asc' => $query->orderBy('price', 'asc'),
            'price_desc' => $query->orderBy('price', 'desc'),
            'popular' => $query->orderBy('views_count', 'desc'),
            'area_desc' => $query->orderBy('carpet_area_sqft', 'desc'),
            'featured' => $query->orderBy('is_featured', 'desc')->orderBy('id', 'desc'),
            default => $query->orderBy('id', 'desc'),
        };

        $perPage = min(50, (int) $request->get('per_page', 12));
        $listings = $query->paginate($perPage);

        return response()->json($listings);
    }

    public function show(int $id): JsonResponse
    {
        $listing = Listing::with([
            'category',
            'user.profile',
            'user.verifications' => fn($q) => $q->where('status', 'verified'),
            'images',
            'amenities',
            'property.rooms.beds',
            'property.facilities',
            'rules',
            'accommodationPreference',
            'reviews.reviewer.profile',
        ])
        ->withCount('enquiries')
        ->findOrFail($id);

        $similarListings = Listing::with(['category', 'primaryImage', 'images', 'property'])
            ->where('status', 'active')
            ->where('id', '!=', $listing->id)
            ->where(function ($q) use ($listing) {
                $q->where('category_id', $listing->category_id)
                  ->orWhere('city', $listing->city);
            })
            ->orderByRaw('CASE WHEN category_id = ? THEN 0 ELSE 1 END', [$listing->category_id])
            ->orderBy('id', 'desc')
            ->limit(3)
            ->get();

        return response()->json([
            'listing' => $listing,
            'similar_listings' => $similarListings,
        ]);
    }

    public function uploadImages(Request $request): JsonResponse
    {
        $request->validate([
            'images' => 'required|array|min:1|max:8',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $urls = [];
        $baseUrl = rtrim($request->getSchemeAndHttpHost(), '/');

        foreach ($request->file('images', []) as $file) {
            $path = $file->store('listings', 'public');
            $urls[] = $baseUrl . '/storage/' . $path;
        }

        return response()->json([
            'message' => 'Images uploaded successfully',
            'urls' => $urls,
        ], 201);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:200',
            'description' => 'required|string',
            'city' => 'required|string|max:100',
            'locality' => 'required|string|max:150',
            'approx_address' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'deposit' => 'nullable|numeric|min:0',
            'occupancy_type' => 'nullable|string|in:single,double,triple,four,multiple,private,shared,family',
            'occupancy_policy' => 'nullable|string|in:men_only,women_only,mixed,no_preference,family_only',
            'bhk_type' => 'nullable|string|max:50',
            'carpet_area_sqft' => 'nullable|integer|min:10|max:500000',
            'floor_number' => 'nullable|string|max:50',
            'parking_available' => 'nullable|boolean',
            'listed_by' => 'nullable|string|in:owner,broker,builder',
            'contact_phone' => 'nullable|string|max:30',
            'available_from' => 'nullable|date',
            'minimum_stay_months' => 'nullable|integer|min:1',
            'furnishing_status' => 'nullable|string|in:furnished,semi_furnished,unfurnished',
            // OLX Buy & Sell specifics
            'item_category' => 'nullable|string|max:60',
            'item_condition' => 'nullable|string|in:brand_new,like_new,gently_used,well_used',
            'brand_model' => 'nullable|string|max:100',
            'purchase_year' => 'nullable|string|max:20',
            'is_negotiable' => 'nullable|boolean',
            'bill_available' => 'nullable|boolean',
            'is_featured' => 'nullable|boolean',
            'amenity_ids' => 'nullable|array',
            'amenity_ids.*' => 'exists:amenities,id',
            'images' => 'nullable|array',
            'images.*' => 'string|url',
            'photo_files' => 'nullable|array|max:8',
            'photo_files.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            // Property specifics
            'property_type' => 'nullable|string|in:apartment,independent_house,villa,hostel_building,pg_facility,flat,office,coworking,shop,commercial,studio,warehouse',
            'food_provided' => 'nullable|string|in:none,breakfast,breakfast_dinner,all_meals',
            'curfew_time' => 'nullable|string|max:50',
            'warden_available' => 'nullable|boolean',
            // Rules
            'smoking_allowed' => 'nullable|boolean',
            'alcohol_allowed' => 'nullable|boolean',
            'pets_allowed' => 'nullable|boolean',
            'late_entry_allowed' => 'nullable|boolean',
            'custom_rules' => 'nullable|string',
        ]);

        $user = $request->user();
        $category = Category::find($validated['category_id']);
        $isBuySell = $category?->slug === 'buy-sell';

        $slug = Str::slug($validated['title']) . '-' . Str::random(6);

        $listing = Listing::create([
            'user_id' => $user->id,
            'category_id' => $validated['category_id'],
            'title' => $validated['title'],
            'slug' => $slug,
            'description' => $validated['description'],
            'city' => $validated['city'],
            'locality' => $validated['locality'],
            'approx_address' => $validated['approx_address'] ?? null,
            'price' => $validated['price'],
            'deposit' => $isBuySell ? 0 : ($validated['deposit'] ?? null),
            'status' => 'active',
            'occupancy_type' => $validated['occupancy_type'] ?? 'private',
            'occupancy_policy' => $validated['occupancy_policy'] ?? 'no_preference',
            'bhk_type' => $validated['bhk_type'] ?? null,
            'carpet_area_sqft' => $validated['carpet_area_sqft'] ?? null,
            'floor_number' => $validated['floor_number'] ?? null,
            'parking_available' => (bool) ($validated['parking_available'] ?? false),
            'listed_by' => $validated['listed_by'] ?? 'owner',
            'contact_phone' => $validated['contact_phone'] ?? null,
            'available_from' => $validated['available_from'] ?? now()->toDateString(),
            'minimum_stay_months' => $validated['minimum_stay_months'] ?? 1,
            'furnishing_status' => $validated['furnishing_status'] ?? 'furnished',
            'item_category' => $validated['item_category'] ?? null,
            'item_condition' => $validated['item_condition'] ?? null,
            'brand_model' => $validated['brand_model'] ?? null,
            'purchase_year' => $validated['purchase_year'] ?? null,
            'is_negotiable' => array_key_exists('is_negotiable', $validated) ? (bool) $validated['is_negotiable'] : true,
            'bill_available' => (bool) ($validated['bill_available'] ?? false),
        ]);

        // Amenities
        if (!empty($validated['amenity_ids'])) {
            $listing->amenities()->sync($validated['amenity_ids']);
        }

        // Images (uploaded files + external URLs)
        $imageUrls = $validated['images'] ?? [];
        if ($request->hasFile('photo_files')) {
            $baseUrl = rtrim($request->getSchemeAndHttpHost(), '/');
            foreach ($request->file('photo_files') as $file) {
                $path = $file->store('listings', 'public');
                $imageUrls[] = $baseUrl . '/storage/' . $path;
            }
        }

        if (!empty($imageUrls)) {
            foreach ($imageUrls as $idx => $imgUrl) {
                ListingImage::create([
                    'listing_id' => $listing->id,
                    'image_url' => $imgUrl,
                    'is_primary' => $idx === 0,
                    'sort_order' => $idx,
                ]);
            }
        } else {
            // Category-appropriate default placeholder
            $defaultImg = $isBuySell
                ? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'
                : (in_array($validated['property_type'] ?? '', ['office', 'coworking', 'shop', 'commercial', 'warehouse'], true)
                    ? 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80'
                    : 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80');
            ListingImage::create([
                'listing_id' => $listing->id,
                'image_url' => $defaultImg,
                'is_primary' => true,
                'sort_order' => 0,
            ]);
        }

        if (!$isBuySell) {
            // Property
            $property = Property::create([
                'listing_id' => $listing->id,
                'property_name' => $listing->title,
                'property_type' => $validated['property_type'] ?? 'apartment',
                'total_floors' => 1,
                'total_rooms' => 1,
                'warden_available' => $validated['warden_available'] ?? false,
                'curfew_time' => $validated['curfew_time'] ?? null,
                'food_provided' => $validated['food_provided'] ?? 'none',
            ]);

            $bedCount = match (strtolower((string) ($validated['bhk_type'] ?? ''))) {
                'double sharing', '2-sharing bed' => 2,
                'triple sharing', '3-sharing bed' => 3,
                '4-sharing dorm' => 4,
                default => match ($listing->occupancy_type) {
                    'double' => 2,
                    'triple' => 3,
                    'four' => 4,
                    default => 1,
                },
            };

            $room = Room::create([
                'property_id' => $property->id,
                'room_number' => 'Room 101',
                'room_type' => $listing->occupancy_type,
                'total_beds' => $bedCount,
                'available_beds' => $bedCount,
                'rent_per_bed' => $listing->price,
                'has_ac' => true,
                'has_attached_bathroom' => true,
            ]);

            for ($b = 1; $b <= $bedCount; $b++) {
                Bed::create([
                    'room_id' => $room->id,
                    'bed_label' => 'Bed ' . chr(64 + $b),
                    'status' => 'available',
                ]);
            }

            AccommodationRule::create([
                'listing_id' => $listing->id,
                'smoking_allowed' => $validated['smoking_allowed'] ?? false,
                'alcohol_allowed' => $validated['alcohol_allowed'] ?? false,
                'pets_allowed' => $validated['pets_allowed'] ?? false,
                'late_entry_allowed' => $validated['late_entry_allowed'] ?? false,
                'custom_rules' => $validated['custom_rules'] ?? null,
            ]);

            AccommodationPreference::create([
                'listing_id' => $listing->id,
                'tenant_type' => 'all',
                'gender_policy' => $listing->occupancy_policy,
                'min_stay_months' => $listing->minimum_stay_months,
            ]);
        }

        ListingStatusHistory::create([
            'listing_id' => $listing->id,
            'old_status' => null,
            'new_status' => 'active',
            'reason' => 'Listing published by owner',
            'changed_by_user_id' => $user->id,
        ]);

        AuditService::log('LISTING_CREATED', 'Listing', $listing->id);
        SavedSearchAlertService::notifyMatchingSubscribers($listing);

        return response()->json([
            'message' => 'Listing published successfully',
            'listing' => $listing->load('images', 'amenities', 'property.rooms.beds', 'rules'),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $listing = Listing::findOrFail($id);
        $user = $request->user();

        if ((int)$listing->user_id !== (int)$user->id && !$user->isAdmin()) {
            return response()->json(['message' => 'Unauthorized action'], 403);
        }

        $validated = $request->validate([
            'category_id' => 'sometimes|exists:categories,id',
            'title' => 'sometimes|required|string|max:200',
            'description' => 'sometimes|required|string',
            'city' => 'sometimes|required|string|max:100',
            'locality' => 'sometimes|required|string|max:150',
            'price' => 'sometimes|required|numeric|min:0',
            'deposit' => 'nullable|numeric|min:0',
            'status' => 'nullable|string|in:active,paused,closed,rented,sold',
            'occupancy_type' => 'nullable|string',
            'occupancy_policy' => 'nullable|string',
            'bhk_type' => 'nullable|string|max:50',
            'carpet_area_sqft' => 'nullable|integer|min:10|max:500000',
            'floor_number' => 'nullable|string|max:50',
            'parking_available' => 'nullable|boolean',
            'listed_by' => 'nullable|string|in:owner,broker,builder',
            'contact_phone' => 'nullable|string|max:30',
            'furnishing_status' => 'nullable|string|in:furnished,semi_furnished,unfurnished',
            'available_from' => 'nullable|date',
            'minimum_stay_months' => 'nullable|integer|min:1',
            'item_category' => 'nullable|string|max:60',
            'item_condition' => 'nullable|string|in:brand_new,like_new,gently_used,well_used',
            'brand_model' => 'nullable|string|max:100',
            'purchase_year' => 'nullable|string|max:20',
            'is_negotiable' => 'nullable|boolean',
            'bill_available' => 'nullable|boolean',
            'is_featured' => 'nullable|boolean',
            'amenity_ids' => 'nullable|array',
            'amenity_ids.*' => 'exists:amenities,id',
            'property_type' => 'nullable|string|in:apartment,independent_house,villa,hostel_building,pg_facility,flat,office,coworking,shop,commercial,studio,warehouse',
            'images' => 'nullable|array',
            'images.*' => 'string|url',
        ]);

        $oldStatus = $listing->status;
        $oldPrice = (float) $listing->price;
        $listingFields = collect($validated)->except(['images', 'property_type', 'amenity_ids'])->all();
        $listing->update($listingFields);

        if (isset($validated['price']) && (float) $validated['price'] < $oldPrice) {
            SavedSearchAlertService::notifyPriceDrop($listing->fresh(), $oldPrice, (float) $validated['price']);
        }

        if (array_key_exists('amenity_ids', $validated)) {
            $listing->amenities()->sync($validated['amenity_ids'] ?? []);
        }

        if (!empty($validated['property_type']) && $listing->property) {
            $listing->property->update([
                'property_type' => $validated['property_type'],
                'property_name' => $listing->title,
            ]);
        }

        if (array_key_exists('images', $validated) && is_array($validated['images']) && count($validated['images']) > 0) {
            $listing->images()->delete();
            foreach ($validated['images'] as $idx => $imgUrl) {
                ListingImage::create([
                    'listing_id' => $listing->id,
                    'image_url' => $imgUrl,
                    'is_primary' => $idx === 0,
                    'sort_order' => $idx,
                ]);
            }
        }

        if (isset($validated['status']) && $validated['status'] !== $oldStatus) {
            ListingStatusHistory::create([
                'listing_id' => $listing->id,
                'old_status' => $oldStatus,
                'new_status' => $validated['status'],
                'reason' => 'Status changed by user',
                'changed_by_user_id' => $user->id,
            ]);
        }

        AuditService::log('LISTING_UPDATED', 'Listing', $listing->id);

        return response()->json([
            'message' => 'Listing updated successfully',
            'listing' => $listing->fresh('images', 'category', 'property'),
        ]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $listing = Listing::with('images')->findOrFail($id);
        $user = $request->user();

        if ((int)$listing->user_id !== (int)$user->id && !$user->isAdmin()) {
            return response()->json(['message' => 'Unauthorized action'], 403);
        }

        foreach ($listing->images as $img) {
            $pos = strpos((string) $img->image_url, '/storage/listings/');
            if ($pos !== false) {
                $relativePath = ltrim(substr($img->image_url, $pos + strlen('/storage/')), '/');
                Storage::disk('public')->delete($relativePath);
            }
        }

        $listing->update(['status' => 'closed']);
        $listing->delete();

        AuditService::log('LISTING_DELETED', 'Listing', $id);

        return response()->json(['message' => 'Listing removed successfully']);
    }

    public function recordView(Request $request, int $id): JsonResponse
    {
        $listing = Listing::findOrFail($id);
        $listing->increment('views_count');

        ListingView::create([
            'listing_id' => $listing->id,
            'user_id' => $request->user()?->id,
            'ip_address' => $request->ip(),
            'viewed_at' => now(),
        ]);

        return response()->json(['views_count' => $listing->views_count]);
    }

    public function duplicate(Request $request, int $id): JsonResponse
    {
        $listing = Listing::findOrFail($id);
        $user = $request->user();

        if ((int)$listing->user_id !== (int)$user->id && !$user->isAdmin()) {
            return response()->json(['message' => 'Unauthorized action'], 403);
        }

        $clone = $listing->replicate(['slug']);
        $clone->title = $listing->title . ' (Copy)';
        $clone->slug = Str::slug($clone->title) . '-' . Str::random(6);
        $clone->status = 'active';
        $clone->save();

        AuditService::log('LISTING_DUPLICATED', 'Listing', $clone->id);

        return response()->json([
            'message' => 'Listing duplicated successfully',
            'listing' => $clone,
        ], 201);
    }
}
