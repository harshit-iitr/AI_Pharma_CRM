<?php

namespace Tests\Feature;

use App\Models\ExchangeOffer;
use App\Models\ExchangeRequest;
use App\Models\SystemSetting;
use App\Models\User;
use Tests\TestCase;

class TrainPricingAndTteTest extends TestCase
{
    /**
     * Requirement 1, 2, 7, 10, 11, 12, 13:
     * Verify all pricing defaults, AC 3%, Sleeper 5%, Registration ₹10,
     * TTE Commission ₹50, RPF Fee ₹20, Price options, and Disclaimer.
     */
    public function test_pricing_config_returns_all_required_defaults(): void
    {
        $response = $this->getJson('/api/v1/train-pricing/config');

        $response->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('config.registration_fee', 10)
            ->assertJsonPath('config.ac_exchange_fee_percent', 3)
            ->assertJsonPath('config.sleeper_exchange_fee_percent', 5)
            ->assertJsonPath('config.tte_commission_flat', 50)
            ->assertJsonPath('config.rpf_staff_fee', 20)
            ->assertJsonPath('config.pnr_role_mode', 'all')
            ->assertJsonPath('config.liability_disclaimer_text', 'We are not responsible for anything. It is totally your responsibility.');

        $priceOptions = $response->json('config.exchange_price_options');
        $this->assertIsArray($priceOptions);
        $this->assertContains(50, $priceOptions);
        $this->assertContains(100, $priceOptions);
        $this->assertContains(200, $priceOptions);
        $this->assertContains(300, $priceOptions);
        $this->assertContains(400, $priceOptions);
        $this->assertContains(500, $priceOptions);
    }

    /**
     * Requirement 13 & 14:
     * Verify Admin Controller Form can update pricing, fees, and PNR role mode.
     */
    public function test_admin_can_update_pricing_and_pnr_role_mode(): void
    {
        $admin = User::where('email', 'admin@sharingmarketplace.com')->first();
        $this->assertNotNull($admin);

        $response = $this->actingAs($admin)->postJson('/api/v1/admin/train-pricing', [
            'registration_fee' => 15,
            'ac_exchange_fee_percent' => 3.5,
            'sleeper_exchange_fee_percent' => 5.5,
            'tte_commission_flat' => 60,
            'rpf_staff_fee' => 25,
            'exchange_price_options' => '50,100,200,300,400,500,750,1000',
            'pnr_role_mode' => 'verified_only',
            'liability_disclaimer_text' => 'We are not responsible for anything. It is totally your responsibility.',
        ]);

        $response->assertStatus(200)
            ->assertJsonPath('status', 'success');

        // Verify updated in database
        $this->assertEquals('15', SystemSetting::where('key', 'registration_fee')->value('value'));
        $this->assertEquals('3.5', SystemSetting::where('key', 'ac_exchange_fee_percent')->value('value'));
        $this->assertEquals('60', SystemSetting::where('key', 'tte_commission_flat')->value('value'));
        $this->assertEquals('25', SystemSetting::where('key', 'rpf_staff_fee')->value('value'));

        // Reset back to original defaults
        SystemSetting::where('key', 'registration_fee')->update(['value' => '10']);
        SystemSetting::where('key', 'ac_exchange_fee_percent')->update(['value' => '3']);
        SystemSetting::where('key', 'sleeper_exchange_fee_percent')->update(['value' => '5']);
        SystemSetting::where('key', 'tte_commission_flat')->update(['value' => '50']);
        SystemSetting::where('key', 'rpf_staff_fee')->update(['value' => '20']);
        SystemSetting::where('key', 'pnr_role_mode')->update(['value' => 'all']);
    }

