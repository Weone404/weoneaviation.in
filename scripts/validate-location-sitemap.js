const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const pagesDir = path.join(rootDir, 'pages');
const sitemapPath = path.join(rootDir, '.generated-sitemap.xml');
const host = 'https://weoneaviation.in';
const ignoredDirs = new Set(['api', 'admin', '_next']);
const ignoredFiles = new Set([
  '_app.js',
  '_app.jsx',
  '_document.js',
  '_document.jsx',
  '404.js',
  '404.jsx',
  'sitemap.xml.js',
  'robots.txt.js',
]);

function collectPageFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirs.has(entry.name)) files.push(...collectPageFiles(fullPath));
    } else if (entry.isFile() && /\.(js|jsx)$/.test(entry.name) && !ignoredFiles.has(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

function pageFileToRoute(filePath) {
  let rel = path.relative(pagesDir, filePath).replace(/\\/g, '/');
  if (rel.includes('[')) return null;
  rel = rel.replace(/\.(js|jsx)$/, '');
  if (rel === 'index') return '/';
  rel = rel.replace(/\/index$/, '');
  return `/${rel}`;
}

function redirectSources() {
  const config = fs.readFileSync(path.join(rootDir, 'next.config.js'), 'utf8');
  const sources = new Set();
  for (const match of config.matchAll(/source:\s*'([^']+)'/g)) {
    if (!match[1].includes(':') && !match[1].includes('*') && !match[1].endsWith('/')) {
      sources.add(match[1].toLowerCase());
    }
  }
  return sources;
}

function sourceIsExcluded(filePath, route) {
  const source = fs.readFileSync(filePath, 'utf8');
  const layout = source.match(/<Layout\b[^>]*>/s)?.[0] || '';
  if (/\bnoindex\b/i.test(layout)) return true;
  const metaTags = source.match(/<meta\b[^>]*>/gi) || [];
  if (metaTags.some((tag) => /\bname\s*=\s*["']robots["']/i.test(tag)
    && /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(tag))) return true;
  const canonical = layout.match(/\bcanonical\s*=\s*(["'])(.*?)\1/i)?.[2];
  if (canonical) {
    let canonicalPath = canonical;
    if (/^https?:\/\//i.test(canonical)) canonicalPath = new URL(canonical).pathname;
    canonicalPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    if (canonicalPath !== route) return true;
  }
  return false;
}

function readLocations(xml) {
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset\b[^>]*>[\s\S]*<\/urlset>\s*$/);
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.ok(locations.length <= 50000);
  assert.equal(locations.length, new Set(locations).size, 'Sitemap contains duplicate URLs.');
  return locations;
}

async function main() {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locations = readLocations(xml);
  const redirected = redirectSources();
  const inventory = new Set();
  for (const filePath of collectPageFiles(pagesDir)) {
    const route = pageFileToRoute(filePath);
    if (!route || redirected.has(route.toLowerCase()) || sourceIsExcluded(filePath, route)) continue;
    inventory.add(route);
  }

  const sitemapRoutes = locations.map((location) => {
    const url = new URL(location);
    assert.equal(url.origin, host, `Non-apex sitemap URL: ${location}`);
    assert.equal(url.protocol, 'https:', `Non-HTTPS sitemap URL: ${location}`);
    assert.equal(url.search, '', `Sitemap URL has a query: ${location}`);
    assert.equal(url.hash, '', `Sitemap URL has a fragment: ${location}`);
    assert.ok(url.pathname === '/' || !url.pathname.endsWith('/'), `Sitemap URL has trailing slash: ${location}`);
    assert.ok(!redirected.has(url.pathname.toLowerCase()), `Sitemap URL is redirected: ${location}`);
    assert.ok(!/(?:^|\/)\d{6}(?:\/|$)/.test(url.pathname), `Sitemap URL is a PIN-code GEO route: ${location}`);
    return url.pathname;
  });

  const sitemapSet = new Set(sitemapRoutes);
  for (const route of sitemapRoutes) {
    assert.ok(inventory.has(route) || /^\/blogs\/[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(route),
      `Sitemap URL lacks a local manual-route or published-blog source: ${route}`);
  }

  const important = [
    '/',
    '/commercial-pilot-license',
    '/commercial-pilot-license-syllabus',
    '/commercial-pilot-license-eligibility',
    '/dgca-ground-classes',
    '/dgca-pariksha',
    '/pilot-training-in-india',
    '/pilot-training-in-delhi',
    '/pilot-salary',
    '/blogs/pilot-salary-in-india',
  ];
  for (const route of important) assert.ok(sitemapSet.has(route), `Important page missing: ${route}`);

  let live200 = 0;
  let liveFailures = [];
  await Promise.all(locations.map(async (location) => {
    try {
      const response = await fetch(location, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
      if (response.status !== 200) liveFailures.push(`${location} -> HTTP ${response.status}`);
      else live200 += 1;
      if (response.status === 200) {
        const html = await response.text();
        const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i)?.[1]
          || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i)?.[1];
        if (canonical && canonical !== location) liveFailures.push(`${location} -> canonical ${canonical}`);
        if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*\bnoindex\b[^"']*["'][^>]*>/i.test(html)) {
          liveFailures.push(`${location} -> noindex`);
        }
      }
    } catch (error) {
      liveFailures.push(`${location} -> fetch error: ${error.message}`);
    }
  }));

  assert.equal(liveFailures.length, 0, `Sitemap HTTP/canonical validation failed:\n${liveFailures.join('\n')}`);
  console.log(`Validated non-GEO sitemap: ${locations.length} unique HTTPS URLs; ${live200} live 200 responses; no duplicates, redirects, 404/5xx, noindex, or non-self-canonical URLs.`);
}

main().catch((error) => {
  console.error(`validate-location-sitemap: ${error.message}`);
  process.exitCode = 1;
});
