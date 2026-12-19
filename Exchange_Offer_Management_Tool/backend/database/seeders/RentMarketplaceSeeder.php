<?php

namespace Database\Seeders;

use App\Models\AccommodationPreference;
use App\Models\AccommodationRule;
use App\Models\Category;
use App\Models\Listing;
use App\Models\ListingImage;
use App\Models\Property;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class RentMarketplaceSeeder extends Seeder
{
    public function run(): void
    {
        $flatCat = Category::firstOrCreate(
            ['slug' => 'flat-rent'],
            [
                'name' => 'Flats & Apartments',
                'icon' => 'Building2',
                'badge' => 'OLX Style',
                'description' => 'Full 1RK, 1BHK, 2BHK, 3BHK flats and independent houses for direct rent.',
                'is_active' => true,
                'sort_order' => 6,
            ]
        );

        $officeCat = Category::firstOrCreate(
            ['slug' => 'office-rent'],
            [
                'name' => 'Office & Commercial',
                'icon' => 'Briefcase',
                'badge' => 'Commercial',
                'description' => 'Private offices, co-working spaces, shops, and commercial floors on rent.',
                'is_active' => true,
                'sort_order' => 7,
            ]
        );

        $carpoolCat = Category::firstOrCreate(
            ['slug' => 'carpooling'],
            [
                'name' => 'Carpooling',
                'icon' => 'Car',
                'badge' => 'Active Pool',
                'description' => 'Eco-friendly shared commutes and intercity ride coordinates.',
                'is_active' => true,
                'sort_order' => 8,
            ]
        );

        $equipmentCat = Category::firstOrCreate(
            ['slug' => 'equipment'],
            [
                'name' => 'Equipment Sharing',
                'icon' => 'Wrench',
                'badge' => 'Active Library',
                'description' => 'Peer-to-peer equipment and utility tool sharing.',
                'is_active' => true,
                'sort_order' => 9,
            ]
        );

        $owner = User::where('email', 'owner@sharingmarketplace.com')->first() ?? User::first();
        if (!$owner) {
            return;
        }

        $samples = [
            [
                'category_id' => $flatCat->id,
                'title' => 'Spacious 2BHK Furnished Flat near Metro Station',
                'description' => 'Direct from owner — zero brokerage. Well-ventilated 2BHK flat with modular kitchen, 2 balconies, covered car parking, and 24x7 water & power backup.',
                'city' => 'Bengaluru',
                'locality' => 'Indiranagar 100 Feet Road',
                'price' => 28000,
                'deposit' => 80000,
                'occupancy_type' => 'family',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => '2BHK',
                'carpet_area_sqft' => 1150,
                'floor_number' => '3rd of 5',
                'parking_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98765 43210',
                'furnishing_status' => 'furnished',
                'property_type' => 'flat',
                'image' => 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $flatCat->id,
                'title' => '1BHK Semi-Furnished Flat for Working Professionals / Family',
                'description' => 'Bright 1BHK apartment in a peaceful gated society. Wardrobes, geyser, lift, and 2-wheeler parking available. Ready to move immediately.',
                'city' => 'Pune',
                'locality' => 'Hinjewadi Phase 1',
                'price' => 15500,
                'deposit' => 35000,
                'occupancy_type' => 'private',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => '1BHK',
                'carpet_area_sqft' => 620,
                'floor_number' => '5th of 12',
                'parking_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98220 11223',
                'furnishing_status' => 'semi_furnished',
                'property_type' => 'flat',
                'image' => 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $officeCat->id,
                'title' => 'Plug & Play 12-Seater IT Office Space with Conference Room',
                'description' => 'Fully furnished commercial office ready for startups and agencies. Includes 2 manager cabins, 10 workstations, reception desk, AC, high-speed fiber, and reserved parking.',
                'city' => 'Mumbai',
                'locality' => 'Andheri East, Marol',
                'price' => 45000,
                'deposit' => 150000,
                'occupancy_type' => 'private',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => 'Private Office',
                'carpet_area_sqft' => 950,
                'floor_number' => '4th Floor',
                'parking_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98190 55443',
                'furnishing_status' => 'furnished',
                'property_type' => 'office',
                'image' => 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $officeCat->id,
                'title' => 'Main Road Commercial Shop / Office Space (Ground Floor)',
                'description' => 'Prime high-footfall commercial showroom/office space on main road with glass frontage, shutter, washroom, and visitor parking.',
                'city' => 'Delhi',
                'locality' => 'Connaught Place / Karol Bagh',
                'price' => 38000,
                'deposit' => 100000,
                'occupancy_type' => 'private',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => 'Shop / Showroom',
                'carpet_area_sqft' => 550,
                'floor_number' => 'Ground Floor',
                'parking_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98111 77889',
                'furnishing_status' => 'semi_furnished',
                'property_type' => 'shop',
                'image' => 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $carpoolCat->id,
                'title' => 'Daily Office Carpool: Indiranagar ➔ Manyata Tech Park (3 Seats)',
                'description' => 'AC Sedan daily morning 8:45 AM departure via Outer Ring Road. Split fuel fairly via UPI. Punctual working professionals preferred.',
                'city' => 'Bengaluru',
                'locality' => 'Indiranagar to Manyata Tech Park',
                'price' => 120,
                'deposit' => 0,
                'occupancy_type' => 'shared',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => '3 Seats · Sedan AC',
                'carpet_area_sqft' => null,
                'floor_number' => '8:45 AM Daily',
                'parking_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98450 22110',
                'furnishing_status' => 'furnished',
                'property_type' => 'carpool',
                'image' => 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $carpoolCat->id,
                'title' => 'Weekend Intercity Ride: Mumbai Bandra ➔ Pune Hinjewadi',
                'description' => 'Friday 6:30 PM Express Highway carpool in Kia Seltos. Music, AC, boot space for 1 cabin bag per co-rider.',
                'city' => 'Mumbai',
                'locality' => 'Bandra West to Hinjewadi',
                'price' => 450,
                'deposit' => 0,
                'occupancy_type' => 'shared',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => '2 Seats · SUV AC',
                'carpet_area_sqft' => null,
                'floor_number' => 'Fri 6:30 PM',
                'parking_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98201 33445',
                'furnishing_status' => 'furnished',
                'property_type' => 'carpool',
                'image' => 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $equipmentCat->id,
                'title' => 'Bosch Impact Drill + 42-Piece Home Toolkit (Weekend Rental)',
                'description' => 'Heavy-duty hammer drill machine with wall plugs, masonry bits, and screwdriver set for quick flat setup & wall mounting.',
                'city' => 'Bengaluru',
                'locality' => 'Koramangala 4th Block',
                'price' => 150,
                'deposit' => 500,
                'occupancy_type' => 'private',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => 'Daily Tool Rental',
                'carpet_area_sqft' => null,
                'floor_number' => 'Like New',
                'parking_available' => false,
                'listed_by' => 'owner',
                'contact_phone' => '+91 99001 44556',
                'furnishing_status' => 'furnished',
                'property_type' => 'equipment',
                'image' => 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'category_id' => $equipmentCat->id,
                'title' => 'Full HD Home Cinema Projector + Tripod Screen (Society Share)',
                'description' => '1080p LED projector with HDMI/FireStick support for IPL match nights or weekend flat movie screenings.',
                'city' => 'Pune',
                'locality' => 'Wakad / Hinjewadi',
                'price' => 350,
                'deposit' => 1500,
                'occupancy_type' => 'private',
                'occupancy_policy' => 'no_preference',
                'bhk_type' => 'Weekend Tech Loan',
                'carpet_area_sqft' => null,
                'floor_number' => 'Mint Condition',
                'parking_available' => false,
                'listed_by' => 'owner',
                'contact_phone' => '+91 97654 11223',
                'furnishing_status' => 'furnished',
                'property_type' => 'equipment',
                'image' => 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=80',
            ],
        ];

        foreach ($samples as $item) {
            if (Listing::where('title', $item['title'])->exists()) {
                continue;
            }

            $listing = Listing::create([
                'user_id' => $owner->id,
                'category_id' => $item['category_id'],
                'title' => $item['title'],
                'slug' => Str::slug($item['title']) . '-' . Str::random(6),
                'description' => $item['description'],
                'city' => $item['city'],
                'locality' => $item['locality'],
                'price' => $item['price'],
                'deposit' => $item['deposit'],
                'status' => 'active',
                'occupancy_type' => $item['occupancy_type'],
                'bhk_type' => $item['bhk_type'],
                'carpet_area_sqft' => $item['carpet_area_sqft'],
                'floor_number' => $item['floor_number'],
                'parking_available' => $item['parking_available'],
                'listed_by' => $item['listed_by'],
                'contact_phone' => $item['contact_phone'],
                'occupancy_policy' => $item['occupancy_policy'],
                'available_from' => now()->toDateString(),
                'minimum_stay_months' => 11,
                'furnishing_status' => $item['furnishing_status'],
            ]);

            ListingImage::create([
                'listing_id' => $listing->id,
                'image_url' => $item['image'],
                'is_primary' => true,
                'sort_order' => 0,
            ]);

            Property::create([
                'listing_id' => $listing->id,
                'property_name' => $listing->title,
                'property_type' => $item['property_type'],
                'total_floors' => 1,
                'total_rooms' => 1,
            ]);

            AccommodationRule::create([
                'listing_id' => $listing->id,
                'smoking_allowed' => false,
                'alcohol_allowed' => false,
                'pets_allowed' => false,
                'late_entry_allowed' => true,
            ]);

            AccommodationPreference::create([
                'listing_id' => $listing->id,
                'tenant_type' => 'all',
                'gender_policy' => 'no_preference',
                'min_stay_months' => 11,
            ]);
        }
    }
}
