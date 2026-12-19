<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PharmaPrompt;

class PharmaPromptsSeeder extends Seeder
{
    public function run(): void
    {
        $prompts = [
            // ── Detailing & Objection Handling ──
            [
                'category' => 'detailing',
                'title' => 'Cardiology Detailing Pitch with Clinical Evidence',
                'description' => 'Generates a 90-second evidence-based detailing pitch for a Cardiologist tailored to drug benefits and trial endpoints.',
                'prompt_text' => 'Generate a concise 90-second scientific detailing pitch for Dr. {{doctor_name}} (Speciality: {{speciality}}) for our product {{product}}. Focus on rapid onset of action, low adverse event profile, and compare favorably against competitor generic alternatives. End with a clear call-to-action asking for initial patient trials.',
                'target_role' => 'mr',
                'suggested_action' => 'detailing_pitch',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Arun Sharma'],
                    ['name' => 'speciality', 'label' => 'Speciality', 'placeholder' => 'Cardiology'],
                    ['name' => 'product', 'label' => 'Product / Brand', 'placeholder' => 'Cardio-50']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'cardiology,detailing,pitch,evidence'
            ],
            [
                'category' => 'detailing',
                'title' => 'Handling Doctor Price vs Generic Objection',
                'description' => 'Polite, persuasive response script when a doctor questions product pricing against low-cost generics.',
                'prompt_text' => 'Dr. {{doctor_name}} commented: "{{product}} is priced 20% higher than local generics in the market." Draft a polite, scientifically grounded objection handling script emphasizing bioequivalence consistency, US-FDA/WHO GMP manufacturing standards, blister packaging stability, and patient compliance assurance.',
                'target_role' => 'mr',
                'suggested_action' => 'objection_handling',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Neha Patel'],
                    ['name' => 'product', 'label' => 'Product / Brand', 'placeholder' => 'Glyco-Met SR']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'objection,pricing,generic,compliance'
            ],
            [
                'category' => 'detailing',
                'title' => 'Diabetology Synergistic Combination Pitch',
                'description' => 'Explains the dual mechanism of action for oral anti-diabetic fixed-dose combinations.',
                'prompt_text' => 'Draft a structured detailing presentation for {{product}} for Dr. {{doctor_name}} targeting uncontrolled Type 2 Diabetic patients with HbA1c > 8.5%. Detail the complementary MoA, glycemic variability reduction, and zero hypoglycemia risk.',
                'target_role' => 'mr',
                'suggested_action' => 'detailing_pitch',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Rajesh Verma'],
                    ['name' => 'product', 'label' => 'Product / Brand', 'placeholder' => 'Glyco-Met SR']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'diabetology,synergy,moa,hba1c'
            ],
            [
                'category' => 'detailing',
                'title' => 'Pediatric Suspension Palatability & Adherence',
                'description' => 'Highlights child compliance, taste masking, and suspension stability for pediatricians.',
                'prompt_text' => 'Formulate a 1-minute engaging pitch for Dr. {{doctor_name}} (Pediatrician) highlighting {{product}} suspension: delicious strawberry taste masking bitter API, stable suspension without clumping, and graduated safety measuring dropper for exact dosing.',
                'target_role' => 'mr',
                'suggested_action' => 'detailing_pitch',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Ananya Sen'],
                    ['name' => 'product', 'label' => 'Product / Brand', 'placeholder' => 'Cefi-O 200']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'pediatric,palatability,compliance,suspension'
            ],
            [
                'category' => 'detailing',
                'title' => 'GI Reflux & Mucosal Protection Pitch',
                'description' => 'Detailing script for Gastroenterologists on dual acid suppression and prokinetic motility.',
                'prompt_text' => 'Create a 60-second detailing script for Dr. {{doctor_name}} for {{product}} (PPI + Prokinetic). Focus on sustained 24-hour intragastric pH control, relief from nighttime acid breakthrough, and rapid symptom clearance in GERD.',
                'target_role' => 'mr',
                'suggested_action' => 'detailing_pitch',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Arun Sharma'],
                    ['name' => 'product', 'label' => 'Product / Brand', 'placeholder' => 'Pan-DSR']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'gastro,gerd,ppi,motility'
            ],

            // ── DCR Quick-Entry & Speech/Text Parsing ──
            [
                'category' => 'dcr',
                'title' => 'Spoken Field Note to Structured DCR Record',
                'description' => 'Converts raw conversational or dictation notes into a structured DCR with visits, samples, and chemist feedback.',
                'prompt_text' => 'Parse the following MR field notes into a clean, structured JSON DCR entry with doctor_visits (doctor_id/name, products_detailed, samples_given, pob, remarks), chemist_visits (chemist_name, rcpa_brand, pob), and next follow-up dates: \n\n"{{field_note}}"',
                'target_role' => 'all',
                'suggested_action' => 'parse_dcr',
                'variables' => [
                    ['name' => 'field_note', 'label' => 'Field Voice / Text Note', 'placeholder' => 'Met Dr Arun Sharma at 11am, detailed Cardio-50, gave 2 sample strips, promised 10 patient prescriptions this week. Then visited Apollo Pharmacy nearby, booked 15 boxes POB.']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'dcr,voice,dictation,parsing,automation'
            ],
            [
                'category' => 'dcr',
                'title' => 'Daily Call Activity Executive Recap for ASM',
                'description' => 'Creates a professional 3-bullet daily summary of field calls ready to send to manager.',
                'prompt_text' => 'Synthesize my logged doctor calls for today in territory {{territory_name}}. Summarize total doctors met (Core vs Non-core), focus brands detailed ({{product}}), total chemist POB collected, and list top 2 action items for tomorrow.',
                'target_role' => 'mr',
                'suggested_action' => 'dcr_summary',
                'variables' => [
                    ['name' => 'territory_name', 'label' => 'Territory', 'placeholder' => 'South Delhi'],
                    ['name' => 'product', 'label' => 'Focus Brand', 'placeholder' => 'Cardio-50']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'dcr,summary,manager,asm,reporting'
            ],
            [
                'category' => 'dcr',
                'title' => 'Doctor Post-Call Approved Follow-up Note',
                'description' => 'Generates a compliant post-visit doctor reminder and literature summary.',
                'prompt_text' => 'Draft a respectful, compliant post-call WhatsApp / Email thank you message for Dr. {{doctor_name}} following today\'s call on {{product}}. Summarize the key clinical study highlight discussed and include an invite for the upcoming CME webinar.',
                'target_role' => 'mr',
                'suggested_action' => 'generate_followup',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Arun Sharma'],
                    ['name' => 'product', 'label' => 'Product Discussed', 'placeholder' => 'Cardio-50']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'followup,whatsapp,cme,doctor_relation'
            ],

            // ── Tour Planning & Route Optimization ──
            [
                'category' => 'tour_plan',
                'title' => 'Weekly Tour Plan Beat Route Optimizer',
                'description' => 'Optimizes a 6-day monthly tour plan beat to ensure proper call frequency and minimal travel zig-zag.',
                'prompt_text' => 'Generate an optimized weekly tour plan for {{territory_name}} ensuring: 12 Category-A doctors receive their mandated fortnightly visit, 8 Category-B doctors are visited, and 10 linked high-volume retail chemists are covered. Group visits by clinic clusters to minimize commute time.',
                'target_role' => 'mr',
                'suggested_action' => 'plan_route',
                'variables' => [
                    ['name' => 'territory_name', 'label' => 'Territory Name', 'placeholder' => 'South Delhi']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'tourplan,beat,route,coverage,optimization'
            ],
            [
                'category' => 'tour_plan',
                'title' => 'Joint Field Work Itinerary with Manager',
                'description' => 'Plans a high-impact 2-day joint work schedule with ASM/RM targeting high-potential switchers.',
                'prompt_text' => 'Construct a 2-day joint fieldwork plan for MR and ASM in {{territory_name}}. Focus specifically on high-potential doctors who currently prescribe competitor brands for {{product}}, with pre-call objectives, clinical objections anticipated, and chemist verification stops.',
                'target_role' => 'asm',
                'suggested_action' => 'joint_work_plan',
                'variables' => [
                    ['name' => 'territory_name', 'label' => 'Territory', 'placeholder' => 'South Delhi'],
                    ['name' => 'product', 'label' => 'Focus Brand', 'placeholder' => 'Glyco-Met SR']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'joint_work,asm,coaching,field'
            ],

            // ── Target & TVA Gap Analysis ──
            [
                'category' => 'tva',
                'title' => 'Monthly TVA Shortfall Diagnostic & Recovery',
                'description' => 'Computes target gap, remaining daily run-rate, and provides 3 concrete recovery tactics.',
                'prompt_text' => 'My monthly sales target is ₹{{monthly_target}} and current achievement stands at ₹{{current_achievement}} with {{days_left}} billing days remaining. Perform a TVA diagnostic: calculate required daily secondary run rate, deficit gap %, and recommend a 3-step liquidation strategy across top prescribing doctors and stockists.',
                'target_role' => 'all',
                'suggested_action' => 'tva_analysis',
                'variables' => [
                    ['name' => 'monthly_target', 'label' => 'Monthly Target (₹)', 'placeholder' => '250000'],
                    ['name' => 'current_achievement', 'label' => 'Current Achievement (₹)', 'placeholder' => '175000'],
                    ['name' => 'days_left', 'label' => 'Days Left in Month', 'placeholder' => '8']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'tva,targets,gap,runrate,secondary_sales'
            ],
            [
                'category' => 'tva',
                'title' => 'Lagging Focus Brand Revival Strategy',
                'description' => 'Pinpoints reasons for a slow-moving product and generates prescriber targeting tactics.',
                'prompt_text' => 'Our brand {{product}} is lagging at only 58% of target in territory {{territory_name}}. Formulate a targeted push strategy: identify physician types most likely to prescribe, design a promotional reminder blitz, and propose a chemist stocking incentive.',
                'target_role' => 'all',
                'suggested_action' => 'brand_revival',
                'variables' => [
                    ['name' => 'product', 'label' => 'Product Name', 'placeholder' => 'Cefi-O 200'],
                    ['name' => 'territory_name', 'label' => 'Territory', 'placeholder' => 'South Delhi']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'lagging,focus_brand,revival,sales_push'
            ],

            // ── Chemist RCPA & Competitor Intel ──
            [
                'category' => 'rcpa',
                'title' => 'Retail Chemist Prescription Audit (RCPA) Conversion',
                'description' => 'Analyzes competitor prescription volume at a chemist and creates a doctor conversion plan.',
                'prompt_text' => 'At {{chemist_name}}, Dr. {{doctor_name}} writes 50 prescriptions/month for competitor brand {{competitor_brand}} versus only 10 for our {{product}}. Formulate an RCPA-driven strategy to switch 20 prescriptions: what specific clinical differentiator, trial pack strategy, or chemist margin should we leverage?',
                'target_role' => 'mr',
                'suggested_action' => 'rcpa_strategy',
                'variables' => [
                    ['name' => 'chemist_name', 'label' => 'Chemist Name', 'placeholder' => 'Apollo Pharmacy'],
                    ['name' => 'doctor_name', 'label' => 'Prescribing Doctor', 'placeholder' => 'Dr. Arun Sharma'],
                    ['name' => 'competitor_brand', 'label' => 'Competitor Brand', 'placeholder' => 'Atorva 20 (Zydus)'],
                    ['name' => 'product', 'label' => 'Our Brand', 'placeholder' => 'Cardio-50']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'rcpa,chemist,audit,conversion,competitor'
            ],
            [
                'category' => 'rcpa',
                'title' => 'Countering Competitor Trade Scheme / Discount',
                'description' => 'How to safeguard brand prescriptions when competitor offers heavy retailer bonus schemes.',
                'prompt_text' => 'Chemist {{chemist_name}} reports that a competitor brand has rolled out a 10+3 trade scheme and is substituting our {{product}} at the counter. Provide a counter-action plan: doctor prescription pull generation, chemist compliance check, and legal trade margin talking points.',
                'target_role' => 'all',
                'suggested_action' => 'counter_scheme',
                'variables' => [
                    ['name' => 'chemist_name', 'label' => 'Chemist Name', 'placeholder' => 'Sanjivani Medicos'],
                    ['name' => 'product', 'label' => 'Our Brand', 'placeholder' => 'Pan-DSR']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'trade_scheme,discount,substitution,margin'
            ],

            // ── ASM/RM Coaching & Leadership ──
            [
                'category' => 'coaching',
                'title' => 'ASM 1-on-1 Field Coaching Note for MR',
                'description' => 'Constructive feedback following a joint field work session focusing on detailing skills.',
                'prompt_text' => 'Draft a constructive, motivational field appraisal feedback for MR {{mr_name}} in territory {{territory_name}} after 1 full day of joint fieldwork. Note strong doctor rapport, but guide them on improving call closure, securing specific quantity commitments, and conducting RCPA at linked retail stores.',
                'target_role' => 'asm',
                'suggested_action' => 'coaching_feedback',
                'variables' => [
                    ['name' => 'mr_name', 'label' => 'Medical Representative', 'placeholder' => 'Rahul Verma'],
                    ['name' => 'territory_name', 'label' => 'Territory', 'placeholder' => 'South Delhi']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'coaching,asm,feedback,mentorship,skills'
            ],
            [
                'category' => 'coaching',
                'title' => 'Quarterly Territory Performance Review Agenda',
                'description' => 'Structured 5-point meeting agenda to review MR performance, doctor call average, and brand targets.',
                'prompt_text' => 'Create a professional quarterly business review (QBR) agenda for territory {{territory_name}}. Cover: Call average & coverage compliance, core doctor ROI, primary vs secondary sales ratio, expired goods reconciliation, and next quarter target commitments.',
                'target_role' => 'rm',
                'suggested_action' => 'review_agenda',
                'variables' => [
                    ['name' => 'territory_name', 'label' => 'Territory', 'placeholder' => 'North Region']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'qbr,review,leadership,kpi,territory'
            ],

            // ── Smart CRM Queries & Insights ──
            [
                'category' => 'query',
                'title' => 'Audit Unvisited Category-A Doctors this Month',
                'description' => 'Queries the database to pinpoint high-value doctors missing mandated call frequency.',
                'prompt_text' => 'Examine the CRM database and report all Category A and B doctors in {{territory_name}} who have not been visited in the last 14 days, along with their primary prescribed speciality and contact details.',
                'target_role' => 'all',
                'suggested_action' => 'crm_query',
                'variables' => [
                    ['name' => 'territory_name', 'label' => 'Territory', 'placeholder' => 'South Delhi']
                ],
                'is_system' => true,
                'is_favorite' => true,
                'tags' => 'query,audit,unvisited,coverage,compliance'
            ],
            [
                'category' => 'query',
                'title' => 'Doctor Profiling & Tiering Summary',
                'description' => 'Summarizes doctor prescribing potential, visit history, and sample engagement.',
                'prompt_text' => 'Retrieve the full 360-degree CRM profile for Dr. {{doctor_name}}: including registered speciality, category tier, clinic timings, historical products detailed, and sample strips provided to date.',
                'target_role' => 'all',
                'suggested_action' => 'doctor_profile',
                'variables' => [
                    ['name' => 'doctor_name', 'label' => 'Doctor Name', 'placeholder' => 'Dr. Arun Sharma']
                ],
                'is_system' => true,
                'is_favorite' => false,
                'tags' => 'doctor,profile,history,samples,tier'
            ]
        ];

        foreach ($prompts as $p) {
            PharmaPrompt::updateOrCreate(
                ['title' => $p['title']],
                $p
            );
        }
    }
}
