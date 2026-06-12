#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const appDir = path.join(root, 'app');
const scanDirs = [path.join(root, 'app'), path.join(root, 'components')];

function getPageRoutes() {
  const routes = new Set(['/']);

  function walk(dir, parts = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('_')) continue;
      const full = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        walk(full, [...parts, entry.name]);
      }

      if (entry.isFile() && entry.name === 'page.tsx') {
        const clean = parts.filter((p) => p !== 'app');
        const route = `/${clean.join('/')}`.replace(/\/+/g, '/');
        routes.add(route === '/' ? '/' : route);
      }
    }
  }

  walk(appDir, ['app']);
  return routes;
}

function extractLinks(content) {
  const links = [];
  const patterns = [
    /href\s*=\s*"(\/[^"]*)"/g,
    /href\s*=\s*'([^']*)'/g,
  ];

  for (const pattern of patterns) {
    let m;
    while ((m = pattern.exec(content))) {
      links.push(m[1]);
    }
  }

  return links;
}

function collectCodeFiles(dir, acc = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectCodeFiles(full, acc);
    if (entry.isFile() && /\.(tsx?|jsx?)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const routes = getPageRoutes();
const files = scanDirs.flatMap((dir) => collectCodeFiles(dir));
const broken = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const links = extractLinks(content);

  for (const href of links) {
    if (!href.startsWith('/')) continue;
    if (href.startsWith('/#')) continue;

    const base = href.split('?')[0];
    if (base.includes('[') || base.includes(']')) continue;

    const found =
      routes.has(base) ||
      Array.from(routes).some((route) => route.includes('[') && base.startsWith(route.split('/[')[0]));

    if (!found) {
      broken.push({ file: path.relative(root, file), href });
    }
  }
}

if (broken.length === 0) {
  console.log('Route integrity check passed: no broken internal href found.');
  process.exit(0);
}

console.error('Broken internal href entries found:');
for (const item of broken) {
  console.error(`- ${item.file}: ${item.href}`);
}
process.exit(1);
