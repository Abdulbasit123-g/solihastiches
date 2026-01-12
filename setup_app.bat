@echo off
title Soliha Stitches - Setup
echo ==============================================
echo      SOLIHA STITCHES - INITIAL SETUP
echo ==============================================
echo.
echo [1/3] Installing Dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing dependencies!
    pause
    exit /b
)

echo.
echo [2/3] Seeding Database...
echo Ensuring MongoDB is running...
net start MongoDB 2>nul
if %errorlevel% neq 0 (
    echo.
    echo [!] ALERT: Cannot reach MongoDB. 
    echo [!] Please open 'Services' and START 'MongoDB Server'.
    echo.
    pause
)
call npm run seed
if %errorlevel% neq 0 (
    echo.
    echo [!] Database seed failed. 
    echo [!] Check if MongoDB actually started correctly.
) else (
    echo [OK] Database seeded successfully!
)

echo.
echo [3/3] Setup Complete!
echo You can now run 'start_app.bat' to launch the website.
echo.
pause
