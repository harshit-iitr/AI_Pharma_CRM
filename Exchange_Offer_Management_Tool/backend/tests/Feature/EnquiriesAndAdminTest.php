<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\Listing;
use App\Models\User;
use Tests\TestCase;

class EnquiriesAndAdminTest extends TestCase
{
    public function test_multiple_enquiries_and_status_transition(): void
    {
        $listing = Listing::first();
        $this->assertNotNull($listing);

        $applicant = User::where('email', 'flatmate@sharingmarketplace.com')->first();
        $this->assertNotNull($applicant);

        // Submit enquiry
        $response = $this->actingAs($applicant)->postJson("/api/v1/listings/{$listing->id}/enquiries", [
            'message' => 'Automated test enquiry message.',
            'move_in_date' => now()->addDays(20)->toDateString(),
            'budget_offered' => $listing->price,
        ]);

        $response->assertStatus(201);
        $enquiryId = $response->json('enquiry.id');

        // Owner shortlists applicant
        $owner = User::find($listing->user_id);
        $statusResponse = $this->actingAs($owner)->patchJson("/api/v1/enquiries/{$enquiryId}/status", [
            'status' => 'Shortlisted',
            'notes' => 'Great profile.',
        ]);

        $statusResponse->assertStatus(200)
            ->assertJsonPath('enquiry.status', 'Shortlisted');
    }

    public function test_admin_dashboard_access_and_security(): void
    {
        $admin = User::where('email', 'admin@sharingmarketplace.com')->first();
        $normalUser = User::where('email', 'user@sharingmarketplace.com')->first();

        // Forbidden for normal user
        $forbiddenResponse = $this->actingAs($normalUser)->getJson('/api/v1/admin/dashboard');
        $forbiddenResponse->assertStatus(403);

        // Allowed for admin
        $adminResponse = $this->actingAs($admin)->getJson('/api/v1/admin/dashboard');
        $adminResponse->assertStatus(200)
            ->assertJsonStructure(['stats', 'categories']);
    }

    public function test_admin_qa_endpoints_and_mssql_diagnostics(): void
    {
        $admin = User::where('email', 'admin@sharingmarketplace.com')->first();

        // 1. QA Summary endpoint
        $summaryResponse = $this->actingAs($admin)->getJson('/api/v1/admin/qa/summary');
        $summaryResponse->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'database' => [
                    'name',
                    'server',
                    'driver',
                    'rcsi_enabled',
                    'latency_ms',
                ],
                'table_metrics',
                'server_health',
            ]);

        // 2. QA Test Suites endpoint
        $suitesResponse = $this->actingAs($admin)->getJson('/api/v1/admin/qa/test-suites');
        $suitesResponse->assertStatus(200)
            ->assertJsonStructure(['suites', 'summary']);

        // 3. QA Defects Tracker endpoint
        $defectsResponse = $this->actingAs($admin)->getJson('/api/v1/admin/qa/defects');
        $defectsResponse->assertStatus(200)
            ->assertJsonStructure(['defects', 'metrics']);

        // 4. QA Run Tests endpoint
        $runResponse = $this->actingAs($admin)->postJson('/api/v1/admin/qa/run-tests');
        $runResponse->assertStatus(200)
            ->assertJsonPath('success', true);

        // 5. QA DB Telemetry endpoint
        $telemetryResponse = $this->actingAs($admin)->getJson('/api/v1/admin/qa/db-telemetry');
        $telemetryResponse->assertStatus(200)
            ->assertJsonStructure(['database_name', 'files', 'backups', 'backup_count', 'smtp_status']);

        // 6. QA DB Backup trigger endpoint
        $backupResponse = $this->actingAs($admin)->postJson('/api/v1/admin/qa/backup');
        $backupResponse->assertStatus(200)
            ->assertJsonPath('status', 'success');
    }
}
