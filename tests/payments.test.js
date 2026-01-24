const request = require('supertest');
const app = require('../src/app');

describe('Payment API', () => {
  describe('POST /api/payments/process', () => {
    test('should process valid payment', async () => {
      const response = await request(app)
        .post('/api/payments/process')
        .send({
          amount: 100.00,
          currency: 'USD',
          cardNumber: '4111111111111111'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.transactionId).toBeDefined();
      expect(response.body.status).toBe('completed');
    });

    test('should reject invalid payment amount', async () => {
      // This test can be made to fail for demo purposes
      const FAIL_TEST = process.env.FAIL_PAYMENT_TEST === 'true';

      const response = await request(app)
        .post('/api/payments/process')
        .send({
          amount: -50,  // Negative amount (invalid)
          currency: 'USD',
          cardNumber: '4111111111111111'
        });

      if (FAIL_TEST) {
        // Intentionally fail for demo - wrong expectation
        expect(response.status).toBe(500);
      } else {
        // Correct expectation
        expect(response.status).toBe(400);
        expect(response.body.error).toBeDefined();
      }
    });

    test('should reject missing required fields', async () => {
      const response = await request(app)
        .post('/api/payments/process')
        .send({
          amount: 100.00
          // Missing currency and cardNumber
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid payment request');
      expect(response.body.details).toContain('Currency is required');
      expect(response.body.details).toContain('Card number is required');
    });

    test('should reject invalid currency', async () => {
      const response = await request(app)
        .post('/api/payments/process')
        .send({
          amount: 100.00,
          currency: 'INVALID',
          cardNumber: '4111111111111111'
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid payment request');
    });

    test('should reject invalid card number', async () => {
      const response = await request(app)
        .post('/api/payments/process')
        .send({
          amount: 100.00,
          currency: 'USD',
          cardNumber: '123'  // Too short
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid payment request');
    });
  });

  describe('GET /api/payments/status/:id', () => {
    test('should return payment status for valid transaction ID', async () => {
      const response = await request(app)
        .get('/api/payments/status/txn_1234567890');

      expect(response.status).toBe(200);
      expect(response.body.transactionId).toBe('txn_1234567890');
      expect(response.body.status).toBe('completed');
    });

    test('should reject invalid transaction ID', async () => {
      const response = await request(app)
        .get('/api/payments/status/invalid');

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid transaction ID');
    });
  });

  describe('POST /api/payments/refund', () => {
    test('should process refund successfully', async () => {
      const response = await request(app)
        .post('/api/payments/refund')
        .send({
          transactionId: 'txn_1234567890',
          amount: 50.00
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.refundId).toBeDefined();
      expect(response.body.status).toBe('refunded');
    });

    test('should reject refund with missing fields', async () => {
      const response = await request(app)
        .post('/api/payments/refund')
        .send({
          transactionId: 'txn_1234567890'
          // Missing amount
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBeDefined();
    });
  });
});
