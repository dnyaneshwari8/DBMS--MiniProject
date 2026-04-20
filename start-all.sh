#!/bin/bash

echo "🚀 Starting Movie Booking System..."

# Check if we're in the frontend directory
if [ -f "package.json" ] && grep -q "vite" package.json; then
    echo "📱 Starting Frontend..."
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    
    # Go to backend directory
    cd ../MovieBookingSystem
    
    echo "🔧 Starting Backend..."
    ./mvnw spring-boot:run &
    BACKEND_PID=$!
    
    echo "✅ Frontend running on: http://localhost:5173"
    echo "✅ Backend running on: http://localhost:8080"
    echo "📚 API Documentation: http://localhost:8080/swagger-ui.html"
    
    # Wait for Ctrl+C
    trap "echo '🛑 Stopping servers...'; kill $FRONTEND_PID $BACKEND_PID; exit" INT
    wait
    
else
    echo "❌ Please run this script from the frontend directory"
    exit 1
fi
