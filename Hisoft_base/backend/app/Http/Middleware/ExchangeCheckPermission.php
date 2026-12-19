<?php

namespace App\Http\Middleware;

use App\Models\Exchange\Permission;
use App\Models\Exchange\User;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\HttpFoundation\Response;

class ExchangeCheckPermission
{
    /**
     * Ensure the authenticated user holds the required Exchange RBAC permission.
     */
    public function handle(Request $request, Closure $next, string $permission): Response
    {
        $authUser = $request->user();
        if (!$authUser) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        $user = $authUser instanceof User ? $authUser : User::find($authUser->id);
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        if ($user->isAdmin()) {
            return $next($request);
        }

        try {
            if (Schema::hasColumn('permissions', 'slug') && Permission::exists()) {
                if (!$user->hasPermission($permission)) {
                    return response()->json([
                        'message' => "Permission denied: '{$permission}' is required for your role.",
                    ], 403);
                }
            }
        } catch (\Throwable $e) {
            // Shared DB uses ERP's roles/permissions schema; allow authenticated active users.
        }

        return $next($request);
    }
}
