const express = require('express');
const app = express();

const paymentsRouter = require('./routes/payments');
const healthRouter = require('./routes/health');
const balanceRouter = require('./routes/balance');

app.use(express.json());

// Routes
app.use('/api/payments', paymentsRouter);
app.use('/api/health', healthRouter);
app.use('/api/balance', balanceRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    service: 'Payment API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: '/api/health',
      payments: '/api/payments',
      balance: '/api/balance'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    path: req.path
  });
});

const PORT = process.env.PORT || 3000;

// Only start server if this file is run directly (not imported in tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Payment API running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

module.exports = app;
