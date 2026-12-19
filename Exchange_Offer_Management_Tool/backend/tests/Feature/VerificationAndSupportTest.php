<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\UserVerification;
use App\Models\SupportTicket;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class VerificationAndSupportTest extends TestCase
{
    protected $adminUser;
    protected $normalUser;

    protected function setUp(): void
    {
        parent::setUp();
        $this->adminUser = User::where('email', 'admin@sharingmarketplace.com')->first();
        $this->normalUser = User::where('email', 'user@sharingmarketplace.com')->first();
    }

    /**
     * Test Real Document Verification File Upload & Admin Approval
     */
    public function test_document_verification_upload_and_admin_review(): void
    {
        Storage::fake('public');

        $fakeDoc = UploadedFile::fake()->create('aadhaar_masked.pdf', 500, 'application/pdf');

        // 1. Submit document verification as user
        $response = $this->actingAs($this->normalUser)->postJson('/api/v1/verifications', [
            'id_type' => 'aadhaar',
            'document_masked_number' => 'XXXX-XXXX-4589',
            'document' => $fakeDoc,
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('verification.id_type', 'aadhaar')
            ->assertJsonPath('verification.status', 'pending');

        $verificationId = $response->json('verification.id');

        // 2. Fetch /verifications/me
        $meResponse = $this->actingAs($this->normalUser)->getJson('/api/v1/verifications/me');
        $meResponse->assertStatus(200)
            ->assertJsonPath('verification.id', $verificationId)
            ->assertJsonPath('verification.status', 'pending');

        // 3. Admin reviews and approves verification
        $adminReviewResponse = $this->actingAs($this->adminUser)
            ->patchJson("/api/v1/admin/verifications/{$verificationId}/verify", [
                'status' => 'verified',
                'admin_notes' => 'Aadhaar document verified with masked identifier.',
            ]);

        $adminReviewResponse->assertStatus(200)
            ->assertJsonPath('verification.status', 'verified');

        // User role updated to verified_user
        $this->assertEquals('verified_user', $this->normalUser->fresh()->role);
    }

    /**
     * Test Contact & Support Ticket Creation
     */
    public function test_contact_support_ticket_submission(): void
    {
        $response = $this->postJson('/api/v1/contact', [
            'name' => 'Rajesh Sharma',
            'email' => 'rajesh.sharma@example.com',
            'subject' => 'Need help with Train Seat Exchange on 12951',
            'category' => 'train_exchange',
            'message' => 'Hello, I published a seat swap offer but need to update the coach number.',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure(['message', 'ticket' => ['id', 'ticket_number', 'subject', 'status']]);

        $ticketNumber = $response->json('ticket.ticket_number');
        $this->assertStringStartsWith('TKT-', $ticketNumber);

        // Verify in database
        $this->assertDatabaseHas('support_tickets', [
            'ticket_number' => $ticketNumber,
            'subject' => 'Need help with Train Seat Exchange on 12951',
        ]);
    }

    /**
     * Test Forgot Password and Reset Password Flow
     */
    public function test_forgot_and_reset_password_workflow(): void
    {
        // 1. Request reset link
        $forgotResponse = $this->postJson('/api/v1/forgot-password', [
            'email' => $this->normalUser->email,
        ]);

        $forgotResponse->assertStatus(200)
            ->assertJsonStructure(['message', 'reset_token']);

        $resetToken = $forgotResponse->json('reset_token');

        // 2. Reset password using token
        $newPassword = 'NewSecretPassword@123';
        $resetResponse = $this->postJson('/api/v1/reset-password', [
            'email' => $this->normalUser->email,
            'token' => $resetToken,
            'password' => $newPassword,
            'password_confirmation' => $newPassword,
        ]);

        $resetResponse->assertStatus(200)
            ->assertJsonPath('message', 'Password reset successfully. You can now login with your new password.');

        // 3. Login with new password
        $loginResponse = $this->postJson('/api/v1/login', [
            'email' => $this->normalUser->email,
            'password' => $newPassword,
        ]);

        $loginResponse->assertStatus(200)
            ->assertJsonStructure(['token', 'user']);

        // Restore original password for ongoing test suite consistency
        $this->normalUser->update(['password' => \Illuminate\Support\Facades\Hash::make('password123')]);
    }
}
