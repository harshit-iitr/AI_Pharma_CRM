<?php

namespace App\Models\Exchange;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Listing extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id',
        'category_id',
        'title',
        'slug',
        'description',
        'city',
        'locality',
        'approx_address',
        'price',
        'deposit',
        'status',
        'occupancy_type',
        'bhk_type',
        'carpet_area_sqft',
        'floor_number',
        'parking_available',
        'listed_by',
        'contact_phone',
        'occupancy_policy',
        'available_from',
        'minimum_stay_months',
        'furnishing_status',
        'item_category',
        'item_condition',
        'brand_model',
        'purchase_year',
        'is_negotiable',
        'bill_available',
        'is_featured',
        'views_count',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'deposit' => 'decimal:2',
        'carpet_area_sqft' => 'integer',
        'parking_available' => 'boolean',
        'available_from' => 'date',
        'minimum_stay_months' => 'integer',
        'is_negotiable' => 'boolean',
        'bill_available' => 'boolean',
        'is_featured' => 'boolean',
        'views_count' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function images()
    {
        return $this->hasMany(ListingImage::class)->orderBy('sort_order');
    }

    public function primaryImage()
    {
        return $this->hasOne(ListingImage::class)->where('is_primary', true);
    }

    public function amenities()
    {
        return $this->belongsToMany(Amenity::class, 'listing_amenities');
    }

    public function property()
    {
        return $this->hasOne(Property::class);
    }

    public function rules()
    {
        return $this->hasOne(AccommodationRule::class);
    }

    public function accommodationPreference()
    {
        return $this->hasOne(AccommodationPreference::class);
    }

    public function enquiries()
    {
        return $this->hasMany(Enquiry::class);
    }

    public function visits()
    {
        return $this->hasMany(PropertyVisit::class);
    }

    public function statusHistories()
    {
        return $this->hasMany(ListingStatusHistory::class);
    }

    public function savedByUsers()
    {
        return $this->belongsToMany(User::class, 'saved_listings');
    }

    public function views()
    {
        return $this->hasMany(ListingView::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }
}
