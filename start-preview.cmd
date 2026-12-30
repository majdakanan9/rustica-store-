@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js was not found. Install Node.js, then run this file again.
  pause
  exit /b 1
)
node tools\start_preview.mjs
if errorlevel 1 (
  echo Preview server failed to start. Copy the error above when asking for help.
  pause
)
