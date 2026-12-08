@echo off
chcp 65001 >nul
title SpeakSteps - local server
cd /d "%~dp0"

echo ============================================
echo   SpeakSteps  -  English from zero
echo ============================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
  set PY=python
  goto found
)
where py >nul 2>nul
if %errorlevel%==0 (
  set PY=py
  goto found
)
goto nopython

:found
echo Starting server on http://localhost:8100
echo.
echo   IMPORTANT: keep this window open while you practise.
echo   To stop the server: press Ctrl+C or close this window.
echo.
start "" http://localhost:8100/
%PY% -m http.server 8100 --bind 127.0.0.1
goto end

:nopython
echo Python was not found on this computer.
echo.
echo Option 1 - install Python (recommended):
echo    https://www.python.org/downloads/   (tick "Add python.exe to PATH")
echo   Then run this file again.
echo.
echo Option 2 - open the single file instead (no server needed):
echo    speaksteps.html  (double-click it)
echo    Note: the microphone works better over localhost/https.
echo.
pause

:end
