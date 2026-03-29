import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ============================================
// TASK 2: Configure Vite Proxy
// ============================================
// The proxy configuration routes all /api requests to the backend
// This allows frontend to use relative URLs like /api/health
// instead of http://localhost:5000/api/health

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // All requests starting with /api are proxied to the backend
      '/api': {
        target: 'http://localhost:5000',  // Backend server URL
        changeOrigin: true,                // Modify origin header
        rewrite: (path) => path            // Keep the /api path
      }
    }
  }
})
