@echo off
TITLE Hisoft Base Frontend Builder
echo ===================================================
echo Building HIS Website & ERP Frontend Assets...
echo ===================================================
cd /d "%~dp0frontend"
call npm run build:all
echo ===================================================
echo Done!
echo - HIS Website Build: frontend/dist
echo - ERP Frontend Build: frontend/erp/public/build
echo ===================================================
pause
