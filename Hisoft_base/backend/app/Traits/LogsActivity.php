<?php

namespace App\Traits;

use App\Http\Controllers\Cms\ActivityLogController;
use Illuminate\Support\Facades\Auth;

trait LogsActivity
{
    protected static function bootLogsActivity()
    {
        static::created(function ($model) {
            self::logActivity($model, 'Created');
        });

        static::updated(function ($model) {
            self::logActivity($model, 'Updated');
        });

        static::deleted(function ($model) {
            self::logActivity($model, 'Deleted');
        });
    }

    protected static function logActivity($model, string $action)
    {
        $userId = Auth::id() ?? 1; // Fallback to 1 (Admin) if run from CLI or before login is fully mapped
        
        $oldData = null;
        $newData = null;

        if ($action === 'Updated') {
            $changes = $model->getChanges();
            $original = $model->getOriginal();
            
            $oldData = array_intersect_key($original, $changes);
            $newData = $changes;

            unset($oldData['updated_at']);
            unset($newData['updated_at']);

            if (empty($newData)) {
                return;
            }
        } elseif ($action === 'Created') {
            $newData = $model->toArray();
            unset($newData['created_at']);
            unset($newData['updated_at']);
        } elseif ($action === 'Deleted') {
            $oldData = $model->toArray();
        }

        $modelName = class_basename($model);

        ActivityLogController::log(
            $userId,
            $action,
            $modelName,
            $model->id,
            $oldData,
            $newData,
            "$modelName has been $action"
        );
    }
}
