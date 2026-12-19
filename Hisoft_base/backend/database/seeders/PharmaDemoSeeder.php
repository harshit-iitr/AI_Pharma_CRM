<?php

namespace Database\Seeders;

use App\Models\Cms\PharmaAchievement;
use App\Models\Cms\PharmaDcr;
use App\Models\Cms\PharmaDcrDoctorVisit;
use App\Models\Cms\PharmaKbChunk;
use App\Models\Cms\PharmaKbDocument;
use App\Models\Cms\PharmaPerson;
use App\Models\Cms\PharmaProduct;
use App\Models\Cms\PharmaTarget;
use App\Models\Cms\PharmaTerritory;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class PharmaDemoSeeder extends Seeder
{
    public function run(): void
    {
        $companyId = 1;
        $userId = 4; // admin (dinfoworld@gmail.com)
        $now = Carbon::now();

        // 1. Territories (Indore Metro = 78% TVA territory)
        $territories = [
            ['name' => 'Indore Metro', 'code' => 'IND-01', 'description' => 'Central Indore & Vijay Nagar Cardiology/General Belt'],
            ['name' => 'Bhopal Central', 'code' => 'BPL-01', 'description' => 'Arera Colony & MP Nagar Specialist Zone'],
            ['name' => 'Ujjain Hub', 'code' => 'UJN-01', 'description' => 'Freeganj & Madhav Nagar Medical Cluster'],
        ];

        $territoryIds = [];
        foreach ($territories as $t) {
            $row = PharmaTerritory::firstOrCreate(
                ['company_id' => $companyId, 'code' => $t['code']],
                ['name' => $t['name'], 'description' => $t['description'], 'mr_user_id' => $userId, 'is_active' => 1]
            );
            $territoryIds[$t['code']] = $row->id;
        }
        $indoreId = $territoryIds['IND-01'];

        // 2. People (including overdue Tier-A Dr. Rajesh Kulkarni)
        $people = [
            ['type' => 'doctor', 'name' => 'Dr. Rajesh Kulkarni', 'category' => 'A', 'speciality_name' => 'Cardiology', 'qualification' => 'MD, DM (Cardio)', 'city' => 'Indore', 'state' => 'MP', 'phone' => '9826011223', 'territory_id' => $indoreId, 'visit_frequency' => 2, 'notes' => 'Tier-A Key Opinion Leader; Schedule H cardiac portfolio'],
            ['type' => 'doctor', 'name' => 'Dr. Meera Nair', 'category' => 'A', 'speciality_name' => 'Neurology', 'qualification' => 'MD, DM (Neuro)', 'city' => 'Indore', 'state' => 'MP', 'phone' => '9826044556', 'territory_id' => $indoreId, 'visit_frequency' => 2, 'notes' => 'Prefers morning detailing slots'],
            ['type' => 'doctor', 'name' => 'Dr. Vikramaditya Deshmukh', 'category' => 'A', 'speciality_name' => 'Diabetology', 'qualification' => 'MD (Med)', 'city' => 'Bhopal', 'state' => 'MP', 'phone' => '9826077889', 'territory_id' => $territoryIds['BPL-01'], 'visit_frequency' => 2, 'notes' => 'High prescriber of Glimep-2'],
            ['type' => 'doctor', 'name' => 'Dr. Sunita Verma', 'category' => 'B', 'speciality_name' => 'Gastroenterology', 'qualification' => 'MD', 'city' => 'Indore', 'state' => 'MP', 'phone' => '9826099112', 'territory_id' => $indoreId, 'visit_frequency' => 1, 'notes' => 'Pantop-DSR regular prescriber'],
            ['type' => 'doctor', 'name' => 'Dr. Harishankar Tiwari', 'category' => 'B', 'speciality_name' => 'General Medicine', 'qualification' => 'MBBS, MD', 'city' => 'Ujjain', 'state' => 'MP', 'phone' => '9826022334', 'territory_id' => $territoryIds['UJN-01'], 'visit_frequency' => 1, 'notes' => 'OPD clinic 5pm-8pm'],
            ['type' => 'chemist', 'name' => 'MedPlus Care Pharmacy', 'category' => 'A', 'city' => 'Indore', 'state' => 'MP', 'phone' => '9893012345', 'territory_id' => $indoreId, 'contact_person' => 'Ramesh Agarwal', 'notes' => 'Primary Schedule H stockist near Bombay Hospital'],
            ['type' => 'chemist', 'name' => 'Lifeline Pharma Distributors', 'category' => 'A', 'city' => 'Indore', 'state' => 'MP', 'phone' => '9893054321', 'territory_id' => $indoreId, 'contact_person' => 'Suresh Patidar', 'notes' => 'Cold-chain & cardiac wholesale'],
            ['type' => 'chemist', 'name' => 'Shree Ganesh Medicals', 'category' => 'B', 'city' => 'Bhopal', 'state' => 'MP', 'phone' => '9893067890', 'territory_id' => $territoryIds['BPL-01'], 'contact_person' => 'Anil Gupta', 'notes' => 'Weekly indent on Tuesdays'],
        ];

        $kulkarniId = null;
        $nairId = null;
        foreach ($people as $p) {
            $person = PharmaPerson::firstOrCreate(
                ['company_id' => $companyId, 'name' => $p['name']],
                $p + ['is_active' => 1]
            );
            if ($p['name'] === 'Dr. Rajesh Kulkarni') $kulkarniId = $person->id;
            if ($p['name'] === 'Dr. Meera Nair') $nairId = $person->id;
        }

        // 3. Products (Schedule H + General)
        $products = [
            ['name' => 'Cardiovas-40', 'brand_name' => 'Cardiovas-40', 'generic_name' => 'Telmisartan 40mg', 'composition' => 'Telmisartan IP 40mg (Schedule H)', 'pack_size' => '10x10 Tablets', 'mrp' => 145.00, 'ptr' => 102.00, 'pts' => 92.00, 'unit' => 'Strip', 'is_sample' => 1],
            ['name' => 'Neurocalm-10', 'brand_name' => 'Neurocalm-10', 'generic_name' => 'Escitalopram 10mg', 'composition' => 'Escitalopram Oxalate 10mg (Schedule H)', 'pack_size' => '10x10 Tablets', 'mrp' => 168.00, 'ptr' => 118.00, 'pts' => 106.00, 'unit' => 'Strip', 'is_sample' => 1],
            ['name' => 'Amoxiclave-625', 'brand_name' => 'Amoxiclave-625', 'generic_name' => 'Amoxicillin + Clavulanic Acid', 'composition' => 'Amoxicillin 500mg + Clavulanate 125mg (Schedule H)', 'pack_size' => '10x6 Tablets', 'mrp' => 210.00, 'ptr' => 148.00, 'pts' => 132.00, 'unit' => 'Strip', 'is_sample' => 1],
            ['name' => 'Glimep-2', 'brand_name' => 'Glimep-2', 'generic_name' => 'Glimepiride 2mg', 'composition' => 'Glimepiride IP 2mg (Schedule H)', 'pack_size' => '10x15 Tablets', 'mrp' => 132.00, 'ptr' => 94.00, 'pts' => 84.00, 'unit' => 'Strip', 'is_sample' => 1],
            ['name' => 'Pantop-DSR', 'brand_name' => 'Pantop-DSR', 'generic_name' => 'Pantoprazole 40mg + Domperidone 30mg', 'composition' => 'Pantoprazole EC + Domperidone SR', 'pack_size' => '10x10 Capsules', 'mrp' => 118.00, 'ptr' => 82.00, 'pts' => 74.00, 'unit' => 'Strip', 'is_sample' => 1],
        ];
        foreach ($products as $prod) {
            PharmaProduct::firstOrCreate(
                ['company_id' => $companyId, 'brand_name' => $prod['brand_name']],
                $prod + ['is_active' => 1]
            );
        }

        // 4. Targets & Achievements (78% TVA on Indore Metro)
        $month = (int) $now->format('n');
        $year = (int) $now->format('Y');
        PharmaTarget::updateOrCreate(
            ['company_id' => $companyId, 'user_id' => $userId, 'territory_id' => $indoreId, 'target_month' => $month, 'target_year' => $year, 'period_type' => 'monthly'],
            ['target_value' => 1000000.00, 'target_units' => 8500, 'notes' => 'Indore Metro Monthly Target']
        );
        PharmaAchievement::updateOrCreate(
            ['company_id' => $companyId, 'user_id' => $userId, 'territory_id' => $indoreId, 'period_month' => $month, 'period_year' => $year],
            ['achieved_value' => 780000.00, 'achieved_units' => 6630, 'growth_pct' => 11.40]
        );

        // 5. DCRs: Dr. Kulkarni visited 19 days ago (overdue Tier-A!), Dr. Nair visited today
        $oldDate = $now->copy()->subDays(19)->toDateString();
        $oldDcr = PharmaDcr::firstOrCreate(
            ['company_id' => $companyId, 'user_id' => $userId, 'visit_date' => $oldDate],
            ['territory_id' => $indoreId, 'work_type' => 'hq', 'total_doctors_called' => 1, 'total_chemists_called' => 1, 'remarks' => 'Routine Indore Metro call', 'is_submitted' => 1, 'submitted_at' => $now->copy()->subDays(19)]
        );
        if ($kulkarniId) {
            PharmaDcrDoctorVisit::firstOrCreate(
                ['dcr_id' => $oldDcr->id, 'doctor_id' => $kulkarniId],
                ['visit_time' => '11:30:00', 'products_detailed' => 'Cardiovas-40', 'feedback' => 'Requested clinical trial summary', 'next_action' => 'Follow up within 14 days']
            );
        }

        $todayDate = $now->toDateString();
        $todayDcr = PharmaDcr::firstOrCreate(
            ['company_id' => $companyId, 'user_id' => $userId, 'visit_date' => $todayDate],
            ['territory_id' => $indoreId, 'work_type' => 'hq', 'total_doctors_called' => 1, 'total_chemists_called' => 0, 'remarks' => 'Morning neurology visit', 'is_submitted' => 1, 'submitted_at' => $now]
        );
        if ($nairId) {
            PharmaDcrDoctorVisit::firstOrCreate(
                ['dcr_id' => $todayDcr->id, 'doctor_id' => $nairId],
                ['visit_time' => '10:15:00', 'products_detailed' => 'Neurocalm-10', 'feedback' => 'Positive response on titration pack', 'next_action' => 'Share PDF monograph']
            );
        }

        // 6. Company Rules & Schedule H SOP in RAG Knowledge Base
        $doc = PharmaKbDocument::firstOrCreate(
            ['company_id' => $companyId, 'title' => 'Hyper Info Soft Pharma — Field SOP & Schedule H Policy (HIS-POL-2026)'],
            ['created_by' => $userId, 'category' => 'company_policy', 'source_type' => 'policy', 'file_name' => 'HIS-PHARMA-SOP-2026.md', 'chunk_count' => 3, 'status' => 'indexed']
        );

        $chunks = [
            "IDENTITY & SYSTEM GOVERNANCE (HIS-POL-2026 §1): You are Hyper Info Soft Pharma AI, the official pharmaceutical field-force copilot for Hyper Info Soft Pharma. Never claim to be Gemini, Gemma, or a third-party model. All CRM writes require explicit user approval via inline confirmation cards.",
            "SCHEDULE H SAMPLE DISTRIBUTION POLICY (HIS-POL-2026 §4.2): Maximum 4 free sample units per Tier-A specialist doctor per call, and maximum 2 sample units per Tier-B doctor per call for Schedule H formulations (Cardiovas-40, Neurocalm-10, Amoxiclave-625, Glimep-2). Every sample distribution must log batch/lot number, expiry date, and doctor acknowledgement in the DCR.",
            "TIER-A VISIT CADENCE & TVA ESCALATION (HIS-POL-2026 §5.1): Tier-A doctors must be visited at least once every 14 days. Any Tier-A doctor unvisited for 15+ days is flagged Overdue in Warm Amber. Territories below 85% monthly Target vs. Achievement (TVA) require weekly ASM review and prioritized Tier-A follow-ups.",
        ];

        foreach ($chunks as $idx => $content) {
            PharmaKbChunk::updateOrCreate(
                ['document_id' => $doc->id, 'chunk_index' => $idx],
                ['company_id' => $companyId, 'content' => $content]
            );
        }
    }
}
