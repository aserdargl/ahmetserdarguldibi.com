@echo off
setlocal

cd /d "%~dp0"

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\sync-export-to-root.ps1"
if errorlevel 1 (
  echo Site dis aktarimi yayin kokune alinamadi.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tests\verify-publish-root.ps1"
if errorlevel 1 (
  echo Yayin kok dizini dogrulanamadi.
  pause
  exit /b 1
)

git add -A
git diff --cached --quiet
if %errorlevel% equ 0 (
  echo GitHub'a gonderilecek degisiklik yok.
  pause
  exit /b 0
)

git commit -m "Update website"
if errorlevel 1 (
  echo Commit olusturulamadi.
  pause
  exit /b 1
)

git push origin main
if errorlevel 1 (
  echo GitHub'a gonderilemedi.
  pause
  exit /b 1
)

echo GitHub guncellendi.
pause
