@echo off
TITLE ERP Frontend Builder
echo ===================================================
echo Building Frontend Assets...
echo Kripya thoda intezaar karein...
echo ===================================================
cd /d "%~dp0frontend"
call npm run build
echo ===================================================
echo Done! Build assets create ho gaye hain:
echo -> frontend/public/build
echo (Backend automatically accesses build from frontend!)
echo ===================================================
pause
