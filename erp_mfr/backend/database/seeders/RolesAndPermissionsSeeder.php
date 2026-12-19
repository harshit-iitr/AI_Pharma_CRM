<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // create permissions
        $permissions = [
            'manage_transactions',
            'view_reports',
            'manage_users',
            'manage_companies',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // create roles and assign created permissions
        $roleSuperadmin = Role::firstOrCreate(['name' => 'Superadmin']);
        $roleSuperadmin->givePermissionTo(Permission::all());

        $roleAdmin = Role::firstOrCreate(['name' => 'Admin']);
        $roleAdmin->givePermissionTo(Permission::all());

        $roleManager = Role::firstOrCreate(['name' => 'Manager']);
        $roleManager->givePermissionTo(['manage_transactions', 'view_reports', 'manage_users']);

        $roleAccountant = Role::firstOrCreate(['name' => 'Accountant']);
        $roleAccountant->givePermissionTo(['manage_transactions', 'view_reports']);

        $roleUser = Role::firstOrCreate(['name' => 'User']);
        $roleUser->givePermissionTo(['view_reports']);
    }
}

