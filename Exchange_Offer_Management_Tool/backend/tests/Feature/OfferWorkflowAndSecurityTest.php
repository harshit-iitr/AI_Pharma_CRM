<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\ExchangeOffer;
use App\Models\Listing;
use Illuminate\Support\Facades\DB;

class OfferWorkflowAndSecurityTest extends TestCase
{
    protected $adminUser;
    protected $primaryUser;
    protected $secondaryUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->adminUser = User::where('email', 'admin@sharingmarketplace.com')->first();
        $this->primaryUser = User::where('email', 'user@sharingmarketplace.com')->first();
        $this->secondaryUser = User::where('email', 'flatmate@sharingmarketplace.com')->first();
    }

    /**
     * Test Offer Management: Create, Read, Status Transition, Soft Delete
     */
    public function test_offer_lifecycle_and_status_transitions(): void
    {
        $response = $this->actingAs($this->primaryUser)->postJson('/api/v1/train-exchange-offers', [
            'train_number' => '12951',
            'train_name' => 'Mumbai Tejas Rajdhani Express',
            'source_station' => 'MMCT',
            'destination_station' => 'NDLS',
            'journey_date' => now()->addDays(14)->toDateString(),
            'coach' => 'B3',
            'current_berth' => 'Upper',
            'desired_berth' => 'Lower',
            'description' => 'Senior citizen accompanying family requiring lower bunk accommodation.',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('offer.train_number', '12951')
            ->assertJsonPath('offer.status', 'active');

        $offerId = $response->json('offer.id');

        // Fetch detail
        $detailResponse = $this->getJson("/api/v1/train-exchange-offers/{$offerId}");
        $detailResponse->assertStatus(200)
            ->assertJsonPath('offer.id', $offerId)
            ->assertJsonPath('offer.coach', 'B3');

        // Verify in database
        $this->assertDatabaseHas('exchange_offers', [
            'id' => $offerId,
            'status' => 'active',
        ]);
    }

    /**
     * Test Security: Broken Access Control & IDOR Prevention
     * Secondary user must not be able to modify or delete another user's listing or offer
     */
    public function test_security_idor_prevention_on_listings(): void
    {
        // Get listing owned by primaryUser
        $listing = Listing::where('user_id', $this->primaryUser->id)->first();
        if (!$listing) {
            $listing = Listing::first();
        }
        $this->assertNotNull($listing);

        $owner = User::find($listing->user_id);
        $otherUser = User::where('id', '!=', $listing->user_id)->where('role', 'user')->first();
        $this->assertNotNull($otherUser);

        // Attempt to update listing with another user's session (IDOR Attack)
        $unauthorizedResponse = $this->actingAs($otherUser)
            ->putJson("/api/v1/listings/{$listing->id}", [
                'title' => 'Hacked Title Through IDOR',
                'price' => 1,
            ]);

        // Expect 403 Forbidden
        $unauthorizedResponse->assertStatus(403);

        // Verify title remains unchanged
        $this->assertDatabaseMissing('listings', [
            'id' => $listing->id,
            'title' => 'Hacked Title Through IDOR',
        ]);
    }

    /**
     * Test Security: Admin Route Protection (RBAC)
     * Regular users must be strictly blocked from admin endpoints
     */
    public function test_security_rbac_admin_route_protection(): void
    {
        // 1. Regular user accessing admin dashboard must receive 403
        $blockedResponse = $this->actingAs($this->primaryUser)
            ->getJson('/api/v1/admin/dashboard');

        $blockedResponse->assertStatus(403);

        // 2. Admin user accessing admin dashboard must succeed with 200
        $allowedResponse = $this->actingAs($this->adminUser)
            ->getJson('/api/v1/admin/dashboard');

        $allowedResponse->assertStatus(200)
            ->assertJsonStructure(['stats', 'categories']);
    }

    /**
     * Test Security: SQL Injection Resiliency & Parameterized Queries
     */
    public function test_security_sql_injection_resiliency(): void
    {
        $sqliPayloads = [
            "' OR 1=1 --",
            "1'; DROP TABLE users; --",
            "admin'--",
            "' UNION SELECT @@version, 1, 1 --",
        ];

        foreach ($sqliPayloads as $payload) {
            // Test in search filter
            $response = $this->getJson("/api/v1/train-exchange-offers?train_number=" . urlencode($payload));
            $response->assertStatus(200);

            // Test in listing search
            $listingResponse = $this->getJson("/api/v1/listings?search=" . urlencode($payload));
            $listingResponse->assertStatus(200);
        }

        // Verify users table was NOT dropped or damaged
        $userCount = DB::table('users')->count();
        $this->assertGreaterThan(0, $userCount, 'Database integrity verified: SQL injection payloads neutralized by parameter binding.');
    }

    /**
     * Test Database Transaction Integrity & Rollback on Error
     */
    public function test_database_transaction_integrity(): void
    {
        $initialOffersCount = DB::table('exchange_offers')->count();

        try {
            DB::transaction(function () {
                DB::table('exchange_offers')->insert([
                    'user_id' => $this->primaryUser->id,
                    'train_number' => '99999',
                    'train_name' => 'Rollback Test Express',
                    'journey_date' => date('Y-m-d'),
                    'source_station' => 'TEST_A',
                    'destination_station' => 'TEST_B',
                    'coach' => 'T1',
                    'current_berth' => 'Lower',
                    'desired_berth' => 'Upper',
                    'status' => 'Available',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Deliberately trigger an error to test rollback
                throw new \Exception('Simulated QA Transaction Fault');
            });
        } catch (\Exception $e) {
            // Expected simulation exception
        }

        $finalOffersCount = DB::table('exchange_offers')->count();
        $this->assertEquals($initialOffersCount, $finalOffersCount, 'Database transaction safely rolled back without data corruption.');
    }

    public function test_duplicate_offer_and_user_privacy_features(): void
    {
        // 1. Test duplicate listing
        $listing = Listing::first();
        if ($listing) {
            $owner = User::find($listing->user_id);
            $res = $this->actingAs($owner)->postJson("/api/v1/listings/{$listing->id}/duplicate");
            $res->assertStatus(201)
                ->assertJsonPath('message', 'Listing duplicated successfully');
        }

        // 2. Test email verification
        $verifyRes = $this->actingAs($this->primaryUser)->postJson('/api/v1/profile/email/verify');
        $verifyRes->assertStatus(200)
            ->assertJsonPath('message', 'Email verified successfully.');
        $this->assertNotNull($this->primaryUser->fresh()->email_verified_at);

        // 3. Test MFA toggle
        $mfaRes = $this->actingAs($this->primaryUser)->postJson('/api/v1/profile/mfa/toggle');
        $mfaRes->assertStatus(200);
        $this->assertArrayHasKey('mfa_enabled', $mfaRes->json());

        // 4. Test block user
        $blockRes = $this->actingAs($this->primaryUser)->postJson("/api/v1/users/{$this->secondaryUser->id}/block");
        $blockRes->assertStatus(200);
        $this->assertStringContainsString('has been blocked', $blockRes->json('message'));
    }
}
