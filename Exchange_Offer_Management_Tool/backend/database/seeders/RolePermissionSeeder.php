<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['name' => 'Super Administrator', 'slug' => 'super_admin', 'description' => 'Full system access and root control'],
            ['name' => 'Administrator', 'slug' => 'admin', 'description' => 'Platform administration, roles, and moderation'],
            ['name' => 'Moderator', 'slug' => 'moderator', 'description' => 'Listing moderation and report triage'],
            ['name' => 'Support Agent', 'slug' => 'support_agent', 'description' => 'Customer assistance, tickets, and verification review'],
            ['name' => 'Property Owner', 'slug' => 'property_owner', 'description' => 'Flat, Office, Hostel, PG and room owners'],
            ['name' => 'Verified User', 'slug' => 'verified_user', 'description' => 'ID-verified marketplace member'],
            ['name' => 'User', 'slug' => 'user', 'description' => 'Standard platform member'],
            ['name' => 'Guest', 'slug' => 'guest', 'description' => 'Read-only explorer'],
        ];

        $roleMap = [];
        foreach ($roles as $r) {
            $roleMap[$r['slug']] = Role::updateOrCreate(['slug' => $r['slug']], $r);
        }

        $permissions = [
            // Marketplace & OLX Rent Listings
            ['name' => 'Browse Listings (Rooms, Flats, Offices)', 'slug' => 'listings.view', 'module' => 'listings'],
            ['name' => 'Post Rent Ad (Flat / Office / Room)', 'slug' => 'listings.create', 'module' => 'listings'],
            ['name' => 'Edit Own Rent Ads', 'slug' => 'listings.edit', 'module' => 'listings'],
            ['name' => 'Delete Own Rent Ads', 'slug' => 'listings.delete', 'module' => 'listings'],
            ['name' => 'Upload Property Photos', 'slug' => 'listings.upload_photos', 'module' => 'listings'],
            ['name' => 'Send Enquiries & Schedule Visits', 'slug' => 'enquiries.send', 'module' => 'listings'],
            ['name' => 'Direct Chat with Owners & Users', 'slug' => 'messages.chat', 'module' => 'listings'],

            // Train Seat Exchange
            ['name' => 'Publish Train Seat Exchange Offers', 'slug' => 'train.offer.create', 'module' => 'train'],
            ['name' => 'Request & Respond to Seat Swaps', 'slug' => 'train.swap.request', 'module' => 'train'],
            ['name' => 'Access TTE Quick Portal & Roster', 'slug' => 'train.tte.view', 'module' => 'train'],

            // Admin & Moderation
            ['name' => 'View Admin Dashboard', 'slug' => 'admin.dashboard.view', 'module' => 'admin'],
            ['name' => 'Manage Users & Account Status', 'slug' => 'admin.users.manage', 'module' => 'users'],
            ['name' => 'Manage Roles & Permissions', 'slug' => 'admin.roles.manage', 'module' => 'users'],
            ['name' => 'Moderate Listings & Train Offers', 'slug' => 'admin.listings.moderate', 'module' => 'moderation'],
            ['name' => 'Handle Reports & Triage', 'slug' => 'admin.reports.handle', 'module' => 'moderation'],
            ['name' => 'Manage ID Verifications', 'slug' => 'admin.verifications.manage', 'module' => 'verification'],
            ['name' => 'View Audit & Security Logs', 'slug' => 'admin.audit.view', 'module' => 'audit'],
            ['name' => 'Manage Platform & Pricing Settings', 'slug' => 'admin.settings.manage', 'module' => 'admin'],
        ];

        $permMap = [];
        foreach ($permissions as $p) {
            $permMap[$p['slug']] = Permission::updateOrCreate(['slug' => $p['slug']], $p);
        }

        $allSlugs = array_keys($permMap);
        $memberSlugs = [
            'listings.view',
            'listings.create',
            'listings.edit',
            'listings.delete',
            'listings.upload_photos',
            'enquiries.send',
            'messages.chat',
            'train.offer.create',
            'train.swap.request',
        ];

        $matrix = [
            'super_admin' => $allSlugs,
            'admin' => $allSlugs,
            'moderator' => array_merge($memberSlugs, [
                'admin.dashboard.view',
                'admin.listings.moderate',
                'admin.reports.handle',
                'train.tte.view',
            ]),
            'support_agent' => [
                'listings.view',
                'enquiries.send',
                'messages.chat',
                'admin.dashboard.view',
                'admin.reports.handle',
                'admin.verifications.manage',
            ],
            'property_owner' => $memberSlugs,
            'verified_user' => array_merge($memberSlugs, ['train.tte.view']),
            'user' => $memberSlugs,
            'guest' => ['listings.view'],
        ];

        foreach ($matrix as $roleSlug => $permSlugs) {
            $role = $roleMap[$roleSlug] ?? null;
            if (!$role) {
                continue;
            }
            $ids = collect($permSlugs)
                ->map(fn($slug) => $permMap[$slug]->id ?? null)
                ->filter()
                ->values()
                ->all();
            $role->permissions()->sync($ids);
        }

        // Sync role_user pivot for existing users based on their primary role column
        User::query()->each(function (User $user) use ($roleMap) {
            $role = $roleMap[$user->role] ?? $roleMap['user'] ?? null;
            if ($role) {
                $user->roles()->syncWithoutDetaching([$role->id]);
            }
        });
    }
}
