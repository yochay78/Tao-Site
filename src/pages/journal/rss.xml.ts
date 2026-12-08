import { getCollection } from 'astro:content';
import { rss } from '../../data/rss';
export const GET = async () => rss({
  title: 'Silent Power Journal | Tao Te Ching',
  description: 'Short, practical essays on the Tao Te Ching: what Lao Tzu says about overthinking, fear, love, change, discipline and everyday life.',
  home: 'https://silentpower.me/journal/', self: 'https://silentpower.me/journal/rss.xml', lang: 'en',
  base: 'https://silentpower.me/journal/', items: await getCollection('journal'),
});
