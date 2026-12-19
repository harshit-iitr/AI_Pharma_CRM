<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\ActivityLog;
use App\Models\Cms\LoginLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class ActivityLogController extends Controller
{
    private static function tableExists(string $table): bool
    {
        try {
            return Schema::hasTable($table);
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error("tableExists Exception for $table: " . $e->getMessage());
            return false;
        }
    }

    public function activityLogs(Request $request)
    {
        try {
            if (!self::tableExists('activity_logs')) return response()->json([]);
            $query = ActivityLog::with('user')->latest();
            if ($request->user_id)   $query->where('user_id', $request->user_id);
            if ($request->action)    $query->where('action', $request->action);
            if ($request->model_type) $query->where('model_type', $request->model_type);
            return response()->json($query->take(200)->get());
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error("ActivityLog API Exception 1: " . $e->getMessage());
            return response()->json([]);
        }
    }

    public function loginLogs(Request $request)
    {
        try {
            if (!self::tableExists('login_logs')) return response()->json([]);
            $query = DB::table('login_logs')
                ->leftJoin('users', 'login_logs.user_id', '=', 'users.id')
                ->select('login_logs.*', 'users.name', 'users.email as user_email')
                ->latest('login_logs.created_at');
            if ($request->user_id) $query->where('login_logs.user_id', $request->user_id);
            return response()->json($query->take(200)->get());
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error("ActivityLog API Exception: " . $e->getMessage());
            return response()->json([]);
        }
    }

    // Helper: log activity (called by other controllers)
    public static function log(
        ?int $userId,
        string $action,
        ?string $modelType = null,
        ?int $modelId = null,
        ?array $oldData = null,
        ?array $newData = null,
        ?string $description = null
    ): void {
        try {
            if (!self::tableExists('activity_logs')) return;
            ActivityLog::create([
                'user_id'     => $userId,
                'action'      => $action,
                'model_type'  => $modelType,
                'model_id'    => $modelId,
                'old_data'    => $oldData,
                'new_data'    => $newData,
                'description' => $description,
                'ip_address'  => request()->ip(),
                'user_agent'  => request()->userAgent(),
            ]);
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error("ActivityLog INSERT Exception: " . $e->getMessage());
        }
    }
}
