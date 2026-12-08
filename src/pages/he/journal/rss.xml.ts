import { getCollection } from 'astro:content';
import { rss } from '../../../data/rss';
export const GET = async () => rss({
  title: 'היומן של Silent Power | טאו טה צ\'ינג',
  description: 'מאמרים קצרים ומעשיים על הטאו טה צ\'ינג: מה לאו דזה אומר על מחשבות, פחד, אהבה, שינוי, משמעת וחיי היומיום.',
  home: 'https://silentpower.me/he/journal/', self: 'https://silentpower.me/he/journal/rss.xml', lang: 'he',
  base: 'https://silentpower.me/he/journal/', items: await getCollection('journalHe'),
});
