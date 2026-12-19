@echo off
TITLE Hisoft Base System Launcher
echo ===================================================
echo Starting Hisoft Base Backend and Frontend Servers...
echo ===================================================

cd /d "%~dp0"

echo Starting Laravel Backend (API + ERP)...
start "Hisoft Backend" cmd /k "cd /d "%~dp0backend" && php artisan serve --host=127.0.0.1 --port=8000"

echo Starting HIS Website Frontend...
start "HIS Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev -- --port 5173"

echo Starting ERP Frontend (Vite HMR)...
start "ERP Frontend" cmd /k "cd /d "%~dp0frontend\erp" && npm run dev -- --port 5174"

echo Starting Pharma/CMS Frontend...
start "Pharma Frontend" cmd /k "cd /d "%~dp0frontend\pharma" && npm run dev -- --port 5175"

echo.
echo - Backend (API + ERP + CMS): http://127.0.0.1:8000
echo - HIS Website (Root):        http://localhost:5173
echo - ERP MFR (via Laravel):     http://127.0.0.1:8000/erp
echo - Pharma/CMS (Vite):         http://localhost:5175
echo.
timeout /t 3 /nobreak > NUL
start chrome "http://localhost:5173"
