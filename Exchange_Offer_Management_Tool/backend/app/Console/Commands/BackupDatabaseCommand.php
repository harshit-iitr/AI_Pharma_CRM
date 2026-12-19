<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class BackupDatabaseCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'db:backup';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Trigger automated Microsoft SQL Server database backup for SharingMarketplaceDB';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $backupScript = base_path('..\\scripts\\backup_database.bat');

        if (!file_exists($backupScript)) {
            $this->error("Backup script not found at {$backupScript}");
            return Command::FAILURE;
        }

        $this->info('Starting automated SQL Server database backup...');
        $output = shell_exec(escapeshellcmd($backupScript) . ' 2>&1');
        $this->line($output);

        if (str_contains($output, 'Database backup succeeded')) {
            $this->info('Automated database backup completed successfully.');
            return Command::SUCCESS;
        }

        $this->error('Database backup encountered an issue.');
        return Command::FAILURE;
    }
}
