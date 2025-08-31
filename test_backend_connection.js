const fetch = require('node-fetch');

async function testBackend() {
  try {
    console.log('🧪 Testing backend connection...');
    
     Test the root endpoint
    const response = await fetch('http:localhost:8000/');
    console.log('✅ Backend is accessible');
    console.log('Status:', response.status);
    console.log('Headers:', response.headers);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ VAPID key received:', data.vapidPublicKey ? 'YES' : 'NO');
      console.log('Message:', data.message);
      console.log('VAPID Key (first 20 chars):', data.vapidPublicKey ? data.vapidPublicKey.substring(0, 20) + '...' : 'NOT FOUND');
    } else {
      console.log('❌ Backend responded with error:', response.status);
      const errorText = await response.text();
      console.log('Error details:', errorText);
    }
    
  } catch (error) {
    console.log('❌ Failed to connect to backend:', error.message);
    console.log('Make sure the backend is running on port 8000');
  }
}

testBackend();
