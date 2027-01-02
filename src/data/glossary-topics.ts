// "Browse by theme" block at the top of /glossary/ and /he/glossary/.
// DAILY: add each new term's slug to one theme. The label is the entry's own `term`, without the part in parentheses.
// A slug missing here still shows in the full list below the block.
export const glossaryTopics: { en: string; he: string; items: string[] }[] = [
  { en: 'The basics', he: 'היסודות', items: ['tao', 'te', 'wu-wei', 'ziran', 'yin-and-yang', 'pu', 'qi', 'three-treasures', 'emptiness', 'useful-and-useless'] },
  { en: 'People, books and schools', he: 'אנשים, ספרים ואסכולות', items: ['tao-te-ching', 'lao-tzu', 'zhuangzi', 'the-nameless', 'i-ching', 'confucianism', 'butterfly-dream', 'cook-ding', 'zhenren', 'frog-in-the-well', 'sitting-and-forgetting'] },
  { en: 'How the Tao moves', he: 'איך הטאו נע', items: ['returning', 'heaven-and-earth-endure', 'when-the-tao-is-lost', 'the-tao-flows-everywhere', 'honoring-the-tao', 'the-one', 'embracing-the-one', 'the-mother', 'the-mystery', 'heaven', 'net-of-heaven', 'myriad-things', 'constancy', 'the-great-image', 'fortune-and-misfortune', 'dark-virtue'] },
  { en: 'Images from the book', he: 'דימויים מהספר', items: ['water', 'the-great-vessel', 'the-sacred-vessel', 'the-valley', 'the-infant', 'muddy-water', 'straw-dogs', 'the-bellows', 'heavy-root', 'deep-roots', 'the-whirlwind', 'the-great-road', 'standing-on-tiptoe', 'left-half-of-the-tally', 'the-dark-mirror', 'leaving-no-tracks'] },
  { en: 'Living quietly', he: 'לחיות בשקט', items: ['stillness', 'great-completion', 'contentment', 'knowing-when-to-stop', 'restraint', 'free-of-desire', 'dropping-every-day', 'rare-treasures', 'favor-and-disgrace', 'not-knowing', 'clarity', 'self-mastery', 'cultivate-virtue', 'standing-alone', 'beginning-small', 'stepping-back', 'followers-of-life', 'closing-the-openings', 'become-one-with-loss', 'having-a-body', 'knowing-without-going', 'give-up-sageliness'] },
  { en: 'With other people', he: 'עם אנשים אחרים', items: ['compassion', 'trust', 'sincere-words', 'great-eloquence', 'softness', 'bend-and-be-whole', 'not-contending', 'staying-low', 'knowing-the-masculine', 'no-fixed-mind', 'deep-sameness', 'repay-hatred-with-virtue', 'teaching-without-words'] },
  { en: 'Leading, power and war', he: 'הנהגה, כוח ומלחמה', items: ['cooking-a-small-fish', 'small-country', 'not-fearing-authority', 'the-master-executioner', 'weapons-are-ill-omened', 'the-one-who-grieves-wins'] },
];

// "Theme" line at the end of each glossary entry: the term's theme (first theme that lists it),
// its place in that theme, and the previous / next term in the same theme (wraps around).
// `terms` maps slug → term label for the entries that exist in that language.
export function glossaryThemeNav(slug: string, lang: 'en' | 'he', terms: Map<string, string>) {
  const clean = (s: string) => s.replace(/\s*\([^)]*\)\s*$/, '');
  for (const g of glossaryTopics) {
    const items = g.items.filter(i => terms.has(i));
    const i = items.indexOf(slug);
    if (i < 0 || items.length < 2) continue;
    const pick = (id: string) => ({ id, label: clean(terms.get(id)!) });
    return {
      name: lang === 'he' ? g.he : g.en,
      pos: i + 1,
      total: items.length,
      prev: pick(items[(i - 1 + items.length) % items.length]),
      next: pick(items[(i + 1) % items.length]),
    };
  }
  return undefined;
}
