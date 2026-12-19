<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Listing;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ListingsAndCategoryTest extends TestCase
{
    public function test_categories_api_returns_active_categories(): void
    {
        $response = $this->getJson('/api/v1/categories');

        $response->assertStatus(200)
            ->assertJsonStructure(['categories']);

        $this->assertTrue(count($response->json('categories')) >= 5);
    }

    public function test_listings_index_and_filters(): void
    {
        $response = $this->getJson('/api/v1/listings?category=room-sharing');

        $response->assertStatus(200)
            ->assertJsonStructure(['data', 'current_page']);
    }

    public function test_listing_crud_operations(): void
    {
        $owner = User::where('email', 'owner@sharingmarketplace.com')->first();
        $category = Category::where('slug', 'room-sharing')->first();

        // Create
        $response = $this->actingAs($owner)->postJson('/api/v1/listings', [
            'category_id' => $category->id,
            'title' => 'Automated Test Luxury Room ' . time(),
            'description' => 'A wonderful room created by automated test suite.',
            'city' => 'Bengaluru',
            'locality' => 'Indiranagar',
            'price' => 12000.00,
            'deposit' => 24000.00,
            'occupancy_type' => 'single',
            'occupancy_policy' => 'no_preference',
            'furnishing_status' => 'furnished',
        ]);

        $response->assertStatus(201);
        $listingId = $response->json('listing.id');

        // Read single
        $showResponse = $this->getJson("/api/v1/listings/{$listingId}");
        $showResponse->assertStatus(200)
            ->assertJsonPath('listing.id', $listingId);

        // Update
        $updateResponse = $this->actingAs($owner)->putJson("/api/v1/listings/{$listingId}", [
            'price' => 13500.00,
            'status' => 'paused',
        ]);
        $updateResponse->assertStatus(200)
            ->assertJsonPath('listing.status', 'paused');

        // Delete
        $deleteResponse = $this->actingAs($owner)->deleteJson("/api/v1/listings/{$listingId}");
        $deleteResponse->assertStatus(200);
    }

    public function test_flats_and_offices_olx_style_endpoints_and_filters(): void
    {
        $owner = User::where('email', 'owner@sharingmarketplace.com')->first();
        $officeCat = Category::where('slug', 'office-rent')->first();
        $flatCat = Category::where('slug', 'flat-rent')->first();

        $this->assertNotNull($officeCat);
        $this->assertNotNull($flatCat);

        // Create an Office rent ad
        $officeRes = $this->actingAs($owner)->postJson('/api/v1/listings', [
            'category_id' => $officeCat->id,
            'title' => 'Test Commercial Office ' . time(),
            'description' => 'Furnished office space with parking and reception.',
            'city' => 'Mumbai',
            'locality' => 'BKC',
            'price' => 55000,
            'deposit' => 150000,
            'bhk_type' => 'Private Office',
            'carpet_area_sqft' => 1100,
            'floor_number' => '6th Floor',
            'parking_available' => true,
            'listed_by' => 'owner',
            'contact_phone' => '+91 99999 88888',
            'furnishing_status' => 'furnished',
            'property_type' => 'office',
        ]);

        $officeRes->assertStatus(201)
            ->assertJsonPath('listing.bhk_type', 'Private Office')
            ->assertJsonPath('listing.carpet_area_sqft', 1100)
            ->assertJsonPath('listing.parking_available', true);

        $officeId = $officeRes->json('listing.id');

        // Browse /flats and /offices with OLX filters
        $this->getJson('/api/v1/flats?listed_by=owner')
            ->assertStatus(200)
            ->assertJsonStructure(['data', 'current_page']);

        $filteredOffice = $this->getJson('/api/v1/offices?bhk_type=Private+Office&parking_available=1&listed_by=owner');
        $filteredOffice->assertStatus(200);
        $this->assertTrue(collect($filteredOffice->json('data'))->contains('id', $officeId));

        // Update OLX listing fields & images
        $editRes = $this->actingAs($owner)->putJson("/api/v1/listings/{$officeId}", [
            'bhk_type' => 'Co-working',
            'carpet_area_sqft' => 1400,
            'property_type' => 'coworking',
            'images' => ['https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80'],
        ]);
        $editRes->assertStatus(200)
            ->assertJsonPath('listing.bhk_type', 'Co-working')
            ->assertJsonPath('listing.carpet_area_sqft', 1400);

        // Cleanup
        $this->actingAs($owner)->deleteJson("/api/v1/listings/{$officeId}")->assertStatus(200);
    }

    public function test_listing_image_upload_endpoint(): void
    {
        Storage::fake('public');
        $owner = User::where('email', 'owner@sharingmarketplace.com')->first();

        $res = $this->actingAs($owner)->post('/api/v1/listings/upload-images', [
            'images' => [
                UploadedFile::fake()->image('flat-living.jpg', 400, 300),
            ],
        ], ['Accept' => 'application/json']);

        $res->assertStatus(201)
            ->assertJsonStructure(['message', 'urls']);

        $urls = $res->json('urls');
        $this->assertCount(1, $urls);
        $this->assertStringContainsString('/storage/listings/', $urls[0]);
    }

    public function test_advanced_filters_amenities_and_similar_listings(): void
    {
        $this->getJson('/api/v1/amenities')
            ->assertStatus(200)
            ->assertJsonStructure(['amenities']);

        $this->getJson('/api/v1/listings?zero_deposit=1&available_immediately=1&sort=area_desc')
            ->assertStatus(200)
            ->assertJsonStructure(['data', 'current_page']);

        $listing = Listing::where('status', 'active')->first();
        if ($listing) {
            $this->getJson("/api/v1/listings/{$listing->id}")
                ->assertStatus(200)
                ->assertJsonStructure(['listing', 'similar_listings']);
        }
    }

    public function test_property_visit_workflow_and_mark_rented(): void
    {
        $owner = User::where('email', 'owner@sharingmarketplace.com')->first();
        $visitor = User::where('email', 'user@sharingmarketplace.com')->first();
        $flatCat = Category::where('slug', 'flat-rent')->first();

        $createRes = $this->actingAs($owner)->postJson('/api/v1/listings', [
            'category_id' => $flatCat->id,
            'title' => 'Visit Workflow Flat ' . time(),
            'description' => 'Flat for testing visit workflow and mark as rented.',
            'city' => 'Pune',
            'locality' => 'Baner',
            'price' => 22000,
            'bhk_type' => '2BHK',
            'property_type' => 'flat',
        ]);
        $createRes->assertStatus(201);
        $listingId = $createRes->json('listing.id');

        // Visitor schedules visit
        $visitRes = $this->actingAs($visitor)->postJson("/api/v1/listings/{$listingId}/visits", [
            'visit_date' => now()->addDays(2)->toDateString(),
            'time_slot' => '10:00 AM - 11:00 AM',
            'notes' => 'Will visit with family.',
        ]);
        $visitRes->assertStatus(201);
        $visitId = $visitRes->json('visit.id');

        // Visitor cannot confirm visit
        $this->actingAs($visitor)->patchJson("/api/v1/visits/{$visitId}/status", [
            'status' => 'confirmed',
        ])->assertStatus(403);

        // Owner sees visit in /visits and confirms it
        $listRes = $this->actingAs($owner)->getJson('/api/v1/visits');
        $listRes->assertStatus(200)
            ->assertJsonStructure(['received_visits', 'sent_visits']);
        $this->assertTrue(collect($listRes->json('received_visits'))->contains('id', $visitId));

        $this->actingAs($owner)->patchJson("/api/v1/visits/{$visitId}/status", [
            'status' => 'confirmed',
        ])->assertStatus(200)->assertJsonPath('visit.status', 'confirmed');

        // Owner marks listing as rented
        $this->actingAs($owner)->putJson("/api/v1/listings/{$listingId}", [
            'status' => 'rented',
        ])->assertStatus(200)->assertJsonPath('listing.status', 'rented');

        // Cleanup
        $this->actingAs($owner)->deleteJson("/api/v1/listings/{$listingId}")->assertStatus(200);
    }

    public function test_saved_search_alerts_bed_toggle_and_report_ad(): void
    {
        $owner = User::where('email', 'owner@sharingmarketplace.com')->first();
        $renter = User::where('email', 'user@sharingmarketplace.com')->first();
        $pgCat = Category::where('slug', 'pg')->first();

        // 1. Renter creates a Saved Search Alert
        $alertRes = $this->actingAs($renter)->postJson('/api/v1/saved-searches', [
            'label' => 'PG in Pune under 15k',
            'category_slug' => 'pg',
            'city' => 'Pune',
            'max_price' => 15000,
        ]);
        $alertRes->assertStatus(201);
        $alertId = $alertRes->json('saved_search.id');

        // 2. Owner creates a matching PG listing with 2-Sharing Bed -> auto-generates 2 beds & notifies renter
        $pgRes = $this->actingAs($owner)->postJson('/api/v1/listings', [
            'category_id' => $pgCat->id,
            'title' => 'Executive PG Pune ' . time(),
            'description' => 'Clean 2-sharing PG with meals and Wi-Fi.',
            'city' => 'Pune',
            'locality' => 'Kothrud',
            'price' => 11000,
            'bhk_type' => '2-Sharing Bed',
            'property_type' => 'pg_facility',
        ]);
        $pgRes->assertStatus(201);
        $pgId = $pgRes->json('listing.id');
        $beds = $pgRes->json('listing.property.rooms.0.beds');
        $this->assertCount(2, $beds);

        // 3. Owner toggles Bed A to occupied
        $bedId = $beds[0]['id'];
        $this->actingAs($owner)->patchJson("/api/v1/beds/{$bedId}/status", [
            'status' => 'occupied',
        ])->assertStatus(200)->assertJsonPath('available_beds', 1);

        // 4. Renter submits a Report on the listing
        $reportRes = $this->actingAs($renter)->postJson('/api/v1/reports', [
            'listing_id' => $pgId,
            'reason' => 'Fake / Misleading Photos',
            'details' => 'Automated test report verification.',
        ]);
        $reportRes->assertStatus(201);
        $reportId = $reportRes->json('report.id');

        // Verify saved search listed & cleanup
        $this->actingAs($renter)->getJson('/api/v1/saved-searches')
            ->assertStatus(200)
            ->assertJsonStructure(['saved_searches']);
        $this->actingAs($renter)->deleteJson("/api/v1/saved-searches/{$alertId}")->assertStatus(200);
        \App\Models\Report::where('id', $reportId)->delete();
        $this->actingAs($owner)->deleteJson("/api/v1/listings/{$pgId}")->assertStatus(200);
    }
}
