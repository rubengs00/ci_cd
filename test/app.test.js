'use strict';

const request = require('supertest');
const { createApp, errorHandler } = require('../src/app');

describe('CI/CD Practice API', () => {
  const app = createApp();

  test('GET /health returns service status', async () => {
    const response = await request(app).get('/health').expect(200);

    expect(response.body.status).toBe('OK');
    expect(response.body.timestamp).toBeDefined();
  });

  test('GET /sum returns the addition result', async () => {
    const response = await request(app)
      .get('/sum')
      .query({ a: '4', b: '7' })
      .expect(200);

    expect(response.body).toEqual({ result: 11 });
  });

  test('GET /sum validates input parameters', async () => {
    const response = await request(app)
      .get('/sum')
      .query({ a: '4', b: 'not-a-number' })
      .expect(400);

    expect(response.body.error).toBe('Invalid number for parameter: b');
  });

  test('GET /info returns application metadata', async () => {
    const response = await request(app).get('/info').expect(200);

    expect(response.body.app).toBe('CI/CD Practice');
    expect(response.body.version).toBe('1.0.0');
  });

  test('GET /info uses runtime environment metadata when provided', async () => {
    process.env.APP_VERSION = 'test-sha';
    process.env.NODE_ENV = 'test';

    const response = await request(app).get('/info').expect(200);

    expect(response.body.version).toBe('test-sha');
    expect(response.body.environment).toBe('test');

    delete process.env.APP_VERSION;
    delete process.env.NODE_ENV;
  });

  test('GET /metrics exposes basic monitoring data', async () => {
    const response = await request(app).get('/metrics').expect(200);

    expect(response.text).toContain('app_up 1');
  });

  test('unknown routes return 404', async () => {
    const response = await request(app).get('/unknown').expect(404);

    expect(response.body.error).toBe('Not Found');
  });

  test('error handler delegates when headers were already sent', () => {
    const error = new Error('headers already sent');
    const next = jest.fn();

    errorHandler(error, {}, { headersSent: true }, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
