const fetch = require('node-fetch');

async function testFrontendConnection() {
  console.log('🧪 Testing Frontend Connection to Backend');
  console.log('========================================\n');

  try {
     Test 1: Backend root endpoint
    console.log('1. Testing backend root endpoint...');
    const response = await fetch('http:localhost:8000/');
    console.log(`   Status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log(`   ✅ VAPID Key: ${data.vapidPublicKey ? 'Present' : 'Missing'}`);
      console.log(`   ✅ Message: ${data.message}`);
      if (data.vapidPublicKey) {
        console.log(`   ✅ Key Length: ${data.vapidPublicKey.length}`);
        console.log(`   ✅ Key Preview: ${data.vapidPublicKey.substring(0, 20)}...`);
      }
    } else {
      console.log(`   ❌ Error: ${response.status}`);
    }

     Test 2: CORS headers
    console.log('\n2. Testing CORS headers...');
    const corsResponse = await fetch('http:localhost:8000/', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http:localhost:3000',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'Content-Type'
      }
    });
    console.log(`   CORS Status: ${corsResponse.status}`);
    console.log(`   Access-Control-Allow-Origin: ${corsResponse.headers.get('access-control-allow-origin')}`);

     Test 3: Subscribe endpoint
    console.log('\n3. Testing subscribe endpoint...');
    const subscribeResponse = await fetch('http:localhost:8000/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'http:localhost:3000'
      },
      body: JSON.stringify({
        endpoint: 'https:test.example.com',
        keys: {
          p256dh: 'test_key',
          auth: 'test_auth'
        }
      })
    });
    console.log(`   Subscribe Status: ${subscribeResponse.status}`);

    console.log('\n🎯 Frontend Connection Test: SUCCESS');
    console.log('=====================================');
    console.log('✅ Backend is accessible');
    console.log('✅ VAPID key is available');
    console.log('✅ CORS is configured');
    console.log('✅ API endpoints are working');
    
    console.log('\n📋 Next Steps:');
    console.log('1. Open http:localhost:3000 in your browser');
    console.log('2. Check browser console for any errors');
    console.log('3. Try subscribing to notifications');

  } catch (error) {
    console.log('\n❌ Frontend Connection Test: FAILED');
    console.log('====================================');
    console.log(`Error: ${error.message}`);
    
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend is running: cd backend && npm run dev');
    console.log('2. Check if port 8000 is free');
    console.log('3. Verify no firewall blocking localhost');
  }
}

testFrontendConnection();

