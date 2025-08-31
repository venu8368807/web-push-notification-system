@echo off
echo Starting Web Push Notification Backend (Node.js)...
echo.

cd backend

echo Installing dependencies...
npm install

echo.
echo Starting Node.js server...
echo Backend will be available at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev

pause
