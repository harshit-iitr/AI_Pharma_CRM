<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\User;

class ExternalRoleController extends Controller
{
    private function verifyKey(Request $request)
    {
        $key = $request->header('X-App-Key');
        if ($key !== config('app.key')) {
            abort(401, 'Unauthorized inter-service request');
        }
    }

    public function getRoles(Request $request)
    {
        $this->verifyKey($request);
        
        // CMS might have a roles table, or roles are just strings in the users table.
        // Let's assume CMS roles are just specific strings based on typical CMS.
        // E.g. admin, editor, viewer, manager
        $roles = [
            ['id' => 'admin', 'name' => 'Admin'],
            ['id' => 'editor', 'name' => 'Editor'],
            ['id' => 'manager', 'name' => 'Manager'],
            ['id' => 'viewer', 'name' => 'Viewer'],
        ];

        return response()->json($roles);
    }

    public function assignRole(Request $request)
    {
        $this->verifyKey($request);

        $request->validate([
            'email' => 'required|email',
            'role' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();
        if ($user) {
            $user->update(['role' => $request->role]);
            return response()->json(['message' => 'Role updated successfully']);
        }

        return response()->json(['message' => 'User not found in CMS'], 404);
    }
}
