// Generates social share images (1200x630 PNG) for the EN and HE journal, the Taoism glossary and the 81 chapters:
//   public/og/journal/<slug>.png, public/og/he/journal/<slug>.png,
//   public/og/glossary/<slug>.png, public/og/he/glossary/<slug>.png,
//   public/og/tao/<n>.png, public/og/he/tao/<n>.png
// The journal / glossary / chapter pages use these as og:image / twitter:image (+ Article.image) when the file
// exists (otherwise they fall back to /og.png). Not part of `npm run build`: run it after adding content.
//
// Usage: FONT_DIR=<dir with @fontsource packages> node scripts/og-journal.mjs [--force]
//   FONT_DIR must contain @fontsource/{cormorant-garamond,inter,frank-ruhl-libre,heebo}
//   (e.g. `npm i --prefix /tmp/fonts @fontsource/cormorant-garamond @fontsource/inter @fontsource/frank-ruhl-libre @fontsource/heebo`
//   then FONT_DIR=/tmp/fonts/node_modules). Requires Playwright + Chromium on the machine.
import { readFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
// Playwright is not a project dependency: use a local install if present, else the global one.
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = createRequire(join(execSync('npm root -g').toString().trim(), 'x'))('playwright')); }

const ROOT = new URL('..', import.meta.url).pathname;
const FONT_DIR = process.env.FONT_DIR;
if (!FONT_DIR) { console.error('Set FONT_DIR (see header).'); process.exit(1); }
const force = process.argv.includes('--force');
// Inline fonts as data: URLs (file:// fonts are not loaded into a setContent page).
const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(join(FONT_DIR, '@fontsource', pkg, 'files', file)).toString('base64')}`;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const field = (src, key) => {
  const m = src.match(new RegExp(`^${key}: "((?:[^"\\\\]|\\\\.)*)"`, 'm'));
  return m ? m[1].replace(/\\"/g, '"') : '';
};

function html({ title, chapter, he }) {
  // Split "Main title: subtitle" for a calmer two-level layout.
  const i = title.indexOf(':');
  const main = i > 0 ? title.slice(0, i) : title;
  const sub = i > 0 ? title.slice(i + 1).trim() : '';
  const size = main.length > 64 ? 56 : main.length > 48 ? 64 : main.length > 32 ? 74 : 86;
  return `<!doctype html><html lang="${he ? 'he' : 'en'}" dir="${he ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
@font-face{font-family:Corm;src:url(${font('cormorant-garamond', 'cormorant-garamond-latin-700-normal.woff2')})}
@font-face{font-family:Inter;src:url(${font('inter', 'inter-latin-500-normal.woff2')})}
@font-face{font-family:Frank;src:url(${font('frank-ruhl-libre', 'frank-ruhl-libre-hebrew-700-normal.woff2')})}
@font-face{font-family:Heebo;src:url(${font('heebo', 'heebo-hebrew-500-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f6f1e6;color:#16130f;display:flex;flex-direction:column;justify-content:center;padding:70px 90px;position:relative;font-family:${he ? 'Frank,Corm' : 'Corm'},serif}
.seal{position:absolute;top:60px;${he ? 'left' : 'right'}:90px;width:96px;height:96px;background:#a8321f;color:#f6f1e6;font:72px/96px 'Noto Serif CJK SC',serif;text-align:center}
.label{font:500 24px ${he ? 'Heebo' : 'Inter'},sans-serif;letter-spacing:${he ? '1px' : '3px'};text-transform:uppercase;color:#9a7b2f;margin-bottom:26px;max-width:900px}
h1{font-size:${size}px;line-height:1.08;font-weight:700;max-width:${he ? 960 : 900}px}
.sub{font-size:40px;line-height:1.2;margin-top:22px;color:#4a4238;max-width:960px}
.foot{position:absolute;bottom:56px;${he ? 'right' : 'left'}:90px;font:500 22px ${he ? 'Heebo' : 'Inter'},sans-serif;letter-spacing:${he ? '1px' : '6px'};color:#9a7b2f}
.rule{width:80px;height:3px;background:#a8321f;margin-bottom:28px}
</style></head><body><div class="seal">道</div><div class="rule"></div><div class="label">${esc(chapter)}</div><h1>${esc(main)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}<div class="foot">${he ? 'SILENT POWER · טאו טה צ\'ינג' : 'SILENT POWER · SILENTPOWER.ME'}</div></body></html>`;
}

const sets = [
  { dir: 'src/content/journal', out: 'public/og/journal', he: false },
  { dir: 'src/content/journal-he', out: 'public/og/he/journal', he: true },
  { dir: 'src/content/glossary', out: 'public/og/glossary', he: false, glossary: true },
  { dir: 'src/content/glossary-he', out: 'public/og/he/glossary', he: true, glossary: true },
];
// Glossary cards: the term as the title, "Taoism Glossary · <Chinese>" as the label.
const glossaryCard = (src, he) => {
  const zh = field(src, 'aka').split('·')[0].trim();
  return { title: field(src, 'term'), chapter: (he ? 'מילון הטאו' : 'Taoism Glossary') + (zh ? ` · ${zh}` : '') };
};
// Chapter cards: the chapter's note title, "Tao Te Ching · Chapter N" as the label.
// Titles are read from the notes files with a regex (they are TS modules loaded by Vite at build time).
const noteTitles = (files) => {
  const re = /^(\d+): \{\s*\n\s*title: (['"`])((?:\\.|(?!\2).)*)\2,/gm, m = {};
  for (const f of files) for (const x of readFileSync(join(ROOT, f), 'utf8').matchAll(re)) m[x[1]] = x[3].replace(/\\(.)/g, '$1');
  return m;
};
const notesIn = d => readdirSync(join(ROOT, d)).filter(f => f.endsWith('.ts')).map(f => `${d}/${f}`);
const chapterSets = [
  { titles: noteTitles(['src/data/tao-notes.ts', ...notesIn('src/data/notes-en')]), out: 'public/og/tao', he: false },
  { titles: noteTitles(notesIn('src/data/notes-he')), out: 'public/og/he/tao', he: true },
];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
let made = 0;
for (const s of sets) {
  mkdirSync(join(ROOT, s.out), { recursive: true });
  for (const f of readdirSync(join(ROOT, s.dir)).filter(f => f.endsWith('.md'))) {
    const slug = f.replace(/\.md$/, '');
    const dest = join(ROOT, s.out, `${slug}.png`);
    if (existsSync(dest) && !force) continue;
    const src = readFileSync(join(ROOT, s.dir, f), 'utf8');
    const card = s.glossary ? glossaryCard(src, s.he) : { title: field(src, 'title'), chapter: field(src, 'chapter') };
    await page.setContent(html({ ...card, he: s.he }), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: dest, type: 'png' });
    made++;
  }
}
for (const s of chapterSets) {
  mkdirSync(join(ROOT, s.out), { recursive: true });
  for (const [n, title] of Object.entries(s.titles)) {
    const dest = join(ROOT, s.out, `${n}.png`);
    if (existsSync(dest) && !force) continue;
    const chapter = s.he ? `טאו טה צ'ינג · פרק ${n} מתוך 81` : `Tao Te Ching · Chapter ${n} of 81`;
    await page.setContent(html({ title, chapter, he: s.he }), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: dest, type: 'png' });
    made++;
  }
}
await browser.close();
console.log(`og-journal: ${made} image(s) written`);
