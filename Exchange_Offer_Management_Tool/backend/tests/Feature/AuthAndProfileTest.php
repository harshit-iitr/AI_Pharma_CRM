<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class AuthAndProfileTest extends TestCase
{
    public function test_sql_server_connection_and_table_structure(): void
    {
        $result = DB::select("SELECT @@VERSION as version, DB_NAME() as db_name");
        $this->assertNotEmpty($result);
        $this->assertContains($result[0]->db_name, ['SharingMarketplace_Test', 'SharingMarketplaceDB']);
    }

    public function test_user_registration_with_privacy_gender(): void
    {
        $uniqueEmail = 'test_user_' . time() . '@example.com';

        $response = $this->postJson('/api/v1/register', [
            'name' => 'Test User',
            'email' => $uniqueEmail,
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
            'phone' => '+91 9998887776',
            'gender' => 'prefer_not_to_say',
            'city' => 'Bengaluru',
            'occupation' => 'Software Engineer',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'user' => ['id', 'name', 'email', 'profile', 'privacy'],
                'token',
            ]);

        $this->assertDatabaseHas('users', ['email' => $uniqueEmail]);
    }

    public function test_user_login_and_sanctum_token(): void
    {
        $response = $this->postJson('/api/v1/login', [
            'email' => 'user@sharingmarketplace.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure(['token', 'user']);
    }

    public function test_authenticated_profile_view_and_update(): void
    {
        $user = User::where('email', 'user@sharingmarketplace.com')->first();
        $this->assertNotNull($user);

        $response = $this->actingAs($user)->getJson('/api/v1/profile');
        $response->assertStatus(200)
            ->assertJsonPath('user.email', 'user@sharingmarketplace.com');

        $updateResponse = $this->actingAs($user)->putJson('/api/v1/profile', [
            'bio' => 'Updated bio for testing purposes',
            'city' => 'Bengaluru',
        ]);

        $updateResponse->assertStatus(200)
            ->assertJsonPath('user.profile.bio', 'Updated bio for testing purposes');
    }
}
