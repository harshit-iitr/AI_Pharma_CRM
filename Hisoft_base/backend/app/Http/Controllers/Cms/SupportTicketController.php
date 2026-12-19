<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use App\Models\Cms\SupportTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SupportTicketController extends Controller
{
    private static function tableExists(string $t): bool
    {
        try {
            $r = DB::selectOne("SELECT COUNT(*) as cnt FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = ?", [$t]);
            return ($r->cnt ?? 0) > 0;
        } catch (\Throwable $e) { return false; }
    }

    private function nextNumber(): string
    {
        try {
            $last = SupportTicket::latest('id')->first();
            $num  = $last ? (intval(substr($last->ticket_number, 3)) + 1) : 1;
        } catch (\Throwable $e) {
            $num = 1;
        }
        return 'TKT' . str_pad($num, 6, '0', STR_PAD_LEFT);
    }

    public function index(Request $request)
    {
        try {
            if (!self::tableExists('support_tickets')) return response()->json([]);
            $user = $request->user();
            $query = SupportTicket::with(['customer', 'assignedUser'])->latest();

            if ($user && $user->role !== 'admin' && $user->company_id) {
                $query->where(function ($q) use ($user) {
                    $q->whereHas('customer', fn($c) => $c->where('company_id', $user->company_id))
                      ->orWhereHas('assignedUser', fn($u) => $u->where('company_id', $user->company_id));
                });
            }

            if ($request->status)   $query->where('status', $request->status);
            if ($request->priority) $query->where('priority', $request->priority);
            return response()->json($query->get());
        } catch (\Throwable $e) {
            return response()->json([]);
        }
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $data = $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'priority'    => 'nullable|string',
            'status'      => 'nullable|string',
            'category'    => 'nullable|string',
            'assigned_to' => 'nullable|exists:users,id',
        ]);
        $data['ticket_number'] = $this->nextNumber();
        $ticket = SupportTicket::create($data);

        if ($ticket->assigned_to) {
            NotificationController::notify(
                $ticket->assigned_to,
                'ticket',
                'New Ticket Assigned',
                "Support Ticket #{$ticket->ticket_number} ('{$ticket->title}') assigned to you.",
                'SupportTicket',
                $ticket->id,
                '/tickets'
            );
        }

        return response()->json($ticket->load(['customer', 'assignedUser']), 201);
    }

    public function show($id)
    {
        return response()->json(SupportTicket::with(['customer', 'assignedUser'])->findOrFail($id));
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        if ($user && in_array($user->role, ['viewer'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        $ticket = SupportTicket::findOrFail($id);
        $data   = $request->validate([
            'title'       => 'sometimes|string',
            'description' => 'sometimes|string',
            'priority'    => 'nullable|string',
            'status'      => 'nullable|string',
            'category'    => 'nullable|string',
            'assigned_to' => 'nullable|exists:users,id',
        ]);
        if (isset($data['status']) && $data['status'] === 'Resolved' && !$ticket->resolved_at) {
            $data['resolved_at'] = now();
        }
        $ticket->update($data);
        return response()->json($ticket->load(['customer', 'assignedUser']));
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        if ($user && !in_array($user->role, ['admin', 'manager'])) { return response()->json(['message' => 'Unauthorized'], 403); }
        SupportTicket::findOrFail($id)->delete();
        return response()->json(['message' => 'Ticket deleted']);
    }
}
