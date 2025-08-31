# Troubleshooting Guide

## "Error fetching VAPID key from backend" Issue

### Quick Fix Steps:

1. **Make sure backend is running:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   
   You should see:
   ```
   Backend server running on http://localhost:8000
   VAPID Public Key: [some_long_key_here]
   API endpoints available at http://localhost:8000
   ```

2. **Test backend connection:**
   ```bash
   node test_backend_connection.js
   ```
   
   Should show:
   ```
   Testing backend connection...
   Backend is accessible
   Status: 200
   VAPID key received: YES
   ```

3. **Check frontend console:**
   - Open browser console (F12)
   - Look for these logs:
   ```
   Fetching VAPID key from: http://localhost:8000/
   Response status: 200
   VAPID Public Key fetched: [key_here]
   ```

### Common Issues & Solutions:

#### Issue 1: Backend not running
- **Symptom:** "Failed to connect to backend" error
- **Solution:** Start backend with `npm run dev`

#### Issue 2: Port conflict
- **Symptom:** Backend won't start on port 8000
- **Solution:** Check if port 8000 is free, or change PORT in backend/server.js

#### Issue 3: CORS error
- **Symptom:** CORS policy error in browser console
- **Solution:** Backend CORS is configured for localhost:3000

#### Issue 4: Network error
- **Symptom:** "NetworkError when attempting to fetch resource"
- **Solution:** Check firewall, antivirus, or try different browser

### Debug Commands:

#### Test Backend API directly:
```bash
curl http://localhost:8000/
```

#### Check if ports are in use:
```bash
# Windows
netstat -an | findstr :8000
netstat -an | findstr :3000

# Mac/Linux
lsof -i :8000
lsof -i :3000
```

#### Test with different tools:
- **Browser:** Navigate to `http://localhost:8000/`
- **Postman:** GET request to `http://localhost:8000/`
- **Node.js:** Run `test_backend_connection.js`

### Frontend Debug Steps:

1. **Open browser console (F12)**
2. **Refresh the page**
3. **Look for these logs:**
   ```
   Fetching VAPID key from: http://localhost:8000/
   Response status: 200
   Response data: {message: "...", vapidPublicKey: "..."}
   VAPID Public Key fetched: [key_here]
   ```

4. **If you see errors, check:**
   - Backend URL is correct (`http://localhost:8000`)
   - Backend is running and accessible
   - No CORS issues
   - Network connectivity

### Backend Debug Steps:

1. **Check server logs:**
   ```
   Backend server running on http://localhost:8000
   VAPID Public Key: [key_here]
   ```

2. **Test endpoints manually:**
   - `GET /` → Should return VAPID key
   - `POST /subscribe` → Should accept subscription
   - `POST /send-notification` → Should send notifications

3. **Check CORS configuration:**
   ```javascript
   app.use(cors({
     origin: 'http://localhost:3000',
     credentials: true
   }));
   ```

### Complete Test Flow:

1. **Start Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Test Backend:**
   ```bash
   node test_backend_connection.js
   ```

3. **Start Frontend:**
   ```bash
   cd frontend
   npm start
   ```

4. **Check Browser Console:**
   - Look for VAPID key fetch success
   - No CORS or network errors

5. **Try Subscription:**
   - Button should show "Subscribe to Notifications"
   - Click and allow permissions
   - Should see "Successfully subscribed!"

### Still Having Issues?

If the problem persists:

1. **Check browser console for specific error messages**
2. **Verify backend is running and accessible**
3. **Test with different browsers (Chrome, Firefox, Edge)**
4. **Check if any antivirus/firewall is blocking localhost connections**
5. **Try using a different port for backend**

### Key Points:

- Backend must be running on port 8000
- Frontend must be running on port 3000  
- CORS is configured for localhost:3000
- VAPID keys are generated automatically
- All API calls use `http://localhost:8000`
