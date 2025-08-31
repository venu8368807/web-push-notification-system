#!/usr/bin/env node

const webpush = require('web-push');
const fs = require('fs');
const path = require('path');

function generateVapidKeys() {
  try {
    const vapidKeys = webpush.generateVAPIDKeys();
    
    console.log("Generating VAPID Keys for Web Push Notifications");
    console.log("=".repeat(60));
    
    console.log("\nVAPID Keys generated successfully!");
    console.log("\nCopy these keys to your configuration:");
    console.log("-".repeat(60));
    
    console.log(`\nPrivate Key (Backend):`);
    console.log(`VAPID_PRIVATE_KEY=${vapidKeys.privateKey}`);
    
    console.log(`\nPublic Key (Frontend):`);
    console.log(`REACT_APP_VAPID_PUBLIC_KEY=${vapidKeys.publicKey}`);
    
    console.log("\n" + "=".repeat(60));
    console.log("Setup Instructions:");
    console.log("1. Backend: Set VAPID_PRIVATE_KEY environment variable");
    console.log("2. Frontend: Create .env file with REACT_APP_VAPID_PUBLIC_KEY");
    console.log("3. Restart both servers after setting the keys");
    
    const frontendEnvPath = path.join(__dirname, 'frontend', '.env');
    const frontendEnvContent = `REACT_APP_VAPID_PUBLIC_KEY=${vapidKeys.publicKey}\n`;
    
    try {
      const frontendDir = path.dirname(frontendEnvPath);
      if (!fs.existsSync(frontendDir)) {
        fs.mkdirSync(frontendDir, { recursive: true });
      }
      
      fs.writeFileSync(frontendEnvPath, frontendEnvContent);
      console.log("\nCreated frontend/.env file automatically!");
    } catch (error) {
      console.log(`\nCould not create frontend .env file: ${error.message}`);
      console.log("   Please create it manually with the public key above.");
    }
    
    const backendEnvPath = path.join(__dirname, 'backend', '.env');
    const backendEnvContent = `VAPID_PRIVATE_KEY=${vapidKeys.privateKey}\n`;
    
    try {
      const backendDir = path.dirname(backendEnvPath);
      if (!fs.existsSync(backendDir)) {
        fs.mkdirSync(backendDir, { recursive: true });
      }
      
      fs.writeFileSync(backendEnvPath, backendEnvContent);
      console.log("Created backend/.env file automatically!");
    } catch (error) {
      console.log(`Could not create backend .env file: ${error.message}`);
      console.log("   Please create it manually with the private key above.");
    }
    
    console.log("\n" + "=".repeat(60));
    console.log("Note: The Node.js backend can also auto-generate VAPID keys");
    console.log("   for development. This script is mainly for production use.");
    
  } catch (error) {
    console.error("Failed to generate VAPID keys:", error.message);
    console.log("Please check that web-push is installed: npm install web-push");
  }
}

generateVapidKeys();
