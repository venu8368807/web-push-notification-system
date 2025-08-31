#!/usr/bin/env node

const http = require('http');

const BASE_URL = "http://localhost:8000";

function makeRequest(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 8000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    if (data) {
      const postData = JSON.stringify(data);
      options.headers['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = http.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsed = JSON.parse(responseData);
          resolve({ statusCode: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ statusCode: res.statusCode, data: responseData });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function testHealthCheck() {
  console.log("Testing health check...");
  try {
    const response = await makeRequest('/');
    if (response.statusCode === 200) {
      console.log("Health check passed");
      console.log(`   Response: ${JSON.stringify(response.data)}`);
      return true;
    } else {
      console.log(`Health check failed: ${response.statusCode}`);
      return false;
    }
  } catch (error) {
    console.log("Could not connect to backend server");
    console.log("   Make sure the server is running on http://localhost:8000");
    return false;
  }
}

async function testSubscriptionsEndpoint() {
  console.log("\nTesting subscriptions endpoint...");
  try {
    const response = await makeRequest('/subscriptions');
    if (response.statusCode === 200) {
      console.log("Subscriptions endpoint working");
      console.log(`   Current subscribers: ${response.data.count}`);
      return true;
    } else {
      console.log(`Subscriptions endpoint failed: ${response.statusCode}`);
      return false;
    }
  } catch (error) {
    console.log(`Subscriptions test error: ${error.message}`);
    return false;
  }
}

async function testSubscribeEndpoint() {
  console.log("\nTesting subscribe endpoint...");
  
  const dummySubscription = {
    endpoint: "https://fcm.googleapis.com/fcm/send/dummy_token",
    keys: {
      p256dh: "dummy_p256dh_key",
      auth: "dummy_auth_key"
    }
  };
  
  try {
    const response = await makeRequest('/subscribe', 'POST', dummySubscription);
    
    if (response.statusCode === 200) {
      console.log("Subscribe endpoint working");
      console.log(`   Response: ${response.data.message}`);
      return true;
    } else {
      console.log(`Subscribe endpoint failed: ${response.statusCode}`);
      console.log(`   Response: ${JSON.stringify(response.data)}`);
      return false;
    }
  } catch (error) {
    console.log(`Subscribe test error: ${error.message}`);
    return false;
  }
}

async function testSendNotificationEndpoint() {
  console.log("\nTesting send notification endpoint...");
  
  const notificationData = {
    title: "Test Notification",
    body: "This is a test notification from the test script",
    icon: "/icon-192x192.png"
  };
  
  try {
    const response = await makeRequest('/send-notification', 'POST', notificationData);
    
    if (response.statusCode === 200) {
      console.log("Send notification endpoint working");
      console.log(`   Response: ${response.data.message}`);
      return true;
    } else if (response.statusCode === 400) {
      console.log("Send notification endpoint working (no subscribers)");
      console.log(`   Response: ${response.data.error}`);
      return true;
    } else {
      console.log(`Send notification endpoint failed: ${response.statusCode}`);
      console.log(`   Response: ${JSON.stringify(response.data)}`);
      return false;
    }
  } catch (error) {
    console.log(`Send notification test error: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log("Testing Web Push Notification Backend (Node.js)");
  console.log("=".repeat(50));
  
  if (!(await testHealthCheck())) {
    console.log("\nBackend server is not running or not accessible");
    console.log("   Please start the backend server first:");
    console.log("   cd backend");
    console.log("   npm run dev");
    return;
  }
  
  const tests = [
    testSubscriptionsEndpoint,
    testSubscribeEndpoint,
    testSendNotificationEndpoint
  ];
  
  let passed = 0;
  const total = tests.length;
  
  for (const test of tests) {
    if (await test()) {
      passed++;
    }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log("\n" + "=".repeat(50));
  console.log(`Test Results: ${passed}/${total} tests passed`);
  
  if (passed === total) {
    console.log("All tests passed! Backend is working correctly.");
    console.log("\nNext steps:");
    console.log("   1. Start the frontend: cd frontend && npm start");
    console.log("   2. Open http://localhost:3000 in your browser");
    console.log("   3. Test the web push notifications!");
  } else {
    console.log("Some tests failed. Check the errors above.");
    console.log("\nTroubleshooting:");
    console.log("   - Make sure all dependencies are installed");
    console.log("   - Check the backend logs for errors");
    console.log("   - Verify the server is running on port 8000");
  }
}

main().catch(console.error);