    /**
     * Requirement 1, 2, 5, 6, 7, 9, 10:
     * Create Offer with sub-leg station segment, AC 3% fee, fixed price, priority, PNR,
     * internal comment, and mandatory liability disclaimer.
     */
    public function test_passenger_can_create_offer_with_segment_ac_fee_fixed_price_and_disclaimer(): void
    {
        $user = User::where('email', 'user@sharingmarketplace.com')->first();
        $this->assertNotNull($user);

        $response = $this->actingAs($user)->postJson('/api/v1/train-exchange-offers', [
            'train_number' => '12951',
            'train_name' => 'Mumbai Tejas Rajdhani Express',
            'source_station' => 'Mumbai Central (MMCT)',
            'destination_station' => 'New Delhi (NDLS)',
            'exchange_from_station' => 'Surat (ST)',
            'exchange_to_station' => 'Kota (KOTA)',
            'journey_date' => now()->addDays(10)->toDateString(),
            'coach' => 'B2',
            'current_berth' => 'Upper',
            'desired_berth' => 'Lower',
            'coach_class' => 'AC',
            'coach_preference' => 'same_coach',
            'priority' => 'Urgent',
            'exchange_price' => 200,
            'pnr_number' => '2451893721',
            'internal_comment' => 'Traveling with senior citizen mother. Urgent lower berth needed at Surat.',
            'liability_disclaimer_accepted' => true,
            'description' => 'Comfortable exchange request.',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('offer.train_number', '12951')
            ->assertJsonPath('offer.coach_class', 'AC')
            ->assertJsonPath('offer.priority', 'Urgent')
            ->assertJsonPath('offer.exchange_from_station', 'Surat (ST)')
            ->assertJsonPath('offer.exchange_to_station', 'Kota (KOTA)')
            ->assertJsonPath('offer.exchange_price', 200)
            ->assertJsonPath('offer.exchange_fee_percent', 3)
            ->assertJsonPath('offer.exchange_fee_amount', 6)
            ->assertJsonPath('offer.registration_fee', 10)
            ->assertJsonPath('offer.liability_disclaimer_accepted', true);
    }

    /**
     * Requirement 3, 4, 8:
     * Second passenger agrees, enters PNR, prompt notification formatted, and names blocked.
     */
    public function test_second_passenger_can_request_and_block_names_with_pnr(): void
    {
        $offer = ExchangeOffer::where('train_number', '12951')->first();
        $this->assertNotNull($offer);

        $requester = User::where('email', 'flatmate@sharingmarketplace.com')->first();
        $this->assertNotNull($requester);

        // 1. Submit request with offered coach, berth, PNR and agreed flag
        $response = $this->actingAs($requester)->postJson("/api/v1/train-exchange-offers/{$offer->id}/requests", [
            'offered_coach' => 'B2',
            'offered_berth' => 'Lower',
            'offered_price' => 200,
            'pnr_number' => '2451893721',
            'priority' => 'Urgent',
            'coach_class' => 'AC',
            'passenger_comment' => 'Confirmed on B2 lower berth. Ready to exchange at Surat.',
            'is_blocked' => true,
            'is_agreed' => true,
            'message' => 'Ready to swap!',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('status', 'success');

        // 2. Mutual Block Name
        $blockRes = $this->actingAs($requester)->postJson("/api/v1/train-exchange-offers/{$offer->id}/block-swap", [
            'priority' => 'Urgent',
            'coach_preference' => 'same_coach',
            'pnr_number' => '2451893721',
            'comment' => 'Mutual swap agreement confirmed.',
        ]);

        $blockRes->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('offer.is_name_blocked', true);

        // Offer must now be marked as name blocked
        $offer->refresh();
        $this->assertTrue((bool)$offer->is_name_blocked);
    }

    /**
     * Requirement 11 & 12:
     * Phase 2 - TTE Chart and Staff Commission sharing roster generation.
     */
    public function test_tte_chart_generates_roster_with_commission_and_rpf_fee(): void
    {
        $admin = User::where('email', 'admin@sharingmarketplace.com')->first();

        $response = $this->actingAs($admin)->getJson('/api/v1/admin/train-tte-chart?train_number=12951');

        $response->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('commission_summary.tte_per_swap', 50)
            ->assertJsonPath('commission_summary.rpf_per_swap', 20);

        $roster = $response->json('roster');
        $this->assertIsArray($roster);
        $this->assertNotEmpty($roster);

        $item = $roster[0];
        $this->assertEquals('12951', $item['train_number']);
        $this->assertArrayHasKey('exchange_segment', $item);
        $this->assertArrayHasKey('passenger_holder', $item);
        $this->assertEquals(50, $item['tte_commission']);
        $this->assertEquals(20, $item['rpf_coordination_fee']);
    }
}
