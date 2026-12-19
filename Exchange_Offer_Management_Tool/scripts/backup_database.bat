@echo off
setlocal EnableDelayedExpansion

:: -------------------------------------------------------------
:: HiSoft Exchange & Sharing Marketplace - Automated MSSQL Backup
:: Database: SharingMarketplaceDB
:: Instance: localhost\SQLEXPRESS (Windows Authentication)
:: -------------------------------------------------------------

set "BACKUP_DIR=C:\xampp\htdocs\Hisoft\backups"
set "LOG_FILE=%BACKUP_DIR%\backup_log.txt"

if not exist "%BACKUP_DIR%" (
    mkdir "%BACKUP_DIR%"
)

:: Build safe timestamp YYYYMMDD_HHMMSS
for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /value 2^>nul') do if not "%%I"=="" set "DATETIME=%%I"
if not defined DATETIME (
    set "STAMP=%DATE:~10,4%%DATE:~4,2%%DATE:~7,2%_%TIME:~0,2%%TIME:~3,2%%TIME:~6,2%"
    set "STAMP=!STAMP: =0!"
) else (
    set "STAMP=%DATETIME:~0,8%_%DATETIME:~8,6%"
)

set "BAK_FILE=%BACKUP_DIR%\SharingMarketplaceDB_%STAMP%.bak"

echo [%DATE% %TIME%] Starting automated MSSQL backup... >> "%LOG_FILE%"
echo [%DATE% %TIME%] Target: %BAK_FILE% >> "%LOG_FILE%"

:: Run SQL Server native backup via sqlcmd
sqlcmd -S "localhost\SQLEXPRESS" -E -C -Q "BACKUP DATABASE SharingMarketplaceDB TO DISK = N'%BAK_FILE%' WITH FORMAT, MEDIANAME = 'MSSQL_AUTO_BACKUP', NAME = 'Full Backup of SharingMarketplaceDB (%STAMP%)';" >> "%LOG_FILE%" 2>&1

if %ERRORLEVEL% EQU 0 (
    echo [%DATE% %TIME%] SUCCESS: Database backup created successfully at %BAK_FILE% >> "%LOG_FILE%"
    echo Database backup succeeded: %BAK_FILE%
) else (
    echo [%DATE% %TIME%] ERROR: Database backup failed with exit code %ERRORLEVEL% >> "%LOG_FILE%"
    echo Database backup failed. Check log: %LOG_FILE%
    exit /b %ERRORLEVEL%
)

:: Clean up backup files older than 30 days
forfiles /p "%BACKUP_DIR%" /m *.bak /d -30 /c "cmd /c del @path" 2>nul
echo [%DATE% %TIME%] Retention cleanup completed. >> "%LOG_FILE%"
echo Backup process complete.
