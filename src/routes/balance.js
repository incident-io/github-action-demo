const express = require('express');
const router = express.Router();

// Get account balance
router.get('/:accountId', (req, res) => {
  const { accountId } = req.params;

  if (!accountId) {
    return res.status(400).json({
      error: 'Account ID is required'
    });
  }

  // Simulate balance lookup
  const balance = {
    accountId,
    available: 1000.00,
    pending: 50.00,
    total: 1050.00,
    currency: 'USD',
    lastUpdated: new Date().toISOString()
  };

  res.json(balance);
});

// Update account balance
router.post('/:accountId/update', (req, res) => {
  const { accountId } = req.params;
  const { amount, type } = req.body;

  if (!accountId || !amount || !type) {
    return res.status(400).json({
      error: 'Missing required fields: amount, type'
    });
  }

  if (!['credit', 'debit'].includes(type)) {
    return res.status(400).json({
      error: 'Invalid type. Must be "credit" or "debit"'
    });
  }

  res.json({
    success: true,
    accountId,
    type,
    amount,
    newBalance: type === 'credit' ? 1000.00 + parseFloat(amount) : 1000.00 - parseFloat(amount),
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
