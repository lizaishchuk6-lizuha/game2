@echo off
setlocal
powershell.exe -NoProfile -File "%~dp0Build.ps1"
if errorlevel 1 echo Build failed. See the message above.
pause
