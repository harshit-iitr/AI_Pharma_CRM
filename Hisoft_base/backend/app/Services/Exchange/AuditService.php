<?php

namespace App\Services\Exchange;

use App\Models\Exchange\AuditLog;
use Illuminate\Support\Facades\Request;

class AuditService
{
    public static function log(string $action, string $entityType, ?int $entityId = null, ?array $details = null, ?int $userId = null): void
    {
        try {
            AuditLog::create([
                'user_id' => $userId ?? auth()->id(),
                'action' => $action,
                'entity_type' => $entityType,
                'entity_id' => $entityId,
                'ip_address' => Request::ip(),
                'details_json' => $details,
            ]);
        } catch (\Throwable $e) {
            // Fail safely without disrupting business logic
        }
    }
}
