'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const dist = path.join(root, 'dist');

function copyDirectory(source, target) {
  fs.mkdirSync(target, { recursive: true });

  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
  }
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

copyDirectory(path.join(root, 'src'), path.join(dist, 'src'));
fs.copyFileSync(path.join(root, 'package.json'), path.join(dist, 'package.json'));

if (fs.existsSync(path.join(root, 'package-lock.json'))) {
  fs.copyFileSync(path.join(root, 'package-lock.json'), path.join(dist, 'package-lock.json'));
}

fs.writeFileSync(path.join(dist, 'build-info.json'), JSON.stringify({
  name: 'cicd-practice',
  buildTime: new Date().toISOString(),
  gitSha: process.env.GITHUB_SHA || 'local',
  node: process.version
}, null, 2));

console.log('Build prepared in dist/.');

