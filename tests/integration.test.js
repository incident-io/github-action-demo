const request = require('supertest');
const app = require('../src/app');

describe('Integration Tests', () => {
  describe('Full Payment Flow', () => {
    test('should complete full payment and refund flow', async () => {
      // Step 1: Check service health
      const healthResponse = await request(app)
        .get('/api/health');

      expect(healthResponse.status).toBe(200);
      expect(healthResponse.body.status).toBe('healthy');

      // Step 2: Process payment
      const paymentResponse = await request(app)
        .post('/api/payments/process')
        .send({
          amount: 250.00,
          currency: 'USD',
          cardNumber: '4111111111111111'
        });

      expect(paymentResponse.status).toBe(200);
      expect(paymentResponse.body.success).toBe(true);
      const transactionId = paymentResponse.body.transactionId;

      // Step 3: Check payment status
      const statusResponse = await request(app)
        .get(`/api/payments/status/${transactionId}`);

      expect(statusResponse.status).toBe(200);
      expect(statusResponse.body.status).toBe('completed');

      // Step 4: Process refund
      const refundResponse = await request(app)
        .post('/api/payments/refund')
        .send({
          transactionId,
          amount: 250.00
        });

      expect(refundResponse.status).toBe(200);
      expect(refundResponse.body.success).toBe(true);
      expect(refundResponse.body.status).toBe('refunded');
    });
  });

  describe('Account Balance Flow', () => {
    test('should check and update account balance', async () => {
      const accountId = 'test_account_123';

      // Step 1: Check initial balance
      const balanceResponse = await request(app)
        .get(`/api/balance/${accountId}`);

      expect(balanceResponse.status).toBe(200);
      expect(balanceResponse.body.accountId).toBe(accountId);
      expect(balanceResponse.body.available).toBeDefined();

      // Step 2: Credit account
      const creditResponse = await request(app)
        .post(`/api/balance/${accountId}/update`)
        .send({
          amount: 100.00,
          type: 'credit'
        });

      expect(creditResponse.status).toBe(200);
      expect(creditResponse.body.success).toBe(true);
      expect(creditResponse.body.type).toBe('credit');

      // Step 3: Debit account
      const debitResponse = await request(app)
        .post(`/api/balance/${accountId}/update`)
        .send({
          amount: 50.00,
          type: 'debit'
        });

      expect(debitResponse.status).toBe(200);
      expect(debitResponse.body.success).toBe(true);
      expect(debitResponse.body.type).toBe('debit');
    });
  });

  describe('Error Handling', () => {
    test('should handle 404 errors gracefully', async () => {
      const response = await request(app)
        .get('/api/nonexistent');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Not found');
    });

    test('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/payments/process')
        .set('Content-Type', 'application/json')
        .send('invalid json');

      expect(response.status).toBe(500);
      expect(response.body.error).toBe('Internal server error');
    });
  });

  describe('API Root', () => {
    test('should return API information', async () => {
      const response = await request(app)
        .get('/');

      expect(response.status).toBe(200);
      expect(response.body.service).toBe('Payment API');
      expect(response.body.version).toBeDefined();
      expect(response.body.endpoints).toBeDefined();
    });
  });
});
