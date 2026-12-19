<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckPermission
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  $permissionName
     */
    public function handle(Request $request, Closure $next, string $permissionName): Response
    {
        $user = auth()->user();

        // System users might have bypass access, or we check their role explicitly.
        // Assuming a System level user has full access if they have a 'Super Admin' role.
        if ($user->role && $user->role->name === 'Super Admin') {
            return $next($request);
        }

        // Check if the user has a role and that role has the required permission
        $hasPermission = $user->role && $user->role->permissions()->where('name', $permissionName)->exists();

        if (!$hasPermission) {
            return response()->json(['message' => 'You do not have permission to perform this action.'], 403);
        }

        return $next($request);
    }
}
