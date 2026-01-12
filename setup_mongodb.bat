@echo off
echo ========================================
echo   SOLIHA STITCHES - MongoDB Atlas Setup
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/5] Checking Node.js installation...
node --version
echo.

echo [2/5] Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies!
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

echo [3/5] MongoDB Atlas Configuration
echo ========================================
echo.
echo IMPORTANT: Before proceeding, make sure you have:
echo   1. Created a MongoDB Atlas account at https://cloud.mongodb.com
echo   2. Created a cluster (you already have "Project 0")
echo   3. Added IP address to Network Access:
echo      - Your IP: 105.119.30.220
echo      - Or allow all: 0.0.0.0/0
echo   4. Created a database user in Database Access
echo.
echo Press any key when you're ready to continue...
pause >nul
echo.

echo [4/5] Getting your MongoDB connection string...
echo.
echo Please follow these steps in MongoDB Atlas:
echo   1. Go to your MongoDB Atlas dashboard
echo   2. Click "Connect" on your cluster
echo   3. Choose "Connect your application"
echo   4. Copy the connection string
echo.
echo Your connection string should look like:
echo mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/soliha_stitches
echo.

set /p MONGODB_URI="Paste your MongoDB connection string here: "

if "%MONGODB_URI%"=="" (
    echo [ERROR] No connection string provided!
    pause
    exit /b 1
)

echo.
echo [5/5] Updating .env file...

:: Create a temporary PowerShell script to update .env
echo $envPath = "c:\Users\elite\Downloads\abdulbsasit\.env" > update_env.ps1
echo $content = Get-Content $envPath -Raw >> update_env.ps1
echo if ($content -match "MONGODB_URI=.*") { >> update_env.ps1
echo     $content = $content -replace "MONGODB_URI=.*", "MONGODB_URI=%MONGODB_URI%" >> update_env.ps1
echo } else { >> update_env.ps1
echo     $content = $content + "`nMONGODB_URI=%MONGODB_URI%" >> update_env.ps1
echo } >> update_env.ps1
echo Set-Content $envPath -Value $content -NoNewline >> update_env.ps1

powershell -ExecutionPolicy Bypass -File update_env.ps1
del update_env.ps1

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Your MongoDB Atlas connection has been configured.
echo.
echo Next steps:
echo   1. Test the connection: npm start
echo   2. Seed the database: npm run seed
echo   3. Open your browser: http://localhost:3000
echo.
echo Press any key to test the connection now...
pause >nul

echo.
echo Testing MongoDB connection...
echo.
node -e "require('dotenv').config(); const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI).then(() => { console.log('✅ SUCCESS! MongoDB connected successfully!'); process.exit(0); }).catch(err => { console.error('❌ ERROR:', err.message); process.exit(1); });"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   Connection Test: PASSED ✅
    echo ========================================
    echo.
    echo Your MongoDB Atlas is ready to use!
    echo.
    echo Would you like to seed the database with sample data? (Y/N)
    set /p SEED_DB="Enter your choice: "
    
    if /i "%SEED_DB%"=="Y" (
        echo.
        echo Seeding database...
        call npm run seed
        echo.
        echo Database seeded successfully!
    )
) else (
    echo.
    echo ========================================
    echo   Connection Test: FAILED ❌
    echo ========================================
    echo.
    echo Please check:
    echo   1. Your connection string is correct
    echo   2. Your IP address is whitelisted in Network Access
    echo   3. Your database user credentials are correct
    echo.
)

echo.
echo Press any key to exit...
pause >nul
