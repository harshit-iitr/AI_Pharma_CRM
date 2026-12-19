<?php

namespace Tests\Feature;

use App\Models\Review;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ReviewAndTrustTest extends TestCase
{
    public function test_user_can_submit_review_and_view_trust_metrics(): void
    {
        $reviewer = User::first();
        $targetUser = User::where('id', '!=', $reviewer->id)->first();

        if (!$targetUser) {
            $this->markTestSkipped('Need at least 2 users.');
        }

        // Test review submission
        $token = $reviewer->createToken('test-token')->plainTextToken;

        $submitRes = $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/v1/reviews', [
                'reviewee_user_id' => $targetUser->id,
                'rating' => 5,
                'comment' => 'Excellent mutual swapper, very polite and on time at the railway coach!',
            ]);

        $submitRes->assertStatus(201)
            ->assertJsonPath('data.rating', 5);

        // Test fetching user reviews & trust metrics
        $metricsRes = $this->getJson("/api/v1/users/{$targetUser->id}/reviews");

        $metricsRes->assertStatus(200)
            ->assertJsonStructure([
                'user' => ['id', 'name', 'is_verified'],
                'metrics' => ['total_reviews', 'average_rating', 'trust_score', 'trust_badge'],
                'reviews' => ['data'],
            ]);

        $this->assertGreaterThanOrEqual(1, $metricsRes->json('metrics.total_reviews'));
        $this->assertEquals(5.0, $metricsRes->json('metrics.average_rating'));
    }

    public function test_user_cannot_review_themselves(): void
    {
        $user = User::first();
        $token = $user->createToken('test-token')->plainTextToken;

        $res = $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/v1/reviews', [
                'reviewee_user_id' => $user->id,
                'rating' => 5,
                'comment' => 'Self praise review test',
            ]);

        $res->assertStatus(422);
    }
}
