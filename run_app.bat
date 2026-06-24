@echo off
echo Starting BHOOK MITAO App...

:: Check for node_modules
if not exist "backend\node_modules\" (
    echo Installing Backend dependencies...
    cd backend
    call npm install
    cd ..
)

if not exist "frontend\node_modules\" (
    echo Installing Frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

echo.
echo Launching Servers...

:: Start Backend in a new window
start cmd /k "cd backend && title BHOOK MITAO BACKEND && npm run dev || node server.js"

:: Start Frontend in a new window
start cmd /k "cd frontend && title BHOOK MITAO FRONTEND && npm run dev"

echo.
echo ======================================================
echo BHOOK MITAO is starting!
echo Backend: http://localhost:5050
echo Frontend: http://localhost:5173 (usually)
echo ======================================================
echo.
pause
