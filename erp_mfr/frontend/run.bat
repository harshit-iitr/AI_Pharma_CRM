@echo off
TITLE ERP Frontend Server
cd /d "%~dp0"
echo Starting Vite Frontend Dev Server...
call npm run dev
pause

