// API Endpoint Testing Script
// Run this in browser console at http://localhost:5178

console.log('=== TESTING API ENDPOINTS ===\n');

// Test 1: Health Check
fetch('http://localhost:9090/api/auth/hello')
  .then(response => response.text())
  .then(data => {
    console.log('1. Health Check:', data.includes('Running') ? 'PASS' : 'FAIL');
    console.log('   Response:', data);
  })
  .catch(error => {
    console.log('1. Health Check: FAIL -', error.message);
  });

// Test 2: Admin Login
fetch('http://localhost:9090/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@moviebooking.com',
    password: 'admin123'
  })
})
  .then(response => {
    console.log('2. Admin Login Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('2. Admin Login:', data.token ? 'PASS' : 'FAIL');
    console.log('   User ID:', data.userId);
    console.log('   Token:', data.token ? 'Present' : 'Missing');
    console.log('   Role:', data.role);
    console.log('   Name:', data.name);
  })
  .catch(error => {
    console.log('2. Admin Login: FAIL -', error.message);
  });

// Test 3: Owner Login
fetch('http://localhost:9090/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'owner@moviebooking.com',
    password: 'owner123'
  })
})
  .then(response => {
    console.log('3. Owner Login Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('3. Owner Login:', data.token ? 'PASS' : 'FAIL');
    console.log('   User ID:', data.userId);
    console.log('   Role:', data.role);
  })
  .catch(error => {
    console.log('3. Owner Login: FAIL -', error.message);
  });

// Test 4: User Login
fetch('http://localhost:9090/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@moviebooking.com',
    password: 'user123'
  })
})
  .then(response => {
    console.log('4. User Login Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('4. User Login:', data.token ? 'PASS' : 'FAIL');
    console.log('   User ID:', data.userId);
    console.log('   Role:', data.role);
  })
  .catch(error => {
    console.log('4. User Login: FAIL -', error.message);
  });

// Test 5: Registration
fetch('http://localhost:9090/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'testuser' + Date.now() + '@example.com',
    password: 'password123',
    location: 'Test City',
    phone: '1234567890'
  })
})
  .then(response => {
    console.log('5. Registration Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('5. Registration:', data.id ? 'PASS' : 'FAIL');
    console.log('   New User ID:', data.id);
    console.log('   User Email:', data.email);
    console.log('   User Role:', data.role?.name);
  })
  .catch(error => {
    console.log('5. Registration: FAIL -', error.message);
  });

// Test 6: Movies API
fetch('http://localhost:9090/api/movies')
  .then(response => {
    console.log('6. Movies API Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('6. Movies API:', Array.isArray(data) ? 'PASS' : 'FAIL');
    console.log('   Movies Count:', data.length);
    if (data.length > 0) {
      console.log('   First Movie:', data[0].title);
    }
  })
  .catch(error => {
    console.log('6. Movies API: FAIL -', error.message);
  });

// Test 7: Theaters API
fetch('http://localhost:9090/api/theaters')
  .then(response => {
    console.log('7. Theaters API Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('7. Theaters API:', Array.isArray(data) ? 'PASS' : 'FAIL');
    console.log('   Theaters Count:', data.length);
    if (data.length > 0) {
      console.log('   First Theater:', data[0].name);
    }
  })
  .catch(error => {
    console.log('7. Theaters API: FAIL -', error.message);
  });

// Test 8: Shows API
fetch('http://localhost:9090/api/shows')
  .then(response => {
    console.log('8. Shows API Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('8. Shows API:', Array.isArray(data) ? 'PASS' : 'FAIL');
    console.log('   Shows Count:', data.length);
    if (data.length > 0) {
      console.log('   First Show Time:', data[0].startTime);
    }
  })
  .catch(error => {
    console.log('8. Shows API: FAIL -', error.message);
  });

// Test 9: Invalid Login (Error Handling)
fetch('http://localhost:9090/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'invalid@example.com',
    password: 'wrongpassword'
  })
})
  .then(response => {
    console.log('9. Invalid Login Status:', response.status);
    return response.text();
  })
  .then(data => {
    console.log('9. Invalid Login:', response.status === 500 ? 'PASS' : 'FAIL');
    console.log('   Error Response:', data);
  })
  .catch(error => {
    console.log('9. Invalid Login: FAIL -', error.message);
  });

setTimeout(() => {
  console.log('\n=== TEST SUMMARY ===');
  console.log('All API endpoint tests completed!');
  console.log('Check results above for PASS/FAIL status.');
  console.log('If most tests show PASS, the system is working correctly.');
}, 4000);
