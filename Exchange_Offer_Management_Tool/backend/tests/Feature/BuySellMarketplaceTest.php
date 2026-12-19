<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\User;
use Tests\TestCase;

class BuySellMarketplaceTest extends TestCase
{
    public function test_buy_sell_endpoint_lists_seeded_items_and_filters(): void
    {
        $buySellCat = Category::where('slug', 'buy-sell')->first();
        $this->assertNotNull($buySellCat);

        $response = $this->getJson('/api/v1/buy-sell');
        $response->assertStatus(200)
            ->assertJsonStructure(['data', 'current_page']);

        $this->assertGreaterThanOrEqual(1, count($response->json('data')));

        $filtered = $this->getJson('/api/v1/buy-sell?item_category=mobiles&item_condition=like_new');
        $filtered->assertStatus(200);
        foreach ($filtered->json('data') as $item) {
            $this->assertEquals('mobiles', $item['item_category']);
            $this->assertEquals('like_new', $item['item_condition']);
        }
    }

    public function test_user_can_create_filter_mark_sold_and_delete_buy_sell_ad(): void
    {
        $user = User::where('email', 'user@sharingmarketplace.com')->first()
            ?? User::where('email', 'owner@sharingmarketplace.com')->first();
        $buySellCat = Category::where('slug', 'buy-sell')->first();

        $this->assertNotNull($user);
        $this->assertNotNull($buySellCat);

        $uniqueModel = 'Pixel-9-Test-' . time();

        $createRes = $this->actingAs($user)->postJson('/api/v1/listings', [
            'category_id' => $buySellCat->id,
            'title' => 'Selling Google ' . $uniqueModel,
            'description' => 'Automated Buy & Sell test item with box and bill.',
            'city' => 'Bengaluru',
            'locality' => 'HSR Layout',
            'price' => 42500,
            'deposit' => 5000,
            'item_category' => 'mobiles',
            'item_condition' => 'like_new',
            'brand_model' => $uniqueModel,
            'purchase_year' => '2025',
            'is_negotiable' => true,
            'bill_available' => true,
        ]);

        $createRes->assertStatus(201)
            ->assertJsonPath('listing.brand_model', $uniqueModel)
            ->assertJsonPath('listing.item_category', 'mobiles');

        $this->assertEquals(0, (float) $createRes->json('listing.deposit'));
        $listingId = $createRes->json('listing.id');

        $searchRes = $this->getJson('/api/v1/buy-sell?search=' . urlencode($uniqueModel));
        $searchRes->assertStatus(200);
        $this->assertCount(1, $searchRes->json('data'));

        $soldRes = $this->actingAs($user)->putJson("/api/v1/listings/{$listingId}", [
            'status' => 'sold',
        ]);
        $soldRes->assertStatus(200)
            ->assertJsonPath('listing.status', 'sold');

        $activeAfterSold = $this->getJson('/api/v1/buy-sell?search=' . urlencode($uniqueModel));
        $activeAfterSold->assertStatus(200);
        $this->assertCount(0, $activeAfterSold->json('data'));

        $this->actingAs($user)->deleteJson("/api/v1/listings/{$listingId}")->assertStatus(200);
    }
}
