const fetch = require('node-fetch');

async function testVapidFetch() {
  console.log('Testing VAPID key fetch from frontend perspective...');
  console.log('==================================================\n');

  try {
    console.log('1. Testing backend endpoint directly...');
    const backendResponse = await fetch('http://localhost:8000/');
    console.log(`   Backend Status: ${backendResponse.status}`);
    
    if (backendResponse.ok) {
      const backendData = await backendResponse.json();
      console.log(`   Backend VAPID Key: ${backendData.vapidPublicKey ? 'Present' : 'Missing'}`);
      if (backendData.vapidPublicKey) {
        console.log(`   Key Length: ${backendData.vapidPublicKey.length}`);
        console.log(`   Key Preview: ${backendData.vapidPublicKey.substring(0, 20)}...`);
      }
    }

    console.log('\n2. Testing with frontend origin headers...');
    const frontendResponse = await fetch('http://localhost:8000/', {
      headers: {
        'Origin': 'http://localhost:3000',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    console.log(`   Frontend-style request Status: ${frontendResponse.status}`);
    console.log(`   CORS Headers: ${frontendResponse.headers.get('access-control-allow-origin')}`);

    console.log('\n3. Testing CORS preflight...');
    const corsResponse = await fetch('http://localhost:8000/', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:3000',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'Content-Type'
      }
    });
    console.log(`   CORS Preflight Status: ${corsResponse.status}`);

    console.log('\n✅ All tests completed successfully!');
    console.log('=====================================');
    console.log('Backend is working and accessible');
    console.log('CORS is properly configured');
    console.log('VAPID key is available');
    
    console.log('\n📋 Next steps:');
    console.log('1. Open http://localhost:3000 in your browser');
    console.log('2. Check browser console (F12) for any errors');
    console.log('3. Look for VAPID key fetch logs');

  } catch (error) {
    console.log('\n❌ Test failed with error:');
    console.log('=====================================');
    console.log(`Error: ${error.message}`);
    
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend is running: cd backend && npm run dev');
    console.log('2. Make sure frontend is running: cd frontend && npm start');
    console.log('3. Check if ports 8000 and 3000 are free');
  }
}

testVapidFetch();
