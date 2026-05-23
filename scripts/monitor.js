'use strict';

const fs = require('node:fs');
const path = require('node:path');

const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
const reportsDirectory = path.join(process.cwd(), 'reports');
const samples = Number(process.env.MONITOR_SAMPLES || 3);
const maxAverageResponseMs = Number(process.env.MAX_AVERAGE_RESPONSE_MS || 1000);

async function sampleHealth() {
  const startedAt = Date.now();

  try {
    const response = await fetch(new URL('/health', baseUrl));

    return {
      ok: response.ok,
      status: response.status,
      responseTimeMs: Date.now() - startedAt
    };
  } catch (error) {
    return {
      ok: false,
      responseTimeMs: Date.now() - startedAt,
      error: error.message
    };
  }
}

async function main() {
  const results = [];

  for (let index = 0; index < samples; index += 1) {
    results.push(await sampleHealth());
  }

  const successfulResults = results.filter((result) => result.ok);
  const averageResponseMs = successfulResults.length === 0
    ? null
    : successfulResults.reduce((total, result) => total + result.responseTimeMs, 0) / successfulResults.length;

  const report = {
    baseUrl,
    createdAt: new Date().toISOString(),
    samples,
    maxAverageResponseMs,
    availabilityPercent: (successfulResults.length / samples) * 100,
    averageResponseMs,
    success: successfulResults.length === samples && averageResponseMs <= maxAverageResponseMs,
    results
  };

  fs.mkdirSync(reportsDirectory, { recursive: true });
  fs.writeFileSync(path.join(reportsDirectory, 'monitoring-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));

  if (!report.success) {
    process.exitCode = 1;
  }
}

main();

