// "Related articles" for journal pages: rank other articles by shared glossary terms
// (weight 2) and shared chapters (weight 1); ties go to the newer article.
import { chapterNums } from './chapter-links';

interface Post { id: string; data: { title: string; chapter?: string; date: Date } }
interface Term { id: string; data: { journal: string[] } }

export function relatedArticles<P extends Post>(current: P, posts: P[], terms: Term[], limit = 3): P[] {
  const termsOf = (id: string) => new Set(terms.filter(t => t.data.journal.includes(id)).map(t => t.id));
  const myTerms = termsOf(current.id);
  const myChs = new Set(chapterNums(current.data.chapter));
  return posts
    .filter(p => p.id !== current.id)
    .map(p => {
      let score = 0;
      for (const t of termsOf(p.id)) if (myTerms.has(t)) score += 2;
      for (const n of chapterNums(p.data.chapter)) if (myChs.has(n)) score += 1;
      return { p, score };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.date.getTime() - a.p.data.date.getTime())
    .slice(0, limit)
    .map(x => x.p);
}

// "More on these chapters" for glossary pages: articles whose chapter label shares chapters
// with the term (weighted by the term's chapter order: first chapter counts most),
// excluding articles already listed in the term's `journal`.
export function articlesForChapters<P extends Post>(chapters: number[], posts: P[], exclude: string[], limit = 3): P[] {
  const weight = new Map(chapters.map((n, i) => [n, Math.max(1, chapters.length - i)]));
  return posts
    .filter(p => !exclude.includes(p.id))
    .map(p => ({ p, score: chapterNums(p.data.chapter).reduce((s, n) => s + (weight.get(n) ?? 0), 0) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.date.getTime() - a.p.data.date.getTime())
    .slice(0, limit)
    .map(x => x.p);
}
