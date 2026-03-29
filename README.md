# 🌐 FullStack CORS & Proxy Configuration Assignment

This project demonstrates proper configuration of CORS in Express and Vite proxy for seamless frontend-backend communication.

## 📁 Project Structure

```
FullStack3.6ass/
├── backend/                 # Express server with CORS
│   ├── src/
│   │   └── server.js       # Main server with CORS configuration
│   ├── package.json
│   ├── .env                # Environment variables
│   └── .env.example
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConnectionTest.jsx      # Connectivity test component
│   │   │   └── ConnectionTest.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── vite.config.js     # Vite proxy configuration
│   ├── index.html
│   ├── package.json
│   └── .env
│
└── .gitignore
```

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install
npm start          # Starts on http://localhost:5000
# or for development with auto-reload:
npm run dev
```

**Backend runs on:** `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev        # Starts on http://localhost:5173
```

**Frontend runs on:** `http://localhost:5173`

## 🔧 Configuration Details

### Task 1: Backend CORS Configuration

**File:** [backend/src/server.js](backend/src/server.js)

The backend configures CORS using the `CLIENT_URL` environment variable:

```javascript
const corsOptions = {
  origin: CLIENT_URL, // From .env
  credentials: true, // Allow cookies
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
```

**Key Points:**

- ✅ Uses environment variable `CLIENT_URL` (not hardcoded)
- ✅ Default: `http://localhost:5173`
- ✅ Can be changed in `.env` for production

### Task 2: Frontend Vite Proxy Configuration

**File:** [frontend/vite.config.js](frontend/vite.config.js)

The Vite dev server proxies all `/api` requests to the backend:

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
    rewrite: (path) => path
  }
}
```

**Key Points:**

- ✅ Frontend uses relative URLs: `/api/health`
- ✅ Vite transparently routes to `http://localhost:5000/api/health`
- ✅ No CORS issues during development

### Task 3: Connectivity Test Component

**File:** [frontend/src/components/ConnectionTest.jsx](frontend/src/components/ConnectionTest.jsx)

Features:

- 🧪 Health check test
- 🔌 Connection test
- 📊 Data fetching
- 💬 Message sending
- ✅ Success/error status display
- ⏱️ Timestamp logging

## 📡 Available API Endpoints

| Method | Endpoint               | Description             |
| ------ | ---------------------- | ----------------------- |
| GET    | `/api/health`          | Health check            |
| GET    | `/api/test-connection` | Connection verification |
| GET    | `/api/data`            | Sample data             |
| POST   | `/api/message`         | Send a message          |

## 🛠️ How It Solves the CORS Problem

### Before (Without CORS):

```
Frontend (localhost:5173)
    → blocks request to Backend (localhost:5000)
    → Browser: "No 'Access-Control-Allow-Origin' header"
    ❌ CORS Error
```

### After (With CORS + Proxy):

**During Development:**

```
Frontend (localhost:5173)
    → requests /api/health
    → Vite proxy intercepts
    → forwards to localhost:5000
    ✅ No CORS issues (same origin from browser perspective)
```

**In Production:**

```
Frontend (example.com)
    → Backend (api.example.com)
    → CORS headers allow the request
    ✅ Works because CORS is configured
```

## 🔐 Environment Variables

### Backend (.env)

```
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### For Production:

```
PORT=5000
CLIENT_URL=https://yourdomain.com
NODE_ENV=production
```

## ✅ Testing the Connection

1. **Start Backend:**

   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Start Frontend (in another terminal):**

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Open Browser:**
   - Navigate to `http://localhost:5173`
   - Click "Health Check" button
   - See success message with no CORS errors

## 📝 Git Workflow

### Create a feature branch:

```bash
git checkout -b feat/cors-proxy-setup
```

### Make commits:

```bash
git add .
git commit -m "feat: configure CORS and Vite proxy for frontend-backend communication"
```

### Push and create PR:

```bash
git push origin feat/cors-proxy-setup
```

Then open a Pull Request with:

- ✅ CORS configuration explanation
- ✅ Vite proxy setup details
- ✅ Screenshots or video of working connection
- ✅ Google Drive video link (with edit access)

## 📹 Video Explanation

Your 3-5 minute video should cover:

1. **CORS Problem Explanation** (1 min)
   - Why browsers block cross-origin requests
   - Same-Origin Policy concept
2. **Backend CORS Setup** (1 min)
   - Show `.env` file with `CLIENT_URL`
   - Explain cors middleware and options
   - Show allowed methods/headers
3. **Vite Proxy Configuration** (1 min)
   - Show `vite.config.js`
   - Explain `/api` proxy target
   - How relative URLs work
4. **Live Demo** (1-2 min)
   - Start both servers
   - Click test buttons in UI
   - Show successful API calls with no CORS errors
   - Check Network tab in DevTools

## 🐛 Troubleshooting

### Backend not starting?

```bash
# Check if port 5000 is in use
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows
```

### CORS errors still appearing?

- ✅ Ensure both servers are running
- ✅ Check backend `.env` has correct `CLIENT_URL`
- ✅ Verify frontend uses `/api/...` paths
- ✅ Check DevTools Network tab for request details

### Proxy not working?

- ✅ Restart Vite dev server
- ✅ Check `vite.config.js` target URL
- ✅ Verify backend is running on `localhost:5000`

## 📚 Learning Resources

- [CORS MDN Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [Express CORS Package](https://github.com/expressjs/cors)
- [Vite Proxy Configuration](https://vitejs.dev/config/server-options.html#server-proxy)
- [Same-Origin Policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)

---

**Created for CORS & Proxy Configuration Assignment** ✨

CORS and Vite proxy assignment completed
