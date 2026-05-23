'use strict';

const fs = require('node:fs');
const path = require('node:path');

const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
const reportsDirectory = path.join(process.cwd(), 'reports');

async function checkEndpoint(name, endpoint, validate) {
  const startedAt = Date.now();

  try {
    const response = await fetch(new URL(endpoint, baseUrl));
    const body = await response.text();
    const parsedBody = body ? JSON.parse(body) : {};
    const valid = response.ok && validate(parsedBody, body);

    return {
      name,
      endpoint,
      status: response.status,
      responseTimeMs: Date.now() - startedAt,
      ok: valid
    };
  } catch (error) {
    return {
      name,
      endpoint,
      responseTimeMs: Date.now() - startedAt,
      ok: false,
      error: error.message
    };
  }
}

async function main() {
  const results = await Promise.all([
    checkEndpoint('health', '/health', (body) => body.status === 'OK'),
    checkEndpoint('info', '/info', (body) => body.app === 'CI/CD Practice'),
    checkEndpoint('sum', '/sum?a=2&b=3', (body) => body.result === 5)
  ]);

  const report = {
    baseUrl,
    createdAt: new Date().toISOString(),
    success: results.every((result) => result.ok),
    results
  };

  fs.mkdirSync(reportsDirectory, { recursive: true });
  fs.writeFileSync(path.join(reportsDirectory, 'smoke-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));

  if (!report.success) {
    process.exitCode = 1;
  }
}

main();

