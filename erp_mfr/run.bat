@echo off
TITLE ERP System Launcher
echo ===================================================
echo Starting ERP Backend and Frontend Servers...
echo ===================================================

cd /d "%~dp0"

echo.
echo Starting XAMPP (Apache and MySQL)...
if exist "C:\xampp\xampp_start.exe" (
    start "XAMPP" /MIN "C:\xampp\xampp_start.exe"
    echo XAMPP started successfully!
) else (
    echo XAMPP not found at C:\xampp. If you installed it elsewhere, please start MySQL manually.
)

echo.
echo Starting Laravel Backend...
start "ERP Backend" cmd /k "cd /d "%~dp0backend" && php artisan serve --host=127.0.0.1 --port=8000"

echo.
echo Starting React/Vite Frontend...
start "ERP Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo Both servers have been started in separate windows!
echo - Backend: http://127.0.0.1:8000
echo - Frontend: http://localhost:5173

echo.
echo Waiting a few seconds for servers to start...
timeout /t 3 /nobreak > NUL

echo Opening ERP in Chrome...
start chrome "http://127.0.0.1:8000"

echo.
echo ===================================================
echo ERP is running! 
echo Please keep the console windows open.
echo ===================================================
