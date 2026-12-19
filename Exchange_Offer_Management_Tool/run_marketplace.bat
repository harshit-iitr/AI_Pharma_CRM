@echo off
title Unified Sharing Marketplace - Launcher
color 0B

echo ==============================================================================
echo       UNIFIED MULTI-CATEGORY SHARING MARKETPLACE (EXCHANGE OFFER TOOL)
echo                  React 19 + Laravel 12 + Microsoft SQL Server
echo ==============================================================================
echo.

cd /d "%~dp0"

:: 1. Check PHP and SQL Server
echo [*] Checking PHP and Microsoft SQL Server drivers...
C:\xampp\php\php.exe -m | findstr "sqlsrv" >nul
if %errorlevel% neq 0 (
    echo [!] WARNING: PHP sqlsrv extension not detected in CLI.
) else (
    echo [OK] Microsoft SQL Server PDO Driver loaded.
)

:: 2. Launch Backend on Port 8005
echo [*] Starting Laravel Backend on http://127.0.0.1:8005 ...
start "Unified Marketplace - Laravel Backend (Port 8005)" cmd /k "cd /d "%~dp0backend" && C:\xampp\php\php.exe artisan serve --host=127.0.0.1 --port=8005"

:: 3. Launch Frontend on Port 5178
echo [*] Starting React Vite Frontend on http://localhost:5178 ...
start "Unified Marketplace - React Frontend (Port 5178)" cmd /k "cd /d "%~dp0frontend" && npm run dev -- --host 127.0.0.1 --port 5178"

:: 4. Wait 3 seconds and launch browser
timeout /t 4 /nobreak >nul
echo [*] Opening application in browser...
start http://localhost:5178

echo.
echo ==============================================================================
echo [SUCCESS] Both servers are running!
echo Frontend: http://localhost:5178
echo Backend:  http://127.0.0.1:8005/api/v1
echo.
echo Demo Logins:
echo - Admin:    admin@sharingmarketplace.com  / password123
echo - Owner:    owner@sharingmarketplace.com  / password123
echo - User:     user@sharingmarketplace.com   / password123
echo ==============================================================================
pause
