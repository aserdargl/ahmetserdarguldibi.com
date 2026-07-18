@echo off
setlocal

cd /d "%~dp0"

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
