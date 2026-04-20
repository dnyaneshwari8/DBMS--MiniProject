// API Testing Script for Movie Booking System
// Run this in browser console to test all endpoints

const API_BASE = 'http://localhost:9090/api';

// Test function
async function testAPI() {
    console.log('=== Movie Booking System API Test ===\n');
    
    // Test 1: Health Check
    try {
        const response = await fetch(`${API_BASE}/auth/hello`);
        const data = await response.text();
        console.log('1. Health Check:', response.status === 200 ? 'PASS' : 'FAIL');
        console.log('   Response:', data);
    } catch (error) {
        console.log('1. Health Check: FAIL -', error.message);
    }
    
    // Test 2: Login (Admin)
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@moviebooking.com',
                password: 'admin123'
            })
        });
        const data = await response.json();
        console.log('2. Admin Login:', response.status === 200 ? 'PASS' : 'FAIL');
        console.log('   User ID:', data.userId);
        console.log('   Token:', data.token ? 'Present' : 'Missing');
        console.log('   Role:', data.role);
    } catch (error) {
        console.log('2. Admin Login: FAIL -', error.message);
    }
    
    // Test 3: Get Movies
    try {
        const response = await fetch(`${API_BASE}/movies`);
        const data = await response.json();
        console.log('3. Get Movies:', response.status === 200 ? 'PASS' : 'FAIL');
        console.log('   Movies Count:', data.length);
    } catch (error) {
        console.log('3. Get Movies: FAIL -', error.message);
    }
    
    // Test 4: Get Theaters
    try {
        const response = await fetch(`${API_BASE}/theaters`);
        const data = await response.json();
        console.log('4. Get Theaters:', response.status === 200 ? 'PASS' : 'FAIL');
        console.log('   Theaters Count:', data.length);
    } catch (error) {
        console.log('4. Get Theaters: FAIL -', error.message);
    }
    
    // Test 5: Get Shows
    try {
        const response = await fetch(`${API_BASE}/shows`);
        const data = await response.json();
        console.log('5. Get Shows:', response.status === 200 ? 'PASS' : 'FAIL');
        console.log('   Shows Count:', data.length);
    } catch (error) {
        console.log('5. Get Shows: FAIL -', error.message);
    }
    
    console.log('\n=== Test Complete ===');
    console.log('If all tests show PASS, your backend is working correctly!');
}

// Run the test
testAPI();
