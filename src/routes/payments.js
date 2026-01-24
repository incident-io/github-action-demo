const express = require('express');
const router = express.Router();
const { validatePaymentRequest } = require('../utils/validator');

// Process payment
router.post('/process', (req, res) => {
  const { amount, currency, cardNumber } = req.body;

  // Validation
  const validation = validatePaymentRequest({ amount, currency, cardNumber });
  if (!validation.valid) {
    return res.status(400).json({
      error: 'Invalid payment request',
      details: validation.errors
    });
  }

  // Simulate payment processing
  const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  res.json({
    success: true,
    transactionId,
    amount,
    currency,
    status: 'completed',
    message: 'Payment processed successfully',
    timestamp: new Date().toISOString()
  });
});

// Get payment status
router.get('/status/:id', (req, res) => {
  const { id } = req.params;

  if (!id || !id.startsWith('txn_')) {
    return res.status(400).json({
      error: 'Invalid transaction ID'
    });
  }

  res.json({
    transactionId: id,
    status: 'completed',
    amount: 100.00,
    currency: 'USD',
    timestamp: new Date().toISOString()
  });
});

// Refund payment
router.post('/refund', (req, res) => {
  const { transactionId, amount } = req.body;

  if (!transactionId || !amount) {
    return res.status(400).json({
      error: 'Missing required fields: transactionId, amount'
    });
  }

  const refundId = `ref_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  res.json({
    success: true,
    refundId,
    transactionId,
    amount,
    status: 'refunded',
    message: 'Refund processed successfully',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
