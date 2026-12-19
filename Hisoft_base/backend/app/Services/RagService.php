<?php

namespace App\Services;

use App\Models\Cms\PharmaKbChunk;
use App\Models\Cms\PharmaKbDocument;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Smalot\PdfParser\Parser as PdfParser;

class RagService
{
    private const EMBEDDING_MODEL = 'text-embedding-004';

    public function extractTextFromFile(UploadedFile $file): string
    {
        $ext = strtolower($file->getClientOriginalExtension());
        if ($ext === 'pdf') {
            $parser = new PdfParser();
            $pdf = $parser->parseFile($file->getRealPath());
            return trim($pdf->getText());
        }

        $raw = file_get_contents($file->getRealPath());
        return trim(mb_convert_encoding((string) $raw, 'UTF-8', 'UTF-8,ISO-8859-1,WINDOWS-1252'));
    }

    public function ingestUrl(
        ?int $companyId,
        ?int $userId,
        string $url,
        string $title = '',
        string $category = 'company_policy'
    ): array {
        $resp = Http::timeout(20)
            ->withHeaders(['User-Agent' => 'PharmaAgent-KB/1.0'])
            ->get($url);

        if (!$resp->successful()) {
            return [
                'success' => false,
                'error' => "Failed to fetch URL (HTTP {$resp->status()})",
            ];
        }

        $html = $resp->body();
        if ($title === '' && preg_match('/<title[^>]*>(.*?)<\/title>/is', $html, $m)) {
            $title = html_entity_decode(trim(strip_tags($m[1])), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }
        if ($title === '') {
            $title = parse_url($url, PHP_URL_HOST) ?: 'Imported Webpage';
        }

        $clean = preg_replace('/<(script|style|noscript|svg)[^>]*>.*?<\/\1>/is', ' ', $html);
        $clean = strip_tags((string) $clean);
        $clean = html_entity_decode($clean, ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $clean = trim((string) preg_replace('/\s+/', ' ', $clean));

        if ($clean === '') {
            return ['success' => false, 'error' => 'No readable text found at URL.'];
        }

        return $this->ingestText($companyId, $userId, $title, $category, $clean, 'url', $url, null);
    }

    public function ingestText(
        ?int $companyId,
        ?int $userId,
        string $title,
        string $category,
        string $text,
        string $sourceType = 'text',
        ?string $sourceUrl = null,
        ?string $fileName = null
    ): array {
        $text = trim((string) preg_replace('/\s+/', ' ', $text));
        if ($text === '') {
            return ['success' => false, 'error' => 'Document content is empty.'];
        }

        $chunks = $this->chunkText($text, 450, 50);
        $geminiKey = (new PharmaAgentService())->resolveApiKey('gemini', $companyId);
        $embeddedCount = 0;

        $chunkRows = [];
        foreach ($chunks as $idx => $chunkText) {
            $vector = null;
            if (!empty($geminiKey)) {
                $vector = $this->generateEmbedding($chunkText, $geminiKey);
                if (is_array($vector)) {
                    $embeddedCount++;
                }
            }
            $chunkRows[] = [
                'chunk_index' => $idx,
                'content' => $chunkText,
                'embedding' => $vector,
            ];
        }

        $doc = DB::transaction(function () use ($companyId, $userId, $title, $category, $sourceType, $sourceUrl, $fileName, $chunkRows) {
            $doc = PharmaKbDocument::create([
                'company_id' => $companyId,
                'created_by' => $userId,
                'title' => $title,
                'category' => $category,
                'source_type' => $sourceType,
                'source_url' => $sourceUrl,
                'file_name' => $fileName,
                'chunk_count' => count($chunkRows),
                'status' => 'ready',
            ]);

            foreach ($chunkRows as $row) {
                PharmaKbChunk::create([
                    'document_id' => $doc->id,
                    'company_id' => $companyId,
                    'chunk_index' => $row['chunk_index'],
                    'content' => $row['content'],
                    'embedding' => $row['embedding'],
                ]);
            }

            return $doc;
        });

        return [
            'success' => true,
            'document' => $doc,
            'chunks_created' => count($chunkRows),
            'embeddings_generated' => $embeddedCount,
        ];
    }

    public function search(?int $companyId, string $query, int $topK = 4, ?string $category = null): array
    {
        $query = trim($query);
        if ($query === '') {
            return ['results' => [], 'message' => 'Empty query'];
        }

        $chunks = PharmaKbChunk::query()
            ->with('document:id,title,category,source_type,source_url')
            ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
            ->when($category, fn ($q) => $q->whereHas('document', fn ($d) => $d->where('category', $category)))
            ->get();

        if ($chunks->isEmpty()) {
            return [
                'results' => [],
                'message' => 'Knowledge base is empty. Ask the user to upload company or medicine policy documents in Knowledge Base.',
            ];
        }

        $geminiKey = (new PharmaAgentService())->resolveApiKey('gemini', $companyId);
        $queryVec = !empty($geminiKey) ? $this->generateEmbedding($query, $geminiKey) : null;

        $terms = array_values(array_filter(
            preg_split('/\s+/', strtolower($query)) ?: [],
            fn ($t) => strlen($t) >= 3
        ));

        $scored = [];
        foreach ($chunks as $chunk) {
            $score = 0.0;
            if (is_array($queryVec) && is_array($chunk->embedding) && count($chunk->embedding) === count($queryVec)) {
                $score = $this->cosineSimilarity($queryVec, $chunk->embedding);
            } else {
                // Keyword fallback when no embedding is available
                $haystack = strtolower($chunk->content);
                foreach ($terms as $term) {
                    $score += substr_count($haystack, $term) * 0.15;
                }
            }

            $scored[] = [
                'document_id' => $chunk->document_id,
                'title' => $chunk->document?->title ?? 'Untitled',
                'category' => $chunk->document?->category ?? 'other',
                'source_url' => $chunk->document?->source_url,
                'chunk_index' => $chunk->chunk_index,
                'score' => round($score, 4),
                'content' => $chunk->content,
            ];
        }

        usort($scored, fn ($a, $b) => $b['score'] <=> $a['score']);

        return [
            'results' => array_slice($scored, 0, max(1, min($topK, 8))),
            'used_embeddings' => is_array($queryVec),
        ];
    }

    private function chunkText(string $text, int $wordsPerChunk = 450, int $overlap = 50): array
    {
        $words = preg_split('/\s+/', $text) ?: [];
        $total = count($words);
        if ($total <= $wordsPerChunk) {
            return [$text];
        }

        $chunks = [];
        $step = max(50, $wordsPerChunk - $overlap);
        for ($i = 0; $i < $total; $i += $step) {
            $slice = array_slice($words, $i, $wordsPerChunk);
            if (empty($slice)) {
                break;
            }
            $chunks[] = implode(' ', $slice);
            if ($i + $wordsPerChunk >= $total) {
                break;
            }
        }

        return $chunks;
    }

    private function generateEmbedding(string $text, string $apiKey): ?array
    {
        try {
            $endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' . self::EMBEDDING_MODEL . ':embedContent?key=' . urlencode($apiKey);
            $resp = Http::timeout(15)->post($endpoint, [
                'model' => 'models/' . self::EMBEDDING_MODEL,
                'content' => [
                    'parts' => [['text' => mb_substr($text, 0, 8000)]],
                ],
            ]);

            if ($resp->successful()) {
                $values = $resp->json('embedding.values');
                if (is_array($values) && !empty($values)) {
                    return $values;
                }
            } else {
                Log::warning('Gemini embedding failed', ['status' => $resp->status(), 'body' => $resp->body()]);
            }
        } catch (\Throwable $e) {
            Log::warning('Gemini embedding exception: ' . $e->getMessage());
        }

        return null;
    }

    private function cosineSimilarity(array $a, array $b): float
    {
        $dot = 0.0;
        $normA = 0.0;
        $normB = 0.0;
        $n = count($a);

        for ($i = 0; $i < $n; $i++) {
            $va = (float) $a[$i];
            $vb = (float) $b[$i];
            $dot += $va * $vb;
            $normA += $va * $va;
            $normB += $vb * $vb;
        }

        $denom = sqrt($normA) * sqrt($normB);
        return $denom > 0.0 ? ($dot / $denom) : 0.0;
    }
}
