// Game Store Backend - Node.js + Express Server
// This is the main server file that runs the API

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve uploaded images as static files
app.use('/uploads', express.static(require('path').join(__dirname, 'uploads')));

// Test Route
app.get('/', (req, res) => {
  res.json({
    message: 'Game Store API is running!',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      admin: '/api/admin',
      orders: '/api/orders'
    }
  });
});

// Health Check Route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// API Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/orders', require('./routes/orders'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   GAME STORE API SERVER STARTED        ║
╚════════════════════════════════════════╝

  Server: http://localhost:${PORT}

  Endpoints:
  - GET  / (this endpoint)
  - GET  /health (health check)
  - GET  /api/products (all products)
  - POST /api/admin/login (admin login)
  - POST /api/admin/products (add product)

  Press Ctrl+C to stop
  `);
});

module.exports = app;
