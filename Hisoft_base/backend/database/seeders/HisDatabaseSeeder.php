<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HisDatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Delete existing records to make it clean
        DB::table('chat_messages')->delete();
        DB::table('time_logs')->delete();
        DB::table('tasks')->delete();
        DB::table('projects')->delete();

        // Projects
        $garmentId = DB::table('projects')->insertGetId([
            'name' => 'Garment ERP Production',
            'description' => 'Garment and textile supply chain, lot stitching tracking, and export orders.',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $pharmaId = DB::table('projects')->insertGetId([
            'name' => 'Pharma Stock Delivery',
            'description' => 'Pharmaceutical inventory control, cold chain batch logistics, and compliance checks.',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $logisticsId = DB::table('projects')->insertGetId([
            'name' => 'Logistics dispatch board',
            'description' => 'Fleet operations, GPS driver dispatch maps, and routes optimization schedules.',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // Tasks
        DB::table('tasks')->insert([
            [
                'project_id' => $garmentId,
                'title' => 'Integrate Barcode Scanning Engine',
                'stage' => 'todo',
                'tag' => 'ERP',
                'tag_class' => 'tag-blue',
                'assignee' => 'Mohit',
                'date' => 'Jul 28',
                'milestone' => 'Milestone 1: ERP Engine V1',
                'task_list' => 'Barcode Integration',
                'priority' => 'High',
                'start_date' => '2026-07-22',
                'end_date' => '2026-07-28',
                'progress' => 0,
                'billable' => true,
                'custom_field' => 'ERP barcode lot config',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $garmentId,
                'title' => 'Finalize Garment Stitching Workflow',
                'stage' => 'progress',
                'tag' => 'Garment',
                'tag_class' => 'tag-red',
                'assignee' => 'Rajesh',
                'date' => 'Jul 25',
                'milestone' => 'Milestone 2: Stitching Assembly Flow',
                'task_list' => 'Workflow Design',
                'priority' => 'Medium',
                'start_date' => '2026-07-20',
                'end_date' => '2026-07-25',
                'progress' => 45,
                'billable' => true,
                'custom_field' => 'Stitching Workflow template',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $garmentId,
                'title' => 'Quality Audit on Stitching Lots',
                'stage' => 'todo',
                'tag' => 'QA',
                'tag_class' => 'tag-red',
                'assignee' => 'Rajesh',
                'date' => 'Jul 29',
                'milestone' => 'Milestone 3: Compliance & QA',
                'task_list' => 'Quality Audits',
                'priority' => 'High',
                'start_date' => '2026-07-25',
                'end_date' => '2026-07-29',
                'progress' => 15,
                'billable' => false,
                'custom_field' => 'QA stitching verification logs',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $pharmaId,
                'title' => 'Setup Drug Batch Expiry Tracker',
                'stage' => 'progress',
                'tag' => 'Pharma',
                'tag_class' => 'tag-green',
                'assignee' => 'Anjali',
                'date' => 'Jul 26',
                'milestone' => 'Milestone 1: Cold Chain Integration',
                'task_list' => 'Compliance Trackers',
                'priority' => 'High',
                'start_date' => '2026-07-20',
                'end_date' => '2026-07-26',
                'progress' => 60,
                'billable' => true,
                'custom_field' => 'Drug batch expiry notification triggers',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $pharmaId,
                'title' => 'Draft Cold Chain Logistics Rules',
                'stage' => 'todo',
                'tag' => 'Compliance',
                'tag_class' => 'tag-green',
                'assignee' => 'Anjali',
                'date' => 'Jul 30',
                'milestone' => 'Milestone 2: Compliance Certification',
                'task_list' => 'Logistics Audits',
                'priority' => 'Medium',
                'start_date' => '2026-07-24',
                'end_date' => '2026-07-30',
                'progress' => 5,
                'billable' => true,
                'custom_field' => 'Cold chain compliance rule specs',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $logisticsId,
                'title' => 'Implement GPS Cab Dispatch API',
                'stage' => 'done',
                'tag' => 'Logistics',
                'tag_class' => 'tag-blue',
                'assignee' => 'Vikram',
                'date' => 'Jul 20',
                'milestone' => 'Milestone 1: Fleet Integrations',
                'task_list' => 'GPS Dispatch Engine',
                'priority' => 'High',
                'start_date' => '2026-07-15',
                'end_date' => '2026-07-20',
                'progress' => 100,
                'billable' => true,
                'custom_field' => 'Cab dispatch route triggers API',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        // Time logs
        DB::table('time_logs')->insert([
            [
                'project_id' => $garmentId,
                'task' => 'Garment Cost Analysis Reporting',
                'date' => 'Today',
                'duration' => '02:45:00',
                'billable' => 'Yes',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $pharmaId,
                'task' => 'Pharma Inventory API Debugging',
                'date' => 'Yesterday',
                'duration' => '04:12:00',
                'billable' => 'Yes',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $logisticsId,
                'task' => 'Logistics Route Opt Planning',
                'date' => '21 Jul 2026',
                'duration' => '01:30:00',
                'billable' => 'No',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        // Chat messages
        DB::table('chat_messages')->insert([
            [
                'project_id' => $garmentId,
                'sender' => 'Rajesh (Garment PM)',
                'time' => '11:30 AM',
                'message' => 'Hello team, the garment ERP barcode designs are ready. Let me upload the PDF spec.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $pharmaId,
                'sender' => 'Anjali (QA Lead)',
                'time' => '11:32 AM',
                'message' => 'Perfect Rajesh! Let me run the batch safety regression tests for Pharma module in parallel.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'project_id' => $logisticsId,
                'sender' => 'Vikram (Logistics Architect)',
                'time' => '11:45 AM',
                'message' => 'Live GPS dispatch map component is deployed and successfully passing tests. Ready for merge.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

