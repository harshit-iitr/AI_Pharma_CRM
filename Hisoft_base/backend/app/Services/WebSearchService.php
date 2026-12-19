<?php

namespace App\Services;

use App\Models\Cms\Setting;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WebSearchService
{
    private const LANGSEARCH_ENDPOINT = 'https://api.langsearch.com/v1/web-search';

    public function resolveApiKey(?int $companyId = null): string
    {
        if ($companyId) {
            $stored = Setting::where('key', "pharma_agent_c{$companyId}_key_langsearch")->value('value');
            if (!empty($stored)) {
                return $this->safeDecrypt($stored);
            }
        }

        $global = Setting::where('key', 'pharma_agent_key_langsearch')->value('value');
        if (!empty($global)) {
            return $this->safeDecrypt($global);
        }

        return (string) env('LANGSEARCH_API_KEY', '');
    }

    public function search(string $query, int $limit = 5, ?int $companyId = null, string $freshness = 'noLimit'): array
    {
        $query = trim($query);
        if ($query === '') {
            return ['success' => false, 'error' => 'Search query cannot be empty.', 'results' => []];
        }

        $apiKey = $this->resolveApiKey($companyId);
        if ($apiKey === '') {
            return [
                'success' => false,
                'error' => 'LangSearch API key is not configured. Add LANGSEARCH_API_KEY in .env.',
                'results' => [],
            ];
        }

        $allowedFreshness = ['noLimit', 'oneDay', 'oneWeek', 'oneMonth', 'oneYear'];
        if (!in_array($freshness, $allowedFreshness, true)) {
            $freshness = 'noLimit';
        }

        try {
            $resp = Http::timeout(20)
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $apiKey,
                    'Content-Type' => 'application/json',
                ])
                ->post(self::LANGSEARCH_ENDPOINT, [
                    'query' => $query,
                    'freshness' => $freshness,
                    'summary' => true,
                    'count' => max(1, min($limit, 10)),
                ]);

            if (!$resp->successful()) {
                Log::warning('LangSearch API error', ['status' => $resp->status(), 'body' => $resp->body()]);
                return [
                    'success' => false,
                    'error' => "LangSearch API returned HTTP {$resp->status()}",
                    'results' => [],
                ];
            }

            $json = $resp->json();
            $pages = $json['data']['webPages']['value'] ?? $json['webPages']['value'] ?? [];

            $results = array_map(fn ($item) => [
                'title' => $item['name'] ?? ($item['title'] ?? 'Result'),
                'url' => $item['url'] ?? '',
                'snippet' => $item['snippet'] ?? '',
                'summary' => $item['summary'] ?? '',
            ], is_array($pages) ? $pages : []);

            return [
                'success' => true,
                'query' => $query,
                'count' => count($results),
                'results' => $results,
            ];
        } catch (\Throwable $e) {
            Log::warning('LangSearch exception: ' . $e->getMessage());
            return [
                'success' => false,
                'error' => 'Web search failed: ' . $e->getMessage(),
                'results' => [],
            ];
        }
    }

    private function safeDecrypt(string $value): string
    {
        try {
            return Crypt::decryptString($value);
        } catch (\Throwable) {
            return $value;
        }
    }
}
