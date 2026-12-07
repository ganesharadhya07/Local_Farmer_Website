@echo off
title KrishiSetu - Local Farmer ^& APMC Marketplace
color 0A
pushd "%~dp0"

echo ========================================================
echo    KRISHISETU - LOCAL FARMER ^& APMC MARKETPLACE
echo ========================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Please install Node.js from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "backend\node_modules\@google\genai" (
  echo Installing required backend packages...
  pushd backend
  call npm install
  popd
)

echo Checking port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do (
  echo Stopping old process on port 3000 [PID %%a]...
  taskkill /F /PID %%a >nul 2>nul
)

echo.
echo Starting KrishiSetu Server and opening browser...
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3000/login.html"

node backend\server.js

echo.
echo Server stopped.
pause
popd
