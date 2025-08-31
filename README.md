# Web Push Notification System

A full-stack web application that demonstrates Web Push Notifications using React (frontend) and Node.js/Express (backend).

## Features

- **Backend API**: Node.js/Express server with endpoints for subscriber management and push notification sending
- **Frontend**: React app with service worker for handling push notifications
- **Real-time Notifications**: Send and receive push notifications in real-time
- **PWA Support**: Progressive Web App features with offline capabilities
- **Modern UI**: Beautiful, responsive design with gradient backgrounds
- **JavaScript Stack**: Both frontend and backend use JavaScript for easy development

## Project Structure

```
web-push-notification-system/
├── backend/                 # Node.js/Express backend
│   ├── server.js           # Main Express application
│   └── package.json        # Node.js dependencies
├── frontend/               # React frontend
│   ├── public/            # Static files
│   │   ├── index.html     # Main HTML file
│   │   ├── manifest.json  # PWA manifest
│   │   └── sw.js         # Service Worker
│   ├── src/               # React source code
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Component styles
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json       # Node.js dependencies
└── README.md              # This file
```

## Prerequisites

- Node.js 16+ and npm (for both backend and frontend)
- Modern browser with Service Worker support (Chrome, Firefox, Safari, Edge)

## Setup Instructions

### 1. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the Express server:**
   ```bash
   npm run dev    # For development with auto-reload
   # OR
   npm start      # For production
   ```

   The backend will be available at: `http:localhost:8000`

### 2. Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

   The frontend will be available at: `http:localhost:3000`

## API Endpoints

### Backend API (Node.js/Express)

- `GET /` - Health check and VAPID public key
- `POST /subscribe` - Register a new subscriber
- `GET /subscriptions` - Get all active subscriptions
- `POST /send-notification` - Send push notification to all subscribers
- `DELETE /unsubscribe` - Remove a subscription

### Frontend Routes

- `/` - Main application with subscription and notification controls

## How to Test Notifications

1. **Start both servers** (backend and frontend)

2. **Open the application** in your browser at `http:localhost:3000`

3. **Subscribe to notifications:**
   - Click "Subscribe to Notifications"
   - Allow notification permissions when prompted
   - You should see "Successfully subscribed to notifications!"

4. **Send a test notification:**
   - Fill in the notification title and body
   - Click "Send Notification"
   - You should receive a push notification!

5. **Test in background:**
   - Minimize the browser or switch tabs
   - Send another notification
   - You should still receive the notification

## VAPID Keys Setup

The Node.js backend automatically generates VAPID keys for you! No need to run separate scripts.

- **Public Key**: Available at `GET /` endpoint
- **Private Key**: Automatically used by the backend

## Quick Start Scripts

### Windows
- **Batch file**: Double-click `start_backend.bat`
- **PowerShell**: Right-click `start_backend.ps1` → "Run with PowerShell"

### Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm install
npm start
```

## Testing

Use the Node.js test script to verify everything is working:
```bash
node test_backend.js
```

## Troubleshooting

### Common Issues

1. **Service Worker not registering:**
   - Ensure you're using HTTPS or localhost
   - Check browser console for errors
   - Clear browser cache and reload

2. **Notifications not working:**
   - Check if notifications are blocked in browser settings
   - Verify backend is running on port 8000
   - Check backend logs for errors

3. **CORS errors:**
   - Ensure backend is running on port 8000
   - Check CORS configuration in `server.js`

4. **Subscription failed:**
   - Check browser console for detailed error messages
   - Verify backend is running and accessible
   - Check network tab for failed requests

### Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Limited support (requires HTTPS)
- **Edge**: Full support

## Development

### Backend Development

- The backend uses in-memory storage for simplicity
- For production, consider using a database (MongoDB, PostgreSQL)
- Add authentication and rate limiting for production use
- VAPID keys are auto-generated for development

### Frontend Development

- Service Worker is automatically registered
- PWA features are enabled by default
- Offline caching is implemented

## Production Deployment

1. **Build the frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve static files** from the `build` directory

3. **Deploy backend** to your preferred hosting service (Heroku, Vercel, AWS, etc.)

4. **Set up HTTPS** (required for Service Workers)

5. **Set environment variables** for production VAPID keys

## JavaScript Stack Benefits

✅ **Same language** - Frontend and backend both use JavaScript  
✅ **Easy to learn** - If you know React, Express is very similar  
✅ **Great ecosystem** - Tons of npm packages available  
✅ **web-push library** - Official library from Google  
✅ **Familiar syntax** - No need to learn Python  
✅ **Auto VAPID keys** - No need to run separate scripts  

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the browser console for errors
3. Check the backend logs
4. Open an issue on GitHub

## Additional Resources

- [Web Push Protocol](https:tools.ietf.org/html/rfc8030)
- [Service Worker API](https:developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Push API](https:developer.mozilla.org/en-US/docs/Web/API/Push_API)
- [Express.js Documentation](https:expressjs.com/)
- [React Documentation](https:reactjs.org/docs/)
