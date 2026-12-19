<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class NotificationController extends Controller
{
    /**
     * Check table exists via INFORMATION_SCHEMA (works on SQL Server)
     */
    private static function tableExists(string $table): bool
    {
        try {
            $count = DB::selectOne(
                "SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?",
                [$table]
            );
            return ($count->cnt ?? 0) > 0;
        } catch (\Throwable $e) {
            return false;
        }
    }

    public function index(Request $request)
    {
        try {
            if (!self::tableExists('notifications')) {
                return response()->json(['notifications' => [], 'unread' => 0]);
            }
            $notifications = Notification::where('user_id', $request->user()->id)
                ->latest()
                ->take(50)
                ->get();
            $unread = $notifications->where('is_read', false)->count();
            return response()->json(['notifications' => $notifications, 'unread' => $unread]);
        } catch (\Throwable $e) {
            return response()->json(['notifications' => [], 'unread' => 0]);
        }
    }

    public function markRead(Request $request, $id)
    {
        try {
            Notification::where('user_id', $request->user()->id)->findOrFail($id)
                ->update(['is_read' => true]);
            return response()->json(['message' => 'Marked as read']);
        } catch (\Throwable $e) {
            return response()->json(['message' => 'OK']);
        }
    }

    public function markAllRead(Request $request)
    {
        try {
            Notification::where('user_id', $request->user()->id)->where('is_read', false)
                ->update(['is_read' => true]);
            return response()->json(['message' => 'All marked as read']);
        } catch (\Throwable $e) {
            return response()->json(['message' => 'OK']);
        }
    }

    public function destroy(Request $request, $id)
    {
        try {
            Notification::where('user_id', $request->user()->id)->findOrFail($id)->delete();
            return response()->json(['message' => 'Deleted']);
        } catch (\Throwable $e) {
            return response()->json(['message' => 'OK']);
        }
    }

    public static function notify(int $userId, string $type, string $title, string $message, ?string $relatedType = null, ?int $relatedId = null, ?string $actionUrl = null): void
    {
        try {
            if (!self::tableExists('notifications')) return;
            Notification::create([
                'user_id'      => $userId,
                'type'         => $type,
                'title'        => $title,
                'message'      => $message,
                'related_type' => $relatedType,
                'related_id'   => $relatedId,
                'action_url'   => $actionUrl,
            ]);
        } catch (\Throwable $e) {}
    }
}
