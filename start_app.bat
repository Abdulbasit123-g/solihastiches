@echo off
title Soliha Stitches - Server
echo ==============================================
echo      STARTING SOLIHA STITCHES
echo ==============================================
echo.
echo [1/2] Checking Database Connection...
net start MongoDB 2>nul
if %errorlevel% neq 0 (
    echo.
    echo [!] WARNING: MongoDB service could not be auto-started.
    echo [!] Please search for 'Services' in your Start menu,
    echo [!] find 'MongoDB Server', and click 'Start'.
    echo.
) else (
    echo [OK] MongoDB is active.
)

echo.
echo [2/2] Starting Web Server...
echo The website will be available at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo.
call npm run dev
if %errorlevel% neq 0 (
    echo.
    echo [!] Server failed to start. Ensure MongoDB is running.
)
pause
