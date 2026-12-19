<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\PharmaAgentService;
use App\Models\PharmaPrompt;
use App\Models\PharmaAgentMessage;
use App\Models\PharmaDcr;
use App\Models\PharmaDcrDoctorVisit;
use App\Models\PharmaDcrChemistVisit;
use App\Models\PharmaSample;
use App\Models\PharmaProduct;
use App\Models\PharmaDoctor;
use App\Models\PharmaChemist;

class PharmaAgentController extends Controller
{
    protected PharmaAgentService $agentService;

    public function __construct(PharmaAgentService $agentService)
    {
        $this->agentService = $agentService;
    }

    /**
     * Send chat prompt to Pharma AI Agent
     */
    public function chat(Request $request)
    {
        $request->validate([
            'prompt' => 'required|string',
            'session_id' => 'nullable|string',
            'context' => 'nullable|array',
        ]);

        $user = $request->user();
        $prompt = $request->input('prompt');
        $sessionId = $request->input('session_id') ?? 'session_' . $user->id;
        $context = $request->input('context', []);

        $result = $this->agentService->handleChat(
            $prompt,
            $sessionId,
            $user->id,
            $user->company_id,
            $context
        );

        return response()->json($result);
    }

    /**
     * Fetch conversation history
     */
    public function getMessages(Request $request)
    {
        $user = $request->user();
        $sessionId = $request->input('session_id') ?? 'session_' . $user->id;

        $messages = PharmaAgentMessage::where('user_id', $user->id)
            ->where('session_id', $sessionId)
            ->orderBy('id', 'asc')
            ->limit(50)
            ->get();

        return response()->json($messages);
    }

    /**
     * Clear conversation history
     */
    public function clearMessages(Request $request)
    {
        $user = $request->user();
        $sessionId = $request->input('session_id') ?? 'session_' . $user->id;

        PharmaAgentMessage::where('user_id', $user->id)
            ->where('session_id', $sessionId)
            ->delete();

        return response()->json(['message' => 'Chat history cleared successfully']);
    }

    /**
     * Parse raw voice or text note into structured DCR
     */
    public function parseDcr(Request $request)
    {
        $request->validate([
            'note' => 'required|string',
        ]);

        $user = $request->user();
        $result = $this->agentService->parseDcrNote($request->note, $user->id, $user->company_id);

        return response()->json($result);
    }

    /**
     * Generate doctor detailing pitch
     */
    public function detailingPitch(Request $request)
    {
        $request->validate([
            'doctor_id' => 'required|integer',
            'product_id' => 'required|integer',
            'custom_goal' => 'nullable|string',
        ]);

        $result = $this->agentService->generateDetailingPitch(
            $request->doctor_id,
            $request->product_id,
            $request->custom_goal
        );

        return response()->json($result);
    }

