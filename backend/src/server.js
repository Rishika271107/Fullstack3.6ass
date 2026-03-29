import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// ============================================
// TASK 1: Configure CORS Middleware
// ============================================
// CORS configuration using environment variable
const corsOptions = {
  origin: CLIENT_URL,  // Allow only the frontend URL from .env
  credentials: true,   // Allow cookies/credentials if needed
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Middleware
app.use(express.json());

// ============================================
// Routes
// ============================================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Backend server is running',
    timestamp: new Date().toISOString()
  });
});

// Connectivity test endpoint
app.get('/api/test-connection', (req, res) => {
  res.json({
    status: 'success',
    message: 'Frontend-Backend connection successful!',
    data: {
      backendUrl: `http://localhost:${PORT}`,
      connectedAt: new Date().toISOString()
    }
  });
});

// Simple message endpoint
app.post('/api/message', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({
      status: 'error',
      message: 'Message is required'
    });
  }

  res.json({
    status: 'success',
    message: 'Message received by backend',
    receivedMessage: message,
    receivedAt: new Date().toISOString()
  });
});

// Sample data endpoint
app.get('/api/data', (req, res) => {
  res.json({
    status: 'success',
    data: [
      { id: 1, title: 'Item 1', description: 'First item from backend' },
      { id: 2, title: 'Item 2', description: 'Second item from backend' },
      { id: 3, title: 'Item 3', description: 'Third item from backend' }
    ]
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Express Backend API',
    availableEndpoints: [
      'GET /api/health',
      'GET /api/test-connection',
      'POST /api/message',
      'GET /api/data'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   Backend Server Running               ║
╠════════════════════════════════════════╣
║   URL: http://localhost:${PORT}          ║
║   CORS Origin: ${CLIENT_URL.padEnd(22)}║
║   Environment: ${process.env.NODE_ENV.padEnd(20)}  ║
╚════════════════════════════════════════╝
  `);
});
