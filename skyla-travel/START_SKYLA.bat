@echo off
echo ========================================================
echo   SKYLA AI TRAVELS -- Sovereign Global Journeys
echo   React + JavaScript + Bootstrap 5 + Python + FastAPI + MongoDB
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/2] Starting Python FastAPI + MongoDB Backend on port 8000...
start "SKYLA Backend API (Port 8000)" cmd /k "python -m uvicorn backend.main:app --port 8000 --host 127.0.0.1 --reload"

echo [2/2] Starting React Pure JavaScript Frontend on port 5175...
cd frontend
start "SKYLA Frontend (Port 5175)" cmd /k "node ./node_modules/vite/bin/vite.js --port 5175 --host 127.0.0.1"

echo.
echo Both servers are launching!
echo Frontend: http://localhost:5175
echo Backend API Docs: http://127.0.0.1:8000/docs
echo MongoDB Management: Press Ctrl + Shift + A on website
echo.
ping 127.0.0.1 -n 3 >nul
start http://localhost:5175
