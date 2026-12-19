<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class BackupMSSQLCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'db:backup-mssql {--cleanup : Remove backups older than 7 days}';

    protected $description = 'Take an instantaneous full native snapshot backup of Microsoft SQL Server SharingMarketplaceDB (.bak)';

    public function handle(): int
    {
        $this->info('Initializing Microsoft SQL Server database backup...');

        $backupsDir = str_replace(['/', '\\'], DIRECTORY_SEPARATOR, storage_path('app/backups'));
        if (!file_exists($backupsDir)) {
            mkdir($backupsDir, 0755, true);
        }

        $dbName = \Illuminate\Support\Facades\DB::getDatabaseName();
        $filename = $dbName . '_' . date('Ymd_His') . '.bak';
        $fullPath = $backupsDir . DIRECTORY_SEPARATOR . $filename;

        $startTime = microtime(true);
        $cmd = "sqlcmd -S \"localhost\\SQLEXPRESS\" -E -C -Q \"BACKUP DATABASE [{$dbName}] TO DISK = '{$fullPath}' WITH FORMAT, INIT;\"";
        $output = shell_exec($cmd);
        $duration = round(microtime(true) - $startTime, 2);

        clearstatcache(true, $fullPath);
        if (file_exists($fullPath)) {
            $sizeMb = round(filesize($fullPath) / 1024 / 1024, 2);
            $this->info("✓ Full backup generated successfully in {$duration}s!");
            $this->line("  File: <comment>{$filename}</comment>");
            $this->line("  Size: <comment>{$sizeMb} MB</comment>");
            $this->line("  Path: <comment>{$fullPath}</comment>");

            \App\Services\AuditService::log('DATABASE_BACKUP_CLI_CREATED', 'Database', 1, [
                'filename' => $filename,
                'size_mb' => $sizeMb,
                'duration_seconds' => $duration,
            ], 1);

            return Command::SUCCESS;
        } else {
            $this->error('Failed to create backup file. Output: ' . $output);
            return Command::FAILURE;
        }
    }
}
