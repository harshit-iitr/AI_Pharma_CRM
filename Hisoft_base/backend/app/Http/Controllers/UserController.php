<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\HisUser as User;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;

class UserController extends Controller
{
    public function getAppRoles(Request $request, $app)
    {
        $port = null;
        $url = null;
        if ($app === 'cms') { $port = 8001; $url = "http://127.0.0.1:{$port}/api"; }
        if ($app === 'erp') { $port = 8002; $url = "http://127.0.0.1:{$port}/api"; }
        if ($app === 'travel') { $url = "http://localhost/TravelBooking/Backend/api"; }
        if ($app === 'kidsstore') { $url = "http://localhost/Hisoft/kidsstore/wp-json/his/v1"; }
        if ($app === 'taxi') { $url = "http://localhost/Hisoft/taxi-booking/wp-json/his/v1"; }

        if ($url) {
            $response = Http::withHeaders(['X-App-Key' => config('app.key')])->get("{$url}/external/roles");
            if ($response->successful()) {
                return response()->json($response->json());
            }
        }
        return response()->json([]);
    }

    public function assignAppRole(Request $request, $app, $id)
    {
        $request->validate(['role' => 'required|string']);
        $user = User::findOrFail($id);

        $port = null;
        $url = null;
        if ($app === 'cms') { $port = 8001; $url = "http://127.0.0.1:{$port}/api"; }
        if ($app === 'erp') { $port = 8002; $url = "http://127.0.0.1:{$port}/api"; }
        if ($app === 'travel') { $url = "http://localhost/TravelBooking/Backend/api"; }
        if ($app === 'kidsstore') { $url = "http://localhost/Hisoft/kidsstore/wp-json/his/v1"; }
        if ($app === 'taxi') { $url = "http://localhost/Hisoft/taxi-booking/wp-json/his/v1"; }

        if ($url) {
            $response = Http::withHeaders(['X-App-Key' => config('app.key')])
                ->post("{$url}/external/assign-role", [
                    'email' => $user->email,
                    'role' => $request->role,
                ]);
                
            if ($response->successful()) {
                return response()->json(['message' => "Role assigned in {$app} successfully"]);
            }
            return response()->json(['message' => "Failed to assign role in {$app}. User might not exist there yet."], 400);
        }
        return response()->json(['message' => 'Invalid app'], 400);
    }
    /**
     * Get all users with their roles
     */
    public function getUsers()
    {
        $users = User::with('roles')->get();
        return response()->json($users);
    }

    /**
     * Get all available roles
     */
    public function getRoles()
    {
        return response()->json(Role::all());
    }

    /**
     * Assign a specific role to a user
     */
    public function assignRole(Request $request, $id)
    {
        $request->validate([
            'role' => 'required|string'
        ]);

        $user = User::findOrFail($id);
        $roleName = $request->role;

        // Ensure the role exists
        $role = Role::firstOrCreate(['name' => $roleName, 'guard_name' => 'web']);

        // Assign role to user
        $user->syncRoles([$role]);

        return response()->json([
            'message' => 'Role assigned successfully',
            'user' => $user->load('roles')
        ]);
    }
    /**
     * Create a new user
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'nullable|string'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        if ($request->role) {
            $role = Role::firstOrCreate(['name' => $request->role, 'guard_name' => 'web']);
            $user->assignRole($role);
        }

        return response()->json($user->load('roles'), 201);
    }

    /**
     * Delete a user
     */
    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();
        return response()->json(['message' => 'User deleted successfully']);
    }
}
