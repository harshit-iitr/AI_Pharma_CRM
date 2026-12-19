@echo off
setlocal EnableDelayedExpansion

echo ====================================================================
echo  HiSoft Exchange Marketplace - 1-Click Production Deployment
echo ====================================================================

set "BASE_DIR=%~dp0.."
set "BACKEND_DIR=%BASE_DIR%\backend"
set "FRONTEND_DIR=%BASE_DIR%\frontend"

echo [1/5] Backing up Microsoft SQL Server Database...
call "%BASE_DIR%\scripts\backup_database.bat"
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Backup failed. Halting deployment for safety.
    exit /b %ERRORLEVEL%
)

echo [2/5] Building React Vite Frontend (Production Bundle)...
cd /d "%FRONTEND_DIR%"
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Frontend build failed.
    exit /b %ERRORLEVEL%
)

echo [3/5] Optimizing Laravel Backend (Config, Routes, Views)...
cd /d "%BACKEND_DIR%"
php artisan config:cache
php artisan route:cache
php artisan view:cache

echo [4/5] Running Database Migrations...
php artisan migrate --force

echo [5/5] Checking Public Health Endpoint...
curl -s http://127.0.0.1:8000/api/v1/health

echo.
echo ====================================================================
echo  SUCCESS: HiSoft Production Deployment Completed Successfully!
echo ====================================================================
