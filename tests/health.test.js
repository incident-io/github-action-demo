const request = require('supertest');
const app = require('../src/app');

describe('Health Check API', () => {
  describe('GET /api/health', () => {
    test('should return healthy status', async () => {
      const response = await request(app)
        .get('/api/health');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('healthy');
      expect(response.body.service).toBe('payment-api');
      expect(response.body.uptime).toBeDefined();
      expect(response.body.checks).toBeDefined();
    });

    test('should return all health check components', async () => {
      const response = await request(app)
        .get('/api/health');

      expect(response.status).toBe(200);
      expect(response.body.checks.database).toBe('connected');
      expect(response.body.checks.cache).toBe('connected');
      expect(response.body.checks.externalAPI).toBe('connected');
    });
  });

  describe('GET /api/health/ready', () => {
    test('should return readiness status', async () => {
      const response = await request(app)
        .get('/api/health/ready');

      expect(response.status).toBe(200);
      expect(response.body.ready).toBe(true);
      expect(response.body.timestamp).toBeDefined();
    });
  });

  describe('GET /api/health/live', () => {
    test('should return liveness status', async () => {
      const response = await request(app)
        .get('/api/health/live');

      expect(response.status).toBe(200);
      expect(response.body.alive).toBe(true);
      expect(response.body.timestamp).toBeDefined();
    });
  });
});
