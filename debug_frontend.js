const fetch = require('node-fetch');

async function debugSystem() {
  console.log('COMPREHENSIVE SYSTEM DEBUG');
  console.log('================================\n');

  console.log('TEST 1: Backend Connectivity');
  console.log('--------------------------------');
  try {
    const response = await fetch('http://localhost:8000/');
    console.log(`Backend Status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log(`VAPID Key Present: ${data.vapidPublicKey ? 'YES' : 'NO'}`);
      console.log(`Message: ${data.message}`);
      if (data.vapidPublicKey) {
        console.log(`VAPID Key (first 30 chars): ${data.vapidPublicKey.substring(0, 30)}...`);
        console.log(`VAPID Key Length: ${data.vapidPublicKey.length}`);
      }
    } else {
      console.log(`Backend Error: ${response.status}`);
      const errorText = await response.text();
      console.log(`Error Details: ${errorText}`);
    }
  } catch (error) {
    console.log(`Backend Connection Failed: ${error.message}`);
  }

  console.log('\nTEST 2: API Endpoints');
  console.log('--------------------------');

  try {
    const testSubscription = {
      endpoint: 'https://fcm.googleapis.com/fcm/send/test123',
      keys: {
        p256dh: 'test_p256dh_key',
        auth: 'test_auth_key'
      }
    };

    const subscribeResponse = await fetch('http://localhost:8000/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testSubscription)
    });
    console.log(`Subscribe Endpoint: ${subscribeResponse.status}`);
  } catch (error) {
    console.log(`Subscribe Endpoint Failed: ${error.message}`);
  }

  try {
    const notificationResponse = await fetch('http://localhost:8000/send-notification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Test Notification',
        body: 'This is a test notification'
      })
    });
    console.log(`Send Notification Endpoint: ${notificationResponse.status}`);
  } catch (error) {
    console.log(`Send Notification Endpoint Failed: ${error.message}`);
  }

  try {
    const subscriptionsResponse = await fetch('http://localhost:8000/subscriptions');
    console.log(`Subscriptions Endpoint: ${subscriptionsResponse.status}`);
    if (subscriptionsResponse.ok) {
      const data = await subscriptionsResponse.json();
      console.log(`Current Subscriptions: ${data.count}`);
    }
  } catch (error) {
    console.log(`Subscriptions Endpoint Failed: ${error.message}`);
  }

  console.log('\nTEST 3: Port Status');
  console.log('------------------------');
  
  const { exec } = require('child_process');
  exec('netstat -an | findstr :8000', (error, stdout, stderr) => {
    if (stdout) {
      console.log('Port 8000 is in use (backend might be running)');
      console.log(`   Details: ${stdout.trim()}`);
    } else {
      console.log('Port 8000 is not in use (backend is not running)');
    }
  });

  exec('netstat -an | findstr :3000', (error, stdout, stderr) => {
    if (stdout) {
      console.log('Port 3000 is in use (frontend might be running)');
      console.log(`   Details: ${stdout.trim()}`);
    } else {
      console.log('Port 3000 is not in use (frontend is not running)');
    }
  });

  console.log('\nTROUBLESHOOTING RECOMMENDATIONS');
  console.log('====================================');
  console.log('1. Make sure backend is running: cd backend && npm run dev');
  console.log('2. Make sure frontend is running: cd frontend && npm start');
  console.log('3. Check browser console for specific error messages');
  console.log('4. Verify no firewall/antivirus blocking localhost connections');
  console.log('5. Try different browsers (Chrome, Firefox, Edge)');
  console.log('6. Check if ports 8000 and 3000 are free');
}

debugSystem();
