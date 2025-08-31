import React, { useState, useEffect } from 'react';
import './App.css';

const BACKEND_URL = 'http://localhost:8000';

function App() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscription, setSubscription] = useState(null);
  const [notificationTitle, setNotificationTitle] = useState('');
  const [notificationBody, setNotificationBody] = useState('');
  const [status, setStatus] = useState('');
  const [vapidPublicKey, setVapidPublicKey] = useState('');

  useEffect(() => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      fetchVapidPublicKey();
      checkSubscription();
    } else {
      setStatus('Push notifications are not supported in this browser');
    }
  }, []);

  const fetchVapidPublicKey = async () => {
    try {
      console.log('Fetching VAPID key from:', `${BACKEND_URL}/`);
      const response = await fetch(`${BACKEND_URL}/`);
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Response data:', data);
        setVapidPublicKey(data.vapidPublicKey);
        console.log('VAPID Public Key fetched:', data.vapidPublicKey);
      } else {
        const errorText = await response.text();
        console.error('Response not ok:', response.status, errorText);
        throw new Error(`Failed to fetch VAPID public key: ${response.status} ${errorText}`);
      }
    } catch (error) {
      console.error('Error fetching VAPID public key:', error);
      setStatus(`Error fetching VAPID public key: ${error.message}`);
    }
  };

  const checkSubscription = async () => {
    try {
      const registration = await navigator.serviceWorker.ready;
      const existingSubscription = await registration.pushManager.getSubscription();
      
      if (existingSubscription) {
        setIsSubscribed(true);
        setSubscription(existingSubscription);
        setStatus('Already subscribed to notifications');
      }
    } catch (error) {
      console.error('Error checking subscription:', error);
      setStatus('Error checking subscription status');
    }
  };

  const subscribeToNotifications = async () => {
    try {
      if (!vapidPublicKey) {
        setStatus('VAPID public key not available. Please wait...');
        return;
      }

      setStatus('Requesting notification permission...');
      
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setStatus('Notification permission denied');
        return;
      }

      const registration = await navigator.serviceWorker.register('/sw.js');
      await navigator.serviceWorker.ready;

      const pushSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
      });

      const response = await fetch(`${BACKEND_URL}/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          endpoint: pushSubscription.endpoint,
          keys: {
            p256dh: btoa(String.fromCharCode.apply(null, new Uint8Array(pushSubscription.getKey('p256dh')))),
            auth: btoa(String.fromCharCode.apply(null, new Uint8Array(pushSubscription.getKey('auth'))))
          }
        })
      });

      if (response.ok) {
        setIsSubscribed(true);
        setSubscription(pushSubscription);
        setStatus('Successfully subscribed to notifications!');
      } else {
        throw new Error('Failed to register subscription with backend');
      }
    } catch (error) {
      console.error('Error subscribing to notifications:', error);
      setStatus(`Error subscribing: ${error.message}`);
    }
  };

  const unsubscribeFromNotifications = async () => {
    try {
      if (subscription) {
        await subscription.unsubscribe();
        
        await fetch(`${BACKEND_URL}/unsubscribe`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            endpoint: subscription.endpoint,
            keys: {
              p256dh: btoa(String.fromCharCode.apply(null, new Uint8Array(subscription.getKey('p256dh')))),
              auth: btoa(String.fromCharCode.apply(null, new Uint8Array(subscription.getKey('auth'))))
            }
          })
        });

        setIsSubscribed(false);
        setSubscription(null);
        setStatus('Unsubscribed from notifications');
      }
    } catch (error) {
      console.error('Error unsubscribing:', error);
      setStatus(`Error unsubscribing: ${error.message}`);
    }
  };

  const sendNotification = async () => {
    if (!notificationTitle.trim() || !notificationBody.trim()) {
      setStatus('Please enter both title and body for the notification');
      return;
    }

    try {
      setStatus('Sending notification...');
      
      const response = await fetch(`${BACKEND_URL}/send-notification`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: notificationTitle,
          body: notificationBody,
          icon: '/icon-192x192.png',
          badge: '/badge-72x72.png'
        })
      });

      if (response.ok) {
        const result = await response.json();
        setStatus(`Notification sent! Success: ${result.successCount}, Failed: ${result.failedCount}`);
        setNotificationTitle('');
        setNotificationBody('');
      } else {
        throw new Error('Failed to send notification');
      }
    } catch (error) {
      console.error('Error sending notification:', error);
      setStatus(`Error sending notification: ${error.message}`);
    }
  };

  const urlBase64ToUint8Array = (base64String) => {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Web Push Notification System</h1>
        <p>Test push notifications in your browser</p>
      </header>

      <main className="App-main">
        <div className="notification-section">
          <h2>Notification Subscription</h2>
          
          {!isSubscribed ? (
            <button 
              className="subscribe-btn"
              onClick={subscribeToNotifications}
              disabled={!vapidPublicKey}
            >
              {vapidPublicKey ? 'Subscribe to Notifications' : 'Loading VAPID Key...'}
            </button>
          ) : (
            <div className="subscribed-info">
              <p>✅ Subscribed to notifications</p>
              <button 
                className="unsubscribe-btn"
                onClick={unsubscribeFromNotifications}
              >
                Unsubscribe
              </button>
            </div>
          )}

          <div className="status">
            <strong>Status:</strong> {status}
          </div>
          
          {vapidPublicKey && (
            <div className="vapid-info">
              <strong>VAPID Key:</strong> {vapidPublicKey.substring(0, 20)}...
            </div>
          )}
        </div>

        <div className="notification-section">
          <h2>Send Test Notification</h2>
          
          <div className="form-group">
            <label htmlFor="title">Notification Title:</label>
            <input
              type="text"
              id="title"
              value={notificationTitle}
              onChange={(e) => setNotificationTitle(e.target.value)}
              placeholder="Enter notification title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Notification Body:</label>
            <textarea
              id="body"
              value={notificationBody}
              onChange={(e) => setNotificationBody(e.target.value)}
              placeholder="Enter notification message"
              rows="3"
            />
          </div>

          <button 
            className="send-btn"
            onClick={sendNotification}
            disabled={!isSubscribed}
          >
            Send Notification
          </button>
        </div>

        <div className="info-section">
          <h2>How it works</h2>
          <ol>
            <li>Wait for VAPID key to load from backend</li>
            <li>Click "Subscribe to Notifications" to enable push notifications</li>
            <li>Allow notification permissions when prompted</li>
            <li>Fill in the title and body fields</li>
            <li>Click "Send Notification" to test</li>
            <li>You should receive a push notification!</li>
          </ol>
        </div>
      </main>
    </div>
  );
}

export default App;
