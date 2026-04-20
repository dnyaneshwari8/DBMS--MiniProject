// Test Script for Registration & Login Fixes
// Run this in browser console at http://localhost:5175

console.log('=== Testing Registration & Login Fixes ===\n');

// Test 1: Health Check
fetch('http://localhost:9090/api/auth/hello')
  .then(response => response.text())
  .then(data => {
    console.log('1. Backend Health Check:', data ? 'PASS' : 'FAIL');
    console.log('   Response:', data);
  })
  .catch(error => {
    console.log('1. Backend Health Check: FAIL -', error.message);
    console.log('   This suggests backend is not running or CORS is blocking');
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
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  })
  .then(data => {
    console.log('2. Admin Login: PASS');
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
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  })
  .then(data => {
    console.log('3. Owner Login: PASS');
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
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  })
  .then(data => {
    console.log('4. User Login: PASS');
    console.log('   User ID:', data.userId);
    console.log('   Role:', data.role);
  })
  .catch(error => {
    console.log('4. User Login: FAIL -', error.message);
  });

// Test 5: Registration (New User)
fetch('http://localhost:9090/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'testuser@example.com',
    password: 'password123',
    location: 'Test City',
    phone: '1234567890'
  })
})
  .then(response => {
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  })
  .then(data => {
    console.log('5. Registration: PASS');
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
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  })
  .then(data => {
    console.log('6. Movies API: PASS');
    console.log('   Movies Count:', data.length);
  })
  .catch(error => {
    console.log('6. Movies API: FAIL -', error.message);
  });

setTimeout(() => {
  console.log('\n=== Test Summary ===');
  console.log('If all tests show PASS, your registration and login issues are fixed!');
  console.log('If any test shows FAIL, check the error message for troubleshooting.');
  console.log('\nNext Steps:');
  console.log('1. Test registration through the UI');
  console.log('2. Test login through the UI');
  console.log('3. Verify role-based redirects work');
  console.log('4. Check browser console for any remaining errors');
}, 3000);
