<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function getStats()
    {
        // In a real scenario, this would aggregate data from Invoices, Tasks, etc.
        // For now, we return dynamic structured data for the frontend charts.
        $revenueData = [
            ['name' => 'Jan', 'revenue' => 42000, 'cost' => 24000],
            ['name' => 'Feb', 'revenue' => 53000, 'cost' => 28000],
            ['name' => 'Mar', 'revenue' => 61000, 'cost' => 31000],
            ['name' => 'Apr', 'revenue' => 58000, 'cost' => 29000],
            ['name' => 'May', 'revenue' => 69000, 'cost' => 34000],
            ['name' => 'Jun', 'revenue' => 75000, 'cost' => 36000],
        ];

        $activityData = [
            ['name' => 'Week 1', 'tasks' => 32],
            ['name' => 'Week 2', 'tasks' => 48],
            ['name' => 'Week 3', 'tasks' => 41],
            ['name' => 'Week 4', 'tasks' => 56],
        ];

        return response()->json([
            'revenueData' => $revenueData,
            'activityData' => $activityData,
            'total_users' => \App\Models\HisUser::count(),
            'total_projects' => \App\Models\Project::count()
        ]);
    }
}
