<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckPackage
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  $moduleName
     */
    public function handle(Request $request, Closure $next, string $moduleName): Response
    {
        $user = auth()->user();

        // System users have access to everything
        if ($user->company_id === null) {
            return $next($request);
        }

        // Check if the user's company has an active package containing this module
        // We'll need relationships on the User/Company models to check this easily.
        $hasModule = $user->company()->whereHas('packages', function ($q) use ($moduleName) {
            $q->where('status', 'active')
              ->whereHas('modules', function ($q2) use ($moduleName) {
                  $q2->where('name', $moduleName);
              });
        })->exists();

        if (!$hasModule) {
            return response()->json(['message' => 'Your company does not have access to the ' . $moduleName . ' module. Please upgrade your package.'], 403);
        }

        return $next($request);
    }
}
