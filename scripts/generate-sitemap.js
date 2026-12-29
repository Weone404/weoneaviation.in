const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const rootDir = path.resolve(__dirname, '..');
const pagesDir = path.join(rootDir, 'pages');
const outputPath = path.join(rootDir, '.generated-sitemap.xml');
const fallbackOutputPath = path.join(rootDir, 'sitemap.xml');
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

function toPosix(filePath) {
  return filePath.split(path.sep).join('/');
}

function normalizeRoute(route) {
  if (route === '/') return '/';
  return route.replace(/\/+$/, '');
}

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
  let rel = toPosix(path.relative(pagesDir, filePath));
  if (rel.includes('[')) return null;
  rel = rel.replace(/\.(js|jsx)$/, '');
  if (rel === 'index') return '/';
  rel = rel.replace(/\/index$/, '');
  return `/${rel}`;
}

function redirectSources() {
  const config = fs.readFileSync(path.join(rootDir, 'next.config.js'), 'utf8');
  const sources = new Set();
  const re = /source:\s*'([^']+)'/g;
  let match;
  while ((match = re.exec(config))) {
    if (!match[1].includes(':') && !match[1].includes('*') && !match[1].endsWith('/')) {
      sources.add(match[1].toLowerCase());
    }
  }
  return sources;
}

function sourceIsExcluded(filePath, route) {
  const source = fs.readFileSync(filePath, 'utf8');
  const layout = source.match(/<Layout\b[^>]*>/s)?.[0] || '';
  const canonical = layout.match(/\bcanonical\s*=\s*(["'])(.*?)\1/i)?.[2];
  if (/\bnoindex\b/i.test(layout)) return true;
  const metaTags = source.match(/<meta\b[^>]*>/gi) || [];
  if (metaTags.some((tag) => /\bname\s*=\s*["']robots["']/i.test(tag)
    && /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(tag))) return true;
  if (canonical && /^https?:\/\//i.test(canonical)) {
    try {
      if (normalizeRoute(new URL(canonical).pathname) !== route) return true;
    } catch {
      return true;
    }
  } else if (canonical && normalizeRoute(canonical) !== route) {
    return true;
  }
  return false;
}

function extractPublishedFileBlogs() {
  const blogDir = path.join(pagesDir, 'blogs');
  return collectPageFiles(blogDir)
    .map((filePath) => pageFileToRoute(filePath))
    .filter((route) => route && route !== '/blogs');
}

function getLastCommitDate(filePath) {
  try {
    const relative = toPosix(path.relative(rootDir, filePath));
    return execFileSync('git', ['log', '-1', '--format=%cd', '--date=short', '--', relative], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim() || null;
  } catch {
    return null;
  }
}

function getAttribute(tag, attribute) {
  return tag.match(new RegExp(`\\b${attribute}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2] || null;
}

async function validateRoute(route) {
  const url = `${host}${route}`;
  try {
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
    if (response.status !== 200) return null;
    const html = await response.text();
    const canonicalTag = (html.match(/<link\b[^>]*>/gi) || [])
      .find((tag) => /\brel\s*=\s*["']canonical["']/i.test(tag));
    if (canonicalTag && getAttribute(canonicalTag, 'href') !== url) return null;
    const robotsTag = (html.match(/<meta\b[^>]*>/gi) || [])
      .find((tag) => /\bname\s*=\s*["']robots["']/i.test(tag));
    if (robotsTag && /\bnoindex\b/i.test(getAttribute(robotsTag, 'content') || '')) return null;
    return route;
  } catch {
    return null;
  }
}

async function discoverPublishedBlogRoutesFromProduction() {
  const routes = new Set();
  try {
    const response = await fetch(`${host}/blogs`, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return routes;
    const html = await response.text();
    for (const match of html.matchAll(/\bhref\s*=\s*(["'])(.*?)\1/gi)) {
      const href = match[2];
      let url;
      try {
        url = new URL(href, `${host}/blogs`);
      } catch {
        continue;
      }
      if (url.origin !== host || url.search || url.hash) continue;
      if (/^\/blogs\/[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(url.pathname)) {
        routes.add(normalizeRoute(url.pathname));
      }
    }
  } catch {
    // The local file registry remains authoritative when production is unavailable.
  }
  return routes;
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function build() {
  const redirected = redirectSources();
  const candidates = new Map();

  for (const filePath of collectPageFiles(pagesDir)) {
    const route = pageFileToRoute(filePath);
    if (!route || redirected.has(route.toLowerCase()) || sourceIsExcluded(filePath, route)) continue;
    candidates.set(route, filePath);
  }

  for (const route of extractPublishedFileBlogs()) {
    const filePath = path.join(pagesDir, route.slice(1) + '.jsx');
    if (!redirected.has(route.toLowerCase()) && !sourceIsExcluded(filePath, route)) {
      candidates.set(route, filePath);
    }
  }

  for (const route of await discoverPublishedBlogRoutesFromProduction()) {
    if (!redirected.has(route.toLowerCase())) candidates.set(route, null);
  }

  const routes = [...candidates.keys()].sort();
  const validated = (await Promise.all(routes.map(validateRoute))).filter(Boolean);
  const uniqueRoutes = [...new Set(validated)].sort();

  const entries = uniqueRoutes.map((route) => {
    const filePath = candidates.get(route);
    const lastmod = filePath ? getLastCommitDate(filePath) : null;
    const lastmodXml = lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` : '';
    const priority = route === '/'
      ? '1.0'
      : route.startsWith('/courses') || route.startsWith('/pilot-training-in') || route.startsWith('/how-to-become-a-pilot')
        ? '0.9'
        : route.startsWith('/blogs')
          ? '0.7'
          : '0.8';
    const changefreq = route === '/' ? 'weekly' : 'monthly';
    return `  <url>\n    <loc>${escapeXml(`${host}${route}`)}</loc>\n${lastmodXml}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(outputPath, xml, 'utf8');
  fs.writeFileSync(fallbackOutputPath, xml, 'utf8');

  const generatedSitemapsDir = path.join(rootDir, 'public', 'generated-sitemaps');
  if (fs.existsSync(generatedSitemapsDir)) {
    for (const fileName of fs.readdirSync(generatedSitemapsDir)) {
      if (/^locations-\d{4}\.xml$/.test(fileName)) {
        fs.unlinkSync(path.join(generatedSitemapsDir, fileName));
      }
    }
  }

  return { count: uniqueRoutes.length, routes: uniqueRoutes };
}

build()
  .then(({ count }) => {
    console.log(`Wrote non-GEO sitemap: ${count} URLs in .generated-sitemap.xml and sitemap.xml.`);
  })
  .catch((error) => {
    console.error(`generate-sitemap: ${error.message}`);
    process.exitCode = 1;
  });
