<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use App\Models\User;
use App\Models\RoleRequest;
use Illuminate\Support\Facades\Hash;

echo "--- Simulating Guest User Registration ---\n";

$guestEmail = 'newguest_' . time() . '@example.com';
$user = User::create([
    'name' => 'John Guest',
    'email' => $guestEmail,
    'password' => Hash::make('password'),
    'role' => 'guest'
]);

echo "Created User: $guestEmail with role 'guest'\n";

echo "--- Simulating Role Request ---\n";

$request = RoleRequest::create([
    'user_id' => $user->id,
    'requested_role' => 'sales',
    'notes' => 'I need access to the sales module please.',
    'status' => 'pending'
]);

echo "Created Role Request for User ID {$user->id} for role 'sales'\n";
echo "--- Done ---\n";
