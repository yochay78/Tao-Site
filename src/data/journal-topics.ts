// "Browse by theme" block at the top of /journal/ and /he/journal/.
// DAILY: add each new article's slug to one theme, with a short label [EN, HE].
// Slugs without a published article in that language are skipped; articles missing here still show in the full list.
export const journalTopics: { en: string; he: string; items: [slug: string, en: string, he: string][] }[] = [
  { en: 'Start here', he: 'מתחילים כאן', items: [
    ['tao-te-ching-for-beginners', 'The Tao Te Ching for beginners', 'הטאו טה צ\'ינג למתחילים'],
    ['stop-trying-to-be-so-effortful', 'What wu wei means', 'מה פירוש וו־ויי'],
    ['why-the-weakest-wins', 'Why the soft overcomes the hard', 'למה הרך מנצח את הקשה'],
    ['those-who-know-do-not-speak', 'Those who know do not speak', 'היודעים אינם מדברים'],
    ['tao-te-ching-on-nature', 'Nature', 'טבע'],
    ['tao-te-ching-on-winter', 'Winter and the solstice', 'חורף והיום הקצר'],
  ] },
  { en: 'A quieter mind', he: 'ראש שקט יותר', items: [
    ['how-to-stop-overthinking', 'Overthinking', 'מחשבות יתר'],
    ['silence-and-stillness-tao', 'Silence and stillness', 'שקט ודממה'],
    ['tao-te-ching-on-meditation', 'Meditation', 'מדיטציה'],
    ['letting-go-of-control-tao', 'Letting go of control', 'לשחרר שליטה'],
    ['patience-tao', 'Patience', 'סבלנות'],
    ['tao-te-ching-on-decision-making', 'Making decisions', 'קבלת החלטות'],
    ['tao-te-ching-on-happiness', 'Happiness', 'אושר'],
    ['tao-te-ching-on-sleep', 'Sleep and restless nights', 'שינה ולילות בלי מנוחה'],
  ] },
  { en: 'Hard times', he: 'זמנים קשים', items: [
    ['tao-te-ching-on-fear', 'Fear and courage', 'פחד ואומץ'],
    ['tao-te-ching-on-anger', 'Anger', 'כעס'],
    ['tao-te-ching-on-grief', 'Grief and loss', 'אבל ואובדן'],
    ['tao-te-ching-on-loneliness', 'Loneliness', 'בדידות'],
    ['tao-te-ching-on-burnout', 'Burnout', 'שחיקה'],
    ['tao-te-ching-on-change', 'Change', 'שינוי'],
    ['tao-te-ching-on-acceptance', 'Acceptance', 'קבלה'],
    ['tao-te-ching-on-regret', 'Regret and the past', 'חרטה והעבר'],
    ['tao-te-ching-on-resilience', 'Resilience', 'חוסן'],
    ['starting-over-tao', 'Starting over', 'להתחיל מחדש'],
    ['tao-te-ching-on-aging', 'Aging', 'הזדקנות'],
  ] },
  { en: 'Other people', he: 'אנחנו ואחרים', items: [
    ['tao-te-ching-on-trust', 'Trust', 'אמון'],
    ['tao-te-ching-on-love', 'Love', 'אהבה'],
    ['tao-te-ching-on-friendship', 'Friendship', 'חברות'],
    ['tao-te-ching-on-speech', 'Speech and gossip', 'דיבור ורכילות'],
    ['tao-te-ching-on-forgiveness', 'Forgiveness', 'סליחה'],
    ['tao-te-ching-on-parenting', 'Parenting', 'הורות'],
    ['tao-te-ching-on-generosity', 'Generosity', 'נדיבות'],
    ['tao-te-ching-on-what-others-think', 'What others think of you', 'מה אחרים חושבים עליך'],
    ['tao-te-ching-on-comparison', 'Comparing yourself', 'השוואה לאחרים'],
    ['tao-te-ching-on-leadership', 'Leadership', 'מנהיגות'],
    ['tao-te-ching-on-war', 'War and violence', 'מלחמה ואלימות'],
  ] },
  { en: 'Work, money and wanting', he: 'עבודה, כסף ורצון', items: [
    ['tao-te-ching-on-work', 'Work', 'עבודה'],
    ['tao-te-ching-on-success', 'Success and ambition', 'הצלחה ושאפתנות'],
    ['tao-te-ching-on-money', 'Money', 'כסף'],
    ['tao-te-ching-on-desire', 'Desire', 'תשוקה'],
    ['knowing-when-enough-is-enough', 'Knowing when enough is enough', 'לדעת שדי הוא די'],
    ['simple-living-tao', 'Simple living', 'חיים פשוטים'],
    ['tao-te-ching-on-gratitude', 'Gratitude', 'הכרת תודה'],
  ] },
  { en: 'Knowing yourself', he: 'להכיר את עצמך', items: [
    ['knowing-yourself-tao', 'Self-knowledge', 'ידיעה עצמית'],
    ['tao-te-ching-on-self-discipline', 'Self-discipline', 'משמעת עצמית'],
    ['tao-te-ching-on-the-body', 'The body and health', 'הגוף ובריאות'],
    ['tao-te-ching-on-learning', 'Learning and unlearning', 'ללמוד ולשכוח'],
    ['tao-te-ching-on-perfectionism', 'Perfectionism', 'פרפקציוניזם'],
    ['tao-te-ching-on-humility', 'Humility', 'ענווה'],
    ['journey-of-a-thousand-miles', 'The first step', 'הצעד הראשון'],
    ['tao-te-ching-on-purpose', 'Purpose and meaning', 'תכלית ומשמעות'],
    ['tao-te-ching-on-new-year', 'New Year\'s resolutions', 'החלטות לשנה החדשה'],
  ] },
];

// "Theme" line at the end of each journal article: the article's theme (first theme that lists it),
// its place in that theme, and the previous / next published article in the same theme (wraps around).
export function themeNav(slug: string, lang: 'en' | 'he', published: Set<string>) {
  for (const g of journalTopics) {
    const items = g.items.filter(i => published.has(i[0]));
    const i = items.findIndex(x => x[0] === slug);
    if (i < 0 || items.length < 2) continue;
    const pick = (x: (typeof items)[number]) => ({ id: x[0], label: lang === 'he' ? x[2] : x[1] });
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
