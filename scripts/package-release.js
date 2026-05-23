'use strict';

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const packageJson = require('../package.json');

const releaseDirectory = path.join(process.cwd(), 'release');
const npmCacheDirectory = path.join(process.cwd(), '.npm-cache');

fs.rmSync(releaseDirectory, { recursive: true, force: true });
fs.mkdirSync(releaseDirectory, { recursive: true });
fs.mkdirSync(npmCacheDirectory, { recursive: true });

execFileSync('npm', ['pack', '--pack-destination', releaseDirectory], {
  env: {
    ...process.env,
    npm_config_cache: npmCacheDirectory
  },
  stdio: 'inherit',
  shell: process.platform === 'win32'
});

fs.writeFileSync(path.join(releaseDirectory, 'manifest.json'), JSON.stringify({
  name: packageJson.name,
  version: packageJson.version,
  gitSha: process.env.GITHUB_SHA || 'local',
  createdAt: new Date().toISOString()
}, null, 2));

console.log('Release artifact generated in release/.');
