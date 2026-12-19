<?php

namespace Database\Seeders;

use App\Models\AccommodationPreference;
use App\Models\AccommodationRule;
use App\Models\Amenity;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\Conversation;
use App\Models\ConversationParticipant;
use App\Models\Enquiry;
use App\Models\EnquiryStatusHistory;
use App\Models\ExchangeOffer;
use App\Models\ExchangeRequest;
use App\Models\Listing;
use App\Models\ListingImage;
use App\Models\Message;
use App\Models\Notification;
use App\Models\Permission;
use App\Models\PrivacySetting;
use App\Models\Property;
use App\Models\Role;
use App\Models\Room;
use App\Models\RoommateProfile;
use App\Models\Station;
use App\Models\SystemSetting;
use App\Models\Train;
use App\Models\User;
use App\Models\UserPreference;
use App\Models\UserProfile;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Roles & Permissions
        $this->call(RolePermissionSeeder::class);

        // 2. Demo Users
        $admin = User::firstOrCreate(
            ['email' => 'admin@sharingmarketplace.com'],
            [
                'name' => 'System Administrator',
                'phone' => '+91 9876543210',
                'role' => 'admin',
                'status' => 'active',
                'password' => Hash::make('password123'),
                'email_verified_at' => now(),
            ]
        );
        $adminRole = Role::where('slug', 'admin')->first();
        if ($adminRole) {
            $admin->roles()->syncWithoutDetaching([$adminRole->id]);
        }

        $owner = User::firstOrCreate(
            ['email' => 'owner@sharingmarketplace.com'],
            [
                'name' => 'Vikram Singhania',
                'phone' => '+91 9811223344',
                'role' => 'property_owner',
                'status' => 'active',
                'password' => Hash::make('password123'),
                'email_verified_at' => now(),
            ]
        );

        $demoUser = User::firstOrCreate(
            ['email' => 'user@sharingmarketplace.com'],
            [
                'name' => 'Aarav Sharma',
                'phone' => '+91 9822334455',
                'role' => 'verified_user',
                'status' => 'active',
                'password' => Hash::make('password123'),
                'email_verified_at' => now(),
            ]
        );

        $demoFlatmate = User::firstOrCreate(
            ['email' => 'flatmate@sharingmarketplace.com'],
            [
                'name' => 'Priya Patel',
                'phone' => '+91 9833445566',
                'role' => 'verified_user',
                'status' => 'active',
                'password' => Hash::make('password123'),
                'email_verified_at' => now(),
            ]
        );

        // Profiles & Settings
        $allUsers = [$admin, $owner, $demoUser, $demoFlatmate];
        $cities = ['Bengaluru', 'Mumbai', 'New Delhi', 'Pune'];
        $occupations = ['Software Architect', 'Real Estate Manager', 'Senior Developer', 'UI/UX Designer'];

        foreach ($allUsers as $idx => $u) {
            UserProfile::firstOrCreate(
                ['user_id' => $u->id],
                [
                    'bio' => "Active verified participant in Unified Sharing Marketplace.",
                    'gender' => $idx % 2 === 0 ? 'male' : 'female',
                    'city' => $cities[$idx % count($cities)],
                    'state' => 'India',
                    'occupation' => $occupations[$idx % count($occupations)],
                    'organization_name' => 'Tech Solutions Ltd.',
                ]
            );

            UserPreference::firstOrCreate(
                ['user_id' => $u->id],
                [
                    'roommate_gender_preference' => 'no_preference',
                    'notifications_email' => true,
                    'notifications_push' => true,
                ]
            );

            PrivacySetting::firstOrCreate(
                ['user_id' => $u->id],
                [
                    'show_phone_to_matches' => false,
                    'show_email_publicly' => false,
                    'show_gender_publicly' => true,
                    'allow_direct_messages' => true,
                ]
            );
        }

        // 3. Categories
        $categories = [
            [
                'name' => 'Train Seat Exchange',
                'slug' => 'train-seat-exchange',
                'icon' => 'Train',
                'badge' => 'Active',
                'description' => 'Coordinate berth preferences and mutual train seat adjustments respectfully.',
                'sort_order' => 1,
            ],
            [
                'name' => 'Room Sharing',
                'slug' => 'room-sharing',
                'icon' => 'Home',
                'badge' => 'Popular',
                'description' => 'Find verified shared rooms, master bedrooms and shared apartments.',
                'sort_order' => 2,
            ],
            [
                'name' => 'Hostel Sharing',
                'slug' => 'hostel',
                'icon' => 'Building2',
                'badge' => 'Verified',
                'description' => 'Student and working professional hostels with food, security and warden policies.',
                'sort_order' => 3,
            ],
            [
                'name' => 'PG Accommodation',
                'slug' => 'pg',
                'icon' => 'Building',
                'badge' => 'Trending',
                'description' => 'Paying guest accommodations with 3-time meals, housekeeping and amenities.',
                'sort_order' => 4,
            ],
            [
                'name' => 'Flatmate Finder',
                'slug' => 'flatmates',
                'icon' => 'Users',
                'badge' => 'Smart Match',
                'description' => 'Lifestyle-compatible flatmate discovery with transparent compatibility scoring.',
                'sort_order' => 5,
            ],
            [
                'name' => 'Flats & Apartments',
                'slug' => 'flat-rent',
                'icon' => 'Building2',
                'badge' => 'OLX Style',
                'description' => 'Full 1RK, 1BHK, 2BHK, 3BHK flats and independent houses for direct rent.',
                'sort_order' => 6,
            ],
            [
                'name' => 'Office & Commercial',
                'slug' => 'office-rent',
                'icon' => 'Briefcase',
                'badge' => 'Commercial',
                'description' => 'Private offices, co-working spaces, shops, and commercial floors on rent.',
                'sort_order' => 7,
            ],
            [
                'name' => 'Carpooling',
                'slug' => 'carpooling',
                'icon' => 'Car',
                'badge' => 'Active Pool',
                'description' => 'Eco-friendly shared commutes and intercity ride coordinates.',
                'sort_order' => 8,
            ],
            [
                'name' => 'Equipment Sharing',
                'slug' => 'equipment',
                'icon' => 'Wrench',
                'badge' => 'Active Library',
                'description' => 'Peer-to-peer equipment and utility tool sharing.',
                'sort_order' => 9,
            ],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(['slug' => $cat['slug']], $cat);
        }

        // 4. Amenities
        $amenities = [
            ['name' => 'High-Speed Wi-Fi', 'icon' => 'Wifi', 'category_slug' => 'all'],
            ['name' => 'Air Conditioner (AC)', 'icon' => 'Wind', 'category_slug' => 'all'],
            ['name' => 'Attached Washroom', 'icon' => 'Bath', 'category_slug' => 'all'],
            ['name' => '3-Time Meals Included', 'icon' => 'Utensils', 'category_slug' => 'pg'],
            ['name' => 'Power Backup / Inverter', 'icon' => 'Zap', 'category_slug' => 'all'],
            ['name' => 'Washing Machine / Laundry', 'icon' => 'Shirt', 'category_slug' => 'all'],
            ['name' => 'CCTV & Biometric Security', 'icon' => 'ShieldCheck', 'category_slug' => 'all'],
            ['name' => 'Daily Housekeeping', 'icon' => 'Sparkles', 'category_slug' => 'all'],
            ['name' => 'Balcony / Open Terrace', 'icon' => 'Sun', 'category_slug' => 'room-sharing'],
            ['name' => '2-Wheeler Parking', 'icon' => 'Bike', 'category_slug' => 'all'],
            ['name' => 'RO Drinking Water', 'icon' => 'Droplets', 'category_slug' => 'all'],
            ['name' => 'Refrigerator', 'icon' => 'Box', 'category_slug' => 'room-sharing'],
        ];

        foreach ($amenities as $a) {
            Amenity::firstOrCreate(['name' => $a['name']], $a);
        }
        $allAmenityIds = Amenity::pluck('id')->toArray();

        // 5. Trains & Stations
        $stations = [
            ['station_code' => 'NDLS', 'station_name' => 'New Delhi Railway Station', 'city' => 'New Delhi', 'state' => 'Delhi'],
            ['station_code' => 'MMCT', 'station_name' => 'Mumbai Central', 'city' => 'Mumbai', 'state' => 'Maharashtra'],
            ['station_code' => 'BPL', 'station_name' => 'Bhopal Junction', 'city' => 'Bhopal', 'state' => 'Madhya Pradesh'],
            ['station_code' => 'SBC', 'station_name' => 'KSR Bengaluru City', 'city' => 'Bengaluru', 'state' => 'Karnataka'],
            ['station_code' => 'HWH', 'station_name' => 'Howrah Junction', 'city' => 'Kolkata', 'state' => 'West Bengal'],
            ['station_code' => 'PNBE', 'station_name' => 'Patna Junction', 'city' => 'Patna', 'state' => 'Bihar'],
        ];

        foreach ($stations as $st) {
            Station::firstOrCreate(['station_code' => $st['station_code']], $st);
        }

        $trains = [
            ['train_number' => '12951', 'train_name' => 'Mumbai Tejas Rajdhani Express', 'source_station' => 'MMCT', 'destination_station' => 'NDLS'],
            ['train_number' => '12002', 'train_name' => 'New Delhi Shatabdi Express', 'source_station' => 'NDLS', 'destination_station' => 'BPL'],
            ['train_number' => '22436', 'train_name' => 'Vande Bharat Express', 'source_station' => 'NDLS', 'destination_station' => 'BSB'],
            ['train_number' => '12626', 'train_name' => 'Kerala Express', 'source_station' => 'NDLS', 'destination_station' => 'TVC'],
            ['train_number' => '12259', 'train_name' => 'Sealdah Duronto Express', 'source_station' => 'SDAH', 'destination_station' => 'NDLS'],
        ];

        foreach ($trains as $tr) {
            Train::firstOrCreate(['train_number' => $tr['train_number']], $tr);
        }

        // 6. Train Seat Exchange Offers
        $trainOffers = [
            [
                'user_id' => $demoUser->id,
                'train_number' => '12951',
                'train_name' => 'Mumbai Tejas Rajdhani Express',
                'source_station' => 'Mumbai Central (MMCT)',
                'destination_station' => 'New Delhi (NDLS)',
                'journey_date' => now()->addDays(5)->toDateString(),
                'coach' => 'B4',
                'current_berth' => 'Upper',
                'desired_berth' => 'Lower',
                'status' => 'active',
                'description' => 'Travelling with senior citizen family member. Kindly looking for Lower Berth or Side Lower berth swap in AC 3 Tier.',
            ],
            [
                'user_id' => $owner->id,
                'train_number' => '22436',
                'train_name' => 'Vande Bharat Express',
                'source_station' => 'New Delhi (NDLS)',
                'destination_station' => 'Varanasi (BSB)',
                'journey_date' => now()->addDays(3)->toDateString(),
                'coach' => 'C2',
                'current_berth' => 'Middle',
                'desired_berth' => 'Side Lower',
                'status' => 'active',
                'description' => 'Window seat / Side Lower preference for comfortable work-on-laptop journey.',
            ],
            [
                'user_id' => $demoFlatmate->id,
                'train_number' => '12002',
                'train_name' => 'New Delhi Shatabdi Express',
                'source_station' => 'New Delhi (NDLS)',
                'destination_station' => 'Bhopal (BPL)',
                'journey_date' => now()->addDays(8)->toDateString(),
                'coach' => 'C5',
                'current_berth' => 'Upper',
                'desired_berth' => 'Side Lower',
                'status' => 'active',
                'description' => 'Looking for daytime convenient seat adjustment.',
            ],
        ];

        foreach ($trainOffers as $to) {
            $createdOffer = ExchangeOffer::create($to);
            if ($createdOffer->id === 1) {
                // Add sample request from owner
                ExchangeRequest::create([
                    'exchange_offer_id' => $createdOffer->id,
                    'requester_user_id' => $owner->id,
                    'offered_coach' => 'B4',
                    'offered_berth' => 'Lower',
                    'status' => 'pending',
                    'message' => 'Hello! I have seat 14 Lower in B4 and I am comfortable taking your Upper berth.',
                ]);
            }
        }

        // 7. Accommodation Listings (Room Sharing, Hostel, PG)
        $catRoom = Category::where('slug', 'room-sharing')->first();
        $catHostel = Category::where('slug', 'hostel')->first();
        $catPG = Category::where('slug', 'pg')->first();

        $listingsData = [
            // Room Sharing 1
            [
                'category_id' => $catRoom->id,
                'user_id' => $owner->id,
                'title' => 'Spacious Furnished Master Room in Koramangala 4th Block',
                'slug' => 'spacious-furnished-master-room-in-koramangala-4th-block',
                'description' => 'Bright, ventilated master bedroom with attached bathroom, private balcony, high-speed Wi-Fi and modular kitchen access. Quiet tech-friendly neighborhood near cafes and metro.',
                'city' => 'Bengaluru',
                'locality' => 'Koramangala 4th Block',
                'approx_address' => 'Near Sony World Junction, Koramangala',
                'price' => 14500.00,
                'deposit' => 30000.00,
                'status' => 'active',
                'occupancy_type' => 'single',
                'occupancy_policy' => 'no_preference',
                'available_from' => now()->addDays(2)->toDateString(),
                'minimum_stay_months' => 3,
                'furnishing_status' => 'furnished',
                'is_featured' => true,
                'views_count' => 142,
                'images' => [
                    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
                ],
                'prop_type' => 'apartment',
                'food' => 'none',
            ],
            // Room Sharing 2
            [
                'category_id' => $catRoom->id,
                'user_id' => $demoUser->id,
                'title' => 'Cozy Shared Room for Working Professionals in Andheri West',
                'slug' => 'cozy-shared-room-for-working-professionals-in-andheri-west',
                'description' => '2-sharing room in a 2BHK apartment. AC, washing machine, daily cleaning and fast internet. Close to DN Nagar Metro Station.',
                'city' => 'Mumbai',
                'locality' => 'Andheri West',
                'approx_address' => 'Near DN Nagar Metro, Andheri West',
                'price' => 11000.00,
                'deposit' => 20000.00,
                'status' => 'active',
                'occupancy_type' => 'double',
                'occupancy_policy' => 'men_only',
                'available_from' => now()->addDays(5)->toDateString(),
                'minimum_stay_months' => 6,
                'furnishing_status' => 'furnished',
                'is_featured' => false,
                'views_count' => 88,
                'images' => [
                    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
                ],
                'prop_type' => 'apartment',
                'food' => 'none',
            ],
            // Hostel Sharing 1
            [
                'category_id' => $catHostel->id,
                'user_id' => $owner->id,
                'title' => 'Stanza Elite Scholars Hostel - Wi-Fi, Food & 24/7 Security',
                'slug' => 'stanza-elite-scholars-hostel-whitefield',
                'description' => 'Modern student & professional hostel. Includes hygienic 3-time buffet meals, laundry service, high-speed Wi-Fi, CCTV, biometric entry, study lounge and recreational gaming room.',
                'city' => 'Bengaluru',
                'locality' => 'Whitefield ITPL Main Road',
                'approx_address' => 'Opposite ITPL Back Gate, Whitefield',
                'price' => 9500.00,
                'deposit' => 10000.00,
                'status' => 'active',
                'occupancy_type' => 'double',
                'occupancy_policy' => 'mixed',
                'available_from' => now()->toDateString(),
                'minimum_stay_months' => 1,
                'furnishing_status' => 'furnished',
                'is_featured' => true,
                'views_count' => 310,
                'images' => [
                    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
                ],
                'prop_type' => 'hostel_building',
                'food' => 'all_meals',
                'warden' => true,
                'curfew' => '10:30 PM',
            ],
            // PG Accommodation 1
            [
                'category_id' => $catPG->id,
                'user_id' => $owner->id,
                'title' => 'Zolo Comfort Premium Luxury PG with Homestyle Food',
                'slug' => 'zolo-comfort-premium-luxury-pg-hsr-layout',
                'description' => 'Premium PG for techies and corporate professionals. Features AC, attached washrooms, 3-time South & North Indian meals, power backup, daily room cleaning, and gym access.',
                'city' => 'Bengaluru',
                'locality' => 'HSR Layout Sector 2',
                'approx_address' => 'Near 27th Main, HSR Layout',
                'price' => 12500.00,
                'deposit' => 15000.00,
                'status' => 'active',
                'occupancy_type' => 'single',
                'occupancy_policy' => 'men_only',
                'available_from' => now()->addDays(1)->toDateString(),
                'minimum_stay_months' => 1,
                'furnishing_status' => 'furnished',
                'is_featured' => true,
                'views_count' => 264,
                'images' => [
                    'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=800&q=80',
                ],
                'prop_type' => 'pg_facility',
                'food' => 'all_meals',
            ],
            // PG Accommodation 2 (Women PG)
            [
                'category_id' => $catPG->id,
                'user_id' => $owner->id,
                'title' => 'Sri Lakshmi Executive Women PG - Safe & Serene Living',
                'slug' => 'sri-lakshmi-executive-women-pg-noida',
                'description' => 'Safe and comfortable accommodation for women. Biometric security, 24/7 female warden, nutritious food, clean water, high-speed Wi-Fi and power backup. Close to Sector 62 metro.',
                'city' => 'New Delhi',
                'locality' => 'Sector 62, Noida NCR',
                'approx_address' => 'Near Electronic City Metro Station',
                'price' => 8500.00,
                'deposit' => 10000.00,
                'status' => 'active',
                'occupancy_type' => 'double',
                'occupancy_policy' => 'women_only',
                'available_from' => now()->toDateString(),
                'minimum_stay_months' => 2,
                'furnishing_status' => 'furnished',
                'is_featured' => false,
                'views_count' => 195,
                'images' => [
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
                ],
                'prop_type' => 'pg_facility',
                'food' => 'all_meals',
                'warden' => true,
                'curfew' => '10:00 PM',
            ],
        ];

        foreach ($listingsData as $lData) {
            $images = $lData['images'];
            $propType = $lData['prop_type'];
            $food = $lData['food'];
            $warden = $lData['warden'] ?? false;
            $curfew = $lData['curfew'] ?? null;
            unset($lData['images'], $lData['prop_type'], $lData['food'], $lData['warden'], $lData['curfew']);

            $listing = Listing::create($lData);

            // Images
            foreach ($images as $imgIdx => $imgUrl) {
                ListingImage::create([
                    'listing_id' => $listing->id,
                    'image_url' => $imgUrl,
                    'is_primary' => $imgIdx === 0,
                    'sort_order' => $imgIdx,
                ]);
            }

            // Amenities
            $listing->amenities()->sync(array_slice($allAmenityIds, 0, 6));

            // Property details
            $property = Property::create([
                'listing_id' => $listing->id,
                'property_name' => $listing->title,
                'property_type' => $propType,
                'total_floors' => 4,
                'total_rooms' => 12,
                'warden_available' => $warden,
                'curfew_time' => $curfew,
                'visitor_policy' => 'Visitors allowed in common reception lounge till 8:00 PM.',
                'food_provided' => $food,
                'food_type' => 'both',
            ]);

            // Rooms & Beds
            $room = Room::create([
                'property_id' => $property->id,
                'room_number' => '101',
                'room_type' => $listing->occupancy_type === 'single' ? 'single' : 'double_sharing',
                'total_beds' => $listing->occupancy_type === 'single' ? 1 : 2,
                'available_beds' => 1,
                'rent_per_bed' => $listing->price,
                'has_attached_bathroom' => true,
                'has_balcony' => true,
                'has_ac' => true,
            ]);

            // Rules
            AccommodationRule::create([
                'listing_id' => $listing->id,
                'smoking_allowed' => false,
                'alcohol_allowed' => false,
                'pets_allowed' => true,
                'late_entry_allowed' => true,
                'opposite_gender_visitors_allowed' => true,
                'custom_rules' => 'Please respect quiet hours between 11 PM and 6 AM.',
            ]);

            // Preferences
            AccommodationPreference::create([
                'listing_id' => $listing->id,
                'tenant_type' => 'all',
                'gender_policy' => $listing->occupancy_policy,
                'min_stay_months' => $listing->minimum_stay_months,
            ]);
        }

        // 8. Flatmate Profiles
        RoommateProfile::firstOrCreate(
            ['user_id' => $demoFlatmate->id],
            [
                'budget_min' => 10000.00,
                'budget_max' => 16000.00,
                'preferred_city' => 'Bengaluru',
                'preferred_localities' => 'Koramangala, HSR Layout, Indiranagar',
                'move_in_date' => now()->addDays(10)->toDateString(),
                'occupation_status' => 'working_professional',
                'cleanliness_level' => 'high',
                'sleep_schedule' => 'flexible',
                'noise_level' => 'quiet',
                'smoking_habit' => 'no',
                'pet_friendly' => 'yes',
                'food_preference' => 'non_veg_flexible',
                'work_from_home' => 'hybrid',
                'looking_type' => 'need_room',
                'bio' => 'Senior UI/UX Designer working at an IT firm. Calm, tidy, loves coffee and cats.',
            ]
        );

        RoommateProfile::firstOrCreate(
            ['user_id' => $demoUser->id],
            [
                'budget_min' => 12000.00,
                'budget_max' => 18000.00,
                'preferred_city' => 'Bengaluru',
                'preferred_localities' => 'HSR Layout, BTM Layout',
                'move_in_date' => now()->addDays(7)->toDateString(),
                'occupation_status' => 'working_professional',
                'cleanliness_level' => 'high',
                'sleep_schedule' => 'night_owl',
                'noise_level' => 'quiet',
                'smoking_habit' => 'no',
                'pet_friendly' => 'yes',
                'food_preference' => 'pure_veg',
                'work_from_home' => 'yes',
                'looking_type' => 'have_room',
                'bio' => 'Full-stack software developer. Clean habits, respects privacy, tech and coding enthusiast.',
            ]
        );

        // 9. Enquiries (Demonstrating multiple enquiries workflow)
        $firstListing = Listing::first();
        if ($firstListing) {
            $enquiry1 = Enquiry::create([
                'listing_id' => $firstListing->id,
                'sender_id' => $demoUser->id,
                'receiver_id' => $firstListing->user_id,
                'status' => 'Pending',
                'message' => 'Hi Vikram, I am interested in this Koramangala room. Can I know if parking for a 2-wheeler is covered?',
                'move_in_date' => now()->addDays(5)->toDateString(),
                'budget_offered' => 14500.00,
            ]);

            EnquiryStatusHistory::create([
                'enquiry_id' => $enquiry1->id,
                'changed_by_user_id' => $demoUser->id,
                'from_status' => null,
                'to_status' => 'Pending',
                'notes' => 'Enquiry submitted by prospective tenant.',
            ]);

            $enquiry2 = Enquiry::create([
                'listing_id' => $firstListing->id,
                'sender_id' => $demoFlatmate->id,
                'receiver_id' => $firstListing->user_id,
                'status' => 'Accepted for Discussion',
                'message' => 'Hello! I work in an IT park nearby and would love to schedule a visit this weekend.',
                'move_in_date' => now()->addDays(12)->toDateString(),
                'budget_offered' => 14000.00,
            ]);

            EnquiryStatusHistory::create([
                'enquiry_id' => $enquiry2->id,
                'changed_by_user_id' => $firstListing->user_id,
                'from_status' => 'Pending',
                'to_status' => 'Accepted for Discussion',
                'notes' => 'Owner welcomed discussion with verified tenant.',
            ]);

            // Create Conversation between Owner and Demo Flatmate
            $conv = Conversation::create([
                'listing_id' => $firstListing->id,
                'enquiry_id' => $enquiry2->id,
                'created_by_user_id' => $demoFlatmate->id,
                'last_message_at' => now(),
            ]);

            ConversationParticipant::create([
                'conversation_id' => $conv->id,
                'user_id' => $demoFlatmate->id,
                'last_read_at' => now(),
            ]);

            ConversationParticipant::create([
                'conversation_id' => $conv->id,
                'user_id' => $firstListing->user_id,
                'last_read_at' => now(),
            ]);

            Message::create([
                'conversation_id' => $conv->id,
                'sender_id' => $demoFlatmate->id,
                'message_text' => 'Hello Vikram! Looking forward to viewing the flat on Saturday.',
                'is_read' => true,
            ]);

            Message::create([
                'conversation_id' => $conv->id,
                'sender_id' => $firstListing->user_id,
                'message_text' => 'Sure Priya! Saturday 11:30 AM works nicely. See you there.',
                'is_read' => true,
            ]);
        }

        // 10. Notifications
        Notification::create([
            'user_id' => $owner->id,
            'type' => 'enquiry',
            'title' => 'New Enquiry Received',
            'message' => 'Aarav Sharma enquired about your Koramangala Master Room listing.',
            'action_url' => '/dashboard/requests',
            'is_read' => false,
        ]);

        Notification::create([
            'user_id' => $demoUser->id,
            'type' => 'train_offer',
            'title' => 'Seat Match Found!',
            'message' => 'Vikram offered seat Lower 14 in B4 for your Mumbai Tejas Rajdhani journey.',
            'action_url' => '/trains',
            'is_read' => false,
        ]);

        // 11. System Settings & Audit Logs
        $settings = [
            ['key' => 'app_name', 'value' => 'Unified Sharing Marketplace', 'type' => 'string', 'description' => 'Platform branding title'],
            ['key' => 'allow_new_registrations', 'value' => '1', 'type' => 'boolean', 'description' => 'Open user registration'],
            ['key' => 'train_exchange_disclaimer', 'value' => 'This platform coordinates passenger mutual interest only and is not an official railway seat reassignment service. Any swap must comply with applicable railway rules.', 'type' => 'string', 'description' => 'Mandatory railway coordination advisory'],
        ];

        foreach ($settings as $s) {
            SystemSetting::firstOrCreate(['key' => $s['key']], $s);
        }

        $this->call(BuySellMarketplaceSeeder::class);

        AuditLog::create([
            'user_id' => $admin->id,
            'action' => 'PLATFORM_SEEDED',
            'entity_type' => 'System',
            'entity_id' => 1,
            'ip_address' => '127.0.0.1',
            'details_json' => ['version' => '1.0.0', 'environment' => 'local'],
        ]);
    }
}
