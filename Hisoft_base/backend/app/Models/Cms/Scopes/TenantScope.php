<?php

namespace App\Models\Cms\Scopes;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;

class TenantScope implements Scope
{
    /**
     * Apply the scope to a given Eloquent query builder.
     */
    public function apply(Builder $builder, Model $model): void
    {
        // Never apply scope during login to prevent authentication side effects
        if (request()->is('api/login')) {
            return;
        }

        // Only apply scope if a user is logged in
        if (auth()->check()) {
            $user = auth()->user();
            
            // If user has a company_id, they are a Company User.
            // If company_id is null, they are a System User (Super Admin), so don't apply the scope.
            if ($user->company_id !== null) {
                // Assuming the model has a company_id column
                $builder->where($model->getTable() . '.company_id', $user->company_id);
            }
        }
    }
}
