const express = require('express');
const cors = require('cors');
const webpush = require('web-push');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

let subscriptions = [];

const vapidKeys = webpush.generateVAPIDKeys();

webpush.setVapidDetails(
  'mailto:your-email@example.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

app.get('/', (req, res) => {
  res.json({ 
    message: 'Web Push Notification API',
    vapidPublicKey: vapidKeys.publicKey
  });
});

app.post('/subscribe', (req, res) => {
  try {
    const { endpoint, keys } = req.body;
    
    const existing = subscriptions.find(sub => sub.endpoint === endpoint);
    if (existing) {
      return res.json({ 
        message: 'Subscription already exists', 
        subscription: existing 
      });
    }
    
    const subscription = { endpoint, keys };
    subscriptions.push(subscription);
    
    console.log('New subscription added:', endpoint);
    res.json({ 
      message: 'Subscription successful', 
      subscription 
    });
    
  } catch (error) {
    res.status(500).json({ error: `Subscription failed: ${error.message}` });
  }
});

app.get('/subscriptions', (req, res) => {
  res.json({ 
    subscriptions, 
    count: subscriptions.length 
  });
});

app.post('/send-notification', async (req, res) => {
  try {
    const { title, body, icon, badge, tag } = req.body;
    
    if (!subscriptions.length) {
      return res.status(400).json({ error: 'No subscribers found' });
    }
    
    let successCount = 0;
    let failedCount = 0;
    
    for (const subscription of subscriptions) {
      try {
        const payload = JSON.stringify({
          title,
          body,
          icon,
          badge,
          tag
        });
        
        await webpush.sendNotification(subscription, payload);
        successCount++;
        console.log('Notification sent to:', subscription.endpoint);
        
      } catch (error) {
        failedCount++;
        console.log('Failed to send notification:', error.message);
        
        if (error.statusCode === 410 || error.statusCode === 404) {
          subscriptions = subscriptions.filter(sub => sub.endpoint !== subscription.endpoint);
          console.log('Removed invalid subscription:', subscription.endpoint);
        }
      }
    }
    
    res.json({
      message: 'Notification broadcast completed',
      successCount,
      failedCount,
      totalSubscribers: subscriptions.length
    });
    
  } catch (error) {
    res.status(500).json({ error: `Failed to send notification: ${error.message}` });
  }
});

app.delete('/unsubscribe', (req, res) => {
  try {
    const { endpoint } = req.body;
    subscriptions = subscriptions.filter(sub => sub.endpoint !== endpoint);
    res.json({ message: 'Unsubscribed successfully' });
  } catch (error) {
    res.status(500).json({ error: `Unsubscribe failed: ${error.message}` });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`VAPID Public Key: ${vapidKeys.publicKey}`);
  console.log(`API endpoints available at http://localhost:${PORT}`);
});
