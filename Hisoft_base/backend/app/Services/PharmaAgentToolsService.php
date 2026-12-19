<?php

namespace App\Services;

use App\Models\Cms\PharmaAchievement;
use App\Models\Cms\PharmaDcr;
use App\Models\Cms\PharmaDcrChemistVisit;
use App\Models\Cms\PharmaDcrDoctorVisit;
use App\Models\Cms\PharmaPerson;
use App\Models\Cms\PharmaProduct;
use App\Models\Cms\PharmaSample;
use App\Models\Cms\PharmaTarget;
use App\Models\Cms\PharmaTerritory;
use App\Models\Cms\PharmaTourPlan;
use App\Models\Cms\PharmaTourPlanDetail;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class PharmaAgentToolsService
{
    /**
     * Allowlisted entities and their editable columns for Generic CRUD.
     * Prevents mass-assignment of system/foreign-tenant columns like company_id.
     */
    private const CRUD_ALLOWLIST = [
        'people' => [
            'model' => PharmaPerson::class,
            'label' => 'Person',
            'required_create' => ['name'],
            'fields' => [
                'type', 'sub_type', 'name', 'code', 'phone', 'email', 'place',
                'address', 'city', 'state', 'pincode', 'qualification',
                'speciality_name', 'speciality_id', 'territory_id', 'category',
                'visit_frequency', 'contact_person', 'credit_limit', 'credit_days',
                'meta', 'notes', 'is_active',
            ],
        ],
        'products' => [
            'model' => PharmaProduct::class,
            'label' => 'Product',
            'required_create' => ['brand_name'],
            'fields' => [
                'name', 'brand_name', 'generic_name', 'composition', 'pack_size',
                'mrp', 'ptr', 'pts', 'unit', 'is_sample', 'is_active',
                'division_id', 'category_id', 'description',
            ],
        ],
        'territories' => [
            'model' => PharmaTerritory::class,
            'label' => 'Territory',
            'required_create' => ['name'],
            'fields' => ['area_id', 'name', 'code', 'description', 'is_active'],
        ],
        'targets' => [
            'model' => PharmaTarget::class,
            'label' => 'Target',
            'required_create' => ['target_month', 'target_year', 'target_value'],
            'fields' => [
                'territory_id', 'product_id', 'division_id', 'target_month',
                'target_year', 'period_type', 'target_value', 'target_units', 'notes',
            ],
        ],
        'samples' => [
            'model' => PharmaSample::class,
            'label' => 'Sample Distribution',
            'required_create' => ['doctor_id', 'product_id', 'quantity'],
            'fields' => ['doctor_id', 'product_id', 'dcr_id', 'quantity', 'lot_number', 'expiry_date', 'distributed_on', 'notes'],
        ],
    ];

    /**
     * Lean, unified tool schemas optimized for Flash Lite, Gemma 4 31B, and OpenAI.
     */
    public function getGeminiFunctionDeclarations(): array
    {
        return [
            [
                'name' => 'crm_search',
                'description' => 'Unified read/search tool across CRM tables: people (doctors, chemists, MR, RM, AM, MD, CEO, other), products, dcrs, samples, tour_plans, targets, territories, and overdue_doctors.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'entity' => [
                            'type' => 'STRING',
                            'description' => 'One of: people, products, dcrs, samples, tour_plans, targets, territories, overdue_doctors.',
                        ],
                        'query' => [
                            'type' => 'STRING',
                            'description' => 'Search text (name, phone, place, city, brand, generic_name, etc.).',
                        ],
                        'filters' => [
                            'type' => 'OBJECT',
                            'description' => 'Optional key-value filters: type (doctor|chemist|mr|rm|am|md|ceo|other), city, category (A|B|C), territory_id, doctor_id, product_id, month, year, date_from, date_to, days_since_last_visit, is_active.',
                        ],
                        'limit' => [
                            'type' => 'INTEGER',
                            'description' => 'Max rows to return (default 15, max 30).',
                        ],
                    ],
                    'required' => ['entity'],
                ],
            ],
            [
                'name' => 'crm_report',
                'description' => 'Run safe company-scoped counts and aggregations across people, products, dcrs, samples, or targets.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'entity' => ['type' => 'STRING', 'description' => 'One of: people, products, dcrs, samples, targets.'],
                        'group_by' => ['type' => 'STRING', 'description' => 'Optional grouping: type, city, category, work_type, product.'],
                        'metric' => ['type' => 'STRING', 'description' => 'One of: count, sum_pob, sum_samples, sum_target_value, sum_target_units.'],
                        'date_from' => ['type' => 'STRING', 'description' => 'Optional YYYY-MM-DD.'],
                        'date_to' => ['type' => 'STRING', 'description' => 'Optional YYYY-MM-DD.'],
                        'type' => ['type' => 'STRING', 'description' => 'Optional people type filter (doctor, chemist, mr, etc.).'],
                        'city' => ['type' => 'STRING', 'description' => 'Optional city filter.'],
                    ],
                    'required' => ['entity'],
                ],
            ],
            [
                'name' => 'crm_propose_write',
                'description' => 'Propose ANY create, update, or delete operation on CRM records (people, products, territories, targets, samples). Does NOT modify the database immediately; returns a confirmation card for the user to approve.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'operation' => ['type' => 'STRING', 'description' => 'One of: create, update, delete.'],
                        'entity' => ['type' => 'STRING', 'description' => 'One of: people, products, territories, targets, samples.'],
                        'record_id' => ['type' => 'INTEGER', 'description' => 'Required for update and delete operations.'],
                        'data' => [
                            'type' => 'OBJECT',
                            'description' => 'Fields to create or update. For people: type (doctor|chemist|mr|rm|am|md|ceo|other), name, phone, email, place, address, city, state, pincode, qualification, speciality_name, category (A|B|C), visit_frequency, notes, meta (JSON object). For products: brand_name, name, generic_name, composition, pack_size, mrp, ptr, pts, is_sample.',
                        ],
                    ],
                    'required' => ['operation', 'entity'],
                ],
            ],
            [
                'name' => 'draft_dcr_entry',
                'description' => 'Prepare a Daily Call Report (DCR) draft with optional doctor visit, samples, and chemist POB for user confirmation.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'visit_date' => ['type' => 'STRING', 'description' => 'YYYY-MM-DD (defaults to today).'],
                        'work_type' => ['type' => 'STRING', 'description' => 'hq, ex_hq, out_station, joint_work, leave, holiday, or training.'],
                        'doctor_id' => ['type' => 'INTEGER', 'description' => 'Exact people.id (type=doctor) from crm_search.'],
                        'products_detailed' => [
                            'type' => 'ARRAY',
                            'items' => ['type' => 'STRING'],
                            'description' => 'List of product brand names detailed.',
                        ],
                        'samples_given' => ['type' => 'INTEGER', 'description' => 'Number of sample units distributed.'],
                        'sample_product_id' => ['type' => 'INTEGER', 'description' => 'Exact product_id for distributed samples.'],
                        'chemist_id' => ['type' => 'INTEGER', 'description' => 'Optional people.id (type=chemist).'],
                        'pob_amount' => ['type' => 'NUMBER', 'description' => 'Personal Order Booking value in INR.'],
                        'remarks' => ['type' => 'STRING', 'description' => 'Call notes / doctor feedback / order promise.'],
                        'next_visit_date' => ['type' => 'STRING', 'description' => 'Optional follow-up date YYYY-MM-DD.'],
                    ],
                    'required' => ['doctor_id'],
                ],
            ],
            [
                'name' => 'schedule_followup_visit',
                'description' => 'Prepare a follow-up visit in the user tour plan for confirmation.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'doctor_id' => ['type' => 'INTEGER', 'description' => 'Exact people.id from crm_search.'],
                        'visit_date' => ['type' => 'STRING', 'description' => 'Follow-up date YYYY-MM-DD.'],
                        'area_name' => ['type' => 'STRING', 'description' => 'Area / locality / city.'],
                        'notes' => ['type' => 'STRING', 'description' => 'Visit objective or agenda.'],
                    ],
                    'required' => ['doctor_id', 'visit_date'],
                ],
            ],
            [
                'name' => 'search_knowledge_base',
                'description' => 'Search uploaded company policies, medicine policies, product monographs, and imported company documents (RAG) using semantic similarity.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'query' => ['type' => 'STRING', 'description' => 'Question or keywords to search in the company knowledge base.'],
                        'category' => ['type' => 'STRING', 'description' => 'Optional filter: company_policy, medicine_policy, product_monograph, other.'],
                        'top_k' => ['type' => 'INTEGER', 'description' => 'Number of relevant chunks to return (default 4, max 8).'],
                    ],
                    'required' => ['query'],
                ],
            ],
            [
                'name' => 'web_search',
                'description' => 'Search the live internet for up-to-date medical guidelines, drug compositions, competitor info, or general real-time facts.',
                'parameters' => [
                    'type' => 'OBJECT',
                    'properties' => [
                        'query' => ['type' => 'STRING', 'description' => 'Web search query.'],
                        'freshness' => ['type' => 'STRING', 'description' => 'Optional: noLimit, oneDay, oneWeek, oneMonth, oneYear.'],
                        'limit' => ['type' => 'INTEGER', 'description' => 'Max results (default 5, max 10).'],
                    ],
                    'required' => ['query'],
                ],
            ],
        ];
    }

    /**
     * Tool schemas formatted for OpenAI Chat Completions `tools` parameter.
     */
    public function getOpenAITools(): array
    {
        return array_map(function ($fn) {
            $params = $this->normalizeSchemaForOpenAI($fn['parameters']);

            return [
                'type' => 'function',
                'function' => [
                    'name' => $fn['name'],
                    'description' => $fn['description'],
                    'parameters' => $params,
                ],
            ];
        }, $this->getGeminiFunctionDeclarations());
    }

    private function normalizeSchemaForOpenAI(array $schema): array
    {
        if (isset($schema['type'])) {
            $schema['type'] = strtolower($schema['type']);
        }
        if (!empty($schema['properties'])) {
            foreach ($schema['properties'] as $k => $prop) {
                $schema['properties'][$k] = $this->normalizeSchemaForOpenAI($prop);
            }
        }
        if (isset($schema['items'])) {
            $schema['items'] = $this->normalizeSchemaForOpenAI($schema['items']);
        }

        return $schema;
    }

    /**
     * Sanitize integer/decimal fields so LLM text values (e.g. "Monthly", "Weekly") never cause SQL 1366 errors.
     */
    private function sanitizeNumericFields(string $entity, array $data): array
    {
        if ($entity === 'people') {
            if (array_key_exists('visit_frequency', $data)) {
                $val = $data['visit_frequency'];
                if (is_numeric($val)) {
                    $data['visit_frequency'] = max((int) $val, 1);
                } else {
                    $lower = strtolower(trim((string) $val));
                    $data['visit_frequency'] = match (true) {
                        str_contains($lower, 'week') => 4,
                        str_contains($lower, 'fortnight') || str_contains($lower, 'twice') => 2,
                        str_contains($lower, 'month') || str_contains($lower, 'once') => 1,
                        default => 2,
                    };
                }
            }
            if (array_key_exists('credit_days', $data)) {
                $data['credit_days'] = (int) $data['credit_days'];
            }
            if (array_key_exists('credit_limit', $data)) {
                $data['credit_limit'] = (float) $data['credit_limit'];
            }
        }

        if ($entity === 'products') {
            foreach (['mrp', 'ptr', 'pts'] as $col) {
                if (array_key_exists($col, $data)) {
                    $data[$col] = (float) preg_replace('/[^0-9.]/', '', (string) $data[$col]);
                }
            }
        }

        if ($entity === 'samples' && array_key_exists('quantity', $data)) {
            $data['quantity'] = max((int) $data['quantity'], 1);
        }

        if ($entity === 'targets') {
            if (array_key_exists('target_units', $data)) {
                $data['target_units'] = (int) $data['target_units'];
            }
            if (array_key_exists('target_value', $data)) {
                $data['target_value'] = (float) $data['target_value'];
            }
        }

        return $data;
    }

    /**
     * Execute any tool safely within company_id / user_id scope.
     */
    public function executeTool(string $name, array $args, int $userId, ?int $companyId): array
    {
        return match ($name) {
            'crm_search' => ['result' => $this->crmSearch($args, $userId, $companyId), 'action_data' => null],
            'crm_report' => ['result' => $this->crmReport($args, $userId, $companyId), 'action_data' => null],
            'crm_propose_write' => $this->crmProposeWrite($args, $userId, $companyId),
            'draft_dcr_entry' => $this->draftDcrEntry($args, $companyId),
            'schedule_followup_visit' => $this->scheduleFollowupVisit($args, $companyId),
            'search_knowledge_base' => [
                'result' => (new RagService())->search(
                    $companyId,
                    (string) ($args['query'] ?? ''),
                    (int) ($args['top_k'] ?? 4),
                    !empty($args['category']) ? (string) $args['category'] : null
                ),
                'action_data' => null,
            ],
            'web_search' => [
                'result' => (new WebSearchService())->search(
                    (string) ($args['query'] ?? ''),
                    (int) ($args['limit'] ?? 5),
                    $companyId,
                    (string) ($args['freshness'] ?? 'noLimit')
                ),
                'action_data' => null,
            ],
            default => ['result' => ['error' => "Unknown tool: {$name}"], 'action_data' => null],
        };
    }

    private function crmSearch(array $args, int $userId, ?int $companyId): array
    {
        $entity = strtolower(trim($args['entity'] ?? ''));
        $query = trim((string) ($args['query'] ?? ''));
        $filters = is_array($args['filters'] ?? null) ? $args['filters'] : [];
        $limit = min(max((int) ($args['limit'] ?? 15), 1), 30);

        switch ($entity) {
            case 'people':
            case 'doctors':
            case 'chemists':
                $typeFilter = $filters['type'] ?? ($entity === 'doctors' ? 'doctor' : ($entity === 'chemists' ? 'chemist' : null));
                $q = PharmaPerson::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->when($typeFilter, fn ($q) => $q->where('type', strtolower($typeFilter)))
                    ->when(!isset($filters['is_active']) || $filters['is_active'], fn ($q) => $q->where('is_active', true))
                    ->when(!empty($filters['city']), fn ($q) => $q->where('city', 'like', '%' . trim($filters['city']) . '%'))
                    ->when(!empty($filters['category']), fn ($q) => $q->where('category', strtoupper(trim($filters['category']))))
                    ->when(!empty($filters['territory_id']), fn ($q) => $q->where('territory_id', (int) $filters['territory_id']))
                    ->when(!empty($filters['speciality_name']), fn ($q) => $q->where('speciality_name', 'like', '%' . trim($filters['speciality_name']) . '%'))
                    ->with(['territory:id,name,code', 'speciality:id,name']);

                if ($query !== '') {
                    $q->where(function ($sub) use ($query) {
                        $sub->where('name', 'like', "%{$query}%")
                            ->orWhere('phone', 'like', "%{$query}%")
                            ->orWhere('place', 'like', "%{$query}%")
                            ->orWhere('city', 'like', "%{$query}%")
                            ->orWhere('speciality_name', 'like', "%{$query}%")
                            ->orWhere('notes', 'like', "%{$query}%");
                    });
                }

                $rows = $q->orderBy('name')->limit($limit)->get();

                return [
                    'entity' => 'people',
                    'count' => $rows->count(),
                    'records' => $rows->map(fn ($p) => [
                        'id' => $p->id,
                        'type' => $p->type,
                        'sub_type' => $p->sub_type,
                        'name' => $p->name,
                        'phone' => $p->phone,
                        'email' => $p->email,
                        'place' => $p->place,
                        'city' => $p->city,
                        'state' => $p->state,
                        'speciality' => $p->speciality_name ?: $p->speciality?->name,
                        'category' => $p->category,
                        'territory' => $p->territory?->name,
                        'meta' => $p->meta,
                        'notes' => $p->notes,
                    ])->values()->toArray(),
                ];

            case 'products':
                $q = PharmaProduct::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('is_active', true)
                    ->when(isset($filters['is_sample']), fn ($q) => $q->where('is_sample', (bool) $filters['is_sample']))
                    ->with('category:id,name');

                if ($query !== '') {
                    $q->where(function ($sub) use ($query) {
                        $sub->where('brand_name', 'like', "%{$query}%")
                            ->orWhere('name', 'like', "%{$query}%")
                            ->orWhere('generic_name', 'like', "%{$query}%")
                            ->orWhere('composition', 'like', "%{$query}%");
                    });
                }

                $rows = $q->orderBy('brand_name')->limit($limit)->get();

                return [
                    'entity' => 'products',
                    'count' => $rows->count(),
                    'records' => $rows->map(fn ($p) => [
                        'id' => $p->id,
                        'brand_name' => $p->brand_name ?: $p->name,
                        'generic_name' => $p->generic_name,
                        'composition' => $p->composition,
                        'pack_size' => $p->pack_size,
                        'mrp' => $p->mrp,
                        'ptr' => $p->ptr,
                        'pts' => $p->pts,
                        'is_sample' => $p->is_sample,
                        'category' => $p->category?->name,
                    ])->values()->toArray(),
                ];

            case 'dcrs':
                $q = PharmaDcr::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->when(!empty($filters['doctor_id']), function ($q) use ($filters) {
                        $docId = (int) $filters['doctor_id'];
                        $q->whereHas('doctorVisits', fn ($dv) => $dv->where('doctor_id', $docId));
                    })
                    ->when(!empty($filters['date_from']), fn ($q) => $q->whereDate('visit_date', '>=', $filters['date_from']))
                    ->when(!empty($filters['date_to']), fn ($q) => $q->whereDate('visit_date', '<=', $filters['date_to']))
                    ->with(['doctorVisits.doctor:id,name,type,place,city', 'chemistVisits.chemist:id,name,city']);

                $dcrs = $q->orderByDesc('visit_date')->limit($limit)->get();

                return [
                    'entity' => 'dcrs',
                    'count' => $dcrs->count(),
                    'records' => $dcrs->map(fn ($d) => [
                        'id' => $d->id,
                        'visit_date' => optional($d->visit_date)->format('Y-m-d'),
                        'work_type' => $d->work_type,
                        'is_submitted' => $d->is_submitted,
                        'remarks' => $d->remarks,
                        'doctor_visits' => $d->doctorVisits->map(fn ($dv) => [
                            'doctor_id' => $dv->doctor_id,
                            'doctor_name' => $dv->doctor?->name,
                            'products_detailed' => $dv->products_detailed,
                            'feedback' => $dv->feedback,
                        ])->toArray(),
                        'chemist_visits' => $d->chemistVisits->map(fn ($cv) => [
                            'chemist_id' => $cv->chemist_id,
                            'chemist_name' => $cv->chemist?->name,
                            'order_value' => $cv->order_value,
                        ])->toArray(),
                    ])->toArray(),
                ];

            case 'samples':
                $q = PharmaSample::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->when(!empty($filters['doctor_id']), fn ($q) => $q->where('doctor_id', (int) $filters['doctor_id']))
                    ->when(!empty($filters['product_id']), fn ($q) => $q->where('product_id', (int) $filters['product_id']))
                    ->when(!empty($filters['date_from']), fn ($q) => $q->whereDate('distributed_on', '>=', $filters['date_from']))
                    ->when(!empty($filters['date_to']), fn ($q) => $q->whereDate('distributed_on', '<=', $filters['date_to']))
                    ->with(['doctor:id,name,city', 'product:id,brand_name']);

                $rows = $q->latest('distributed_on')->limit($limit)->get();

                return [
                    'entity' => 'samples',
                    'count' => $rows->count(),
                    'records' => $rows->map(fn ($s) => [
                        'id' => $s->id,
                        'doctor_id' => $s->doctor_id,
                        'doctor_name' => $s->doctor?->name,
                        'product_id' => $s->product_id,
                        'product_name' => $s->product?->brand_name,
                        'quantity' => $s->quantity,
                        'distributed_on' => optional($s->distributed_on)->format('Y-m-d'),
                        'notes' => $s->notes,
                    ])->toArray(),
                ];

            case 'targets':
                $month = (int) ($filters['month'] ?? date('n'));
                $year = (int) ($filters['year'] ?? date('Y'));
                $targets = PharmaTarget::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->where('target_month', $month)
                    ->where('target_year', $year)
                    ->when(!empty($filters['product_id']), fn ($q) => $q->where('product_id', (int) $filters['product_id']))
                    ->with('product:id,brand_name')
                    ->get();

                $achievements = PharmaAchievement::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->where('period_month', $month)
                    ->where('period_year', $year)
                    ->get()
                    ->keyBy('product_id');

                return [
                    'entity' => 'targets',
                    'month' => $month,
                    'year' => $year,
                    'records' => $targets->map(function ($t) use ($achievements) {
                        $ach = $achievements->get($t->product_id);
                        $achievedVal = (float) ($ach?->achieved_value ?? 0);
                        $pct = $t->target_value > 0 ? round(($achievedVal / $t->target_value) * 100, 1) : 0;

                        return [
                            'id' => $t->id,
                            'product' => $t->product?->brand_name ?? 'Overall',
                            'target_value' => $t->target_value,
                            'achieved_value' => $achievedVal,
                            'achievement_pct' => $pct,
                            'target_units' => $t->target_units,
                            'achieved_units' => (int) ($ach?->achieved_units ?? 0),
                        ];
                    })->values()->toArray(),
                ];

            case 'tour_plans':
                $month = (int) ($filters['month'] ?? date('n'));
                $year = (int) ($filters['year'] ?? date('Y'));
                $plan = PharmaTourPlan::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->where('plan_month', $month)
                    ->where('plan_year', $year)
                    ->with(['details' => function ($q) use ($filters) {
                        if (!empty($filters['date_from'])) {
                            $q->whereDate('visit_date', '>=', $filters['date_from']);
                        }
                        if (!empty($filters['date_to'])) {
                            $q->whereDate('visit_date', '<=', $filters['date_to']);
                        }
                        $q->orderBy('visit_date');
                    }])
                    ->first();

                return [
                    'entity' => 'tour_plans',
                    'month' => $month,
                    'year' => $year,
                    'status' => $plan?->status ?? 'none',
                    'details' => $plan ? $plan->details->map(fn ($d) => [
                        'visit_date' => optional($d->visit_date)->format('Y-m-d'),
                        'area_name' => $d->area_name,
                        'type' => $d->type,
                        'planned_doctors' => $d->planned_doctors,
                        'notes' => $d->notes,
                    ])->toArray() : [],
                ];

            case 'territories':
                $q = PharmaTerritory::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('is_active', true);
                if ($query !== '') {
                    $q->where(fn ($s) => $s->where('name', 'like', "%{$query}%")->orWhere('code', 'like', "%{$query}%"));
                }
                return ['entity' => 'territories', 'records' => $q->limit($limit)->get(['id', 'name', 'code', 'description'])->toArray()];

            case 'overdue_doctors':
                $days = max((int) ($filters['days_since_last_visit'] ?? 15), 1);
                $cutoff = Carbon::now()->subDays($days)->format('Y-m-d');
                $doctors = PharmaPerson::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('type', 'doctor')
                    ->where('is_active', true)
                    ->when(!empty($filters['category']), fn ($q) => $q->where('category', strtoupper($filters['category'])))
                    ->select('people.*')
                    ->selectSub(function ($sub) use ($userId) {
                        $sub->from('pharma_dcr_doctor_visits as dv')
                            ->join('pharma_dcr as d', 'd.id', '=', 'dv.dcr_id')
                            ->whereColumn('dv.doctor_id', 'people.id')
                            ->where('d.user_id', $userId)
                            ->selectRaw('MAX(d.visit_date)');
                    }, 'last_visit_date')
                    ->get()
                    ->filter(fn ($doc) => empty($doc->last_visit_date) || $doc->last_visit_date < $cutoff)
                    ->sortBy('last_visit_date')
                    ->take($limit);

                return [
                    'entity' => 'overdue_doctors',
                    'threshold_days' => $days,
                    'count' => $doctors->count(),
                    'records' => $doctors->map(fn ($d) => [
                        'id' => $d->id,
                        'name' => $d->name,
                        'category' => $d->category,
                        'city' => $d->city,
                        'place' => $d->place,
                        'last_visit_date' => $d->last_visit_date ?? 'Never visited',
                    ])->values()->toArray(),
                ];

            default:
                return ['error' => "Unknown entity '{$entity}'. Use one of: people, products, dcrs, samples, tour_plans, targets, territories, overdue_doctors."];
        }
    }

    private function crmReport(array $args, int $userId, ?int $companyId): array
    {
        $entity = strtolower(trim($args['entity'] ?? ''));
        $groupBy = $args['group_by'] ?? null;
        $metric = $args['metric'] ?? 'count';
        $dateFrom = $args['date_from'] ?? null;
        $dateTo = $args['date_to'] ?? null;

        switch ($entity) {
            case 'people':
                $q = PharmaPerson::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('is_active', true)
                    ->when(!empty($args['type']), fn ($q) => $q->where('type', strtolower($args['type'])))
                    ->when(!empty($args['city']), fn ($q) => $q->where('city', 'like', '%' . $args['city'] . '%'));

                if (in_array($groupBy, ['type', 'city', 'category'], true)) {
                    return [
                        'entity' => 'people',
                        'group_by' => $groupBy,
                        'rows' => $q->select($groupBy, DB::raw('COUNT(*) as total'))
                            ->groupBy($groupBy)->orderByDesc('total')->limit(25)->get()->toArray(),
                    ];
                }
                return ['entity' => 'people', 'total' => $q->count()];

            case 'products':
                $q = PharmaProduct::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('is_active', true);
                return ['entity' => 'products', 'total' => $q->count()];

            case 'dcrs':
                $q = PharmaDcr::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->when($dateFrom, fn ($q) => $q->whereDate('visit_date', '>=', $dateFrom))
                    ->when($dateTo, fn ($q) => $q->whereDate('visit_date', '<=', $dateTo));

                if ($metric === 'sum_pob') {
                    $dcrIds = $q->pluck('id');
                    $totalPob = PharmaDcrChemistVisit::whereIn('dcr_id', $dcrIds)->sum('order_value');
                    return ['entity' => 'dcrs', 'metric' => 'sum_pob', 'dcr_count' => $dcrIds->count(), 'total_pob' => (float) $totalPob];
                }
                if ($groupBy === 'work_type') {
                    return [
                        'entity' => 'dcrs',
                        'group_by' => 'work_type',
                        'rows' => $q->select('work_type', DB::raw('COUNT(*) as total'), DB::raw('SUM(total_doctors_called) as doctors_called'))
                            ->groupBy('work_type')->get()->toArray(),
                    ];
                }
                return [
                    'entity' => 'dcrs',
                    'total_dcrs' => $q->count(),
                    'total_doctors_called' => (int) (clone $q)->sum('total_doctors_called'),
                    'total_chemists_called' => (int) (clone $q)->sum('total_chemists_called'),
                ];

            case 'samples':
                $q = PharmaSample::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId)
                    ->when($dateFrom, fn ($q) => $q->whereDate('distributed_on', '>=', $dateFrom))
                    ->when($dateTo, fn ($q) => $q->whereDate('distributed_on', '<=', $dateTo));

                if ($groupBy === 'product') {
                    return [
                        'entity' => 'samples',
                        'group_by' => 'product',
                        'rows' => $q->with('product:id,brand_name')
                            ->select('product_id', DB::raw('SUM(quantity) as total_quantity'))
                            ->groupBy('product_id')->get()
                            ->map(fn ($r) => ['product' => $r->product?->brand_name, 'total_quantity' => (int) $r->total_quantity])
                            ->toArray(),
                    ];
                }
                return ['entity' => 'samples', 'total_units' => (int) $q->sum('quantity')];

            case 'targets':
                $q = PharmaTarget::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->where('user_id', $userId);
                return [
                    'entity' => 'targets',
                    'total_target_value' => (float) (clone $q)->sum('target_value'),
                    'total_target_units' => (int) (clone $q)->sum('target_units'),
                ];

            default:
                return ['error' => 'Invalid report entity. Choose one of: people, products, dcrs, samples, targets.'];
        }
    }

    /**
     * Propose a generic CREATE / UPDATE / DELETE action with user confirmation.
     */
    private function crmProposeWrite(array $args, int $userId, ?int $companyId): array
    {
        $operation = strtolower(trim($args['operation'] ?? ''));
        $entity = strtolower(trim($args['entity'] ?? ''));
        $rawData = is_array($args['data'] ?? null) ? $args['data'] : [];

        // Normalize common singular/plural entity aliases from LLMs
        if (in_array($entity, ['doctor', 'doctors', 'chemist', 'chemists', 'person'], true)) {
            if (in_array($entity, ['doctor', 'doctors'], true) && empty($rawData['type'])) {
                $rawData['type'] = 'doctor';
            } elseif (in_array($entity, ['chemist', 'chemists'], true) && empty($rawData['type'])) {
                $rawData['type'] = 'chemist';
            }
            $entity = 'people';
        } elseif ($entity === 'product') {
            $entity = 'products';
        } elseif ($entity === 'territory') {
            $entity = 'territories';
        } elseif ($entity === 'target') {
            $entity = 'targets';
        } elseif ($entity === 'sample') {
            $entity = 'samples';
        }

        $recordId = isset($args['record_id']) ? (int) $args['record_id'] : null;

        if (!in_array($operation, ['create', 'update', 'delete'], true)) {
            return ['result' => ['error' => "Invalid operation '{$operation}'. Must be create, update, or delete."], 'action_data' => null];
        }

        if (!isset(self::CRUD_ALLOWLIST[$entity])) {
            return ['result' => ['error' => "Entity '{$entity}' is not supported for generic CRUD. Use: people, products, territories, targets, samples."], 'action_data' => null];
        }

        $config = self::CRUD_ALLOWLIST[$entity];
        $modelClass = $config['model'];
        $allowedFields = array_flip($config['fields']);
        $cleanData = array_intersect_key($rawData, $allowedFields);

        if ($entity === 'people' && isset($cleanData['type'])) {
            $cleanData['type'] = strtolower(trim($cleanData['type']));
            if (!in_array($cleanData['type'], PharmaPerson::TYPES, true)) {
                $cleanData['type'] = 'other';
            }
        }
        $cleanData = $this->sanitizeNumericFields($entity, $cleanData);

        if ($operation === 'create') {
            foreach ($config['required_create'] as $reqField) {
                if (empty($cleanData[$reqField])) {
                    return ['result' => ['error' => "Missing required field '{$reqField}' to create {$config['label']}."], 'action_data' => null];
                }
            }

            if ($entity === 'people' && empty($cleanData['type'])) {
                $cleanData['type'] = 'doctor';
            }
            if ($entity === 'products' && empty($cleanData['name'])) {
                $cleanData['name'] = $cleanData['brand_name'];
            }

            $summary = ['Action' => "Create {$config['label']}"];
            foreach ($cleanData as $k => $v) {
                if ($v !== null && $v !== '') {
                    $summary[ucwords(str_replace('_', ' ', $k))] = is_array($v) ? json_encode($v) : $v;
                }
            }

            $actionData = [
                'type' => 'generic_crud',
                'requires_confirmation' => true,
                'title' => "Confirm New {$config['label']}" . (!empty($cleanData['name']) ? " ({$cleanData['name']})" : ''),
                'action_label' => "Confirm & Create {$config['label']}",
                'summary' => $summary,
                'payload' => [
                    'operation' => 'create',
                    'entity' => $entity,
                    'data' => $cleanData,
                ],
            ];

            return [
                'result' => [
                    'status' => 'requires_confirmation',
                    'message' => "Create proposal ready for {$config['label']}. Ask the user to click Confirm.",
                    'summary' => $summary,
                ],
                'action_data' => $actionData,
            ];
        }

        // UPDATE or DELETE requires a valid record_id in the user's company
        if (!$recordId) {
            return ['result' => ['error' => "record_id is required for {$operation} on {$entity}. Call crm_search first."], 'action_data' => null];
        }

        $record = $modelClass::query()
            ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
            ->find($recordId);

        if (!$record) {
            return ['result' => ['error' => "{$config['label']} ID {$recordId} not found in your company CRM."], 'action_data' => null];
        }

        $recordLabel = $record->name ?? $record->brand_name ?? "#{$record->id}";

        if ($operation === 'update') {
            if (empty($cleanData)) {
                return ['result' => ['error' => 'No valid editable fields provided in data for update.'], 'action_data' => null];
            }

            $summary = ['Action' => "Update {$config['label']} (#{$record->id} {$recordLabel})"];
            foreach ($cleanData as $k => $v) {
                $old = $record->{$k};
                $oldStr = is_array($old) ? json_encode($old) : (string) ($old ?? 'empty');
                $newStr = is_array($v) ? json_encode($v) : (string) $v;
                $summary[ucwords(str_replace('_', ' ', $k))] = "{$oldStr} → {$newStr}";
            }

            $actionData = [
                'type' => 'generic_crud',
                'requires_confirmation' => true,
                'title' => "Confirm Update: {$recordLabel}",
                'action_label' => 'Confirm & Save Changes',
                'summary' => $summary,
                'payload' => [
                    'operation' => 'update',
                    'entity' => $entity,
                    'record_id' => $record->id,
                    'data' => $cleanData,
                ],
            ];

            return [
                'result' => [
                    'status' => 'requires_confirmation',
                    'message' => "Update proposal ready for {$recordLabel}. Ask the user to confirm.",
                    'summary' => $summary,
                ],
                'action_data' => $actionData,
            ];
        }

        // DELETE proposal
        $summary = [
            'Action' => "Delete {$config['label']}",
            'Record' => "#{$record->id} — {$recordLabel}",
            'Warning' => 'This will remove/deactivate the record from your CRM.',
        ];

        $actionData = [
            'type' => 'generic_crud',
            'requires_confirmation' => true,
            'title' => "Confirm Delete: {$recordLabel}",
            'action_label' => "Confirm Delete {$config['label']}",
            'summary' => $summary,
            'payload' => [
                'operation' => 'delete',
                'entity' => $entity,
                'record_id' => $record->id,
            ],
        ];

        return [
            'result' => [
                'status' => 'requires_confirmation',
                'message' => "Delete proposal ready for {$recordLabel}. Ask the user to confirm.",
                'summary' => $summary,
            ],
            'action_data' => $actionData,
        ];
    }

    private function draftDcrEntry(array $args, ?int $companyId): array
    {
        $doctorId = (int) ($args['doctor_id'] ?? 0);
        $doctor = PharmaPerson::query()
            ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
            ->find($doctorId);

        if (!$doctor) {
            return [
                'result' => ['error' => "Cannot draft DCR: doctor_id {$doctorId} does not exist in people. Call crm_search first, or use crm_propose_write to create the new doctor first."],
                'action_data' => null,
            ];
        }

        $chemist = null;
        if (!empty($args['chemist_id'])) {
            $chemist = PharmaPerson::query()
                ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                ->find((int) $args['chemist_id']);
        }

        $sampleProduct = null;
        if (!empty($args['sample_product_id'])) {
            $sampleProduct = PharmaProduct::query()
                ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                ->find((int) $args['sample_product_id']);
        }

        $visitDate = $args['visit_date'] ?? date('Y-m-d');
        $productsDetailed = $args['products_detailed'] ?? [];
        if (is_string($productsDetailed)) {
            $productsDetailed = [$productsDetailed];
        }

        $payload = [
            'visit_date' => $visitDate,
            'work_type' => $args['work_type'] ?? 'hq',
            'remarks' => $args['remarks'] ?? 'Logged via Pharma AI Agent',
            'doctor_visits' => [
                [
                    'doctor_id' => $doctor->id,
                    'doctor_name' => $doctor->name,
                    'products_detailed' => $productsDetailed,
                    'samples_given' => (int) ($args['samples_given'] ?? 0),
                    'sample_product_id' => $sampleProduct?->id,
                    'remarks' => $args['remarks'] ?? 'Doctor call completed',
                    'next_visit_date' => $args['next_visit_date'] ?? null,
                ],
            ],
            'chemist_visits' => $chemist ? [
                [
                    'chemist_id' => $chemist->id,
                    'chemist_name' => $chemist->name,
                    'pob' => (float) ($args['pob_amount'] ?? 0),
                    'rcpa_brand' => $productsDetailed[0] ?? 'General',
                    'remarks' => $args['remarks'] ?? 'Chemist POB/RCPA',
                ],
            ] : [],
        ];

        $actionData = [
            'type' => 'dcr_entry',
            'requires_confirmation' => true,
            'title' => "Confirm DCR Draft ({$doctor->name})",
            'action_label' => 'Confirm & Save DCR',
            'summary' => [
                'Person' => "{$doctor->name} ({$doctor->type})",
                'Date' => $visitDate,
                'Products' => !empty($productsDetailed) ? implode(', ', $productsDetailed) : 'None specified',
                'Samples' => (int) ($args['samples_given'] ?? 0),
                'Chemist' => $chemist ? "{$chemist->name} (POB: ₹" . ($args['pob_amount'] ?? 0) . ')' : 'None',
            ],
            'payload' => $payload,
        ];

        return [
            'result' => [
                'status' => 'requires_confirmation',
                'message' => 'DCR draft prepared. Ask the user to click "Confirm & Save DCR".',
                'summary' => $actionData['summary'],
            ],
            'action_data' => $actionData,
        ];
    }

    private function scheduleFollowupVisit(array $args, ?int $companyId): array
    {
        $doctorId = (int) ($args['doctor_id'] ?? 0);
        $doctor = PharmaPerson::query()
            ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
            ->find($doctorId);

        if (!$doctor) {
            return [
                'result' => ['error' => "Cannot schedule follow-up: doctor_id {$doctorId} does not exist. Call crm_search first."],
                'action_data' => null,
            ];
        }

        $visitDate = $args['visit_date'] ?? Carbon::tomorrow()->format('Y-m-d');
        $areaName = $args['area_name'] ?? ($doctor->city ?: 'HQ');

        $payload = [
            'doctor_id' => $doctor->id,
            'doctor_name' => $doctor->name,
            'territory_id' => $doctor->territory_id,
            'visit_date' => $visitDate,
            'area_name' => $areaName,
            'notes' => $args['notes'] ?? "Follow-up detailing visit with {$doctor->name}",
        ];

        $actionData = [
            'type' => 'tour_plan_visit',
            'requires_confirmation' => true,
            'title' => "Confirm Follow-up Visit ({$doctor->name})",
            'action_label' => 'Confirm & Add to Tour Plan',
            'summary' => [
                'Person' => $doctor->name,
                'Date' => $visitDate,
                'Area' => $areaName,
                'Notes' => $payload['notes'],
            ],
            'payload' => $payload,
        ];

        return [
            'result' => [
                'status' => 'requires_confirmation',
                'message' => 'Follow-up visit prepared. Ask the user to click "Confirm & Add to Tour Plan".',
                'summary' => $actionData['summary'],
            ],
            'action_data' => $actionData,
        ];
    }

    /**
     * Execute a user-confirmed action safely inside a DB transaction.
     */
    public function executeAction(string $actionType, array $payload, int $userId, ?int $companyId): array
    {
        if ($actionType === 'generic_crud') {
            return DB::transaction(function () use ($payload, $userId, $companyId) {
                $operation = strtolower($payload['operation'] ?? '');
                $entity = strtolower($payload['entity'] ?? '');
                $recordId = isset($payload['record_id']) ? (int) $payload['record_id'] : null;
                $rawData = is_array($payload['data'] ?? null) ? $payload['data'] : [];

                if (!isset(self::CRUD_ALLOWLIST[$entity])) {
                    return ['success' => false, 'message' => 'Unsupported entity for CRUD execution.'];
                }

                $config = self::CRUD_ALLOWLIST[$entity];
                $modelClass = $config['model'];
                $allowedFields = array_flip($config['fields']);
                $cleanData = $this->sanitizeNumericFields($entity, array_intersect_key($rawData, $allowedFields));

                if ($operation === 'create') {
                    $cleanData['company_id'] = $companyId;
                    if (in_array($entity, ['targets', 'samples'], true)) {
                        $cleanData['user_id'] = $userId;
                    }
                    if ($entity === 'targets') {
                        $cleanData['set_by'] = $userId;
                    }
                    $created = $modelClass::create($cleanData);
                    $name = $created->name ?? $created->brand_name ?? "#{$created->id}";

                    return [
                        'success' => true,
                        'message' => "{$config['label']} '{$name}' created in CRM (ID: {$created->id})!",
                        'record_id' => $created->id,
                        'record' => $created,
                    ];
                }

                $record = $modelClass::query()
                    ->when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->findOrFail($recordId);

                $name = $record->name ?? $record->brand_name ?? "#{$record->id}";

                if ($operation === 'update') {
                    $record->update($cleanData);
                    return [
                        'success' => true,
                        'message' => "{$config['label']} '{$name}' updated successfully!",
                        'record_id' => $record->id,
                        'record' => $record,
                    ];
                }

                if ($operation === 'delete') {
                    $record->delete();
                    return [
                        'success' => true,
                        'message' => "{$config['label']} '{$name}' deleted from CRM!",
                        'record_id' => $recordId,
                    ];
                }

                return ['success' => false, 'message' => 'Invalid CRUD operation.'];
            });
        }

        if ($actionType === 'dcr_entry') {
            return DB::transaction(function () use ($payload, $userId, $companyId) {
                $visitDate = $payload['visit_date'] ?? date('Y-m-d');
                $allowedTypes = ['hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training'];
                $rawWorkType = strtolower(str_replace([' ', '-'], '_', $payload['work_type'] ?? 'hq'));
                $workType = in_array($rawWorkType, $allowedTypes, true) ? $rawWorkType : 'hq';

                $dcr = PharmaDcr::firstOrCreate(
                    ['user_id' => $userId, 'visit_date' => $visitDate],
                    [
                        'company_id' => $companyId,
                        'work_type' => $workType,
                        'remarks' => $payload['remarks'] ?? 'Generated by Pharma AI Agent',
                        'is_submitted' => false,
                    ]
                );

                $doctorCount = 0;
                foreach ($payload['doctor_visits'] ?? [] as $dv) {
                    $docId = (int) ($dv['doctor_id'] ?? 0);
                    $doc = PharmaPerson::when($companyId, fn ($q) => $q->where('company_id', $companyId))->find($docId)
                        ?? PharmaPerson::when($companyId, fn ($q) => $q->where('company_id', $companyId))->where('type', 'doctor')->first();
                    if (!$doc) {
                        continue;
                    }

                    PharmaDcrDoctorVisit::create([
                        'dcr_id' => $dcr->id,
                        'doctor_id' => $doc->id,
                        'visit_time' => $dv['visit_time'] ?? date('H:i:s'),
                        'products_detailed' => is_array($dv['products_detailed'] ?? null)
                            ? $dv['products_detailed']
                            : [$dv['products_detailed'] ?? 'General'],
                        'is_new_call' => (bool) ($dv['is_new_call'] ?? false),
                        'feedback' => $dv['remarks'] ?? ($dv['feedback'] ?? 'Doctor committed initial prescriptions.'),
                        'next_action' => !empty($dv['next_visit_date']) ? 'Follow-up on ' . $dv['next_visit_date'] : null,
                    ]);
                    $doctorCount++;

                    if (!empty($dv['samples_given'])) {
                        $prodId = (int) ($dv['sample_product_id'] ?? 0);
                        $product = PharmaProduct::when($companyId, fn ($q) => $q->where('company_id', $companyId))->find($prodId)
                            ?? PharmaProduct::when($companyId, fn ($q) => $q->where('company_id', $companyId))->first();
                        if ($product) {
                            PharmaSample::create([
                                'company_id' => $companyId,
                                'user_id' => $userId,
                                'dcr_id' => $dcr->id,
                                'doctor_id' => $doc->id,
                                'product_id' => $product->id,
                                'quantity' => (int) $dv['samples_given'],
                                'distributed_on' => $visitDate,
                                'notes' => 'AI Assisted DCR Sample',
                            ]);
                        }
                    }
                }

                $chemistCount = 0;
                foreach ($payload['chemist_visits'] ?? [] as $cv) {
                    $chemId = (int) ($cv['chemist_id'] ?? 0);
                    $chem = PharmaPerson::when($companyId, fn ($q) => $q->where('company_id', $companyId))->find($chemId)
                        ?? PharmaPerson::when($companyId, fn ($q) => $q->where('company_id', $companyId))->where('type', 'chemist')->first();
                    if (!$chem) {
                        continue;
                    }

                    PharmaDcrChemistVisit::create([
                        'dcr_id' => $dcr->id,
                        'chemist_id' => $chem->id,
                        'order_value' => (float) ($cv['pob'] ?? ($cv['order_value'] ?? 0)),
                        'products_ordered' => [$cv['rcpa_brand'] ?? 'General'],
                        'notes' => $cv['rcpa_note'] ?? ($cv['remarks'] ?? 'AI Logged Chemist Call'),
                    ]);
                    $chemistCount++;
                }

                $dcr->increment('total_doctors_called', $doctorCount);
                $dcr->increment('total_chemists_called', $chemistCount);

                return [
                    'success' => true,
                    'message' => 'DCR successfully created and saved as Draft in CRM!',
                    'dcr_id' => $dcr->id,
                ];
            });
        }

        if ($actionType === 'tour_plan_visit') {
            return DB::transaction(function () use ($payload, $userId, $companyId) {
                $visitDate = Carbon::parse($payload['visit_date'] ?? date('Y-m-d'));
                $doctor = PharmaPerson::when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->findOrFail((int) ($payload['doctor_id'] ?? 0));

                $plan = PharmaTourPlan::firstOrCreate(
                    [
                        'user_id' => $userId,
                        'plan_month' => $visitDate->month,
                        'plan_year' => $visitDate->year,
                    ],
                    [
                        'company_id' => $companyId,
                        'territory_id' => $doctor->territory_id,
                        'status' => 'draft',
                        'remarks' => 'AI Assisted Tour Plan',
                    ]
                );

                $detail = PharmaTourPlanDetail::where('tour_plan_id', $plan->id)
                    ->whereDate('visit_date', $visitDate->format('Y-m-d'))
                    ->first();

                if ($detail) {
                    $plannedDoctors = $detail->planned_doctors ?? [];
                    if (!in_array($doctor->id, $plannedDoctors, true)) {
                        $plannedDoctors[] = $doctor->id;
                    }
                    $detail->update([
                        'planned_doctors' => $plannedDoctors,
                        'notes' => trim(($detail->notes ? $detail->notes . ' | ' : '') . ($payload['notes'] ?? '')),
                    ]);
                } else {
                    $detail = PharmaTourPlanDetail::create([
                        'tour_plan_id' => $plan->id,
                        'visit_date' => $visitDate->format('Y-m-d'),
                        'territory_id' => $doctor->territory_id,
                        'area_name' => $payload['area_name'] ?? ($doctor->city ?: 'HQ'),
                        'type' => 'hq',
                        'planned_doctors' => [$doctor->id],
                        'planned_chemists' => [],
                        'notes' => $payload['notes'] ?? "Follow-up with {$doctor->name}",
                    ]);
                }

                return [
                    'success' => true,
                    'message' => "Follow-up with {$doctor->name} added to Tour Plan for {$visitDate->format('Y-m-d')}!",
                    'tour_plan_detail_id' => $detail->id,
                ];
            });
        }

        if ($actionType === 'sample_entry') {
            return DB::transaction(function () use ($payload, $userId, $companyId) {
                $doctor = PharmaPerson::when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->findOrFail((int) $payload['doctor_id']);
                $product = PharmaProduct::when($companyId, fn ($q) => $q->where('company_id', $companyId))
                    ->findOrFail((int) $payload['product_id']);

                $sample = PharmaSample::create([
                    'company_id' => $companyId,
                    'user_id' => $userId,
                    'doctor_id' => $doctor->id,
                    'product_id' => $product->id,
                    'quantity' => max((int) ($payload['quantity'] ?? 1), 1),
                    'distributed_on' => $payload['distributed_on'] ?? date('Y-m-d'),
                    'notes' => $payload['notes'] ?? 'Sample logged via Pharma AI Agent',
                ]);

                return [
                    'success' => true,
                    'message' => "Sample entry saved ({$sample->quantity}x {$product->brand_name} for {$doctor->name})!",
                    'sample_id' => $sample->id,
                ];
            });
        }

        return ['success' => false, 'message' => 'Unknown action type'];
    }
}
