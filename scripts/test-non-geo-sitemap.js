const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const pagesDir = path.join(rootDir, 'pages');
const sitemapPath = path.join(rootDir, '.generated-sitemap.xml');
const host = 'https://weoneaviation.in';
const ignoredDirs = new Set(['api', 'admin', '_next']);

function collectFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirs.has(entry.name)) files.push(...collectFiles(fullPath));
    } else if (entry.isFile() && /\.(js|jsx)$/.test(entry.name)
      && !/^(_app|_document|404|sitemap\.xml|robots\.txt)/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

function routeFor(filePath) {
  let rel = path.relative(pagesDir, filePath).replace(/\\/g, '/');
  if (rel.includes('[')) return null;
  rel = rel.replace(/\.(js|jsx)$/, '');
  if (rel === 'index') return '/';
  rel = rel.replace(/\/index$/, '');
  return `/${rel}`;
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.ok(locations.length > 0);
assert.equal(locations.length, new Set(locations).size);

const routes = locations.map((location) => {
  const url = new URL(location);
  assert.equal(url.origin, host);
  assert.equal(url.search, '');
  assert.equal(url.hash, '');
  return url.pathname;
});
const sitemapRoutes = new Set(routes);

const manuallyCreated = collectFiles(pagesDir)
  .map(routeFor)
  .filter(Boolean);

const important = [
  '/',
  '/commercial-pilot-license',
  '/commercial-pilot-license-admission-process',
  '/commercial-pilot-license-eligibility',
  '/commercial-pilot-license-salary',
  '/commercial-pilot-license-syllabus',
  '/dgca-ground-classes',
  '/dgca-ground-classes-in-india',
  '/dgca-computer-number',
  '/dgca-pariksha',
  '/pilot-training-in-india',
  '/pilot-training-in-delhi',
  '/pilot-training-in-dwarka',
  '/pilot-salary',
  '/blogs/pilot-salary-in-india',
];

for (const route of important) {
  assert.ok(sitemapRoutes.has(route), `Regression: manually created page excluded: ${route}`);
}

for (const route of manuallyCreated.filter((candidate) => (
  candidate !== '/pilot-training-near'
  && !candidate.startsWith('/sitemap')
  && !candidate.startsWith('/doubt')
))) {
  const filePath = [
    path.join(pagesDir, `${route.slice(1)}.jsx`),
    path.join(pagesDir, `${route.slice(1)}.js`),
  ].find((candidate) => fs.existsSync(candidate));
  if (!filePath) continue;
  const source = fs.readFileSync(filePath, 'utf8');
  if (/\bnoindex\b/i.test(source)) continue;
  if (route.startsWith('/blogs/')) {
    assert.ok(sitemapRoutes.has(route), `Regression: published blog excluded: ${route}`);
  }
}

for (const route of sitemapRoutes) {
  assert.ok(!/(?:^|\/)\d{6}(?:\/|$)/.test(route), `GEO PIN route remained: ${route}`);
  assert.ok(!/^\/pilot-training-near\/[^/]+$/i.test(route), `GEO locality route remained: ${route}`);
}

console.log(`Non-GEO sitemap regression passed: ${routes.length} URLs; all important pages and published file blogs retained.`);
