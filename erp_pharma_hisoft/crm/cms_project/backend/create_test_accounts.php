<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use App\Models\User;
use Illuminate\Support\Facades\Hash;

echo "--- Seeding CMS Test Accounts ---\n";

function setupUser($email, $password, $name, $role) {
    $user = User::where('email', $email)->first();
    $data = [
        'name' => $name,
        'password' => Hash::make($password),
        'role' => $role,
        'is_active' => true,
    ];

    if ($user) {
        $user->update($data);
        echo "Updated User: $email (Password: $password) | Role: $role\n";
    } else {
        $data['email'] = $email;
        $user = User::create($data);
        echo "Created User: $email (Password: $password) | Role: $role\n";
    }
}

// Create role-wise accounts
setupUser('admin@cms.com', 'admin123', 'CMS Admin', 'admin');
setupUser('manager@cms.com', 'manager123', 'CMS Manager', 'manager');
setupUser('sales@cms.com', 'sales123', 'CMS Sales Agent', 'sales');
setupUser('support@cms.com', 'support123', 'CMS Support Staff', 'support');

echo "--- Done ---\n";
