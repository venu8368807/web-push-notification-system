@echo off
echo 🧪 Testing Backend Connection...
echo.

echo Testing if backend is running on port 8000...
netstat -an | findstr :8000 >nul
if %errorlevel% equ 0 (
    echo ✅ Port 8000 is in use (backend might be running)
) else (
    echo ❌ Port 8000 is not in use (backend is not running)
)

echo.
echo Testing backend API endpoint...
curl -s http:localhost:8000/ >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend API is accessible
    echo.
    echo Response from backend:
    curl -s http:localhost:8000/
) else (
    echo ❌ Backend API is not accessible
    echo.
    echo Please make sure:
    echo 1. Backend is running: cd backend ^& npm run dev
    echo 2. No firewall/antivirus blocking localhost:8000
)

echo.
echo Press any key to exit...
pause >nul
