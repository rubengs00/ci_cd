'use strict';

const express = require('express');
const packageJson = require('../package.json');
const { sum } = require('./math');

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    next(error);
    return;
  }

  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    error: statusCode >= 500 ? 'Internal Server Error' : error.message
  });
}

function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/health', (req, res) => {
    res.json({
      status: 'OK',
      uptime: Number(process.uptime().toFixed(2)),
      timestamp: new Date().toISOString()
    });
  });

  app.get('/sum', (req, res, next) => {
    try {
      res.json({ result: sum(req.query.a, req.query.b) });
    } catch (error) {
      next(error);
    }
  });

  app.get('/info', (req, res) => {
    res.json({
      app: 'CI/CD Practice',
      version: process.env.APP_VERSION || packageJson.version,
      environment: process.env.NODE_ENV || 'development'
    });
  });

  app.get('/metrics', (req, res) => {
    res.type('text/plain').send([
      '# HELP app_up Application availability indicator',
      '# TYPE app_up gauge',
      'app_up 1',
      '# HELP app_uptime_seconds Application uptime in seconds',
      '# TYPE app_uptime_seconds gauge',
      `app_uptime_seconds ${Math.floor(process.uptime())}`
    ].join('\n'));
  });

  app.use((req, res) => {
    res.status(404).json({
      error: 'Not Found',
      path: req.path
    });
  });

  app.use(errorHandler);

  return app;
}

module.exports = {
  createApp,
  errorHandler
};
