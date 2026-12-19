<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Services\PharmaAgentService;
use App\Services\PharmaAgentToolsService;
use App\Services\RagService;
use App\Models\Cms\PharmaKbDocument;
use App\Models\Cms\PharmaPrompt;
use App\Models\Cms\PharmaAgentMessage;
use App\Models\Cms\PharmaDcr;
use App\Models\Cms\PharmaDcrDoctorVisit;
use App\Models\Cms\PharmaDcrChemistVisit;
use App\Models\Cms\PharmaSample;
use App\Models\Cms\PharmaProduct;
use App\Models\Cms\PharmaDoctor;
use App\Models\Cms\PharmaChemist;

class PharmaAgentController extends Controller
{
    protected PharmaAgentService $agentService;
    protected PharmaAgentToolsService $toolsService;

    public function __construct(PharmaAgentService $agentService, ?PharmaAgentToolsService $toolsService = null)
    {
        $this->agentService = $agentService;
        $this->toolsService = $toolsService ?? new PharmaAgentToolsService();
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
    public function getConfig(Request $request)
    {
        return response()->json($this->agentService->getAgentSettings($request->user()?->company_id));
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

        $updated = $this->agentService->saveAgentSettings($request->all(), $request->user()?->company_id);
        return response()->json($updated);
    }

    /**
     * Test LLM API Connection
     */
    public function testConfig(Request $request)
    {
        $request->validate([
            'provider' => 'required|string|in:builtin,gemini,openai',
            'model' => 'nullable|string',
            'api_key' => 'nullable|string',
        ]);

        $result = $this->agentService->testAgentConnection(
            $request->input('provider'),
            $request->input('api_key'),
            $request->input('model', 'gemma-4-31b-it'),
            $request->user()?->company_id
        );

        return response()->json($result, $result['success'] ? 200 : 422);
    }

    /**
     * Direct Apply Action from Agent Response into CRM
     */
    public function applyAction(Request $request)
    {
        $request->validate([
            'action_type' => 'required|string',
            'payload' => 'present|array',
        ]);

        if (empty($request->input('payload'))) {
            return response()->json([
                'success' => false,
                'message' => 'This message has no structured CRM payload to apply. Ask the agent to draft a DCR or create/update a record first.',
            ], 422);
        }

        $user = $request->user();
        $result = $this->toolsService->executeAction(
            $request->input('action_type'),
            $request->input('payload'),
            $user->id,
            $user->company_id
        );

        return response()->json($result, ($result['success'] ?? false) ? 200 : 400);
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
        $result = $this->agentService->transcribeAudio($file, $request->user()?->company_id);

        return response()->json($result);
    }

    /**
     * List uploaded Knowledge Base (RAG) documents
     */
    public function listKbDocuments(Request $request)
    {
        $companyId = $request->user()?->company_id;
        $docs = PharmaKbDocument::query()
            ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
            ->orderByDesc('id')
            ->get();

        return response()->json($docs);
    }

    /**
     * Upload a policy file (PDF/TXT/MD), paste text, or import a URL into Knowledge Base
     */
    public function storeKbDocument(Request $request)
    {
        $request->validate([
            'title' => 'nullable|string|max:255',
            'category' => 'nullable|string|in:company_policy,medicine_policy,product_monograph,other',
            'source_type' => 'required|string|in:upload,text,url',
            'content' => 'nullable|string',
            'url' => 'nullable|url',
            'file' => 'nullable|file|mimes:pdf,txt,md,csv|max:10240',
        ]);

        $user = $request->user();
        $companyId = $user?->company_id;
        $category = $request->input('category', 'company_policy');
        $sourceType = $request->input('source_type');
        $rag = new RagService();

        if ($sourceType === 'url') {
            $url = (string) $request->input('url');
            if ($url === '') {
                return response()->json(['success' => false, 'error' => 'URL is required'], 422);
            }
            $res = $rag->ingestUrl($companyId, $user?->id, $url, (string) $request->input('title', ''), $category);
            return response()->json($res, ($res['success'] ?? false) ? 201 : 422);
        }

        if ($sourceType === 'upload') {
            if (!$request->hasFile('file')) {
                return response()->json(['success' => false, 'error' => 'File is required'], 422);
            }
            $file = $request->file('file');
            $text = $rag->extractTextFromFile($file);
            $title = trim((string) $request->input('title')) ?: pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $res = $rag->ingestText($companyId, $user?->id, $title, $category, $text, 'upload', null, $file->getClientOriginalName());
            return response()->json($res, ($res['success'] ?? false) ? 201 : 422);
        }

        $text = (string) $request->input('content', '');
        $title = trim((string) $request->input('title')) ?: 'Policy Document';
        $res = $rag->ingestText($companyId, $user?->id, $title, $category, $text, 'text');
        return response()->json($res, ($res['success'] ?? false) ? 201 : 422);
    }

    /**
     * Delete a Knowledge Base document and its chunks
     */
    public function destroyKbDocument(Request $request, $id)
    {
        $companyId = $request->user()?->company_id;
        $doc = PharmaKbDocument::query()
            ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
            ->findOrFail($id);
        $doc->delete();

        return response()->json(['success' => true, 'message' => 'Knowledge base document deleted']);
    }
}
