@echo off
echo 🚀 Starting Movie Booking System...

REM Check if frontend directory exists
if not exist "frontend\package.json" (
    echo ❌ Frontend directory not found
    pause
    exit /b
)

echo 📱 Starting Frontend...
cd frontend
start "Frontend" cmd /k "npm run dev"

REM Go to backend directory
cd ..\MovieBookingSystem

echo 🔧 Starting Backend...
start "Backend" cmd /k "mvnw spring-boot:run"

echo.
echo ✅ Frontend running on: http://localhost:5174
echo ✅ Backend running on: http://localhost:9090
echo 📚 API Documentation: http://localhost:9090/swagger-ui.html
echo.
echo 💡 Press Ctrl+C in each window to stop the servers
pause
