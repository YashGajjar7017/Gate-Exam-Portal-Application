@echo off
setlocal enabledelayedexpansion
REM ============================================================================
REM GATE 2027 Exam Center & ML Studio — Windows One-Click Installer
REM ============================================================================

set "REPO_URL=https://github.com/YashGajjar7017/Gate-Exam-Portal-Application.git"
set "APP_DIR=Gate_Papers_Application"
set "MODE=web"
if "%~1"=="--electron" set "MODE=electron"

echo ============================================================
echo   GATE 2027 Exam Center ^& ML Studio - Windows Installer
echo ============================================================

if not exist "package.json" (
  if exist "%APP_DIR%\package.json" (
    cd /d "%APP_DIR%"
  ) else (
    echo [1/5] Downloading repository from GitHub...
    where git >nul 2>nul || (echo Error: git is required. & exit /b 1)
    git clone --depth 1 "%REPO_URL%" "%APP_DIR%"
    cd /d "%APP_DIR%"
  )
) else (
  echo [1/5] Project root detected: %CD%
)

echo [2/5] Checking Node.js...
where node >nul 2>nul || (echo Error: Node.js is required from https://nodejs.org/ & exit /b 1)
for /f "tokens=*" %%v in ('node -v') do echo   Node: %%v

echo [3/5] Installing Node.js dependencies...
call npm install
if errorlevel 1 exit /b 1

where python >nul 2>nul && (
  python -c "import numpy, scipy, PIL" >nul 2>nul || (
    echo   Installing Python ML/OCR packages...
    python -m pip install --quiet numpy scipy pillow
  )
)

echo [4/5] Building production frontend...
call npm run build
if errorlevel 1 exit /b 1

echo [5/5] Starting GATE 2027 Exam Center (%MODE% mode)...
if "%MODE%"=="electron" (
  call npm run start:electron
) else (
  call npm run dev
)
