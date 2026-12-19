<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Laravel\Sanctum\PersonalAccessToken;

class SsoController extends Controller
{
    public function verify(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json(['message' => 'Token not provided'], 401);
        }

        $accessToken = PersonalAccessToken::findToken($token);

        if (!$accessToken || !$accessToken->tokenable) {
            return response()->json(['message' => 'Invalid token'], 401);
        }

        $user = $accessToken->tokenable;
        $user->load(['roles', 'organization']);

        $projectRole = null;
        $projectPermissions = [];
        
        if ($request->has('project')) {
            $project = \App\Models\Project::where('name', $request->project)->first();
            if ($project) {
                $pivot = \Illuminate\Support\Facades\DB::table('project_user')
                    ->where('project_id', $project->id)
                    ->where('user_id', $user->id)
                    ->first();
                if ($pivot) {
                    $projectRole = $pivot->role;
                    
                    // Fetch master permissions for this role in this project
                    $permRecord = \Illuminate\Support\Facades\DB::table('project_role_permissions')
                        ->where('project_id', $project->id)
                        ->where('role', $projectRole)
                        ->first();
                        
                    if ($permRecord && $permRecord->permissions) {
                        $projectPermissions = json_decode($permRecord->permissions);
                    }
                }
            }
        }

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'roles' => $user->roles,
            'project_role' => $projectRole,
            'project_permissions' => $projectPermissions,
            'company_id' => $user->organization_id,
            'company_name' => $user->organization ? $user->organization->org_name : null,
        ]);
    }
}
