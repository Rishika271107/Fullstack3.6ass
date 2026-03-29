# Installation & Running Guide

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)

## Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:

- `express` - Web framework
- `cors` - CORS middleware
- `dotenv` - Environment variable management

## Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install:

- `react` - UI library
- `vite` - Build tool & dev server
- `axios` - HTTP client
- `@vitejs/plugin-react` - React plugin for Vite

## Step 3: Start the Backend Server

In one terminal:

```bash
cd backend
npm start
```

Expected output:

```
╔════════════════════════════════════════╗
║   Backend Server Running               ║
╠════════════════════════════════════════╣
║   URL: http://localhost:5000          ║
║   CORS Origin: http://localhost:5173  ║
║   Environment: development            ║
╚════════════════════════════════════════╝
```

## Step 4: Start the Frontend Dev Server

In another terminal:

```bash
cd frontend
npm run dev
```

Expected output:

```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## Step 5: Open in Browser

Navigate to: **http://localhost:5173**

You should see the ConnectionTest component with buttons to test the connection.

## Testing the Connection

1. Click "1. Health Check" - Should return success
2. Click "2. Test Connection" - Should verify connection
3. Click "3. Fetch Data" - Should retrieve items
4. Enter a message and click "4. Send Message" - Should echo back

All tests should show **success** status with no CORS errors.

## Stopping Servers

Press `Ctrl+C` in each terminal to stop the servers.
