<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class RolePermissionTest extends TestCase
{
    public function test_login_and_profile_include_user_permissions(): void
    {
        $owner = User::where('email', 'owner@sharingmarketplace.com')->first();
        $this->assertNotNull($owner);

        $profileRes = $this->actingAs($owner)->getJson('/api/v1/profile');
        $profileRes->assertStatus(200)
            ->assertJsonStructure(['user', 'permissions']);

        $perms = $profileRes->json('permissions');
        $this->assertContains('listings.create', $perms);
        $this->assertContains('listings.upload_photos', $perms);
        $this->assertNotContains('admin.roles.manage', $perms);
    }

    public function test_guest_role_is_blocked_from_creating_listings(): void
    {
        $guestUser = User::create([
            'name' => 'Guest RBAC Test',
            'email' => 'guest-rbac-' . time() . '@test.local',
            'role' => 'guest',
            'status' => 'active',
            'password' => Hash::make('password123'),
        ]);

        $flatCat = Category::where('slug', 'flat-rent')->first();

        $res = $this->actingAs($guestUser)->postJson('/api/v1/listings', [
            'category_id' => $flatCat->id,
            'title' => 'Blocked Guest Flat',
            'description' => 'Should be rejected by permission middleware.',
            'city' => 'Delhi',
            'locality' => 'Saket',
            'price' => 20000,
        ]);

        $res->assertStatus(403);
        $guestUser->forceDelete();
    }

    public function test_admin_can_view_and_update_role_permissions_and_user_role(): void
    {
        $admin = User::where('email', 'admin@sharingmarketplace.com')->first();
        $user = User::where('email', 'user@sharingmarketplace.com')->first();

        // Non-admin blocked
        $this->actingAs($user)->getJson('/api/v1/admin/roles-permissions')->assertStatus(403);

        // Admin views matrix
        $matrixRes = $this->actingAs($admin)->getJson('/api/v1/admin/roles-permissions');
        $matrixRes->assertStatus(200)
            ->assertJsonStructure(['roles', 'permissions']);

        $roles = collect($matrixRes->json('roles'));
        $this->assertTrue($roles->count() >= 8);

        $guestRole = Role::with('permissions')->where('slug', 'guest')->firstOrFail();
        $originalIds = $guestRole->permissions->pluck('id')->all();
        $createPerm = Permission::where('slug', 'listings.create')->firstOrFail();

        // Update guest role permissions temporarily
        $this->actingAs($admin)
            ->putJson("/api/v1/admin/roles/{$guestRole->id}/permissions", [
                'permission_ids' => array_values(array_unique(array_merge($originalIds, [$createPerm->id]))),
            ])
            ->assertStatus(200);

        $this->assertTrue($guestRole->fresh('permissions')->permissions->contains('id', $createPerm->id));

        // Restore original guest permissions
        $this->actingAs($admin)
            ->putJson("/api/v1/admin/roles/{$guestRole->id}/permissions", [
                'permission_ids' => $originalIds,
            ])
            ->assertStatus(200);
    }

    public function test_moderator_has_granular_admin_access(): void
    {
        $moderator = User::create([
            'name' => 'Mod RBAC Test',
            'email' => 'mod-rbac-' . time() . '@test.local',
            'role' => 'moderator',
            'status' => 'active',
            'password' => Hash::make('password123'),
        ]);

        // Moderator can access dashboard and listing moderation
        $this->actingAs($moderator)->getJson('/api/v1/admin/dashboard')->assertStatus(200);
        $this->actingAs($moderator)->getJson('/api/v1/admin/listings')->assertStatus(200);

        // Moderator cannot access roles management or user management
        $this->actingAs($moderator)->getJson('/api/v1/admin/roles-permissions')->assertStatus(403);
        $this->actingAs($moderator)->getJson('/api/v1/admin/users')->assertStatus(403);

        $moderator->forceDelete();
    }
}
