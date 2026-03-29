import { useState } from 'react'
import axios from 'axios'
import './ConnectionTest.css'

/**
 * TASK 3: Frontend-Backend Connectivity Test Component
 * 
 * This component demonstrates:
 * 1. Making API requests using relative URLs (/api/...)
 * 2. The Vite proxy transparently routes these to the backend
 * 3. Displaying success/error states from backend responses
 */
export default function ConnectionTest() {
  const [connectionStatus, setConnectionStatus] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [testResults, setTestResults] = useState([])
  const [messageInput, setMessageInput] = useState('')

  // Test 1: Health check endpoint
  const testHealthCheck = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get('/api/health')
      setConnectionStatus('connected')
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Health Check',
        status: 'success',
        message: response.data.message,
        timestamp: new Date().toLocaleTimeString()
      }])
    } catch (err) {
      setConnectionStatus('disconnected')
      setError(err.message)
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Health Check',
        status: 'error',
        message: err.message,
        timestamp: new Date().toLocaleTimeString()
      }])
    } finally {
      setLoading(false)
    }
  }

  // Test 2: Connection test endpoint
  const testConnection = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get('/api/test-connection')
      setConnectionStatus('connected')
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Connection Test',
        status: 'success',
        message: response.data.message,
        timestamp: new Date().toLocaleTimeString()
      }])
    } catch (err) {
      setConnectionStatus('disconnected')
      setError(err.message)
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Connection Test',
        status: 'error',
        message: err.message,
        timestamp: new Date().toLocaleTimeString()
      }])
    } finally {
      setLoading(false)
    }
  }

  // Test 3: Fetch data
  const testFetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get('/api/data')
      setConnectionStatus('connected')
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Fetch Data',
        status: 'success',
        message: `Retrieved ${response.data.data.length} items`,
        timestamp: new Date().toLocaleTimeString()
      }])
    } catch (err) {
      setConnectionStatus('disconnected')
      setError(err.message)
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Fetch Data',
        status: 'error',
        message: err.message,
        timestamp: new Date().toLocaleTimeString()
      }])
    } finally {
      setLoading(false)
    }
  }

  // Test 4: Send message
  const testSendMessage = async () => {
    if (!messageInput.trim()) {
      setError('Please enter a message')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const response = await axios.post('/api/message', {
        message: messageInput
      })
      setConnectionStatus('connected')
      setMessageInput('')
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Send Message',
        status: 'success',
        message: `Message sent: "${messageInput}"`,
        timestamp: new Date().toLocaleTimeString()
      }])
    } catch (err) {
      setConnectionStatus('disconnected')
      setError(err.message)
      setTestResults(prev => [...prev, {
        id: Date.now(),
        test: 'Send Message',
        status: 'error',
        message: err.message,
        timestamp: new Date().toLocaleTimeString()
      }])
    } finally {
      setLoading(false)
    }
  }

  // Clear test results
  const clearResults = () => {
    setTestResults([])
    setConnectionStatus(null)
    setError(null)
  }

  return (
    <div className="connection-test-container">
      <div className="card">
        <div className="header">
          <h1>🌐 Frontend-Backend Connectivity Test</h1>
          <p className="subtitle">Testing CORS & Vite Proxy Configuration</p>
        </div>

        {/* Status Indicator */}
        <div className={`status-indicator ${connectionStatus}`}>
          <span className="status-dot"></span>
          <span className="status-text">
            {connectionStatus === 'connected' && '✓ Connected'}
            {connectionStatus === 'disconnected' && '✗ Disconnected'}
            {connectionStatus === null && '⏳ Not tested yet'}
          </span>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <strong>⚠️ Error:</strong> {error}
          </div>
        )}

        {/* Test Buttons */}
        <div className="button-group">
          <button 
            onClick={testHealthCheck} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Testing...' : '1. Health Check'}
          </button>
          <button 
            onClick={testConnection} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Testing...' : '2. Test Connection'}
          </button>
          <button 
            onClick={testFetchData} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Testing...' : '3. Fetch Data'}
          </button>
        </div>

        {/* Message Test */}
        <div className="message-test">
          <input
            type="text"
            placeholder="Enter a message to send to backend..."
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && testSendMessage()}
            disabled={loading}
            className="message-input"
          />
          <button 
            onClick={testSendMessage} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Sending...' : '4. Send Message'}
          </button>
        </div>

        {/* Clear Button */}
        {testResults.length > 0 && (
          <button 
            onClick={clearResults}
            className="btn btn-secondary"
          >
            Clear Results
          </button>
        )}

        {/* Test Results */}
        {testResults.length > 0 && (
          <div className="results-section">
            <h2>Test Results ({testResults.length})</h2>
            <div className="results-list">
              {testResults.map((result) => (
                <div key={result.id} className={`result-item ${result.status}`}>
                  <div className="result-header">
                    <span className="result-test">{result.test}</span>
                    <span className="result-status">{result.status}</span>
                  </div>
                  <p className="result-message">{result.message}</p>
                  <span className="result-timestamp">{result.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="info-section">
          <h3>📋 How This Works</h3>
          <ul>
            <li><strong>Frontend URL:</strong> http://localhost:5173</li>
            <li><strong>Backend URL:</strong> http://localhost:5000</li>
            <li><strong>Proxy:</strong> /api requests → Backend via Vite</li>
            <li><strong>CORS:</strong> Configured in Express backend</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