    /**
     * Prompts Help List & Library
     */
    public function getPrompts(Request $request)
    {
        $category = $request->input('category');
        $role = $request->input('role');
        $search = $request->input('search');
        $favoritesOnly = $request->boolean('favorites_only');

        $query = PharmaPrompt::query();

        if ($category && $category !== 'all') {
            $query->where('category', $category);
        }

        if ($role && $role !== 'all') {
            $query->where(function ($q) use ($role) {
                $q->where('target_role', $role)->orWhere('target_role', 'all');
            });
        }

        if ($favoritesOnly) {
            $query->where('is_favorite', true);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('prompt_text', 'like', "%{$search}%")
                    ->orWhere('tags', 'like', "%{$search}%");
            });
        }

        $prompts = $query->orderBy('is_favorite', 'desc')
            ->orderBy('usage_count', 'desc')
            ->orderBy('id', 'asc')
            ->get();

        // Also return categories with counts
        $categories = [
            ['id' => 'all', 'label' => 'All Prompts', 'icon' => 'Sparkles'],
            ['id' => 'detailing', 'label' => 'Doctor Detailing & Pitches', 'icon' => 'Stethoscope'],
            ['id' => 'dcr', 'label' => 'Voice & DCR Parsing', 'icon' => 'ClipboardList'],
            ['id' => 'tour_plan', 'label' => 'Tour & Beat Planning', 'icon' => 'MapPin'],
            ['id' => 'tva', 'label' => 'TVA & Sales Targets', 'icon' => 'Target'],
            ['id' => 'rcpa', 'label' => 'Chemist RCPA & Intel', 'icon' => 'Pill'],
            ['id' => 'coaching', 'label' => 'ASM Coaching & Reviews', 'icon' => 'Users'],
            ['id' => 'query', 'label' => 'CRM Insights & Audits', 'icon' => 'Search'],
        ];

        return response()->json([
            'prompts' => $prompts,
            'categories' => $categories,
            'total' => $prompts->count(),
        ]);
    }

    /**
     * Store custom user prompt
     */
    public function storePrompt(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'prompt_text' => 'required|string',
            'category' => 'required|string',
            'target_role' => 'nullable|string',
            'description' => 'nullable|string',
            'variables' => 'nullable|array',
        ]);

        $user = $request->user();

        $prompt = PharmaPrompt::create([
            'company_id' => $user->company_id,
            'user_id' => $user->id,
            'title' => $request->title,
            'prompt_text' => $request->prompt_text,
            'category' => $request->category,
            'target_role' => $request->target_role ?? 'all',
            'description' => $request->description,
            'variables' => $request->variables,
            'is_system' => false,
            'is_favorite' => false,
            'tags' => $request->tags ?? 'custom',
        ]);

        return response()->json($prompt, 201);
    }

    /**
     * Update custom prompt
     */
    public function updatePrompt(Request $request, $id)
    {
        $prompt = PharmaPrompt::findOrFail($id);

        $prompt->update($request->only([
            'title', 'description', 'prompt_text', 'category', 'target_role', 'variables', 'tags'
        ]));

        return response()->json($prompt);
    }

    /**
     * Delete custom prompt
     */
    public function destroyPrompt($id)
    {
        $prompt = PharmaPrompt::findOrFail($id);
        if ($prompt->is_system) {
            return response()->json(['message' => 'System template prompts cannot be deleted.'], 403);
        }

        $prompt->delete();
        return response()->json(['message' => 'Prompt deleted successfully']);
    }

    /**
     * Toggle favorite
     */
    public function toggleFavoritePrompt($id)
    {
        $prompt = PharmaPrompt::findOrFail($id);
        $prompt->is_favorite = !$prompt->is_favorite;
        $prompt->save();

        return response()->json([
            'id' => $prompt->id,
            'is_favorite' => $prompt->is_favorite,
            'message' => $prompt->is_favorite ? 'Added to favorites' : 'Removed from favorites'
        ]);
    }

    /**
     * Increment prompt usage
     */
    public function recordPromptUsage($id)
    {
        $prompt = PharmaPrompt::find($id);
        if ($prompt) {
            $prompt->increment('usage_count');
        }
        return response()->json(['success' => true]);
    }

    /**
     * Get LLM Configuration
     */
    public function getConfig()
    {
        return response()->json($this->agentService->getAgentSettings());
    }

    /**
     * Update LLM Configuration
     */
    public function updateConfig(Request $request)
    {
        $request->validate([
            'provider' => 'nullable|string|in:builtin,gemini,openai',
            'model' => 'nullable|string',
            'api_key' => 'nullable|string',
        ]);

        $updated = $this->agentService->saveAgentSettings($request->all());
        return response()->json($updated);
    }

    /**
     * Direct Apply Action from Agent Response into CRM
     */
    public function applyAction(Request $request)
    {
        $request->validate([
            'action_type' => 'required|string',
            'payload' => 'required|array',
        ]);

        $user = $request->user();
        $type = $request->action_type;
        $payload = $request->payload;

        if ($type === 'dcr_entry') {
            // Create DCR entry from parsed data
            $visitDate = $payload['visit_date'] ?? date('Y-m-d');
            
            // Map work_type to valid enum: ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training']
            $allowedTypes = ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training'];
            $rawWorkType = strtolower(str_replace([' ', '-'], '_', $payload['work_type'] ?? 'hq'));
            $workType = in_array($rawWorkType, $allowedTypes) ? $rawWorkType : 'hq';

            // Check if DCR exists
            $dcr = PharmaDcr::firstOrCreate(
                [
                    'user_id' => $user->id,
                    'visit_date' => $visitDate,
                ],
                [
                    'company_id' => $user->company_id,
                    'work_type' => $workType,
                    'remarks' => $payload['remarks'] ?? 'Generated by Pharma AI Agent',
                    'is_submitted' => false,
                ]
            );

            // Add Doctor visit if present
            $doctorCount = 0;
            if (!empty($payload['doctor_visits'])) {
                foreach ($payload['doctor_visits'] as $dv) {
                    $docId = $dv['doctor_id'] ?? null;
                    if (!$docId) {
                        $doc = PharmaDoctor::first();
                        $docId = $doc ? $doc->id : 1;
                    }

                    PharmaDcrDoctorVisit::create([
                        'dcr_id' => $dcr->id,
                        'doctor_id' => $docId,
                        'visit_time' => $dv['visit_time'] ?? date('H:i:s'),
                        'products_detailed' => is_array($dv['products_detailed'] ?? null) ? $dv['products_detailed'] : [$dv['products_detailed'] ?? 'Cardio-50'],
                        'is_new_call' => $dv['is_new_call'] ?? false,
                        'feedback' => $dv['remarks'] ?? ($dv['feedback'] ?? 'Doctor committed initial prescriptions.'),
                        'next_action' => isset($dv['next_visit_date']) ? 'Follow-up on ' . $dv['next_visit_date'] : null,
                    ]);
                    $doctorCount++;

                    // Also save sample record if given
                    if (!empty($dv['samples_given'])) {
                        $product = PharmaProduct::first();
                        PharmaSample::create([
                            'company_id' => $user->company_id,
                            'user_id' => $user->id,
                            'dcr_id' => $dcr->id,
                            'doctor_id' => $docId,
                            'product_id' => $product ? $product->id : 1,
                            'quantity' => (int)$dv['samples_given'],
                            'distributed_on' => $visitDate,
                            'notes' => 'AI Assisted DCR Sample',
                        ]);
                    }
                }
            }

            // Add Chemist visit if present
            $chemistCount = 0;
            if (!empty($payload['chemist_visits'])) {
                foreach ($payload['chemist_visits'] as $cv) {
                    $chemId = $cv['chemist_id'] ?? null;
                    if (!$chemId) {
                        $chem = PharmaChemist::first();
                        $chemId = $chem ? $chem->id : 1;
                    }

                    PharmaDcrChemistVisit::create([
                        'dcr_id' => $dcr->id,
                        'chemist_id' => $chemId,
                        'order_value' => $cv['pob'] ?? ($cv['order_value'] ?? 0),
                        'products_ordered' => [$cv['rcpa_brand'] ?? 'Cardio-50'],
                        'notes' => $cv['rcpa_note'] ?? ($cv['remarks'] ?? 'AI Logged Chemist Call'),
                    ]);
                    $chemistCount++;
                }
            }

            // Update call counts on parent DCR
            $dcr->total_doctors_called = $doctorCount;
            $dcr->total_chemists_called = $chemistCount;
            $dcr->save();

            return response()->json([
                'success' => true,
                'message' => 'DCR successfully created and saved as Draft in CRM!',
                'dcr_id' => $dcr->id,
            ]);
        }

        return response()->json(['success' => false, 'message' => 'Unknown action type'], 400);
    }

    /**
     * Audio voice note / speech transcription endpoint
     */
    public function transcribeAudio(Request $request)
    {
        $request->validate([
            'audio' => 'required|file|max:25600',
        ]);

        $file = $request->file('audio');
        $result = $this->agentService->transcribeAudio($file);

        return response()->json($result);
    }
}
