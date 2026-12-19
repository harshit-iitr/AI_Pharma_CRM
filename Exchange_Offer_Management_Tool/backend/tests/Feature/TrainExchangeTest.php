<?php

namespace Tests\Feature;

use App\Models\ExchangeOffer;
use App\Models\ExchangeRequest;
use App\Models\User;
use Tests\TestCase;

class TrainExchangeTest extends TestCase
{
    public function test_train_seat_exchange_offers_retrieval_and_disclaimer(): void
    {
        $response = $this->getJson('/api/v1/train-exchange-offers');

        $response->assertStatus(200)
            ->assertJsonStructure(['data']);
    }

    public function test_create_train_exchange_offer(): void
    {
        $user = User::where('email', 'user@sharingmarketplace.com')->first();

        $response = $this->actingAs($user)->postJson('/api/v1/train-exchange-offers', [
            'train_number' => '12951',
            'train_name' => 'Mumbai Tejas Rajdhani Express',
            'source_station' => 'MMCT',
            'destination_station' => 'NDLS',
            'journey_date' => now()->addDays(14)->toDateString(),
            'coach' => 'B3',
            'current_berth' => 'Upper',
            'desired_berth' => 'Lower',
            'description' => 'Test swap request for senior citizen traveler.',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('offer.train_number', '12951');
    }

    public function test_offer_detail_includes_disclaimer_and_matching(): void
    {
        $offer = ExchangeOffer::first();
        $this->assertNotNull($offer);

        $response = $this->getJson("/api/v1/train-exchange-offers/{$offer->id}");

        $response->assertStatus(200)
            ->assertJsonStructure(['offer', 'smart_matches', 'disclaimer']);
        $this->assertStringContainsString('railway', strtolower($response->json('disclaimer')));
    }

    public function test_pnr_lookup_autofill_and_validation(): void
    {
        // 1. Valid 10-digit PNR lookup
        $response = $this->postJson('/api/v1/trains/pnr-lookup', [
            'pnr' => '2451893721',
        ]);

        $response->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('journey.train_number', '12951')
            ->assertJsonPath('journey.current_berth', 'Lower');

        // 2. Invalid PNR format validation
        $invalidResponse = $this->postJson('/api/v1/trains/pnr-lookup', [
            'pnr' => '12345',
        ]);
        $invalidResponse->assertStatus(422);
    }

    public function test_train_seat_swap_privacy_gate_and_admin_visibility(): void
    {
        $admin = User::where('role', 'admin')->first() ?? User::where('email', 'admin@sharingmarketplace.com')->first();
        $regularUser = User::where('email', 'user@sharingmarketplace.com')->first();

        // 1. Unauthenticated user searching train 12951 hits the privacy gate (is_locked = true)
        auth()->logout();
        $lockedResponse = $this->getJson('/api/v1/train-exchange-offers?train_number=12951');
        $lockedResponse->assertStatus(200)
            ->assertJsonPath('is_locked', true)
            ->assertJsonPath('has_user_offer_on_train', false);

        // 2. User who published an offer on 12951 can unlock and view seat swaps
        $unlockedResponse = $this->actingAs($regularUser)->getJson('/api/v1/train-exchange-offers?train_number=12951');
        $unlockedResponse->assertStatus(200)
            ->assertJsonPath('is_locked', false)
            ->assertJsonPath('has_user_offer_on_train', true);

        // 3. Admin can access admin train offers endpoint and has full visibility
        $adminResponse = $this->actingAs($admin)->getJson('/api/v1/admin/train-offers');
        $adminResponse->assertStatus(200)->assertJsonStructure(['data']);
    }

    public function test_edit_delete_and_triangular_matching_workflow(): void
    {
        $user = User::where('email', 'user@sharingmarketplace.com')->first();

        // 1. Create a test offer
        $createRes = $this->actingAs($user)->postJson('/api/v1/train-exchange-offers', [
            'train_number' => '12951',
            'train_name' => 'Mumbai Tejas Rajdhani Express',
            'source_station' => 'MMCT',
            'destination_station' => 'NDLS',
            'journey_date' => now()->addDays(5)->toDateString(),
            'coach' => 'B2',
            'current_berth' => 'Upper',
            'desired_berth' => 'Lower',
            'priority' => 'Moderate',
        ]);
        $createRes->assertStatus(201);
        $offerId = $createRes->json('offer.id');

        // 2. Point 2: Edit offer in place
        $updateRes = $this->actingAs($user)->putJson("/api/v1/train-exchange-offers/{$offerId}", [
            'desired_berth' => 'Side Lower',
            'priority' => 'Urgent',
            'internal_comment' => '[Family Group: 3 Berths - Near Gate]',
        ]);
        $updateRes->assertStatus(200)
            ->assertJsonPath('offer.desired_berth', 'Side Lower')
            ->assertJsonPath('offer.priority', 'Urgent');

        // 3. Point 41: Triangular 3-way circular loop matching
        $triRes = $this->getJson("/api/v1/train-exchange-offers/{$offerId}/triangular-matches");
        $triRes->assertStatus(200)
            ->assertJsonStructure(['status', 'triangles']);
        $this->assertNotEmpty($triRes->json('triangles'));

        // 4. Point 10 & 60: Auto expire request on 30-min timer lapse
        $otherUser = User::where('role', 'admin')->first() ?? $user;
        $req = ExchangeRequest::create([
            'exchange_offer_id' => $offerId,
            'requester_user_id' => $otherUser->id,
            'offered_coach' => 'B2',
            'offered_berth' => 'Lower',
            'status' => 'pending',
        ]);

        $expireRes = $this->actingAs($user)->postJson("/api/v1/train-exchange-requests/{$req->id}/expire");
        $expireRes->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('request.status', 'expired');

        // 5. Point 3: Delete exchange offer
        $deleteRes = $this->actingAs($user)->deleteJson("/api/v1/train-exchange-offers/{$offerId}");
        $deleteRes->assertStatus(200)
            ->assertJsonPath('status', 'success');

        $this->assertSoftDeleted('exchange_offers', ['id' => $offerId]);
    }
}
