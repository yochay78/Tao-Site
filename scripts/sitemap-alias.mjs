// Post-build: write dist/sitemap.xml — one plain <urlset> (loc + lastmod only, standard namespace only)
// merged from the @astrojs/sitemap output (dist/sitemap-N.xml).
// Why: Google Search Console kept reporting the generated sitemap-0.xml as "Couldn't fetch / could not
// be read" and discovered 0 pages from it. /sitemap.xml is the conventional single-file sitemap.
// Safety: if the result looks wrong, the build fails, so Render keeps the last good deploy live.
import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const site = (process.env.SITE_URL || 'https://silent-power.onrender.com').replace(/\/$/, '');
const parts = fs.readdirSync(dist).filter(f => /^sitemap-\d+\.xml$/.test(f)).sort();
if (!parts.length) fail('no sitemap-N.xml files in dist/');

const urls = new Map();
for (const f of parts) {
  const xml = fs.readFileSync(path.join(dist, f), 'utf8');
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = (block.match(/<loc>([^<]+)<\/loc>/) || [])[1];
    const lastmod = (block.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
    if (loc) urls.set(loc.trim(), lastmod ? lastmod.trim() : null);
  }
}

// Checks
const MIN_URLS = 50;
if (urls.size < MIN_URLS) fail(`only ${urls.size} URLs (expected at least ${MIN_URLS})`);
if (urls.size > 50000) fail(`${urls.size} URLs is over the 50,000 sitemap limit`);
for (const [loc, lastmod] of urls) {
  if (!loc.startsWith(site + '/')) fail(`URL outside ${site}: ${loc}`);
  if (/[\s<>"'&]/.test(loc)) fail(`URL needs escaping: ${loc}`);
  if (lastmod && Number.isNaN(Date.parse(lastmod))) fail(`bad lastmod "${lastmod}" for ${loc}`);
}

const body = [...urls]
  .map(([loc, lastmod]) => `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`)
  .join('\n');
const out = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
if (Buffer.byteLength(out) > 50 * 1024 * 1024) fail('sitemap.xml is over 50 MB');

fs.writeFileSync(path.join(dist, 'sitemap.xml'), out);
console.log(`sitemap.xml: ${urls.size} URLs written (from ${parts.join(', ')})`);

function fail(msg) {
  console.error(`sitemap.xml check failed: ${msg}`);
  process.exit(1);
}
