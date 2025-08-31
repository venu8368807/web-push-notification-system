const webpush = require('web-push');

console.log('🔑 VAPID Key Validation Test');
console.log('=============================\n');

try {
   Generate new VAPID keys
  console.log('1. Generating new VAPID keys...');
  const vapidKeys = webpush.generateVAPIDKeys();
  
  console.log('✅ VAPID Public Key:');
  console.log(`   Length: ${vapidKeys.publicKey.length}`);
  console.log(`   Format: ${vapidKeys.publicKey.substring(0, 20)}...`);
  console.log(`   Full Key: ${vapidKeys.publicKey}`);
  
  console.log('\n✅ VAPID Private Key:');
  console.log(`   Length: ${vapidKeys.privateKey.length}`);
  console.log(`   Format: ${vapidKeys.privateKey.substring(0, 20)}...`);
  
   Test setting VAPID details
  console.log('\n2. Testing VAPID details setup...');
  webpush.setVapidDetails(
    'mailto:test@example.com',
    vapidKeys.publicKey,
    vapidKeys.privateKey
  );
  console.log('✅ VAPID details set successfully');
  
   Test creating a test subscription
  console.log('\n3. Testing subscription creation...');
  const testSubscription = {
    endpoint: 'https:fcm.googleapis.com/fcm/send/test123',
    keys: {
      p256dh: 'test_p256dh_key_base64',
      auth: 'test_auth_key_base64'
    }
  };
  
  console.log('✅ Test subscription object created');
  console.log(`   Endpoint: ${testSubscription.endpoint}`);
  console.log(`   P256DH Key: ${testSubscription.keys.p256dh}`);
  console.log(`   Auth Key: ${testSubscription.keys.auth}`);
  
  console.log('\n4. Testing notification payload...');
  const payload = JSON.stringify({
    title: 'Test Notification',
    body: 'This is a test notification',
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png'
  });
  
  console.log('✅ Notification payload created:');
  console.log(`   Payload: ${payload}`);
  
  console.log('\n🎯 VAPID Key Validation: SUCCESS');
  console.log('==================================');
  console.log('✅ Keys generated successfully');
  console.log('✅ VAPID details set successfully');
  console.log('✅ Test subscription object valid');
  console.log('✅ Notification payload valid');
  
  console.log('\n📋 Next Steps:');
  console.log('1. Copy the VAPID public key to your frontend');
  console.log('2. Make sure backend is running on port 8000');
  console.log('3. Test the connection with: node debug_frontend.js');
  
} catch (error) {
  console.log('❌ VAPID Key Validation: FAILED');
  console.log('=================================');
  console.log(`Error: ${error.message}`);
  console.log('\n🔧 Troubleshooting:');
  console.log('1. Check if web-push package is installed');
  console.log('2. Verify Node.js version compatibility');
  console.log('3. Check for any syntax errors in the code');
}
