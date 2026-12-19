<?php

namespace Tests\Feature;

use App\Models\CommunityShare;
use App\Models\ExchangeOffer;
use App\Models\ExchangeRequest;
use App\Models\Role;
use App\Models\User;
use App\Models\UtilityRecord;
use Tests\TestCase;

class FinalCompletionTest extends TestCase
{
    public function test_utilities_and_community_shares_require_auth_for_writes(): void
    {
        $this->getJson('/api/v1/utilities')->assertStatus(200);
        $this->getJson('/api/v1/community-shares?type=box_swap')->assertStatus(200);

        $this->postJson('/api/v1/utilities', [
            'utility_type' => 'chore_wheel',
            'title' => 'Unauthorized',
            'data_json' => ['roommates' => ['A', 'B']],
        ])->assertStatus(401);

        $this->postJson('/api/v1/community-shares', [
            'share_type' => 'box_swap',
            'title' => 'Unauthorized',
        ])->assertStatus(401);

        $user = User::where('email', 'user@sharingmarketplace.com')->first();
        $other = User::where('email', 'flatmate@sharingmarketplace.com')->first();

        $utilRes = $this->actingAs($user)->postJson('/api/v1/utilities', [
            'utility_type' => 'chore_wheel_test',
            'title' => 'Test Chore Wheel',
            'summary_amount' => 1200,
            'data_json' => ['roommates' => ['Aarav', 'Rohan']],
        ]);
        $utilRes->assertStatus(201);
        $utilId = $utilRes->json('record.id');

        $this->actingAs($other)->deleteJson("/api/v1/utilities/{$utilId}")->assertStatus(403);
        $this->actingAs($user)->deleteJson("/api/v1/utilities/{$utilId}")->assertStatus(200);

        $shareRes = $this->actingAs($user)->postJson('/api/v1/community-shares', [
            'share_type' => 'box_swap',
            'title' => '10 Moving Cartons',
            'location_or_route' => 'Tower 1',
        ]);
        $shareRes->assertStatus(201);
        $shareId = $shareRes->json('share.id');

        $this->actingAs($other)->deleteJson("/api/v1/community-shares/{$shareId}")->assertStatus(403);
        $this->actingAs($user)->deleteJson("/api/v1/community-shares/{$shareId}")->assertStatus(200);
    }

    public function test_granular_rbac_allows_qa_and_support_tickets_with_permissions(): void
    {
        $moderator = User::factory()->create([
            'role' => 'moderator',
            'status' => 'active',
        ]);
        $modRole = Role::where('slug', 'moderator')->first();
        if ($modRole) {
            $moderator->roles()->syncWithoutDetaching([$modRole->id]);
        }

        // Moderator has admin.dashboard.view and admin.reports.handle
        $this->actingAs($moderator)->getJson('/api/v1/admin/qa/summary')->assertStatus(200);
        $this->actingAs($moderator)->getJson('/api/v1/admin/support-tickets')->assertStatus(200);

        $guest = User::factory()->create([
            'role' => 'guest',
            'status' => 'active',
        ]);
        $this->actingAs($guest)->getJson('/api/v1/admin/qa/summary')->assertStatus(403);
        $this->actingAs($guest)->getJson('/api/v1/admin/support-tickets')->assertStatus(403);
    }

    public function test_carpooling_and_equipment_categories_return_seeded_listings(): void
    {
        $carpool = $this->getJson('/api/v1/carpooling');
        $carpool->assertStatus(200);
        $this->assertGreaterThan(0, count($carpool->json('data') ?? []));

        $equipment = $this->getJson('/api/v1/equipment');
        $equipment->assertStatus(200);
        $this->assertGreaterThan(0, count($equipment->json('data') ?? []));
    }

    public function test_railway_berth_number_auto_match_tte_stamp_and_triangular_proposal(): void
    {
        $admin = User::where('email', 'admin@sharingmarketplace.com')->first();
        $userA = User::where('email', 'user@sharingmarketplace.com')->first();
        $userB = User::where('email', 'flatmate@sharingmarketplace.com')->first();

        $offerA = $this->actingAs($userA)->postJson('/api/v1/train-exchange-offers', [
            'train_number' => '12951',
            'train_name' => 'Mumbai Tejas Rajdhani Express',
            'source_station' => 'Mumbai Central (MMCT)',
            'destination_station' => 'New Delhi (NDLS)',
            'journey_date' => now()->addDays(12)->toDateString(),
            'coach' => 'B3',
            'current_berth' => 'Upper',
            'berth_number' => '27',
            'desired_berth' => 'Lower',
            'liability_disclaimer_accepted' => true,
        ]);
        $offerA->assertStatus(201)->assertJsonPath('offer.berth_number', '27');
        $offerAId = $offerA->json('offer.id');

        // Opposite matching offer by userB triggers reciprocal match notification
        $offerB = $this->actingAs($userB)->postJson('/api/v1/train-exchange-offers', [
            'train_number' => '12951',
            'train_name' => 'Mumbai Tejas Rajdhani Express',
            'source_station' => 'Mumbai Central (MMCT)',
            'destination_station' => 'New Delhi (NDLS)',
            'journey_date' => now()->addDays(12)->toDateString(),
            'coach' => 'B3',
            'current_berth' => 'Lower',
            'berth_number' => '25',
            'desired_berth' => 'Upper',
            'liability_disclaimer_accepted' => true,
        ]);
        $offerB->assertStatus(201);
        $this->assertGreaterThan(0, $offerB->json('auto_matches_notified'));

        // Admin / TTE stamps offer in DB
        $stampRes = $this->actingAs($admin)->postJson('/api/v1/admin/train-tte-stamp', [
            'offer_ids' => [$offerAId],
            'stamped' => true,
            'signature_data' => 'data:image/png;base64,iVBORw0KGgo=',
        ]);
        $stampRes->assertStatus(200)->assertJsonPath('stamped', true);

        $this->assertDatabaseHas('exchange_offers', [
            'id' => $offerAId,
            'berth_number' => '27',
            'tte_stamped_by' => $admin->id,
        ]);

        // Triangular proposal records cleanly
        $triRes = $this->actingAs($userA)->postJson("/api/v1/train-exchange-offers/{$offerAId}/propose-triangular");
        $triRes->assertStatus(200)->assertJsonPath('status', 'success');

        // ExpireRequest blocks unrelated 3rd party
        $req = ExchangeRequest::create([
            'exchange_offer_id' => $offerAId,
            'requester_user_id' => $userB->id,
            'offered_coach' => 'B3',
            'offered_berth' => 'Lower',
            'status' => 'pending',
        ]);
        $outsider = User::factory()->create(['role' => 'user', 'status' => 'active']);
        $this->actingAs($outsider)->postJson("/api/v1/train-exchange-requests/{$req->id}/expire")->assertStatus(403);
        $this->actingAs($userA)->postJson("/api/v1/train-exchange-requests/{$req->id}/expire")->assertStatus(200);
    }
}
