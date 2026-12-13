@echo off
powershell -ExecutionPolicy Bypass -File "%~dp0deploy-semua.ps1" %*
if errorlevel 1 (
  echo.
  echo [GAGAL] Proses deploy berhenti karena ada error.
  pause
  exit /b 1
)
echo.
pause
