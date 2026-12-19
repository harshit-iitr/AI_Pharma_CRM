<?php
$u = App\Models\User::firstOrCreate(['email' => 'superadmin@erp.com'], ['name' => 'Super Admin', 'password' => bcrypt('password')]);
$u->assignRole('Superadmin');
$d = App\Models\User::where('email', 'dinfoworld@gmail.com')->first();
if ($d) { $d->assignRole('Superadmin'); }
$t = App\Models\User::where('email', 'test@example.com')->first();
if ($t) { $t->assignRole('Superadmin'); }
echo "Done";
