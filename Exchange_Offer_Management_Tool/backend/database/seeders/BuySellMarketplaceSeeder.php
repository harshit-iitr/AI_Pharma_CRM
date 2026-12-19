<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Listing;
use App\Models\ListingImage;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BuySellMarketplaceSeeder extends Seeder
{
    public function run(): void
    {
        $buySellCat = Category::firstOrCreate(
            ['slug' => 'buy-sell'],
            [
                'name' => 'Buy & Sell (Used Items)',
                'icon' => 'ShoppingBag',
                'badge' => 'OLX Classifieds',
                'description' => 'Buy and sell pre-loved mobiles, laptops, bikes, cars, furniture & home appliances directly with zero commission.',
                'is_active' => true,
                'sort_order' => 5,
            ]
        );

        $owner = User::where('email', 'owner@sharingmarketplace.com')->first() ?? User::first();
        if (!$owner) {
            return;
        }

        $items = [
            [
                'title' => 'Apple MacBook Air M2 (16GB RAM, 512GB SSD) Midnight',
                'description' => 'Mint condition MacBook Air M2 bought 9 months ago. Battery health 97%, original Apple box, MagSafe charger, and GST invoice available. Zero scratches, used only with hard shell.',
                'city' => 'Bengaluru',
                'locality' => 'Koramangala 4th Block',
                'price' => 74500,
                'item_category' => 'Laptops & Electronics',
                'item_condition' => 'like_new',
                'brand_model' => 'Apple MacBook Air M2',
                'purchase_year' => '2025',
                'is_negotiable' => true,
                'bill_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98765 43210',
                'is_featured' => true,
                'image' => 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'title' => 'Royal Enfield Classic 350 Halcyon Green (First Owner)',
                'description' => 'Well-maintained 2023 Royal Enfield Classic 350 Dual Channel ABS. Only 8,400 km driven, showroom service record, valid comprehensive insurance and RC.',
                'city' => 'Pune',
                'locality' => 'Kothrud Paud Road',
                'price' => 158000,
                'item_category' => 'Bikes & Scooters',
                'item_condition' => 'like_new',
                'brand_model' => 'Royal Enfield Classic 350',
                'purchase_year' => '2023',
                'is_negotiable' => true,
                'bill_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98220 11223',
                'is_featured' => true,
                'image' => 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'title' => 'iPhone 15 Pro 256GB Natural Titanium Indian Unit',
                'description' => 'No dents or repairs. Always used with tempered glass and Spigen cover. Battery health 92%. Box and original USB-C cable included.',
                'city' => 'Mumbai',
                'locality' => 'Andheri West Lokhandwala',
                'price' => 79000,
                'item_category' => 'Mobiles & Tablets',
                'item_condition' => 'like_new',
                'brand_model' => 'Apple iPhone 15 Pro',
                'purchase_year' => '2024',
                'is_negotiable' => false,
                'bill_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98190 55441',
                'is_featured' => false,
                'image' => 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'title' => 'Solid Sheesham Wood 5-Seater L-Shape Sofa Set',
                'description' => 'Relocating out of city so selling 1.5-year-old Urban Ladder solid Sheesham L-shape sofa with washable beige cushions. Zero termite issues.',
                'city' => 'Indore',
                'locality' => 'Vijay Nagar Scheme 54',
                'price' => 18500,
                'item_category' => 'Furniture & Decor',
                'item_condition' => 'gently_used',
                'brand_model' => 'Urban Ladder Sheesham L-Sofa',
                'purchase_year' => '2024',
                'is_negotiable' => true,
                'bill_available' => true,
                'listed_by' => 'owner',
                'contact_phone' => '+91 94250 77889',
                'is_featured' => false,
                'image' => 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'title' => 'LG 7 Kg Front Load Inverter Washing Machine',
                'description' => 'Direct drive motor with steam wash, 100% working condition, very silent operation. Buyer to arrange pickup from ground floor flat.',
                'city' => 'Delhi',
                'locality' => 'Malviya Nagar',
                'price' => 14200,
                'item_category' => 'Home Appliances',
                'item_condition' => 'gently_used',
                'brand_model' => 'LG Direct Drive FHM1207',
                'purchase_year' => '2022',
                'is_negotiable' => true,
                'bill_available' => false,
                'listed_by' => 'owner',
                'contact_phone' => '+91 98110 33445',
                'is_featured' => false,
                'image' => 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80',
            ],
            [
                'title' => 'Ergonomic Study Desk + Mesh Office Chair Combo',
                'description' => 'Ideal for WFH setup. Sturdy engineered wood desk (4ft x 2ft) paired with lumbar support breathable mesh revolving chair.',
                'city' => 'Bengaluru',
                'locality' => 'HSR Layout Sector 2',
                'price' => 6800,
                'item_category' => 'Furniture & Decor',
                'item_condition' => 'gently_used',
                'brand_model' => 'Featherlite Chair + Desk',
                'purchase_year' => '2024',
                'is_negotiable' => true,
                'bill_available' => false,
                'listed_by' => 'owner',
                'contact_phone' => '+91 99001 22334',
                'is_featured' => false,
                'image' => 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
            ],
        ];

        foreach ($items as $item) {
            if (Listing::where('title', $item['title'])->exists()) {
                continue;
            }

            $listing = Listing::create([
                'user_id' => $owner->id,
                'category_id' => $buySellCat->id,
                'title' => $item['title'],
                'slug' => Str::slug($item['title']) . '-' . Str::random(5),
                'description' => $item['description'],
                'city' => $item['city'],
                'locality' => $item['locality'],
                'price' => $item['price'],
                'deposit' => 0,
                'status' => 'active',
                'occupancy_type' => 'private',
                'occupancy_policy' => 'no_preference',
                'listed_by' => $item['listed_by'],
                'contact_phone' => $item['contact_phone'],
                'furnishing_status' => 'furnished',
                'item_category' => $item['item_category'],
                'item_condition' => $item['item_condition'],
                'brand_model' => $item['brand_model'],
                'purchase_year' => $item['purchase_year'],
                'is_negotiable' => $item['is_negotiable'],
                'bill_available' => $item['bill_available'],
                'is_featured' => $item['is_featured'],
                'views_count' => rand(25, 190),
            ]);

            ListingImage::create([
                'listing_id' => $listing->id,
                'image_url' => $item['image'],
                'is_primary' => true,
                'sort_order' => 0,
            ]);
        }
    }
}
