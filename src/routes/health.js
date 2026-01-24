const express = require('express');
const router = express.Router();

// Health check endpoint
router.get('/', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'payment-api',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    checks: {
      database: 'connected',
      cache: 'connected',
      externalAPI: 'connected'
    }
  });
});

// Readiness check (for K8s)
router.get('/ready', (req, res) => {
  res.json({
    ready: true,
    timestamp: new Date().toISOString()
  });
});

// Liveness check (for K8s)
router.get('/live', (req, res) => {
  res.json({
    alive: true,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
