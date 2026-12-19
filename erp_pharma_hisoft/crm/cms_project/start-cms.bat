@echo off
echo ==============================================
echo   Starting CMS Project...
echo ==============================================

echo [1/2] Starting CMS Backend (XAMPP PHP)...
start cmd /k "cd backend && C:\xampp\php\php.exe artisan serve --port=8001"

echo [2/2] Starting CMS Frontend...
start cmd /k "cd frontend && npm run dev"

echo.
echo Opening the website in Chrome automatically...
timeout /t 5
start chrome "http://localhost:5175/"
echo.
pause
