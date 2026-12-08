// Minimal RSS 2.0 builder for the journals (no extra dependency).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
type Item = { id: string; data: { title: string; description: string; date: Date } };
export function rss(opts: { title: string; description: string; home: string; self: string; lang: string; base: string; items: Item[] }) {
  const items = [...opts.items].sort((a, b) => +b.data.date - +a.data.date);
  const last = items[0]?.data.date ?? new Date();
  let x = '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n';
  x += `<title>${esc(opts.title)}</title>\n<link>${opts.home}</link>\n<description>${esc(opts.description)}</description>\n<language>${opts.lang}</language>\n`;
  x += `<lastBuildDate>${last.toUTCString()}</lastBuildDate>\n<atom:link href="${opts.self}" rel="self" type="application/rss+xml"/>\n`;
  for (const j of items) {
    const url = `${opts.base}${j.id}/`;
    x += `<item><title>${esc(j.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${j.data.date.toUTCString()}</pubDate><description>${esc(j.data.description)}</description></item>\n`;
  }
  x += '</channel>\n</rss>\n';
  return new Response(x, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
