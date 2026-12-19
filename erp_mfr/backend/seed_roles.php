<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h1>Seeding Default Roles & Permissions</h1>";

$autoloadPath = __DIR__ . '/../vendor/autoload.php';
require $autoloadPath;
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$request = Illuminate\Http\Request::capture();
$kernel->handle($request);

try {
    // Inline seeder logic to bypass missing files on the server
    app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

    // create permissions
    $permissions = [
        'manage_transactions',
        'view_reports',
        'manage_users',
        'manage_companies',
    ];

    foreach ($permissions as $permission) {
        \Spatie\Permission\Models\Permission::firstOrCreate(['name' => $permission]);
    }

    // create roles and assign created permissions
    $roleSuperadmin = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Superadmin']);
    $roleSuperadmin->givePermissionTo(\Spatie\Permission\Models\Permission::all());

    $roleAdmin = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Admin']);
    $roleAdmin->givePermissionTo(\Spatie\Permission\Models\Permission::all());

    $roleManager = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Manager']);
    $roleManager->givePermissionTo(['manage_transactions', 'view_reports', 'manage_users']);

    $roleAccountant = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Accountant']);
    $roleAccountant->givePermissionTo(['manage_transactions', 'view_reports']);

    $roleUser = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'User']);
    $roleUser->givePermissionTo(['view_reports']);

    echo "<h3>Success! Roles have been populated in the database.</h3>";
    echo "<p>You should now see the roles in the Registration dropdown.</p>";
} catch (\Exception $e) {
    echo "<h3>Error:</h3>";
    echo $e->getMessage();
}
