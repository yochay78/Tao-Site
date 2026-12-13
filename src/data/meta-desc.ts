// Search engines show roughly the first 150–160 characters of a meta description.
// Long frontmatter descriptions (used in full on the page, in llms.txt and og:description)
// are trimmed for <meta name="description"> at a sentence boundary, or at a word boundary with "…".
export function metaDescription(d: string, max = 160): string {
  const s = (d ?? '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const parts = s.split(/(?<=[.?!][”"״'’)]?)\s+/);
  let out = '';
  for (const p of parts) {
    const next = out ? `${out} ${p}` : p;
    if (next.length > max) break;
    out = next;
  }
  if (out.length >= 110) return out;
  const cut = s.slice(0, max - 1);
  const sp = cut.lastIndexOf(' ');
  return (sp > 80 ? cut.slice(0, sp) : cut).replace(/[\s,;:—–-]+$/, '') + '…';
}
